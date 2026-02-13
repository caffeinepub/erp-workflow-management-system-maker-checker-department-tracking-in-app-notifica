import Array "mo:core/Array";
import Map "mo:core/Map";
import List "mo:core/List";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Storage "blob-storage/Storage";
import Migration "migration";
import Authorization "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";
import MixinStorage "blob-storage/Mixin";

// Add with clause to provide data migration from old to new version
(with migration = Migration.run)
actor {
  include MixinStorage();

  type Id = Nat;

  type AuditLogRecord = {
    id : Id;
    timestamp : Time.Time;
    actorPrincipal : Principal;
    entityType : Text;
    entityId : Id;
    action : Text;
    changes : ?Text; // JSON representation of changes
  };

  public type Notification = {
    id : Id;
    user : Principal;
    message : Text;
    isRead : Bool;
    timestamp : Time.Time;
  };

  // Custom role type for department-specific roles
  public type DepartmentRole = {
    #Admin;
    #Sales;
    #Drawing;
    #Store;
    #Purchase;
    #Production;
  };

  public type UserProfile = {
    name : Text;
    department : ?DepartmentRole;
  };

  public type BillOfMaterials = {
    id : Id;
    bomNumber : Text;
    salesOrderNumber : Text;
    createdBy : Principal;
    createdAt : Time.Time;
    updatedBy : ?Principal;
    updatedAt : ?Time.Time;
    approvedBy : ?Principal;
    approvedAt : ?Time.Time;
    status : Text;
    totalCost : Nat;
  };

  public type StockItem = {
    id : Id;
    itemName : Text;
    quantity : Nat;
    unit : Text;
    createdBy : Principal;
    createdAt : Time.Time;
  };

  public type SalesOrderLineItem = {
    itemId : Text;
    description : Text;
    quantity : Nat;
    price : Nat;
  };

  public type SalesOrder = {
    id : Id;
    salesOrderNumber : Text;
    customerName : Text;
    createdBy : Principal;
    createdAt : Time.Time;
    status : Text;
    lineItems : [SalesOrderLineItem];
  };

  public type Drawing = {
    id : Id;
    salesOrderNumber : Text;
    file : Storage.ExternalBlob;
    version : Nat;
    status : Text;
    uploadedBy : Principal;
    uploadedAt : Time.Time;
  };

  public type StockLedgerEntry = {
    id : Id;
    itemId : Id;
    quantity : Id;
    transtype : Text;
    timestamp : Time.Time;
    remarks : ?Text;
    user : Principal;
    sourceOfRecord : Text;
    referenceId : Id;
  };

  let accessControlState = Authorization.initState();
  include MixinAuthorization(accessControlState);

  let userProfiles = Map.empty<Principal, UserProfile>();
  let billOfMaterialsStore = Map.empty<Id, BillOfMaterials>();
  let stockItemsStore = Map.empty<Id, StockItem>();
  let salesOrdersStore = Map.empty<Id, SalesOrder>();
  let drawingsStore = Map.empty<Id, Drawing>();
  let auditLogsStore = Map.empty<Id, AuditLogRecord>();
  let notificationsStore = Map.empty<Id, Notification>();

  func hasDepartmentRole(caller : Principal, requiredRole : DepartmentRole) : Bool {
    // Admins have access to everything
    if (Authorization.isAdmin(accessControlState, caller)) {
      return true;
    };

    if (not Authorization.hasPermission(accessControlState, caller, #user)) {
      return false;
    };

    switch (userProfiles.get(caller)) {
      case (?profile) {
        switch (profile.department) {
          case (?dept) {
            switch (requiredRole) {
              case (#Admin) { Authorization.isAdmin(accessControlState, caller) };
              case (#Sales) { dept == #Sales or dept == #Admin };
              case (#Drawing) { dept == #Drawing or dept == #Admin };
              case (#Store) { dept == #Store or dept == #Admin };
              case (#Purchase) { dept == #Purchase or dept == #Admin };
              case (#Production) { dept == #Production or dept == #Admin };
            };
          };
          case (null) { false };
        };
      };
      case (null) { false };
    };
  };

  // User Profile Management Functions (Required by frontend)
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (Authorization.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not Authorization.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (Authorization.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public shared ({ caller }) func addStockItem(itemName : Text, quantity : Nat, unit : Text) : async () {
    if (not hasDepartmentRole(caller, #Store)) {
      Runtime.trap("Unauthorized: Only Store department can add stock items");
    };

    let newId = generateId();
    let stockItem : StockItem = {
      id = newId;
      itemName;
      quantity;
      unit;
      createdBy = caller;
      createdAt = Time.now();
    };

    stockItemsStore.add(newId, stockItem);

    let auditLog : AuditLogRecord = {
      id = generateId();
      timestamp = Time.now();
      actorPrincipal = caller;
      entityType = "StockItem";
      entityId = newId;
      action = "CREATE";
      changes = ?("ItemName: " # itemName # ", Quantity: " # quantity.toText() # ", Unit: " # unit);
    };

    auditLogsStore.add(auditLog.id, auditLog);
  };

  public query ({ caller }) func getStockItems() : async [StockItem] {
    if (not (hasDepartmentRole(caller, #Store) or hasDepartmentRole(caller, #Purchase) or hasDepartmentRole(caller, #Production))) {
      Runtime.trap("Unauthorized: Only Store, Purchase, or Production departments can view stock items");
    };

    stockItemsStore.values().toArray();
  };

  func generateId() : Id {
    Time.now().toNat();
  };

  // Create Sales Order (with line items)
  public shared ({ caller }) func createSalesOrder(salesOrderNumber : Text, customerName : Text, lineItems : [SalesOrderLineItem]) : async Id {
    if (not hasDepartmentRole(caller, #Sales)) {
      Runtime.trap("Unauthorized: Only Sales department can create sales orders");
    };

    // Ensure at least one line item exists
    if (lineItems.size() == 0) {
      Runtime.trap("Sales order must have at least one line item");
    };

    // Create new ID for the sales order
    let newOrderId = generateId();

    // Check for duplicate sales order number (optional)
    let existingOrder = salesOrdersStore.values().find(
      func(order) { order.salesOrderNumber == salesOrderNumber }
    );
    switch (existingOrder) {
      case (?_) {
        Runtime.trap("Sales order number already exists");
      };
      case (null) { /* continue */ };
    };

    let salesOrder : SalesOrder = {
      id = newOrderId;
      salesOrderNumber;
      customerName;
      createdBy = caller;
      createdAt = Time.now();
      status = "Created";
      lineItems;
    };

    salesOrdersStore.add(newOrderId, salesOrder);

    let auditLog : AuditLogRecord = {
      id = generateId();
      timestamp = Time.now();
      actorPrincipal = caller;
      entityType = "SalesOrder";
      entityId = newOrderId;
      action = "CREATE";
      changes = ?("Sales Order Number: " # salesOrderNumber # ", Customer: " # customerName);
    };

    auditLogsStore.add(auditLog.id, auditLog);

    newOrderId;
  };

  // Get all Sales Orders
  public query ({ caller }) func getSalesOrders() : async [SalesOrder] {
    if (not hasDepartmentRole(caller, #Sales)) {
      Runtime.trap("Unauthorized: Only Sales department can view sales orders");
    };

    salesOrdersStore.values().toArray();
  };

  //// Bill of Materials (BOM) CRUD and Approval

  public shared ({ caller }) func createBillOfMaterials(bomNumber : Text, salesOrderNumber : Text) : async Id {
    if (not (hasDepartmentRole(caller, #Production) or hasDepartmentRole(caller, #Drawing))) {
      Runtime.trap("Unauthorized: Only Production or Drawing department can create BOMs");
    };

    // Check for unique BOM number
    let existingBOM = billOfMaterialsStore.values().find(
      func(bom) { bom.bomNumber == bomNumber }
    );
    switch (existingBOM) {
      case (?_) {
        Runtime.trap("BOM number already exists. Please choose a unique BOM number.");
      };
      case (null) { /* continue */ };
    };

    let newId = generateId();
    let newBOM : BillOfMaterials = {
      id = newId;
      bomNumber;
      salesOrderNumber;
      createdBy = caller;
      createdAt = Time.now();
      updatedBy = null;
      updatedAt = null;
      approvedBy = null;
      approvedAt = null;
      status = "Created";
      totalCost = 0;
    };

    billOfMaterialsStore.add(newId, newBOM);
    createAuditLog(caller, "BOM", newId, "CREATE", ?("BOM created with number: " # bomNumber));
    newId;
  };

  public query ({ caller }) func getBillOfMaterials() : async [BillOfMaterials] {
    if (not (hasDepartmentRole(caller, #Production) or hasDepartmentRole(caller, #Store) or hasDepartmentRole(caller, #Purchase))) {
      Runtime.trap("Unauthorized: Only Production, Store, or Purchase departments can view BOMs");
    };

    billOfMaterialsStore.values().toArray();
  };

  public shared ({ caller }) func submitBillOfMaterials(itemId : Id) : async () {
    if (not (hasDepartmentRole(caller, #Production) or hasDepartmentRole(caller, #Drawing))) {
      Runtime.trap("Unauthorized: Only Production or Drawing department can submit BOMs");
    };

    switch (billOfMaterialsStore.get(itemId)) {
      case (?bom) {
        if (bom.createdBy == caller and bom.status == "Created") {
          let updatedBOM = { bom with status = "Submitted" };
          billOfMaterialsStore.add(itemId, updatedBOM);
          createAuditLog(caller, "BOM", itemId, "SUBMIT", ?("BOM submitted for approval"));
        } else {
          Runtime.trap("BOM must be in 'Created' status to submit");
        };
      };
      case (null) {
        Runtime.trap("BOM not found");
      };
    };
  };

  public shared ({ caller }) func approveBillOfMaterials(itemId : Id) : async () {
    if (not (Authorization.isAdmin(accessControlState, caller) or hasDepartmentRole(caller, #Production))) {
      Runtime.trap("Unauthorized: Only Admin or Production department can approve BOMs");
    };

    switch (billOfMaterialsStore.get(itemId)) {
      case (?bom) {
        if (bom.createdBy == caller) {
          Runtime.trap("Maker-Checker violation: Cannot approve your own BOM submission");
        };

        if (bom.status != "Submitted") {
          Runtime.trap("BOM must be in \"Submitted\" to approve");
        };

        let updatedBom = {
          bom with
          updatedBy = ?caller;
          updatedAt = ?Time.now();
          approvedBy = ?caller;
          approvedAt = ?Time.now();
          status = "Approved";
        };

        billOfMaterialsStore.add(itemId, updatedBom);

        let auditLog : AuditLogRecord = {
          id = generateId();
          timestamp = Time.now();
          actorPrincipal = caller;
          entityType = "BOM";
          entityId = itemId;
          action = "APPROVE";
          changes = ?("BOM approved for production");
        };

        auditLogsStore.add(auditLog.id, auditLog);
      };
      case (null) {
        Runtime.trap("BOM not found");
      };
    };
  };

  // Helper for creating audit logs
  func createAuditLog(
    actorPrincipal : Principal,
    entityType : Text,
    entityId : Id,
    action : Text,
    changes : ?Text,
  ) {
    let logId = generateId();
    let auditLog : AuditLogRecord = {
      id = logId;
      timestamp = Time.now();
      actorPrincipal;
      entityType;
      entityId;
      action;
      changes;
    };
    auditLogsStore.add(logId, auditLog);
  };

  public query ({ caller }) func getAuditLogsByEntity(entityType : Text, entityId : Id) : async [AuditLogRecord] {
    if (not Authorization.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only authenticated users can view audit logs");
    };

    let filtered = List.empty<AuditLogRecord>();

    for (entry in auditLogsStore.values()) {
      if (entry.entityType == entityType and entry.entityId == entityId) {
        filtered.add(entry);
      };
    };

    let filteredArray = filtered.reverse().toArray();
    filteredArray;
  };

  public shared ({ caller }) func uploadDrawing(salesOrderNumber : Text, file : Storage.ExternalBlob) : async Id {
    if (not hasDepartmentRole(caller, #Drawing)) {
      Runtime.trap("Unauthorized: Only Drawing department can upload drawings");
    };

    let newId = generateId();

    let drawing : Drawing = {
      id = newId;
      salesOrderNumber;
      file;
      version = 1;
      status = "Pending";
      uploadedBy = caller;
      uploadedAt = Time.now();
    };

    drawingsStore.add(newId, drawing);

    createAuditLog(
      caller,
      "DRAWING",
      newId,
      "UPLOAD",
      ?("Drawing uploaded for Sales Order: " # salesOrderNumber),
    );

    newId;
  };

  public query ({ caller }) func getDrawings() : async [Drawing] {
    if (not (hasDepartmentRole(caller, #Drawing) or hasDepartmentRole(caller, #Production) or hasDepartmentRole(caller, #Sales))) {
      Runtime.trap("Unauthorized: Only Drawing, Production, or Sales departments can view drawings");
    };

    drawingsStore.values().toArray();
  };

  public query ({ caller }) func getNotifications() : async [Notification] {
    if (not Authorization.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only authenticated users can view notifications");
    };

    let userNotifications = List.empty<Notification>();
    for (notification in notificationsStore.values()) {
      if (notification.user == caller) {
        userNotifications.add(notification);
      };
    };

    userNotifications.toArray();
  };

  public shared ({ caller }) func markNotificationAsRead(notificationId : Id) : async () {
    if (not Authorization.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only authenticated users can mark notifications as read");
    };

    switch (notificationsStore.get(notificationId)) {
      case (?notification) {
        if (notification.user != caller) {
          Runtime.trap("Unauthorized: Can only mark your own notifications as read");
        };

        let updatedNotification = {
          notification with isRead = true;
        };
        notificationsStore.add(notificationId, updatedNotification);
      };
      case (null) {
        Runtime.trap("Notification not found");
      };
    };
  };

  public shared ({ caller }) func postNotification(user : Principal, message : Text) : async () {
    if (not Authorization.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can post notifications");
    };

    let newId = generateId();
    let notification : Notification = {
      id = newId;
      user;
      message;
      isRead = false;
      timestamp = Time.now();
    };

    notificationsStore.add(newId, notification);
  };
};

import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";

module {
  type OldId = Nat;
  type NewId = Nat;

  type OldSalesOrder = {
    id : OldId;
    salesOrderNumber : Text;
    customerName : Text;
    createdBy : Principal;
    createdAt : Int;
    status : Text;
    // No lineItems field in old version
  };

  type NewSalesOrder = {
    id : NewId;
    salesOrderNumber : Text;
    customerName : Text;
    createdBy : Principal;
    createdAt : Int;
    status : Text;
    lineItems : [NewSalesOrderLineItem];
  };

  type NewSalesOrderLineItem = {
    itemId : Text;
    description : Text;
    quantity : Nat;
    price : Nat;
  };

  type OldActor = {
    salesOrdersStore : Map.Map<OldId, OldSalesOrder>;
    // Other fields...
  };

  type NewActor = {
    salesOrdersStore : Map.Map<NewId, NewSalesOrder>;
    // Other fields...
  };

  public func run(old : OldActor) : NewActor {
    let newSalesOrders = old.salesOrdersStore.map<OldId, OldSalesOrder, NewSalesOrder>(
      func(_oldId, oldOrder) {
        {
          oldOrder with
          lineItems = []; // Initialize with empty line items during migration
        };
      }
    );
    { old with salesOrdersStore = newSalesOrders };
  };
};

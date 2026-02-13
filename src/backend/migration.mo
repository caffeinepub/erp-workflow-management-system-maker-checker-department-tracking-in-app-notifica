import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Storage "blob-storage/Storage";

module {
  type ActorId = Nat;

  type OldDrawing = {
    id : Nat;
    salesOrderNumber : Text;
    fileUrl : Text;
    version : Nat;
    status : Text;
    uploadedBy : Principal;
    uploadedAt : Time.Time;
  };

  type NewDrawing = {
    id : Nat;
    salesOrderNumber : Text;
    file : Storage.ExternalBlob;
    version : Nat;
    status : Text;
    uploadedBy : Principal;
    uploadedAt : Time.Time;
  };

  type OldActor = {
    drawingsStore : Map.Map<ActorId, OldDrawing>;
  };

  type NewActor = {
    drawingsStore : Map.Map<ActorId, NewDrawing>;
  };

  public func run(old : OldActor) : NewActor {
    // Add explicit type parameter to map call
    let newDrawingStore = old.drawingsStore.map<ActorId, OldDrawing, NewDrawing>(
      func(_id, oldDrawing) {
        {
          id = oldDrawing.id;
          salesOrderNumber = oldDrawing.salesOrderNumber;
          file = "MISSING"; // reference lost during migration.
          version = oldDrawing.version;
          status = oldDrawing.status;
          uploadedBy = oldDrawing.uploadedBy;
          uploadedAt = oldDrawing.uploadedAt;
        };
      }
    );
    { drawingsStore = newDrawingStore };
  };
};

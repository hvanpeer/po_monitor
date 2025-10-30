using { sap.common.CodeList } from '@sap/cds/common';

namespace catalogService;

entity PurchaseOrdersStatusCodeList : CodeList {
  @Common.Text : { $value: name, ![@UI.TextArrangement]: #TextOnly }
  key code : String(20);
  criticality : Integer;
}

entity PurchaseOrders {
  key ID: UUID;
  purchaseOrderId: String(10) @assert.unique @mandatory;
  supplierName: String(50);
  orderDate: Date;
  totalAmount: Decimal;
  status: Association to PurchaseOrdersStatusCodeList;
}

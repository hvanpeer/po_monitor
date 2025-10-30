using { catalogServiceSrv as S } from '../../srv/service';

annotate S.PurchaseOrders with @UI: {
  HeaderInfo: {
    TypeName: 'Purchase Order',
    TypeNamePlural: 'Purchase Orders',
    Title:       { $Type: 'UI.DataField', Value: Ebeln },
    Description: { $Type: 'UI.DataField', Value: Name1 }
  },
  LineItem: [
    { $Type: 'UI.DataField', Value: Ebeln, Label: 'PO' },
    { $Type: 'UI.DataField', Value: Ebelp, Label: 'Item' },
    { $Type: 'UI.DataField', Value: Lifnr, Label: 'Supplier' },
    { $Type: 'UI.DataField', Value: Name1, Label: 'Name' },
    { $Type: 'UI.DataField', Value: Bedat, Label: 'Document Date' }
  ],
  SelectionFields: [ Ebeln, Lifnr, Bedat ]
};

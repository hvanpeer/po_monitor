using { ![ZFIORI_PO_SRV.ET_PO_INTERFACESet] as ET_PO_INTERFACESet } from './external/ZFIORI_PO_SRV';

service catalogServiceSrv {
  @readonly
  entity PurchaseOrders as projection on ET_PO_INTERFACESet;
}
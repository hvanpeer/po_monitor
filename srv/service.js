const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {
  const srv = this;

  // 1) Controleren of de destination echt bestaat (via Cloud SDK lookup)
  try {
    const { getDestination } = require("@sap-cloud-sdk/connectivity");
    const dest = await getDestination({ destinationName: 'MSD_Client900' });
    console.log('DEST OK?', !!dest, dest?.name, dest?.url, dest?.proxyType, dest?.cloudConnectorLocationId);
  } catch (e) {
    console.error('DEST ERROR:', e.message || e.toString());
  }

  // 2) Verbinding naar externe OData V2
  const ecc = await cds.connect.to('ZFIORI_PO_SRV');

  // 3) Sanity check op metadata (welk entityset heet hoe?)
  try {
    const entities = Object.keys(ecc.entities || {});
    console.log('ZFIORI entities:', entities);
    // optioneel kleine probe:
    // const anyEntity = entities.find(e => /PURCHASE/i.test(e)) || entities[0];
    // if (anyEntity) await ecc.run(SELECT.from(anyEntity).limit(1));
  } catch (e) {
    console.error('External service probe failed:', e.message || e);
  }

  // 4) Proxy READ -> externe service
  srv.on('READ', 'PurchaseOrders', async (req) => {
    try {
      return await ecc.run(req.query);
    } catch (e) {
      console.error('Upstream READ failed:', e.message || e);
      if (e.response?.data) console.error('DETAILS:', e.response.data);
      // Geef UI netjes een 502 i.p.v. silent reset
      req.error(502, 'Upstream (On-Prem) call failed: ' + (e.message || 'ECONNRESET'));
    }
  });
});

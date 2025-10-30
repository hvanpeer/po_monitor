// scripts/test-dest.js
require('@sap/xsenv').loadEnv();
const { executeHttpRequest } = require('@sap-cloud-sdk/http-client');
(async () => {
  const meta = await executeHttpRequest(
    { destinationName: 'MSD_Client900' },
    { method: 'GET', url: '/sap/opu/odata/sap/ZFIORI_PO_SRV/$metadata' }
  );
  console.log('Metadata status:', meta.status);
})();

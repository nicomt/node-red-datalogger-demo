/**
 * Node-RED settings file for data logger demo
 */
const path = require("path");

module.exports = {
  flowFile: 'lib/flows/data-logger.json',
  flowFilePretty: true,
  credentialSecret: false,
  uiPort: process.env.PORT || 1880,
  dashboard: {},
  diagnostics: { enabled: false },
  disableEditor: false,
  httpAdminRoot: '/',
  httpNodeRoot: '/api',
  userDir: '/data/user',
  functionGlobalContext: {
    path: path
  }
};

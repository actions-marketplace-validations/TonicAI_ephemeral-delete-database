const core = require('@actions/core');
const https = require('https');

async function makeRequest(options) {
  return new Promise((resolve, reject) => {
    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try {
          resolve({
            statusCode: res.statusCode,
            body: body ? JSON.parse(body) : null
          });
        } catch (e) {
          resolve({
            statusCode: res.statusCode,
            body: body
          });
        }
      });
    });
    
    req.on('error', reject);
    req.end();
  });
}

async function deleteEphemeralDatabase(apiHost, apiKey, databaseEntityId) {
  const url = new URL(`/api/database/${databaseEntityId}`, apiHost);
  core.info(`Deleting ephemeral database at url ${url}`);
  
  const options = {
    hostname: url.hostname,
    port: url.port || 443,
    path: url.pathname,
    method: 'DELETE',
    headers: {
      'Authorization': `apikey ${apiKey}`
    }
  };

  const response = await makeRequest(options);
  if (response.statusCode >= 400 && response.statusCode !== 404) {
    throw new Error(`HTTP ${response.statusCode}: ${JSON.stringify(response.body)}`);
  }

  return response.body;
}

async function run() {
  try {
    const apiHost = core.getInput('ephemeral-api') || 'https://ephemeral.tonic.ai';
    const apiKey = core.getInput('ephemeral-api-key', { required: true });
    const databaseEntityId = core.getInput('database-entity-id', { required: true });

    core.info(`Deleting ephemeral database ${databaseEntityId}`);
    
    const result = await deleteEphemeralDatabase(apiHost, apiKey, databaseEntityId);
    
    if (result && result.statusCode === 404) {
      core.info(`Ephemeral database ${databaseEntityId} not found (already deleted)`);
    } else {
      core.info(`Ephemeral database ${databaseEntityId} deleted successfully`);
    }
    
  } catch (error) {
    core.setFailed(`Failed to delete ephemeral database: ${error.message}`);
  }
}

run();
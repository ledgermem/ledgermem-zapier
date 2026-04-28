const authentication = require('./authentication');
const newMemoryTrigger = require('./triggers/new_memory');
const addMemory = require('./creates/add_memory');
const searchMemory = require('./creates/search_memory');
const updateMemory = require('./creates/update_memory');
const deleteMemory = require('./creates/delete_memory');

const { version } = require('./package.json');
const { version: platformVersion } = require('zapier-platform-core');

const addAuthHeaders = (request, z, bundle) => {
  if (bundle.authData.apiKey) {
    request.headers = request.headers || {};
    request.headers['Authorization'] = `Bearer ${bundle.authData.apiKey}`;
    request.headers['x-workspace-id'] = bundle.authData.workspaceId;
    request.headers['Content-Type'] = 'application/json';
    request.headers['User-Agent'] = `ledgermem-zapier/${version}`;
  }
  return request;
};

// Zapier surfaces actions registered under `searches:` in Find/Find-or-Create
// flows — registering search_memory under `creates:` made it invisible to the
// search-step picker, so users could only chain it as a side-effecting Create
// step. Move it to `searches`, keep write actions under `creates`.
module.exports = {
  version,
  platformVersion,
  authentication,
  beforeRequest: [addAuthHeaders],
  triggers: {
    [newMemoryTrigger.key]: newMemoryTrigger,
  },
  searches: {
    [searchMemory.key]: searchMemory,
  },
  creates: {
    [addMemory.key]: addMemory,
    [updateMemory.key]: updateMemory,
    [deleteMemory.key]: deleteMemory,
  },
};

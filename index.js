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

module.exports = {
  version,
  platformVersion,
  authentication,
  beforeRequest: [addAuthHeaders],
  triggers: {
    [newMemoryTrigger.key]: newMemoryTrigger,
  },
  creates: {
    [addMemory.key]: addMemory,
    [searchMemory.key]: searchMemory,
    [updateMemory.key]: updateMemory,
    [deleteMemory.key]: deleteMemory,
  },
};

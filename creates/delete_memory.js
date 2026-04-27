const { BASE_URL } = require('../authentication');

const perform = async (z, bundle) => {
  const response = await z.request({
    method: 'DELETE',
    url: `${BASE_URL}/v1/memories/${encodeURIComponent(bundle.inputData.id)}`,
  });
  if (response.status >= 400) {
    throw new z.errors.Error(`Delete failed: ${response.status}`, 'Error', response.status);
  }
  return { id: bundle.inputData.id, deleted: true };
};

module.exports = {
  key: 'delete_memory',
  noun: 'Memory',
  display: {
    label: 'Delete Memory',
    description: 'Permanently deletes a memory by ID.',
  },
  operation: {
    perform,
    inputFields: [{ key: 'id', required: true, label: 'Memory ID' }],
    sample: { id: 'mem_01HXYZ', deleted: true },
  },
};

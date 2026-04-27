const { BASE_URL } = require('../authentication');

const perform = async (z, bundle) => {
  const body = {};
  if (bundle.inputData.content) body.content = bundle.inputData.content;
  if (bundle.inputData.metadata) body.metadata = JSON.parse(bundle.inputData.metadata);
  const response = await z.request({
    method: 'PATCH',
    url: `${BASE_URL}/v1/memories/${encodeURIComponent(bundle.inputData.id)}`,
    body,
  });
  return response.data;
};

module.exports = {
  key: 'update_memory',
  noun: 'Memory',
  display: {
    label: 'Update Memory',
    description: 'Updates the content or metadata of an existing memory.',
  },
  operation: {
    perform,
    inputFields: [
      { key: 'id', required: true, label: 'Memory ID' },
      { key: 'content', required: false, label: 'Content', type: 'text' },
      { key: 'metadata', required: false, label: 'Metadata (JSON)', type: 'text' },
    ],
    sample: { id: 'mem_01HXYZ', content: 'updated' },
  },
};

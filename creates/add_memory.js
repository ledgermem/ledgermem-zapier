const { BASE_URL } = require('../authentication');

const perform = async (z, bundle) => {
  const body = {
    content: bundle.inputData.content,
    metadata: bundle.inputData.metadata
      ? JSON.parse(bundle.inputData.metadata)
      : undefined,
    actorId: bundle.inputData.actorId || undefined,
  };
  const response = await z.request({
    method: 'POST',
    url: `${BASE_URL}/v1/memories`,
    body,
  });
  return response.data;
};

module.exports = {
  key: 'add_memory',
  noun: 'Memory',
  display: {
    label: 'Add Memory',
    description: 'Stores a new memory in the workspace.',
  },
  operation: {
    perform,
    inputFields: [
      { key: 'content', required: true, label: 'Content', type: 'text' },
      {
        key: 'metadata',
        required: false,
        label: 'Metadata (JSON)',
        type: 'text',
        helpText: 'Optional JSON object, e.g. {"source":"slack"}',
      },
      { key: 'actorId', required: false, label: 'Actor ID' },
    ],
    sample: { id: 'mem_01HXYZ', content: 'sample' },
  },
};

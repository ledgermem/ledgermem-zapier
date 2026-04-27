const { BASE_URL } = require('../authentication');

const perform = async (z, bundle) => {
  const response = await z.request({
    method: 'POST',
    url: `${BASE_URL}/v1/search`,
    body: {
      query: bundle.inputData.query,
      limit: bundle.inputData.limit || 5,
      actorId: bundle.inputData.actorId || undefined,
    },
  });
  return (response.data && response.data.hits) || [];
};

module.exports = {
  key: 'search_memory',
  noun: 'Memory',
  display: {
    label: 'Search Memory',
    description: 'Semantic search across the workspace memory store.',
  },
  operation: {
    perform,
    inputFields: [
      { key: 'query', required: true, label: 'Query', type: 'text' },
      { key: 'limit', required: false, label: 'Limit', type: 'integer', default: '5' },
      { key: 'actorId', required: false, label: 'Actor ID' },
    ],
    sample: { id: 'mem_01HXYZ', content: 'sample', score: 0.91 },
  },
};

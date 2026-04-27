const { BASE_URL } = require('../authentication');

const perform = async (z, bundle) => {
  const response = await z.request({
    method: 'GET',
    url: `${BASE_URL}/v1/memories`,
    params: { limit: 25 },
  });
  const items = (response.data && response.data.items) || response.data || [];
  return items.map((m) => ({ ...m, id: m.id }));
};

module.exports = {
  key: 'new_memory',
  noun: 'Memory',
  display: {
    label: 'New Memory',
    description: 'Triggers when a new memory is added to the workspace.',
  },
  operation: {
    type: 'polling',
    perform,
    sample: {
      id: 'mem_01HXYZ',
      content: 'Reminder: ship the v2 API on Friday.',
      createdAt: '2026-04-28T10:00:00Z',
      metadata: { source: 'manual' },
    },
    outputFields: [
      { key: 'id', label: 'Memory ID' },
      { key: 'content', label: 'Content' },
      { key: 'createdAt', label: 'Created At' },
    ],
  },
};

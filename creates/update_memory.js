const { BASE_URL } = require('../authentication');

const parseMetadata = (z, raw) => {
  if (!raw) return undefined;
  try {
    return JSON.parse(raw);
  } catch (err) {
    throw new z.errors.Error(
      `Metadata is not valid JSON: ${err.message}`,
      'BadRequest',
      400,
    );
  }
};

const perform = async (z, bundle) => {
  const body = {};
  if (bundle.inputData.content) body.content = bundle.inputData.content;
  const metadata = parseMetadata(z, bundle.inputData.metadata);
  if (metadata !== undefined) body.metadata = metadata;
  const response = await z.request({
    method: 'PATCH',
    url: `${BASE_URL}/v1/memories/${encodeURIComponent(bundle.inputData.id)}`,
    body,
  });
  if (response.status >= 400) {
    throw new z.errors.Error(
      `Update failed: ${response.status} ${(response.data && response.data.message) || ''}`,
      'Error',
      response.status,
    );
  }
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

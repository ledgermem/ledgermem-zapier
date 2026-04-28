const { BASE_URL } = require('../authentication');

const parseMetadata = (z, raw) => {
  if (!raw) return undefined;
  try {
    return JSON.parse(raw);
  } catch (err) {
    // Surface a typed Zapier error so the user sees a clear message instead
    // of an opaque "Internal Error" stack from JSON.parse.
    throw new z.errors.Error(
      `Metadata is not valid JSON: ${err.message}`,
      'BadRequest',
      400,
    );
  }
};

const perform = async (z, bundle) => {
  const body = {
    content: bundle.inputData.content,
    metadata: parseMetadata(z, bundle.inputData.metadata),
    actorId: bundle.inputData.actorId || undefined,
  };
  const response = await z.request({
    method: 'POST',
    url: `${BASE_URL}/v1/memories`,
    body,
  });
  if (response.status >= 400) {
    throw new z.errors.Error(
      `Add failed: ${response.status} ${(response.data && response.data.message) || ''}`,
      'Error',
      response.status,
    );
  }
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

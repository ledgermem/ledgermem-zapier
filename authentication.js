const BASE_URL = 'https://api.getmnemo.xyz';

const test = async (z, bundle) => {
  const response = await z.request({
    method: 'POST',
    url: `${BASE_URL}/v1/search`,
    body: { query: 'test', limit: 1 },
  });
  if (response.status >= 400) {
    throw new z.errors.Error(
      `Auth failed: ${response.status} ${response.data && response.data.message}`,
      'AuthenticationError',
      response.status,
    );
  }
  return { workspaceId: bundle.authData.workspaceId };
};

module.exports = {
  type: 'custom',
  test,
  fields: [
    {
      key: 'apiKey',
      type: 'password',
      required: true,
      label: 'API Key',
      helpText: 'Find this in Settings → API Keys at https://getmnemo.xyz',
    },
    {
      key: 'workspaceId',
      type: 'string',
      required: true,
      label: 'Workspace ID',
      helpText: 'The workspace this Zapier integration writes to.',
    },
  ],
  connectionLabel: '{{workspaceId}}',
};

module.exports.BASE_URL = BASE_URL;

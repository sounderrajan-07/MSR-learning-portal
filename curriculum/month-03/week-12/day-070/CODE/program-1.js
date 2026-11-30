export const openApiSpec = {
  openapi: '3.0.0',
  info: { title: 'MSR Portal API', version: '1.0.0' },
  paths: {
    '/api/v1/health': { get: { summary: 'Health check', responses: { 200: { description: 'OK' } } } },
  },
};
console.log(openApiSpec.openapi, Object.keys(openApiSpec.paths));

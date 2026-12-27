import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import SwaggerParser from '@apidevtools/swagger-parser';

test('Sesi 2 OpenAPI: spesifikasi valid dan mencakup schema kontrak GET/POST', async () => {
  const spec = await SwaggerParser.validate(fileURLToPath(new URL('../openapi.yaml', import.meta.url)));
  const { get, post } = spec.paths['/api/items'];
  const schemaOf = (response) => response.content['application/json'].schema;

  assert.equal(schemaOf(get.responses['200']).type, 'array');
  assert.deepEqual(schemaOf(get.responses['200']).items.required, ['id', 'name']);
  assert.deepEqual(post.requestBody.content['application/json'].schema.required, ['name']);
  const namePattern = new RegExp(post.requestBody.content['application/json'].schema.properties.name.pattern);
  assert(namePattern.test('  Kabel HDMI  '));
  assert(namePattern.test('x'.repeat(80)));
  assert(!namePattern.test('x'.repeat(81)));
  assert(!namePattern.test('  '));
  assert.deepEqual(schemaOf(post.responses['201']).required, ['id', 'name']);
  for (const status of ['400', '409', '415']) {
    assert.deepEqual(schemaOf(post.responses[status]).required, ['code', 'message']);
  }
});

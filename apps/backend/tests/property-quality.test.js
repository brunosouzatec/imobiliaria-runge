const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const PropertyQuality = require('../../../packages/shared/property-quality');
const PropertyCharacteristics = require('../../../packages/shared/property-characteristics');

test('numeric property characteristics reject negative and malformed values', () => {
  assert.deepEqual(PropertyQuality.invalidNumericCharacteristics({ area_total: 0, quartos: 2 }), []);
  assert.deepEqual(PropertyQuality.invalidNumericCharacteristics({ area_construida: -3 }), ['area_construida']);
  assert.deepEqual(PropertyQuality.invalidNumericCharacteristics({ vagas: 'muitas' }), ['vagas']);
  assert.deepEqual(PropertyQuality.invalidNumericCharacteristics('{"area_total":-1}'), ['area_total']);
});

test('property card summaries omit invalid negative measurements while admin receives a review warning', () => {
  const item = { caracteristicas: { area_total: 100, area_construida: -3 }, fotos: [], bairro: '', cidade: 'Tatuí' };
  assert.deepEqual(PropertyCharacteristics.list(item.caracteristicas).map(feature => feature.key), ['area_total']);
  assert.deepEqual(PropertyQuality.warnings(item).map(warning => warning.code), ['invalid_numeric_characteristic', 'missing_photo', 'incomplete_location']);
});

test('opportunity title warns when a concrete property type disagrees with structured types', () => {
  assert.deepEqual(PropertyQuality.consistentOpportunityTypes('Busca casa para alugar', ['Chácara / Sítio']), ['casa']);
  assert.deepEqual(PropertyQuality.consistentOpportunityTypes('Terreno ou casa no Centro', ['Terreno', 'Casa']), []);
});

test('public property feeds hide unavailable ads by default and provide an explicit inclusion option', () => {
  const server = fs.readFileSync(path.resolve(__dirname, '../src/server.js'), 'utf8');
  assert.match(server, /incluirIndisponiveis/);
  assert.match(server, /COALESCE\(status,'disponivel'\)='disponivel'/);
  assert.match(server, /COALESCE\(i\.status,'disponivel'\)='disponivel'/);
});

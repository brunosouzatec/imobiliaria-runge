(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.PropertyQuality = api;
})(typeof globalThis !== 'undefined' ? globalThis : window, function () {
  const numericKeys = ['area', 'area_total', 'area_construida', 'frente', 'quartos', 'suite', 'banheiros', 'vagas', 'salas'];

  function parseCharacteristics(value) {
    if (typeof value !== 'string') return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
    try {
      const parsed = JSON.parse(value || '{}');
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch (_) { return {}; }
  }

  function invalidNumericCharacteristics(value) {
    const characteristics = parseCharacteristics(value);
    return numericKeys.filter(key => {
      const raw = characteristics[key];
      if (raw == null || raw === '') return false;
      if (typeof raw === 'boolean') return true;
      const number = typeof raw === 'number' || (typeof raw === 'string' && raw.trim()) ? Number(raw) : Number.NaN;
      return !Number.isFinite(number) || number < 0;
    });
  }

  function warnings(property) {
    const issues = [];
    const invalidNumbers = invalidNumericCharacteristics(property?.caracteristicas);
    if (invalidNumbers.length) issues.push({ code: 'invalid_numeric_characteristic', keys: invalidNumbers, message: 'Há uma área ou quantidade com valor inválido. Revise os dados do anúncio.' });
    if (!Array.isArray(property?.fotos) || !property.fotos.length) issues.push({ code: 'missing_photo', message: 'Este anúncio ainda não tem fotos.' });
    if (!String(property?.bairro || '').trim() || !String(property?.cidade || '').trim()) issues.push({ code: 'incomplete_location', message: 'Confira bairro e cidade antes de publicar.' });
    return issues;
  }

  function consistentOpportunityTypes(title, types) {
    const normalizedTitle = String(title || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const normalizedTypes = (Array.isArray(types) ? types : []).map(value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase());
    const aliases = [
      [['casa', 'casas'], ['casa']],
      [['apartamento', 'apartamentos', 'apto'], ['apartamento']],
      [['terreno', 'terrenos', 'lote', 'lotes'], ['terreno']],
      [['chacara', 'sitio', 'sitios'], ['chacara', 'sitio']],
      [['comercial', 'sala comercial', 'salas comerciais'], ['comercial']]
    ];
    return aliases.flatMap(([terms, typeAliases]) => {
      const mentioned = terms.some(term => normalizedTitle.includes(term));
      const selected = normalizedTypes.some(type => typeAliases.some(alias => type.includes(alias)));
      return mentioned && !selected ? [terms[0]] : [];
    });
  }

  return { invalidNumericCharacteristics, warnings, consistentOpportunityTypes };
});

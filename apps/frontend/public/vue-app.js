const materialIconsScript = document.createElement('script');
materialIconsScript.src = '/material-icons.js';
materialIconsScript.onload = () => window.MaterialIcons?.enhance(document);
document.head.appendChild(materialIconsScript);
const { createApp, ref, computed, watch, onMounted, onBeforeUnmount } = Vue;
const TATUI = [-23.3556, -47.8561];
const PROPERTY_STATUS_LABELS = { em_negociacao: 'Em negociação', vendido: 'Vendido', reservado: 'Reservado', alugado: 'Alugado', disponivel: 'Disponível' };
const propertyStatusLabel = value => PROPERTY_STATUS_LABELS[value] || PROPERTY_STATUS_LABELS.disponivel;

const money = (value, tipo = '') => typeof value === 'object' && value !== null
  ? PropertyOffers.describe(value)
  : `${Number(value || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}${tipo === 'Aluguel' ? '/mês' : ''}`;
const params = () => new URLSearchParams(location.search);
function registrarCompartilhamento(imovelId) {
  if (!imovelId) return Promise.resolve();
  return fetch(`/api/imoveis/${encodeURIComponent(imovelId)}/compartilhamentos`, { method: 'POST', keepalive: true }).catch(() => null);
}

const Header = {
  props: { usuario: Object },
  emits: ['logout'],
  setup(props) { const aberto = ref(false); const primeiroNome = computed(() => String(props.usuario?.nome || '').trim().split(/\s+/).filter(Boolean)[0] || 'usuário'); const iniciais = computed(() => String(props.usuario?.nome || '').trim().split(/\s+/).filter(Boolean).slice(0, 2).map(nome => nome[0].toUpperCase()).join('') || 'US'); const alternar = () => { aberto.value = !aberto.value; }; const sair = () => { aberto.value = false; }; const fecharAoClicarFora = event => { if (!event.target.closest('.react-user-menu')) aberto.value = false; }; const fecharComEsc = event => { if (event.key === 'Escape') aberto.value = false; }; onMounted(() => { document.addEventListener('click', fecharAoClicarFora); window.addEventListener('keydown', fecharComEsc); }); onBeforeUnmount(() => { document.removeEventListener('click', fecharAoClicarFora); window.removeEventListener('keydown', fecharComEsc); }); return { aberto, primeiroNome, iniciais, alternar, sair }; },
  template: `<header class="react-header"><a class="react-brand" href="index.html"><img src="assets/tatui-imoveis-logo.svg" alt="Tatuí Imóveis — O portal de imóveis de Tatuí"></a><a class="home-button" href="index.html">Página inicial</a><nav class="react-nav"><a href="imoveis.html" :class="{active: locationPath.includes('imoveis') || locationPath.includes('imovel.html')}">Imóveis</a><a href="cadastro.html">Anunciar</a><template v-if="usuario"><div class="react-user-menu"><button class="react-user-link" type="button" @click.stop="alternar" aria-haspopup="menu" aria-controls="user-menu-dropdown" :aria-expanded="aberto"><span class="react-avatar">{{ iniciais }}</span><span class="react-greeting">Olá, {{ primeiroNome }}</span><span class="user-chevron" :class="{open: aberto}" aria-hidden="true"></span></button><div v-if="aberto" id="user-menu-dropdown" class="user-dropdown" role="menu"><a href="perfil.html" role="menuitem"><span class="user-menu-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.25"></circle><path d="M5.5 19c.8-3.2 3.1-5 6.5-5s5.7 1.8 6.5 5"></path></svg></span><span><strong>Meu perfil</strong><small>Seus dados e preferências</small></span></a><a href="meus-imoveis.html" role="menuitem"><span class="user-menu-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 21V5.5L12 3l8 2.5V21"></path><path d="M8 9h1M15 9h1M8 13h1M15 13h1M10 21v-4h4v4"></path></svg></span><span><strong>Meus imóveis</strong><small>Gerencie seus anúncios</small></span></a><button type="button" role="menuitem" @click="sair(); $emit('logout')"><span class="user-menu-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M10 5H5v14h5"></path><path d="m13 8 4 4-4 4M17 12H8"></path></svg></span><span><strong>Sair</strong><small>Encerrar sessão</small></span></button></div></div></template><a v-else class="react-action" href="login.html">Área do usuário</a></nav></header>`,
  computed: { locationPath: () => location.pathname }
};
Header.template = Header.template.replace('<a href="imoveis.html" :class="{active: locationPath.includes(\'imoveis\') || locationPath.includes(\'imovel.html\')}">Imóveis</a>', '<a href="oportunidades.html">Oportunidades</a><a href="imoveis.html" :class="{active: locationPath.includes(\'imoveis\') || locationPath.includes(\'imovel.html\')}">Imóveis</a>');

const Footer = { template: `<footer class="site-footer" id="contato"><a class="site-footer-brand" href="index.html"><img src="assets/tatui-imoveis-logo-light.svg" alt="Tatuí Imóveis"><span>O portal de imóveis de Tatuí.</span><span class="site-footer-creci">Corretora de imóveis · CRECI-SP 273083-F</span></a><nav><a href="imoveis.html">Comprar</a><a href="imoveis.html?tipo=Aluguel">Alugar</a><a href="imoveis.html">Imóveis</a><a href="index.html#contato">Contato</a><a href="privacidade.html">Política de Privacidade</a><a href="termos-de-uso.html">Termos de Uso</a></nav><span class="site-footer-note">Tatuí, a cidade que a gente ama.</span></footer>` };
Footer.template = Footer.template.replace('<a href="imoveis.html">Imóveis</a>', '<a href="imoveis.html">Imóveis</a><a href="oportunidades.html">Oportunidades</a>');

const Layout = {
  components: { Header, Footer },
  props: { eyebrow: String, usuario: Object },
  emits: ['logout'],
  template: `<div class="react-shell"><Header :usuario="usuario" @logout="$emit('logout')"/><main class="react-page"><p class="eyebrow">{{ eyebrow }}</p><slot></slot></main><Footer/><a class="advertiser-help-contact" href="https://wa.me/5515998134885?text=Ol%C3%A1%21%20Sou%20anunciante%20no%20Tatu%C3%AD%20Im%C3%B3veis%20e%20estou%20com%20uma%20d%C3%BAvida.%20Pode%20me%20ajudar%3F" target="_blank" rel="noopener noreferrer" aria-label="Dúvidas para anunciar? Fale com a equipe pelo WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.29.173-1.414-.074-.123-.272-.198-.57-.347M12.051 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.99 2.898a9.825 9.825 0 0 1 2.894 6.993c-.002 5.45-4.437 9.885-9.889 9.885m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.334.157 11.89c0 2.096.547 4.142 1.588 5.946L.057 24l6.304-1.654a11.88 11.88 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.334 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg><span><strong>Precisa de ajuda?</strong><small>Fale com a gente</small></span></a></div>`
};
Layout.template = Layout.template.replace('aria-label="Dúvidas para anunciar? Fale com a equipe pelo WhatsApp"><svg viewBox="0 0 24 24"', 'aria-label="Dúvidas para anunciar? Fale com a equipe pelo WhatsApp"><svg class="listing-whatsapp-icon" viewBox="0 0 24 24"');

const PropertyCard = { props: { item: Object, priority: Boolean }, setup(props) { const fotoAtual = ref(0); const caracteristicasResumo = computed(() => PropertyCharacteristics.summary(PropertyCharacteristics.list(props.item?.caracteristicas))); const ofertaResumo = computed(() => PropertyOffers.summary(props.item)); const featureIcon = key => PropertyCharacteristics.icon(key); const anterior = event => { event.stopPropagation(); fotoAtual.value = fotoAtual.value > 0 ? fotoAtual.value - 1 : props.item.fotos.length - 1; }; const proxima = event => { event.stopPropagation(); fotoAtual.value = (fotoAtual.value + 1) % props.item.fotos.length; }; return { fotoAtual, caracteristicasResumo, ofertaResumo, featureIcon }; }, template: `<article class="listing-property-card"><div class="listing-property-image"><a class="listing-property-image-link" :href="'imovel.html?id=' + item.id"><img v-if="item.fotos?.[fotoAtual]" :src="item.fotos[fotoAtual].url" :alt="item.fotos[fotoAtual].nome || item.categoria" :loading="priority ? 'eager' : 'lazy'" decoding="async" :fetchpriority="priority ? 'high' : 'auto'"><span v-else>Sem foto disponível</span></a><template v-if="item.fotos?.length > 1"><button type="button" class="listing-photo-arrow listing-photo-prev" aria-label="Foto anterior" @click="anterior">‹</button><button type="button" class="listing-photo-arrow listing-photo-next" aria-label="Próxima foto" @click="proxima">›</button><div class="listing-photo-dots"><i v-for="(_, index) in item.fotos" :key="index" :class="{ active: index === fotoAtual }"></i></div></template></div><div class="listing-property-body"><a class="listing-property-main" :href="'imovel.html?id=' + item.id"><h2>{{ PropertyOffers.displayTitle(item) }}</h2><strong class="listing-property-price">{{ money(item) }}</strong><small v-if="ofertaResumo.included.length" class="offer-included">Incluso: {{ ofertaResumo.included.join(', ') }}</small><p class="listing-property-address">{{ item.endereco }}</p><div v-if="caracteristicasResumo.length" class="listing-property-features" aria-label="Resumo das características"><span v-for="feature in caracteristicasResumo" :key="feature.key" class="listing-property-feature"><svg viewBox="0 0 24 24" aria-hidden="true"><path v-for="(path, index) in featureIcon(feature.key)" :key="index" :d="path"/></svg><span>{{ feature.display }}</span></span></div><p class="listing-property-description">{{ item.descricao || 'Confira todos os detalhes deste imóvel.' }}</p></a><div class="listing-property-footer"><div class="listing-property-footer-actions"><a v-if="!showEdit" class="listing-whatsapp-link" :href="whatsappLink(item)" target="_blank" rel="noopener noreferrer" aria-label="Pedir informações deste imóvel pelo WhatsApp"><svg class="listing-whatsapp-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.29.173-1.414-.074-.123-.272-.198-.57-.347M12.051 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.99 2.898a9.825 9.825 0 0 1 2.894 6.993c-.002 5.45-4.437 9.885-9.889 9.885m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.334.157 11.89c0 2.096.547 4.142 1.588 5.946L.057 24l6.304-1.654a11.88 11.88 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.334 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg> WhatsApp</a><a :href="'imovel.html?id=' + item.id">Ver detalhes →</a><a v-if="showEdit" class="listing-edit-link" :href="'cadastro.html?modo=editar&id=' + item.id">Editar imóvel</a></div></div></div></article>`, methods: { money, PropertyOffers } };
PropertyCard.setup = props => {
  const fotoAtual = ref(0);
  const caracteristicasResumo = computed(() => PropertyCharacteristics.summary(PropertyCharacteristics.list(props.item?.caracteristicas)));
  const ofertaResumo = computed(() => PropertyOffers.summary(props.item));
  const featureIcon = key => PropertyCharacteristics.icon(key);
  const anterior = event => { event.stopPropagation(); fotoAtual.value = fotoAtual.value > 0 ? fotoAtual.value - 1 : props.item.fotos.length - 1; };
  const proxima = event => { fotoAtual.value = (fotoAtual.value + 1) % props.item.fotos.length; };
  return { fotoAtual, caracteristicasResumo, ofertaResumo, featureIcon, anterior, proxima };
};
PropertyCard.methods.whatsappLink = item => PropertyContact.listingLink(item, window.location.origin);
PropertyCard.methods.shareWhatsApp = async (event, item) => {
  event.preventDefault();
  event.stopPropagation();
  const result = await PropertyShare.share(item, window, { fallbackUrl: PropertyContact.listingLink(item, window.location.origin), requireFile: true });
  if (['shared', 'fallback'].includes(result)) void registrarCompartilhamento(item.id);
};

PropertyCard.props.showEdit = { type: Boolean, default: false };
const propertyCardSetupBase = PropertyCard.setup;
PropertyCard.setup = props => {
  const state = propertyCardSetupBase(props);
  const shareStatus = ref('');
  let statusTimer;
  const compartilhar = async event => {
    event?.stopPropagation();
    const result = await PropertyShare.share(props.item);
    if (result === 'cancelled') return;
    if (['shared', 'copied', 'fallback'].includes(result)) void registrarCompartilhamento(props.item.id);
    const messages = { shared: 'Compartilhado.', copied: 'Link copiado.', prompted: 'Copie o link para compartilhar.', failed: 'Não foi possível compartilhar o link.' };
    shareStatus.value = messages[result] || messages.failed;
    window.clearTimeout(statusTimer);
    statusTimer = window.setTimeout(() => { shareStatus.value = ''; }, 2800);
  };
  return { ...state, PropertyOffers, descricaoResumo: computed(() => PropertyDescription.resumo(props.item?.descricao) || 'Confira todos os detalhes deste imóvel.'), shareStatus, compartilhar };
};
PropertyCard.template = PropertyCard.template.replace("{{ item.descricao || 'Confira todos os detalhes deste imóvel.' }}", '{{ descricaoResumo }}');
PropertyCard.template = PropertyCard.template.replace('<svg viewBox="0 0 24 24" aria-hidden="true"><path v-for="(path, index) in featureIcon(feature.key)" :key="index" :d="path"/></svg>', '<span class="phosphor-icon property-feature-glyph" :data-phosphor="featureIcon(feature.key)" aria-hidden="true"></span>');
PropertyCard.template = PropertyCard.template.replace('<span class="phosphor-icon property-feature-glyph" :data-phosphor="featureIcon(feature.key)" aria-hidden="true"></span>', '<span class="material-symbol-icon property-feature-glyph" aria-hidden="true">{{ featureIcon(feature.key) }}</span>');
PropertyCard.template = PropertyCard.template.replace('<a v-if="!showEdit" class="listing-whatsapp-link" :href="whatsappLink(item)" target="_blank" rel="noopener noreferrer" aria-label="Pedir informações deste imóvel pelo WhatsApp">', '<button v-if="!showEdit" class="listing-whatsapp-link" type="button" @click="shareWhatsApp($event, item)" aria-label="Compartilhar este imóvel pelo WhatsApp">').replace('</svg> WhatsApp</a>', '</svg> WhatsApp</button>');
PropertyCard.template = PropertyCard.template.replace('v-if="!showEdit" class="listing-whatsapp-link"', 'v-if="!showEdit && (!item.status || item.status === \'disponivel\')" class="listing-whatsapp-link"');
PropertyCard.template = PropertyCard.template.replace('<a :href="\'imovel.html?id=\' + item.id">Ver detalhes →</a>', '<span v-if="!showEdit && item.status && item.status !== \'disponivel\'" class="listing-unavailable-note">{{ propertyStatusLabel(item.status) }} · contato indisponível</span><a :href="\'imovel.html?id=\' + item.id">Ver detalhes →</a>');
PropertyCard.template = PropertyCard.template.replace('<div class="listing-property-footer-actions">', '<div class="listing-property-footer-actions"><button class="listing-share-button" type="button" @click="compartilhar" :aria-label="\'Compartilhar \' + PropertyOffers.displayTitle(item)"><svg class="property-share-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><path d="m8.7 10.7 6.6-4.4M8.7 13.3l6.6 4.4"></path></svg><span>Compartilhar</span></button><span v-if="shareStatus" class="property-share-status" role="status" aria-live="polite">{{ shareStatus }}</span>');
PropertyCard.emits = ['delete'];
PropertyCard.template = PropertyCard.template.replace('<a v-if="showEdit" class="listing-edit-link" :href="\'cadastro.html?modo=editar&id=\' + item.id">Editar imóvel</a>', '<a v-if="showEdit" class="listing-edit-link" :href="\'cadastro.html?modo=editar&id=\' + item.id">Editar imóvel</a><button v-if="showEdit" class="listing-delete-button" type="button" @click.stop="$emit(\'delete\', item)" :aria-label="\'Excluir \' + PropertyOffers.displayTitle(item)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6"></path></svg><span>Excluir</span></button>');
PropertyCard.template = PropertyCard.template.replace('<div class="listing-property-footer">', `<section v-if="showEdit" class="owner-property-stats" aria-label="Estatísticas acumuladas do anúncio"><div class="owner-property-stat" title="Aberturas da página de detalhes do anúncio"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"></path><circle cx="12" cy="12" r="2.7"></circle></svg><strong>{{ Number(item.metricas?.visualizacoes || 0).toLocaleString('pt-BR') }}</strong><span>Visualizações</span></div><div class="owner-property-stat" title="Compartilhamentos concluídos ou link copiado"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="2.5"></circle><circle cx="6" cy="12" r="2.5"></circle><circle cx="18" cy="19" r="2.5"></circle><path d="m8.3 10.8 7.4-4.5m-7.4 6.9 7.4 4.5"></path></svg><strong>{{ Number(item.metricas?.compartilhamentos || 0).toLocaleString('pt-BR') }}</strong><span>Compartilhamentos</span></div><div class="owner-property-stat" title="Solicitações enviadas pelo formulário Tenho interesse"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-6.5A7.5 7.5 0 1 1 20 11.5Z"></path><path d="M8 11h.01M12 11h.01M16 11h.01"></path></svg><strong>{{ Number(item.metricas?.interesses || 0).toLocaleString('pt-BR') }}</strong><span>Interesses</span></div></section><div class="listing-property-footer">`);
PropertyCard.template = PropertyCard.template.replace('Compartilhamentos concluídos ou link copiado', 'Ação de compartilhar concluída, link copiado ou WhatsApp aberto');
PropertyCard.template = PropertyCard.template.replace('<template v-if="item.fotos?.length > 1">', '<span v-if="item.status && item.status !== \'disponivel\'" class="property-status-watermark" :class="\'property-status-\' + item.status">{{ propertyStatusLabel(item.status) }}</span><template v-if="item.fotos?.length > 1">');
PropertyCard.methods.propertyStatusLabel = propertyStatusLabel;

const Home = {
  components: { Header },
  setup() {
    const usuario = ref(null); const imoveis = ref([]); const query = ref(''); const negociacao = ref(''); const tipo = ref(''); const preco = ref(''); const categoriaMapa = ref(''); const suggestions = ref([]); const error = ref(''); const mapEl = ref(null); const nearbyCenter = ref(null); const nearbyMessage = ref(''); const nearbyLoading = ref(false); let map; let layer; let userLayer; let timer;
    const categorias = [['Casa', 'icon-casa.svg', '#00796b'], ['Apartamento', 'icon-apartamento.svg', '#2563eb'], ['Terreno', 'icon-terreno.svg', '#c2410c'], ['Chácara / Sítio', 'icon-chacara.svg', '#15803d'], ['Comercial', 'icon-comercial.svg', '#9333ea']];
    const imoveisDoMapa = computed(() => categoriaMapa.value ? imoveis.value.filter(item => String(item.categoria || '').toLowerCase() === categoriaMapa.value.toLowerCase()) : imoveis.value);
    const corDaCategoria = categoria => categorias.find(([label]) => label === categoria)?.[2] || '#0f766e'; window.__homeSetCategory = value => { categoriaMapa.value = value || ''; };
    const logout = async () => { await fetch('/api/logout', { method: 'POST' }); usuario.value = null; };
    const carregar = async () => { const [conta, lista] = await Promise.all([fetch('/api/minha-conta').then(r => r.ok ? r.json() : null), fetch('/api/imoveis').then(r => r.json())]); usuario.value = conta?.usuario || null; imoveis.value = Array.isArray(lista) ? lista : []; };
    const popupText = value => String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
    const popup = item => {
      const foto = item.fotos?.[0];
      const detailUrl = `imovel.html?id=${encodeURIComponent(String(item.id))}`;
      const title = popupText(PropertyOffers.displayTitle(item));
      const offer = PropertyOffers.parse(item);
      const transactionTags = offer.types.map(type => `<span class="react-popup-tag">${type === 'Permuta' ? 'Aceita permuta' : popupText(type)}</span>`).join('');
      const prices = [
        offer.sale !== null ? { label: 'Venda', value: PropertyOffers.format(offer.sale) } : null,
        offer.rent !== null ? { label: 'Aluguel', value: `${PropertyOffers.format(offer.rent)}/mês` } : null
      ].filter(Boolean);
      const priceContent = prices.length > 1
        ? `<div class="react-popup-price-list">${prices.map(price => `<span><small>${price.label}</small><strong>${popupText(price.value)}</strong></span>`).join('')}</div>`
        : `<strong class="react-popup-price">${popupText(prices[0]?.value || (offer.types.includes('Permuta') ? 'Aceita permuta' : PropertyOffers.format(offer.price)))}</strong>`;
      return `<article class="react-popup">${foto ? `<a class="react-popup-image-link" href="${detailUrl}" aria-label="Ver detalhes de ${title}"><img class="react-popup-image" src="${popupText(foto.url)}" alt="${popupText(foto.nome || item.categoria || 'Foto do imóvel')}"></a>` : ''}<h3>${title}</h3><div class="react-popup-tags">${transactionTags}</div>${priceContent}<a class="react-popup-action" href="${detailUrl}"><span>Ver detalhes</span><span aria-hidden="true">→</span></a></article>`;
    };
    const desenharMarcadores = () => { if (!layer) return; layer.clearLayers(); imoveisDoMapa.value.forEach(item => { const c = item.coordenadas || {}; if (!c.latitude || !c.longitude) return; const cor = corDaCategoria(item.categoria); if (item.perimetro) L.geoJSON(item.perimetro, { style: { color: cor, weight: 2, fillColor: cor, fillOpacity: .16 } }).addTo(layer); const marker = L.marker([c.latitude, c.longitude], { icon: L.divIcon({ className: 'home-map-marker-wrapper', html: `<span class="home-map-marker" style="--marker-color:${cor}"></span>`, iconSize: [30, 38], iconAnchor: [15, 38], popupAnchor: [0, -35] }) }).addTo(layer); marker.on('click', () => map.setView([c.latitude, c.longitude], map.getZoom(), { animate: false })); marker.bindPopup(popup(item), { autoPan: false, maxWidth: 290, minWidth: 210 }); marker.on('popupopen', () => { setTimeout(() => { const markerPoint = map.latLngToContainerPoint(marker.getLatLng()); const targetPoint = L.point(map.getSize().x / 2, map.getSize().y * 0.82); map.panBy(markerPoint.subtract(targetPoint), { animate: true, duration: 0.25 }); }, 30); }); }); };
    const desenharLocalizacao = () => { if (!userLayer) return; userLayer.clearLayers(); if (!nearbyCenter.value) return; L.marker(nearbyCenter.value, { icon: L.divIcon({ className: 'home-user-location-wrapper', html: '<span class="home-user-location-marker"><span class="home-user-location-pulse"></span><span class="home-user-location-dot"></span></span>', iconSize: [40, 40], iconAnchor: [20, 20] }), keyboard: false }).bindPopup('Sua localização nesta busca').addTo(userLayer); };
    const ajustarMapaProximos = () => { if (!map || !nearbyCenter.value) return; desenharLocalizacao(); map.flyTo(nearbyCenter.value, 15, { animate: true, duration: .7 }); };
    const buscarProximos = () => { nearbyMessage.value = ''; if (!window.isSecureContext) { nearbyMessage.value = 'A localização só funciona em uma conexão segura (HTTPS).'; return; } if (!navigator.geolocation) { nearbyMessage.value = 'Este navegador não oferece acesso à localização.'; return; } nearbyLoading.value = true; navigator.geolocation.getCurrentPosition(position => { nearbyCenter.value = [position.coords.latitude, position.coords.longitude]; nearbyLoading.value = false; ajustarMapaProximos(); }, cause => { nearbyLoading.value = false; nearbyMessage.value = cause.code === 1 ? 'Permita o acesso à localização no navegador para centralizar o mapa.' : cause.code === 3 ? 'A localização demorou demais. Tente novamente.' : 'Não foi possível obter sua localização. Confira se ela está ativada no dispositivo.'; }, { enableHighAccuracy: false, timeout: 15000, maximumAge: 60000 }); };
    const geocodificar = async value => { const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(`${value}, Tatuí, SP`)}.json?access_token=${MAPBOX_TOKEN}&language=pt-BR&country=br&limit=5&autocomplete=true&types=address,postcode,neighborhood,locality,place`; const data = await fetch(url).then(r => r.json()); return data.features || []; };
    const normalizarBusca = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\b(jd|jard)\.?\b/g, 'jardim').replace(/\b(vl|v)\.?\b/g, 'vila').replace(/\b(sta|s)\.?\b/g, 'santa').replace(/\b(av|avda)\.?\b/g, 'avenida').replace(/\b(r|rua)\.?\b/g, 'rua').replace(/\b(pq)\.?\b/g, 'parque').replace(/\s+/g, ' ').trim();
    const sugerir = () => { clearTimeout(timer); if (query.value.trim().length < 2) { suggestions.value = []; return; } timer = setTimeout(async () => { const termo = normalizarBusca(query.value.trim()); const locais = []; const vistos = new Set(); imoveis.value.forEach(item => { const valores = [item.bairro, item.cidade, item.endereco].filter(Boolean); valores.forEach(valor => { const chave = normalizarBusca(valor); if (chave.includes(termo) && !vistos.has(chave)) { vistos.add(chave); locais.push({ id: `local-${item.id}-${chave}`, place_name: valor, center: item.coordenadas ? [Number(item.coordenadas.longitude), Number(item.coordenadas.latitude)] : null }); } }); }); let remotas = []; try { remotas = await geocodificar(query.value); } catch (_) {} suggestions.value = [...locais, ...remotas].filter(item => item.center).slice(0, 6); }, 300); };
    const buscar = () => { const p = new URLSearchParams(); if (query.value.trim()) p.set('q', query.value.trim()); if (negociacao.value) p.set('tipo', negociacao.value); if (tipo.value) p.set('categoria', tipo.value); if (preco.value) p.set('faixa', preco.value); location.href = `imoveis.html${p.toString() ? `?${p}` : ''}`; };
    const selecionar = feature => { query.value = feature.place_name; suggestions.value = []; if (map) map.setView([feature.center[1], feature.center[0]], feature.place_type?.includes('place') ? 12 : 15); };
    watch(categoriaMapa, desenharMarcadores);
    onMounted(async () => { await carregar(); map = L.map(mapEl.value, { zoomControl: true }).setView(TATUI, 13); PropertyMapLayers.addControl(map, MAPBOX_TOKEN); layer = L.layerGroup().addTo(map); userLayer = L.layerGroup().addTo(map); desenharMarcadores(); setTimeout(() => map.invalidateSize(), 100); });
    return { usuario, imoveis, query, negociacao, tipo, preco, categoriaMapa, imoveisDoMapa, suggestions, error, categorias, mapEl, nearbyCenter, nearbyMessage, nearbyLoading, buscarProximos, sugerir, buscar, selecionar, logout };
  },
  template: `<div class="home-redesign"><Header :usuario="usuario" @logout="logout"/><section class="home-hero"><div class="home-hero-content"><p class="home-kicker">Tatuí, a cidade para chamar de lar</p><h1>Encontre seu lugar em Tatuí.</h1><p>Casas, apartamentos, terrenos, chácaras e imóveis comerciais para comprar ou alugar.</p></div><form class="home-search" @submit.prevent="buscar"><label class="home-location-field"><span>⌖</span><input v-model="query" @input="sugerir" placeholder="Digite bairro, região ou palavra-chave" autocomplete="off"></label><select v-model="negociacao" aria-label="Negociação"><option value="">Comprar ou alugar</option><option value="Venda">Comprar</option><option value="Aluguel">Alugar</option><option value="Permuta">Permuta</option></select><select v-model="tipo" aria-label="Tipo de imóvel"><option value="">Tipo de imóvel</option><option>Casa</option><option>Apartamento</option><option>Terreno</option><option>Chácara / Sítio</option><option>Comercial</option></select><select v-model="preco" aria-label="Faixa de preço"><option value="">Faixa de preço</option><option value="ate-250000">Até R$ 250 mil</option><option value="250000-500000">R$ 250 a 500 mil</option><option value="acima-500000">Acima de R$ 500 mil</option></select><button type="submit">⌕&nbsp; Buscar imóveis</button><div v-if="suggestions.length" class="home-suggestions"><button v-for="item in suggestions" type="button" :key="item.id" @click="selecionar(item)">{{ item.place_name }}</button></div><small v-if="error" class="home-search-error">{{ error }}</small></form></section><section class="home-map-section" id="mapa"><div class="home-map-column"><div class="home-section-copy"><p class="home-kicker">Explore Tatuí</p><h2>Imóveis no mapa</h2><p>Veja os imóveis disponíveis em Tatuí e encontre o seu próximo endereço.</p></div><a class="home-all-properties-card" href="imoveis.html"><span class="home-kicker">Encontre seu próximo endereço</span><strong>Ver todos os imóveis</strong><span class="home-all-properties-arrow" aria-hidden="true">→</span></a><div class="home-map"><div ref="mapEl" id="vue-map"></div><span>Arraste o mapa para explorar</span></div></div><aside class="home-announce-card"><p class="home-kicker">Tem um imóvel em Tatuí?</p><h2>Anuncie seu imóvel grátis.</h2><p>É rápido, simples e sem custo. Seu imóvel pode estar à procura de um novo dono ou inquilino agora mesmo.</p><a class="home-announce-button" href="cadastro.html">Anunciar agora grátis&nbsp; →</a></aside></section><section class="home-categories"><div><p class="home-kicker">Encontre com facilidade</p><h2>Busque por categoria</h2><p>Escolha o tipo de imóvel ideal para você.</p></div><div class="home-category-grid"><a v-for="([label, icon]) in categorias" :key="label" :href="'imoveis.html?categoria=' + encodeURIComponent(label)"><strong :style="{backgroundImage: 'url(assets/' + icon + ')'}"></strong><span>{{ label }}</span></a></div></section><footer class="home-footer" id="contato"><a class="home-logo" href="/"><span class="home-logo-mark">⌂</span><span><strong>TATUÍ IMÓVEIS</strong><small>O portal de imóveis de Tatuí.</small></span></a><span>© Tatuí Imóveis</span><a href="privacidade.html">Política de Privacidade</a><span>Foto: Santuário Conceição / Wikimedia Commons (CC BY-SA 4.0)</span></footer></div>`
};

const Listing = {
  components: { Layout, PropertyCard },
  setup() {
    const usuario = ref(null);
    const all = ref([]);
    const total = ref(0);
    const page = ref(1);
    const loading = ref(true);
    const loadingMore = ref(false);
    const error = ref('');
    const p = params();
    const ids = p.get('ids') || '';
    const filters = ref({ q: p.get('q') || '', categoria: p.get('categoria') || '', tipo: p.get('tipo') || '', faixa: p.get('faixa') || '', ordem: p.get('ordem') || 'recentes', incluirIndisponiveis: p.get('incluirIndisponiveis') === '1' });
    const filtered = computed(() => all.value);
    const carregarImoveis = async (targetPage = 1) => {
      if (targetPage === 1) loading.value = true;
      else loadingMore.value = true;
      error.value = '';
      const query = new URLSearchParams({ page: String(targetPage), limit: '12', ordem: filters.value.ordem || 'recentes' });
      Object.entries(filters.value).forEach(([key, value]) => { if (key !== 'ordem' && key !== 'incluirIndisponiveis' && value) query.set(key, value); });
      if (filters.value.incluirIndisponiveis) query.set('incluirIndisponiveis', '1');
      if (ids) query.set('ids', ids);
      try {
        const response = await fetch(`/api/imoveis?${query}`);
        const result = await response.json();
        if (!response.ok || !Array.isArray(result.items)) throw new Error(result.error || 'Não foi possível carregar os imóveis.');
        all.value = targetPage === 1 ? result.items : [...all.value, ...result.items];
        total.value = Number(result.total) || 0;
        page.value = targetPage;
      } catch (cause) {
        error.value = cause.message || 'Não foi possível carregar os imóveis.';
      } finally {
        loading.value = false;
        loadingMore.value = false;
      }
    };
    const carregarConta = async () => {
      try { const response = await fetch('/api/minha-conta'); if (response.ok) usuario.value = (await response.json()).usuario || null; }
      catch (_) { usuario.value = null; }
    };
    const atualizar = () => {
      const next = new URLSearchParams();
      if (ids) next.set('ids', ids);
      Object.entries(filters.value).forEach(([key, value]) => { if (key === 'incluirIndisponiveis' ? value : Boolean(value)) next.set(key, key === 'incluirIndisponiveis' ? '1' : value); });
      history.replaceState(null, '', `imoveis.html?${next}`);
      carregarImoveis(1);
    };
    const carregarMais = () => { if (!loadingMore.value && all.value.length < total.value) carregarImoveis(page.value + 1); };
    const logout = async () => { await fetch('/api/logout', { method: 'POST' }); usuario.value = null; };
    const titulo = computed(() => filters.value.tipo === 'Venda' ? 'Imóveis à venda em Tatuí e região' : filters.value.tipo === 'Aluguel' ? 'Imóveis para alugar em Tatuí e região' : filters.value.tipo === 'Permuta' ? 'Imóveis que aceitam permuta em Tatuí e região' : filters.value.categoria ? `${filters.value.categoria} em Tatuí e região` : 'Imóveis em Tatuí e região');
    onMounted(() => { carregarImoveis(1); carregarConta(); });
    return { usuario, all, total, filtered, loading, loadingMore, error, filters, titulo, atualizar, carregarMais, logout, money };
  },
  template: `<Layout :usuario="usuario" eyebrow="Encontre seu imóvel" @logout="logout"><div class="listing-heading"><div><h1>{{ titulo }}</h1><p class="react-lead">Encontre seu próximo endereço com anúncios publicados no Tatuí Imóveis.</p></div><a class="react-button" href="cadastro.html">Anunciar imóvel</a></div><form class="listing-top-search" @submit.prevent="atualizar"><span class="listing-search-icon">⌕</span><input v-model="filters.q" aria-label="Buscar imóveis" placeholder="Digite bairro, região ou palavra-chave"><select v-model="filters.tipo" aria-label="Negociação"><option value="">Comprar ou alugar</option><option value="Venda">Comprar</option><option value="Aluguel">Alugar</option><option value="Permuta">Permuta</option></select><select v-model="filters.categoria" aria-label="Tipo de imóvel"><option value="">Tipo de imóvel</option><option>Casa</option><option>Apartamento</option><option>Terreno</option><option>Chácara / Sítio</option><option>Comercial</option></select><select v-model="filters.faixa" aria-label="Faixa de preço"><option value="">Faixa de preço</option><option value="ate-250000">Até R$ 250 mil</option><option value="250000-500000">R$ 250 a 500 mil</option><option value="acima-500000">Acima de R$ 500 mil</option></select><button type="submit">Buscar imóveis</button></form><div class="listing-layout"><aside class="listing-filters"><strong>Filtre sua busca</strong><p class="react-lead">Use a barra acima para refinar os resultados.</p><a class="react-button secondary" href="imoveis.html">Limpar filtros</a></aside><section class="listing-results"><div class="listing-results-bar"><strong>{{ loading && !all.length ? 'Carregando…' : total + (total === 1 ? ' imóvel encontrado' : ' imóveis encontrados') }}</strong><label>Ordenar<select v-model="filters.ordem" @change="atualizar"><option value="recentes">Mais recentes</option><option value="antigos">Mais antigos</option><option value="menor">Menor valor</option><option value="maior">Maior valor</option></select></label></div><p v-if="error" class="react-error" role="alert">{{ error }}</p><div class="react-property-grid"><p v-if="loading && !all.length">Carregando imóveis…</p><p v-else-if="!filtered.length" class="listing-empty"><strong>Nenhum imóvel encontrado</strong><br>Tente remover algum filtro ou fazer uma nova busca.</p><PropertyCard v-for="(item,index) in filtered" :key="item.id" :item="item" :priority="index < 2"/></div><button v-if="all.length < total" type="button" class="react-button secondary listing-load-more" :disabled="loadingMore" @click="carregarMais">{{ loadingMore ? 'Carregando…' : 'Carregar mais imóveis' }}</button></section></div></Layout>`
};
Listing.template = Listing.template.replace('</select></label></div><p v-if="error"', '</select></label><label class="listing-status-toggle"><input type="checkbox" v-model="filters.incluirIndisponiveis" @change="atualizar"><span>Incluir vendidos, alugados e reservados</span></label></div><p v-if="error"');

Home.components = { Header, Footer };
Home.template = Home.template.replace('<div class="home-map"><div ref="mapEl" id="vue-map"></div>', `<div class="home-map"><div class="home-map-nearby"><button class="home-nearby-button" type="button" @click="buscarProximos" :disabled="nearbyLoading"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7"></circle><circle cx="12" cy="12" r="2"></circle><path d="M12 2v2m0 16v2M2 12h2m16 0h2"></path></svg><span>{{ nearbyLoading ? 'Localizando…' : nearbyCenter ? 'Atualizar localização' : 'Imóveis perto de mim' }}</span></button><span v-if="nearbyMessage" class="home-nearby-status" role="status" aria-live="polite">{{ nearbyMessage }}</span></div><div ref="mapEl" id="vue-map"></div>`);
Home.template = Home.template.replace(/<footer class="home-footer" id="contato">.*?<\/footer>/, '<Footer/>');
Home.template = Home.template.replace('<p class="home-kicker">Explore Tatuí</p><h2>Imóveis no mapa</h2>', '<h2>Explore Tatuí</h2>');
Home.template = Home.template.replace('<p>Veja os imóveis disponíveis em Tatuí e encontre o seu próximo endereço.</p>', '');

const homeSetupOriginal = Home.setup;
Home.setup = () => {
  const state = homeSetupOriginal();
  const normalize = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\b(jd|jard)\.?\b/g, 'jardim').replace(/\b(vl|v)\.?\b/g, 'vila').replace(/\b(sta|s)\.?\b/g, 'santa').replace(/\s+/g, ' ').trim();
  const makeUrl = (query, types, limit) => {
    const params = new URLSearchParams({ access_token: MAPBOX_TOKEN, language: 'pt-BR', country: 'br', limit: String(limit), autocomplete: 'true', types });
    return `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(query)}.json?${params}`;
  };
  const sugerir = async () => {
    const query = state.query.value.trim();
    const term = normalize(query);
    if (term.length < 2) { state.suggestions.value = []; return; }
    const [cityResponse, localResponse] = await Promise.allSettled([
      fetch(makeUrl(query, 'place', 5)).then(response => response.ok ? response.json() : null),
      fetch(makeUrl(`${query}, Tatuí, SP`, 'address,postcode,neighborhood,locality', 5)).then(response => response.ok ? response.json() : null)
    ]);
    if (normalize(state.query.value) !== term) return;
    const cities = (cityResponse.status === 'fulfilled' ? cityResponse.value?.features || [] : [])
      .filter(item => item.center && item.place_type?.includes('place') && normalize(item.text || '').startsWith(term))
      .sort((a, b) => Number(normalize(b.text) === term) - Number(normalize(a.text) === term));
    const localProperties = [];
    const seenLocals = new Set();
    state.imoveis.value.forEach(property => [property.bairro, property.cidade, property.endereco].filter(Boolean).forEach(value => {
      const key = normalize(value);
      if (key.includes(term) && !seenLocals.has(key) && property.coordenadas) {
        seenLocals.add(key);
        localProperties.push({ id: `local-${property.id}-${key}`, text: value, place_name: value, place_type: [value === property.cidade ? 'place' : value === property.bairro ? 'neighborhood' : 'address'], center: [Number(property.coordenadas.longitude), Number(property.coordenadas.latitude)] });
      }
    }));
    const remote = localResponse.status === 'fulfilled' ? localResponse.value?.features || [] : [];
    const all = [...cities, ...localProperties, ...remote].filter(item => item.center);
    const seen = new Set();
    state.suggestions.value = all.filter(item => {
      const key = normalize(item.text || item.place_name);
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    }).slice(0, 6).map(item => {
      const name = item.text || item.place_name;
      const type = item.place_type?.[0];
      const prefix = type === 'place' ? 'Cidade' : type === 'neighborhood' ? 'Bairro' : type === 'locality' ? 'Região' : type === 'address' ? 'Endereço' : '';
      return { ...item, query: type === 'place' ? name : item.place_name, label: prefix ? `${prefix} · ${item.place_name}` : item.place_name };
    });
  };
  const selecionar = feature => state.selecionar({ ...feature, place_name: feature.query || feature.place_name });
  return { ...state, sugerir, selecionar };
};
Home.template = Home.template.replace('<input v-model="query" @input="sugerir" placeholder="Digite bairro, região ou palavra-chave" autocomplete="off">', '<input v-model="query" @input="sugerir" aria-label="Buscar por bairro, região ou palavra-chave" placeholder="Digite bairro, região ou palavra-chave" autocomplete="off">').replace('{{ item.place_name }}', '{{ item.label || item.place_name }}');

const listingSetupBase = Listing.setup;
Listing.setup = () => {
  const state = listingSetupBase();
  const sortOrder = ref(params().get('ordem') || 'recentes');
  const characteristicKeys = ['quartos', 'banheiros', 'vagas', 'salas', 'piscina', 'quintal', 'churrasqueira', 'sacada', 'elevador', 'condominio', 'agua', 'energia', 'rua_asfaltada', 'area_verde', 'nascente', 'acessibilidade', 'estacionamento', 'ar_condicionado', 'topografia'];
  const dimensionKeys = ['quartos', 'banheiros', 'vagas', 'salas', 'areaMin'];
  const query = params();
  for (const key of [...dimensionKeys, ...characteristicKeys]) state.filters.value[key] = query.get(key) || '';
  const filterDefinitions = {
    Casa: { dimensions: ['quartos', 'banheiros', 'vagas'], features: [['piscina', 'Piscina'], ['quintal', 'Quintal'], ['churrasqueira', 'Churrasqueira'], ['condominio', 'Condomínio fechado']] },
    Apartamento: { dimensions: ['quartos', 'banheiros', 'vagas'], features: [['sacada', 'Sacada'], ['elevador', 'Elevador'], ['condominio', 'Condomínio fechado']] },
    Terreno: { dimensions: [], features: [['agua', 'Água encanada'], ['energia', 'Energia elétrica'], ['rua_asfaltada', 'Rua asfaltada'], ['topografia', 'Topografia', ['Plano', 'Aclive', 'Declive', 'Irregular']]] },
    'Chácara / Sítio': { dimensions: ['quartos', 'banheiros'], features: [['piscina', 'Piscina'], ['area_verde', 'Área verde'], ['nascente', 'Nascente ou lago'], ['energia', 'Energia elétrica']] },
    Comercial: { dimensions: ['banheiros', 'vagas', 'salas'], features: [['acessibilidade', 'Acessibilidade'], ['estacionamento', 'Estacionamento'], ['ar_condicionado', 'Ar-condicionado']] }
  };
  const dimensionLabels = { quartos: 'Quartos', banheiros: 'Banheiros', vagas: 'Vagas de garagem', salas: 'Salas ou ambientes' };
  const dimensionFilters = computed(() => (filterDefinitions[state.filters.value.categoria]?.dimensions || []).map(key => ({ key, label: dimensionLabels[key] })));
  const featureFilterOptions = computed(() => filterDefinitions[state.filters.value.categoria]?.features || []);
  const activeFilterCount = computed(() => ['q', 'categoria', 'tipo', 'faixa', ...dimensionKeys, ...characteristicKeys].filter(key => state.filters.value[key] !== '' && state.filters.value[key] !== undefined).length);
  const activeFilterLabels = computed(() => {
    const labels = [];
    const filters = state.filters.value;
    if (filters.q) labels.push(`Busca: ${filters.q}`);
    if (filters.tipo) labels.push(filters.tipo === 'Venda' ? 'Comprar' : filters.tipo === 'Aluguel' ? 'Alugar' : 'Permuta');
    if (filters.categoria) labels.push(filters.categoria);
    if (filters.faixa) labels.push(filters.faixa === 'ate-250000' ? 'Até R$ 250 mil' : filters.faixa === '250000-500000' ? 'R$ 250 a 500 mil' : 'Acima de R$ 500 mil');
    for (const filter of dimensionFilters.value) if (filters[filter.key]) labels.push(`${filter.label}: ${filters[filter.key]}+`);
    for (const [key, label] of featureFilterOptions.value) if (filters[key]) labels.push(`${label}${key === 'topografia' ? `: ${filters[key]}` : ''}`);
    if (filters.areaMin) labels.push(`Área: ${filters.areaMin} m²+`);
    return labels;
  });
  const filtered = computed(() => (state.all.value || []).filter(item => {
    const ids = params().get('ids'); const q = state.filters.value.q.toLowerCase();
    if (ids && !ids.split(',').includes(String(item.id))) return false;
    if (state.filters.value.categoria && String(item.categoria || '').toLowerCase() !== state.filters.value.categoria.toLowerCase()) return false;
    if (state.filters.value.tipo && !PropertyOffers.normalizeTypes(item.tipos_transacao, item.tipo).includes(state.filters.value.tipo)) return false;
    if (q && !PropertySearch.matches(item, q)) return false;
    const offer = PropertyOffers.parse(item);
    const price = state.filters.value.tipo === 'Aluguel' ? offer.rent ?? offer.price : offer.sale ?? offer.rent ?? offer.price;
    const rent = state.filters.value.tipo === 'Aluguel';
    const lower = rent ? 2500 : 250000;
    const upper = rent ? 5000 : 500000;
    if (state.filters.value.faixa === 'ate-250000' && price > lower) return false;
    if (state.filters.value.faixa === '250000-500000' && (price < lower || price > upper)) return false;
    if (state.filters.value.faixa === 'acima-500000' && price <= upper) return false;
    const features = Object.fromEntries(PropertyCharacteristics.list(item.caracteristicas).map(feature => [feature.key, feature.value]));
    const requiredDimensions = [...dimensionFilters.value.map(filter => filter.key), 'areaMin'];
    for (const key of requiredDimensions) {
      const minimum = Number(state.filters.value[key] || 0);
      if (minimum && Number(features[key === 'areaMin' ? (features.area_total ?? features.area) : key] || 0) < minimum) return false;
    }
    for (const [key] of featureFilterOptions.value) {
      const selected = state.filters.value[key];
      if (!selected) continue;
      if (key === 'topografia' ? String(features.topografia || '') !== selected : !PropertyOffers.isChecked(features[key])) return false;
    }
    return true;
  }));
  const ordered = computed(() => PropertyOffers.sort(filtered.value, sortOrder.value, state.filters.value.tipo));
  const limparFiltros = () => {
    for (const key of Object.keys(state.filters.value)) state.filters.value[key] = '';
    sortOrder.value = 'recentes';
    atualizar();
  };
  const atualizar = () => {
    state.atualizar();
    const next = new URLSearchParams(window.location.search);
    if (sortOrder.value && sortOrder.value !== 'recentes') next.set('ordem', sortOrder.value);
    else next.delete('ordem');
    history.replaceState(null, '', `imoveis.html?${next}`);
  };
  watch(() => state.filters.value.categoria, (category, previous) => {
    if (!previous || category === previous) return;
    const supported = new Set((filterDefinitions[category]?.features || []).map(([key]) => key));
    for (const key of characteristicKeys) if (!supported.has(key)) state.filters.value[key] = '';
    const dimensions = new Set(filterDefinitions[category]?.dimensions || []);
    for (const key of dimensionKeys) if (key !== 'areaMin' && !dimensions.has(key)) state.filters.value[key] = '';
  });
  return { ...state, filtered, sortOrder, ordered, atualizar, limparFiltros, dimensionFilters, featureFilterOptions, activeFilterCount, activeFilterLabels };
};
Listing.template = Listing.template
  .replace('<label>Ordenar<select><option>Mais recentes</option></select></label>', '<label>Ordenar<select v-model="sortOrder" aria-label="Ordenar imóveis" @change="atualizar"><option value="recentes">Mais recentes</option><option value="antigos">Mais antigos</option><option value="menor-valor">Menor valor</option><option value="maior-valor">Maior valor</option></select></label>')
  .replace('v-for="item in filtered"', 'v-for="item in ordered"')
  .replace('<option value="ate-250000">Até R$ 250 mil</option><option value="250000-500000">R$ 250 a 500 mil</option><option value="acima-500000">Acima de R$ 500 mil</option>', '<option value="ate-250000">{{ filters.tipo === \'Aluguel\' ? \'Até R$ 2.500/mês\' : \'Até R$ 250 mil\' }}</option><option value="250000-500000">{{ filters.tipo === \'Aluguel\' ? \'R$ 2.500 a 5.000/mês\' : \'R$ 250 a 500 mil\' }}</option><option value="acima-500000">{{ filters.tipo === \'Aluguel\' ? \'Acima de R$ 5.000/mês\' : \'Acima de R$ 500 mil\' }}</option>')
  .replace('<aside class="listing-filters"><strong>Filtre sua busca</strong><p class="react-lead">Use a barra acima para refinar os resultados.</p><a class="react-button secondary" href="imoveis.html">Limpar filtros</a></aside>', '<details class="listing-filters listing-filter-panel" :open="activeFilterCount > 0"><summary>Mais filtros <span v-if="activeFilterCount" class="listing-filter-count">{{ activeFilterCount }}</span></summary><div class="listing-filter-content"><label>Área mínima (m²)<input v-model="filters.areaMin" type="number" min="0" step="1" placeholder="Ex.: 100"></label><label v-for="filter in dimensionFilters" :key="filter.key">{{ filter.label }} a partir de<select v-model="filters[filter.key]"><option value="">Qualquer quantidade</option><option value="1">1 ou mais</option><option value="2">2 ou mais</option><option value="3">3 ou mais</option><option value="4">4 ou mais</option></select></label><fieldset v-if="featureFilterOptions.length" class="listing-feature-filters"><legend>O que o imóvel possui</legend><label v-for="[key, label, options] in featureFilterOptions" :key="key" class="listing-feature-filter" :class="{ \'listing-feature-filter-select\': key === \'topografia\', \'is-selected\': filters[key] }"><template v-if="key === \'topografia\'"><span>{{ label }}</span><select v-model="filters[key]"><option value="">Qualquer</option><option v-for="option in options" :key="option">{{ option }}</option></select></template><template v-else><input v-model="filters[key]" type="checkbox" value="1"><span>{{ label }}</span></template></label></fieldset><p v-else class="listing-filter-hint">Selecione um tipo de imóvel para ver características específicas.</p><div class="listing-filter-actions"><button type="button" class="listing-filter-apply" @click="atualizar">Aplicar filtros</button><button type="button" class="listing-filter-clear" @click="limparFiltros">Limpar tudo</button></div></div></details>')
  .replace('</form><div class="listing-layout">', '</form><div v-if="activeFilterLabels.length" class="listing-active-filters" aria-label="Filtros aplicados"><span v-for="label in activeFilterLabels" :key="label" class="listing-filter-chip">{{ label }}</span><button type="button" @click="limparFiltros">Limpar filtros</button></div><div class="listing-layout">')
  .replace('<p v-else-if="!filtered.length" class="listing-empty"><strong>Nenhum imóvel encontrado</strong><br>Tente remover algum filtro ou fazer uma nova busca.</p>', '<div v-else-if="!filtered.length" class="listing-empty"><strong>Nenhum imóvel encontrado</strong><p>Tente remover algum filtro ou fazer uma nova busca.</p><button type="button" class="react-button secondary" @click="limparFiltros">Limpar filtros</button></div>');

const PropertyFeatureIcon = {
  props: { name: String },
  setup(props) { return { icon: computed(() => PropertyCharacteristics.icon(props.name)) }; },
  template: `<span class="material-symbol-icon property-detail-feature-glyph" aria-hidden="true">{{ icon }}</span>`
};

const Detail = {
  components: { Layout, PropertyFeatureIcon },
  setup() {
    const usuario = ref(null); const item = ref(null); const error = ref(''); const contact = ref(false); const message = ref(''); const lightboxIndex = ref(null); const shareStatus = ref(''); const perimetroMapEl = ref(null); let perimetroMap;
    const caracteristicas = computed(() => PropertyCharacteristics.list(item.value?.caracteristicas));
    const caracteristicasUnificadas = computed(() => {
      const possuiAreasSeparadas = caracteristicas.value.some(feature => ['area_total', 'area_construida'].includes(feature.key));
      const ordem = ['area_total', 'area_construida', 'area', 'frente', 'quartos', 'suite', 'banheiros', 'salas'];
      return caracteristicas.value
        .filter(feature => !(feature.key === 'area' && possuiAreasSeparadas))
        .sort((a, b) => {
          const indiceA = ordem.indexOf(a.key);
          const indiceB = ordem.indexOf(b.key);
          if (indiceA === -1 && indiceB === -1) return 0;
          if (indiceA === -1) return 1;
          if (indiceB === -1) return -1;
          return indiceA - indiceB;
        });
    });
    const caracteristicaNumerica = feature => ['area', 'area_total', 'area_construida', 'quartos', 'suite', 'banheiros', 'vagas', 'frente', 'salas'].includes(feature.key);
    const exibirCaracteristica = feature => {
      if (feature.boolean) return feature.label;
      if (!caracteristicaNumerica(feature)) return feature.display;
      return String(feature.display || '').replace(/\b(quarto|quartos|suíte|suítes|banheiro|banheiros|vaga|vagas|ambiente|ambientes)\b/giu, word => word.charAt(0).toUpperCase() + word.slice(1));
    };
    const oferta = computed(() => PropertyOffers.parse(item.value || {}));
    const ofertaResumo = computed(() => PropertyOffers.summary(item.value || {}));
    const valores = computed(() => {
      const current = oferta.value;
      const rows = [];
      if (current.types.includes('Venda') && current.sale !== null) rows.push({ label: 'Venda', value: PropertyOffers.format(current.sale) });
      if (current.types.includes('Aluguel') && current.rent !== null) rows.push({ label: 'Aluguel', value: `${PropertyOffers.format(current.rent)}/mês` });
      if (current.types.includes('Permuta')) rows.push({ label: 'Permuta', value: 'Aceita' });
      if (current.condoAmount !== null) rows.push({ label: 'Condomínio', value: `${PropertyOffers.format(current.condoAmount)}/mês` });
      return rows;
    });
    const youtubeEmbedUrl = computed(() => YouTubeVideo.embedUrl(item.value?.youtube_video_id));
    const carregar = async () => {
      const id = Number(params().get('id'));
      if (!Number.isInteger(id) || id <= 0) { item.value = false; return; }
      try {
        const [conta, resposta] = await Promise.all([
          fetch('/api/minha-conta').then(r => r.ok ? r.json() : null),
          fetch(`/api/imoveis/${id}`)
        ]);
        if (!resposta.ok) {
          if (resposta.status === 404) { item.value = false; return; }
          throw new Error(`Falha ao carregar imóvel (HTTP ${resposta.status}).`);
        }
        usuario.value = conta?.usuario || null;
        item.value = await resposta.json();
        setTimeout(() => iniciarMapaPerimetro(), 50);
      } catch (cause) {
        console.error('Não foi possível carregar os detalhes do imóvel.', cause);
        error.value = 'Não foi possível carregar este imóvel agora. Atualize a página para tentar novamente.';
        item.value = false;
      }
    };
    const enviar = async event => { const contactData = Object.fromEntries(new FormData(event.target)); if (contactData.aceite_privacidade !== 'true') { message.value = 'Aceite a Política de Privacidade para continuar.'; return; } message.value = 'Registrando seu contato…'; try { const response = await fetch(`/api/imoveis/${item.value.id}/contatos`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(contactData) }); const result = await response.json().catch(() => ({})); if (!response.ok) throw new Error(result.error || 'Não foi possível registrar o contato.'); const link = PropertyContact.formLink(item.value, contactData, window.location.origin); window.open(link, '_blank', 'noopener,noreferrer'); message.value = 'A conversa foi preparada no WhatsApp. Revise os dados e toque em Enviar no aplicativo.'; } catch (cause) { message.value = cause.message || 'Não foi possível registrar o contato.'; } };
    const compartilhar = async () => {
      const result = await PropertyShare.share(item.value);
      if (result === 'cancelled') return;
      if (['shared', 'copied', 'fallback'].includes(result)) void registrarCompartilhamento(item.value.id);
      const messages = { shared: 'Compartilhado.', copied: 'Link copiado.', prompted: 'Copie o link para compartilhar.', failed: 'Não foi possível compartilhar o link.' };
      shareStatus.value = messages[result] || messages.failed;
      window.setTimeout(() => { shareStatus.value = ''; }, 2800);
    };
    const normalizarPerimetroDetalhe = value => { if (!value) return null; let data = value; if (typeof data === 'string') { try { data = JSON.parse(data); } catch (_) { return null; } } if (data?.type === 'Feature' && data.geometry?.type === 'Polygon') return data; if (data?.type === 'Polygon') return { type: 'Feature', properties: {}, geometry: data }; return null; };
    const iniciarMapaPerimetro = () => {
      if (!perimetroMapEl.value || perimetroMap || !item.value?.coordenadas) return;
      const latitude = Number(item.value.coordenadas.latitude);
      const longitude = Number(item.value.coordenadas.longitude);
      if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return;
      perimetroMap = L.map(perimetroMapEl.value, {
        scrollWheelZoom: true,
        touchZoom: true,
        doubleClickZoom: true,
        zoomControl: true
      }).setView([latitude, longitude], 18);
      PropertyMapLayers.addControl(perimetroMap, MAPBOX_TOKEN, { collapsed: true, initial: 'satellite' });
      const coordenadasRota = `${latitude},${longitude}`;
      const popupRotas = `<div class="property-map-directions"><strong>Como chegar?</strong><div class="property-map-direction-links"><a href="https://www.waze.com/ul?ll=${encodeURIComponent(coordenadasRota)}&navigate=yes&zoom=17" target="_blank" rel="noopener noreferrer">Waze</a><a href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(coordenadasRota)}" target="_blank" rel="noopener noreferrer">Google Maps</a><a href="https://maps.apple.com/?daddr=${encodeURIComponent(coordenadasRota)}" target="_blank" rel="noopener noreferrer">Apple Maps</a></div><small>A localização indicada pode ser aproximada.</small></div>`;
      L.marker([latitude, longitude]).addTo(perimetroMap).bindPopup(popupRotas, { minWidth: 220, maxWidth: 280 });
      const perimetro = normalizarPerimetroDetalhe(item.value.perimetro);
      if (perimetro) {
        const layer = L.geoJSON(perimetro, { style: { color: '#e5651c', weight: 3, fillColor: '#e5651c', fillOpacity: .18 } }).addTo(perimetroMap);
        if (layer.getBounds().isValid()) perimetroMap.fitBounds(layer.getBounds(), { padding: [28, 28] });
      }
      setTimeout(() => perimetroMap?.invalidateSize(), 100);
    };
    const abrirGaleria = index => { lightboxIndex.value = index; };
    const fecharGaleria = () => { lightboxIndex.value = null; };
    const proximaFoto = () => { if (item.value?.fotos?.length) lightboxIndex.value = (lightboxIndex.value + 1) % item.value.fotos.length; };
    const fotoAnterior = () => { if (item.value?.fotos?.length) lightboxIndex.value = (lightboxIndex.value - 1 + item.value.fotos.length) % item.value.fotos.length; };
    const atalhosGaleria = event => { if (lightboxIndex.value === null) return; if (event.key === 'Escape') fecharGaleria(); if (event.key === 'ArrowRight') proximaFoto(); if (event.key === 'ArrowLeft') fotoAnterior(); };
    const logout = async () => { await fetch('/api/logout', { method: 'POST' }); usuario.value = null; };
    onMounted(() => { carregar(); window.addEventListener('keydown', atalhosGaleria); });
    onBeforeUnmount(() => { window.removeEventListener('keydown', atalhosGaleria); if (perimetroMap) perimetroMap.remove(); });
    return { usuario, item, error, contact, message, lightboxIndex, shareStatus, perimetroMapEl, caracteristicasUnificadas, caracteristicaNumerica, exibirCaracteristica, valores, oferta, ofertaResumo, youtubeEmbedUrl, enviar, compartilhar, abrirGaleria, fecharGaleria, proximaFoto, fotoAnterior, logout, money, PropertyOffers, propertyStatusLabel };
  },
  template: `<Layout :usuario="usuario" eyebrow="Detalhes do imóvel" @logout="logout">
    <p v-if="item === null" class="property-detail-loading">Carregando imóvel…</p>
    <section v-else-if="error" class="property-detail-not-found" role="alert"><h1>Não foi possível abrir o imóvel.</h1><p>{{ error }}</p><a href="imoveis.html">Voltar para a lista</a></section>
    <section v-else-if="!item" class="property-detail-not-found"><h1>Imóvel não encontrado.</h1><a href="imoveis.html">Voltar para a lista</a></section>
    <article v-else class="property-detail">
      <header class="property-detail-heading">
        <div><p class="property-detail-transaction">{{ oferta.types.join(' · ') }}</p><h1>{{ PropertyOffers.displayTitle(item) }}</h1><p class="property-detail-reference">Anúncio #{{ item.id }} · Publicado no Tatuí Imóveis</p></div>
        <a href="imoveis.html" class="property-detail-back"><span class="property-detail-back-icon" aria-hidden="true">←</span><span>Voltar aos imóveis</span></a>
      </header>
      <div class="property-detail-layout">
        <div class="property-detail-main">
          <section v-if="item.fotos?.length" class="property-detail-gallery" aria-label="Fotos do imóvel">
            <button class="property-detail-cover" type="button" @click="abrirGaleria(0)"><img :src="item.fotos[0].url" :alt="item.fotos[0].nome || item.categoria"><span>Ver galeria · {{ item.fotos.length }} {{ item.fotos.length === 1 ? 'foto' : 'fotos' }}</span></button>
            <div v-if="item.fotos.length > 1" class="property-detail-thumbnails"><button v-for="(foto, index) in item.fotos.slice(1, 5)" :key="foto.id" type="button" @click="abrirGaleria(index + 1)" :aria-label="'Ampliar foto ' + (index + 2)"><img :src="foto.url" :alt="foto.nome || item.categoria"><span v-if="index === 3 && item.fotos.length > 5">+{{ item.fotos.length - 5 }} fotos</span></button></div>
          </section>
          <div v-else class="property-detail-no-photo">Imóvel sem fotos cadastradas</div>
            <section class="property-detail-section" aria-labelledby="property-description-title"><h2 id="property-description-title">Sobre o imóvel</h2><div v-if="item.descricao" class="property-detail-description" v-html="item.descricao"></div><p v-else class="property-detail-muted">O anunciante não adicionou uma descrição.</p></section>
            <section v-if="youtubeEmbedUrl" class="property-detail-section property-detail-video-section" aria-labelledby="property-video-title"><h2 id="property-video-title">Vídeo do imóvel</h2><div class="property-youtube-frame"><iframe :src="youtubeEmbedUrl" title="Vídeo do imóvel no YouTube" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div></section>
        </div>
        <aside class="property-detail-sidebar">
          <section class="property-detail-card" aria-label="Valores e contato">
            <h2 class="property-detail-card-title">Valores</h2>
            <dl class="property-detail-prices"><div v-for="row in valores" :key="row.label"><dt>{{ row.label }}</dt><dd>{{ row.value }}</dd></div><div v-if="!valores.length"><dt>Valor</dt><dd>{{ money(item.preco, item.tipo) }}</dd></div></dl>
            <div v-if="ofertaResumo.included.length" class="property-detail-included"><div class="property-detail-included-heading"><span aria-hidden="true">✓</span><strong>Incluso no valor</strong></div><div class="property-detail-included-list"><span v-for="item in ofertaResumo.included" :key="item">{{ item }}</span></div></div>
            <div class="property-detail-actions"><button class="react-button" type="button" @click="contact = true">Tenho interesse</button><button class="react-button secondary property-share-detail-button" type="button" @click="compartilhar"><svg class="property-share-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><path d="m8.7 10.7 6.6-4.4M8.7 13.3l6.6 4.4"></path></svg>Compartilhar</button><span v-if="shareStatus" class="property-share-status property-share-detail-status" role="status" aria-live="polite">{{ shareStatus }}</span><a v-if="usuario?.usuario?.id === item.usuario_id" class="react-button secondary" :href="'cadastro.html?modo=editar&id=' + item.id">Editar imóvel</a></div>
          </section>
        </aside>
       </div>
       <section class="property-detail-features-card" aria-labelledby="property-characteristics-title">
         <header class="property-detail-features-header">
           <div><p class="property-detail-location-eyebrow">Detalhes do anúncio</p><h2 id="property-characteristics-title">Características do imóvel</h2><p class="property-detail-muted">Tudo o que foi informado pelo anunciante em um só lugar.</p></div>
           <span class="property-detail-features-count">{{ caracteristicasUnificadas.length }} {{ caracteristicasUnificadas.length === 1 ? 'item' : 'itens' }}</span>
         </header>
         <ul v-if="caracteristicasUnificadas.length" class="property-detail-feature-grid">
           <li v-for="feature in caracteristicasUnificadas" :key="feature.key" class="property-detail-feature-item"><span class="property-feature-icon" :class="{ 'is-available': feature.boolean }"><PropertyFeatureIcon :name="feature.key" /></span><span><strong>{{ exibirCaracteristica(feature) }}</strong><small v-if="!feature.boolean && (!caracteristicaNumerica(feature) || ['area', 'area_total', 'area_construida', 'frente'].includes(feature.key))">{{ feature.label }}</small></span></li>
         </ul>
         <p v-else class="property-detail-muted property-detail-features-empty">O anunciante ainda não informou características adicionais.</p>
       </section>
       <section class="property-detail-location-card" aria-labelledby="property-location-title">
         <div class="property-detail-location-map-wrap">
           <div v-if="item.coordenadas?.latitude && item.coordenadas?.longitude" ref="perimetroMapEl" class="property-detail-map property-detail-location-map" aria-label="Mapa da localização do imóvel"></div>
           <div v-else class="property-detail-map property-detail-location-map property-detail-location-map-empty" role="status">Localização no mapa não informada</div>
           <span class="property-detail-location-badge"><span aria-hidden="true">⌖</span> Localização do anúncio</span>
         </div>
         <div class="property-detail-location-content">
           <p class="property-detail-location-eyebrow">Localização</p>
           <h2 id="property-location-title">Onde fica este imóvel</h2>
           <p class="property-detail-location-address">{{ item.endereco || 'Endereço não informado' }}</p>
           <p class="property-detail-muted">O marcador indica a localização informada pelo anunciante. Para preservar a privacidade, o ponto pode representar uma área aproximada.</p>
           <p class="property-detail-map-help"><strong>Como chegar:</strong> toque no marcador para abrir a rota no Waze, Google Maps ou Apple Maps. <strong>Visualização:</strong> use o seletor no canto do mapa para alternar entre Ruas, Satélite, Terreno, Claro e Escuro.</p>
           <p v-if="item.perimetro" class="property-detail-location-perimeter"><strong>Área destacada no mapa:</strong> o perímetro informado pelo anunciante aparece em laranja.</p>
         </div>
       </section>
       <div v-if="lightboxIndex !== null" class="property-lightbox" role="presentation" @click.self="fecharGaleria"><section class="lightbox-dialog" role="dialog" aria-modal="true" aria-label="Galeria de fotos" @click.stop><div class="lightbox-photo-stage"><div class="lightbox-photo-frame"><img class="lightbox-photo" :src="item.fotos[lightboxIndex].url" :alt="item.fotos[lightboxIndex].nome || item.categoria"></div></div><button type="button" class="lightbox-close" aria-label="Fechar galeria" @click="fecharGaleria">×</button><button v-if="item.fotos.length > 1" type="button" class="lightbox-nav lightbox-prev" aria-label="Foto anterior" @click="fotoAnterior"><span aria-hidden="true">‹</span></button><button v-if="item.fotos.length > 1" type="button" class="lightbox-nav lightbox-next" aria-label="Próxima foto" @click="proximaFoto"><span aria-hidden="true">›</span></button><p class="lightbox-caption">{{ lightboxIndex + 1 }} de {{ item.fotos.length }}</p></section></div>
      <div v-if="contact" class="react-modal" @click.self="contact = false"><div class="react-modal-card"><button class="modal-close" type="button" aria-label="Fechar contato" @click="contact = false">×</button><h2>Tenho interesse neste imóvel</h2><form class="react-form" @submit.prevent="enviar"><label>Nome<input name="nome" autocomplete="name" required></label><label>Telefone<input name="telefone" type="tel" autocomplete="tel" required></label><label>E-mail<input name="email" type="email" autocomplete="email" required></label><label class="privacy-consent"><input name="aceite_privacidade" value="true" type="checkbox" required><span>Li e aceito a <a href="privacidade.html" target="_blank" rel="noopener noreferrer">Política de Privacidade</a>.</span></label><p class="whatsapp-form-note">Seus dados irão na mensagem para o anunciante. Você poderá revisar antes de enviar pelo WhatsApp.</p><p v-if="message" class="whatsapp-form-status" role="status">{{ message }}</p><button class="react-button whatsapp-contact-button">Continuar pelo WhatsApp</button></form></div></div>
    </article>
  </Layout>`
};


const Login = { components: { Layout }, setup() { const email = ref(''); const senha = ref(''); const data = ref(null); const verificandoSessao = ref(true); const message = ref(''); const carregar = async () => { try { const response = await fetch('/api/minha-conta'); if (response.ok) return location.replace('perfil.html'); } finally { verificandoSessao.value = false; } }; const submit = async () => { message.value = 'Entrando…'; const r = await fetch('/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: email.value, senha: senha.value }) }); const result = await r.json(); if (!r.ok) message.value = result.error || 'Não foi possível entrar.'; else location.href = 'meus-imoveis.html'; }; const logout = async () => { await fetch('/api/logout', { method: 'POST' }); data.value = null; }; onMounted(carregar); return { email, senha, data, verificandoSessao, message, submit, logout }; }, template: `<Layout eyebrow="Acesso do usuário" :usuario="data?.usuario" @logout="logout"><template v-if="verificandoSessao"><p class="property-detail-loading">Verificando sessão…</p></template><template v-else><h1>Entre na sua conta.</h1><p class="react-lead">Acesse os imóveis cadastrados por você.</p><form class="react-form" @submit.prevent="submit"><label>E-mail<input type="email" v-model="email" required></label><label>Senha<input type="password" v-model="senha" required></label><p v-if="message" class="react-error">{{ message }}</p><button class="react-button">Entrar</button></form><p class="react-lead">Ainda não tem cadastro? <a href="cadastro.html">Cadastre um imóvel</a>.</p></template></Layout>` };

Detail.template = Detail.template.replace('<button class="react-button" type="button" @click="contact = true">Tenho interesse</button>', '<button v-if="!item.status || item.status === \'disponivel\'" class="react-button" type="button" @click="contact = true">Tenho interesse</button><p v-else class="property-detail-unavailable" role="status">{{ propertyStatusLabel(item.status) }} · este imóvel não está aceitando contatos no momento.</p>');

const Profile = { components: { Layout }, setup() {
  const data = ref(null); const form = ref({}); const aba = ref('dados'); const aviso = ref(''); const avisoErro = ref(false); const emailNovo = ref(''); const emailConfirmacao = ref(''); const senhaAtual = ref(''); const senhaNova = ref(''); const senhaConfirmacao = ref(''); const mostrarSenhaAtual = ref(false); const mostrarSenhaNova = ref(false); const mostrarSenhaConfirmacao = ref(false); const enviando = ref(false);
  const senhaForca = computed(() => { const valor = senhaNova.value || ''; const criterios = { tamanho: valor.length >= 8, maiuscula: /[A-Z]/.test(valor), minuscula: /[a-z]/.test(valor), numero: /\d/.test(valor) }; const pontos = Object.values(criterios).filter(Boolean).length; return { criterios, pontos, percentual: pontos * 25, rotulo: pontos === 0 ? 'Ainda não informada' : pontos < 3 ? 'Fraca' : pontos < 4 ? 'Média' : 'Forte' }; });
  const emailsCoincidem = computed(() => Boolean(emailConfirmacao.value) && emailNovo.value.trim().toLowerCase() === emailConfirmacao.value.trim().toLowerCase()); const senhasCoincidem = computed(() => Boolean(senhaConfirmacao.value) && senhaNova.value === senhaConfirmacao.value);
  const carregar = async () => { const response = await fetch('/api/perfil'); if (!response.ok) return location.href = 'login.html'; data.value = await response.json(); form.value = { ...data.value.usuario }; };
  const mostrarAviso = (text, isError = false) => { aviso.value = text; avisoErro.value = isError; };
  const salvar = async () => { enviando.value = true; mostrarAviso(''); try { const response = await fetch('/api/perfil', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nome: form.value.nome, telefone: form.value.telefone }) }); const result = await response.json(); if (!response.ok) throw new Error(result.error || 'Não foi possível salvar os dados.'); data.value.usuario = result.usuario; mostrarAviso('Seus dados foram atualizados.'); } catch (error) { mostrarAviso(error.message, true); } finally { enviando.value = false; } };
  const solicitarEmail = async () => { if (!emailsCoincidem.value) return mostrarAviso('Os endereços de e-mail não coincidem.', true); enviando.value = true; mostrarAviso(''); try { const response = await fetch('/api/perfil/alterar-email', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: emailNovo.value, email_confirmacao: emailConfirmacao.value }) }); const result = await response.json(); if (!response.ok) throw new Error(result.error || 'Não foi possível solicitar a troca.'); mostrarAviso(result.message); emailNovo.value = ''; emailConfirmacao.value = ''; } catch (error) { mostrarAviso(error.message, true); } finally { enviando.value = false; } };
  const solicitarSenha = async () => { if (senhaForca.value.pontos < 4 || !senhasCoincidem.value) return mostrarAviso(senhaForca.value.pontos < 4 ? 'A nova senha ainda não atende a todos os critérios.' : 'As senhas não coincidem.', true); enviando.value = true; mostrarAviso(''); try { const response = await fetch('/api/perfil/alterar-senha', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ senha_atual: senhaAtual.value, senha_nova: senhaNova.value, senha_confirmacao: senhaConfirmacao.value }) }); const result = await response.json(); if (!response.ok) throw new Error(result.error || 'Não foi possível solicitar a troca.'); mostrarAviso(result.message); senhaAtual.value = ''; senhaNova.value = ''; senhaConfirmacao.value = ''; } catch (error) { mostrarAviso(error.message, true); } finally { enviando.value = false; } };
  const selecionarAba = nome => { aba.value = nome; mostrarAviso(''); };
  const logout = async () => { await fetch('/api/logout', { method: 'POST' }); location.href = 'login.html'; };
  onMounted(carregar); return { data, form, aba, aviso, avisoErro, emailNovo, emailConfirmacao, senhaAtual, senhaNova, senhaConfirmacao, mostrarSenhaAtual, mostrarSenhaNova, mostrarSenhaConfirmacao, senhaForca, emailsCoincidem, senhasCoincidem, enviando, salvar, solicitarEmail, solicitarSenha, selecionarAba, logout };
}, template: `<Layout eyebrow="Meu perfil" :usuario="data?.usuario" @logout="logout"><p v-if="!data">Carregando perfil…</p><template v-else><div class="react-account-head"><div><h1>Meu perfil.</h1><p class="react-lead">Gerencie seus dados e a segurança da sua conta.</p></div></div><section class="profile-settings" aria-label="Configurações do perfil"><nav class="profile-tabs" role="tablist" aria-label="Seções do perfil"><button type="button" role="tab" :aria-selected="aba === 'dados'" :class="{active: aba === 'dados'}" @click="selecionarAba('dados')">Meus dados</button><button type="button" role="tab" :aria-selected="aba === 'email'" :class="{active: aba === 'email'}" @click="selecionarAba('email')">E-mail</button><button type="button" role="tab" :aria-selected="aba === 'senha'" :class="{active: aba === 'senha'}" @click="selecionarAba('senha')">Senha</button></nav><div class="profile-panel" role="tabpanel"><template v-if="aba === 'dados'"><div class="profile-panel-heading"><h2>Meus dados</h2><p>Informações associadas ao seu cadastro.</p></div><form class="react-profile-form" @submit.prevent="salvar"><div class="react-profile-grid"><label>Tipo de cadastro<input :value="data.usuario.tipo_usuario" readonly></label><label>Nome<input v-model="form.nome" autocomplete="name" maxlength="180" required></label><label>Telefone<input v-model="form.telefone" autocomplete="tel" maxlength="40" required></label><label>E-mail de acesso<input :value="data.usuario.email" type="email" readonly><small>Para trocar o e-mail, use a seção E-mail.</small></label></div><p v-if="aviso" class="react-profile-notice" :class="{error: avisoErro}" role="status">{{ aviso }}</p><button class="react-button" :disabled="enviando">{{ enviando ? 'Salvando…' : 'Salvar alterações' }}</button></form></template><template v-else-if="aba === 'email'"><div class="profile-panel-heading"><h2>Alterar e-mail</h2><p>O e-mail atual é usado para entrar na sua conta e receber avisos de segurança.</p></div><div class="profile-current-value"><span>E-mail cadastrado</span><strong>{{ data.usuario.email }}</strong><small>Somente leitura</small></div><form class="react-form profile-security-form" @submit.prevent="solicitarEmail"><label>Novo e-mail<input v-model="emailNovo" type="email" autocomplete="email" maxlength="180" required></label><label>Repita o novo e-mail<input v-model="emailConfirmacao" type="email" autocomplete="email" maxlength="180" required><small v-if="emailConfirmacao" class="password-match" :class="{matching: emailsCoincidem}">{{ emailsCoincidem ? 'Os e-mails coincidem.' : 'Os e-mails não coincidem.' }}</small></label><p v-if="aviso" class="react-profile-notice" :class="{error: avisoErro}" role="status">{{ aviso }}</p><button class="react-button" :disabled="enviando || !emailsCoincidem">{{ enviando ? 'Enviando…' : 'Enviar link de confirmação' }}</button></form></template><template v-else><div class="profile-panel-heading"><h2>Alterar senha</h2><p>Após a confirmação pelo e-mail cadastrado, será necessário entrar novamente.</p></div><form class="react-form profile-security-form" @submit.prevent="solicitarSenha"><label>Senha atual<div class="password-field"><input :type="mostrarSenhaAtual ? 'text' : 'password'" v-model="senhaAtual" autocomplete="current-password" required><button type="button" class="password-toggle" :class="{'is-visible': mostrarSenhaAtual}" @click="mostrarSenhaAtual = !mostrarSenhaAtual" :aria-label="mostrarSenhaAtual ? 'Ocultar senha atual' : 'Mostrar senha atual'" :aria-pressed="mostrarSenhaAtual"><svg v-if="mostrarSenhaAtual" class="password-eye password-eye-open" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.3-5 9.5-5 9.5 5 9.5 5-3.3 5-9.5 5-9.5-5-9.5-5Z"></path><circle cx="12" cy="12" r="2.5"></circle></svg><svg v-else class="password-eye password-eye-closed" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18"></path><path d="M10.6 6.9A10.8 10.8 0 0 1 12 6.8c6.2 0 9.5 5.2 9.5 5.2a17.8 17.8 0 0 1-3.1 3.3"></path><path d="M6.6 8.2C4.2 9.4 2.5 12 2.5 12s3.3 5.2 9.5 5.2c1.3 0 2.5-.3 3.5-.7"></path></svg></button></div></label><label>Nova senha<div class="password-field"><input :type="mostrarSenhaNova ? 'text' : 'password'" v-model="senhaNova" autocomplete="new-password" required><button type="button" class="password-toggle" :class="{'is-visible': mostrarSenhaNova}" @click="mostrarSenhaNova = !mostrarSenhaNova" :aria-label="mostrarSenhaNova ? 'Ocultar nova senha' : 'Mostrar nova senha'" :aria-pressed="mostrarSenhaNova"><svg v-if="mostrarSenhaNova" class="password-eye password-eye-open" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.3-5 9.5-5 9.5 5 9.5 5-3.3 5-9.5 5-9.5-5-9.5-5Z"></path><circle cx="12" cy="12" r="2.5"></circle></svg><svg v-else class="password-eye password-eye-closed" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18"></path><path d="M10.6 6.9A10.8 10.8 0 0 1 12 6.8c6.2 0 9.5 5.2 9.5 5.2a17.8 17.8 0 0 1-3.1 3.3"></path><path d="M6.6 8.2C4.2 9.4 2.5 12 2.5 12s3.3 5.2 9.5 5.2c1.3 0 2.5-.3 3.5-.7"></path></svg></button></div><div class="password-strength"><div class="password-strength-head"><span>Força da senha</span><strong>{{ senhaForca.rotulo }}</strong></div><div class="password-strength-track"><i :style="{width: senhaForca.percentual + '%'}" :class="'strength-' + senhaForca.pontos"></i></div><ul><li :class="{valid: senhaForca.criterios.tamanho}">8 caracteres</li><li :class="{valid: senhaForca.criterios.maiuscula}">1 letra maiúscula</li><li :class="{valid: senhaForca.criterios.minuscula}">1 letra minúscula</li><li :class="{valid: senhaForca.criterios.numero}">1 número</li></ul></div></label><label>Confirme a nova senha<div class="password-field"><input :type="mostrarSenhaConfirmacao ? 'text' : 'password'" v-model="senhaConfirmacao" autocomplete="new-password" required><button type="button" class="password-toggle" :class="{'is-visible': mostrarSenhaConfirmacao}" @click="mostrarSenhaConfirmacao = !mostrarSenhaConfirmacao" :aria-label="mostrarSenhaConfirmacao ? 'Ocultar confirmação de senha' : 'Mostrar confirmação de senha'" :aria-pressed="mostrarSenhaConfirmacao"><svg v-if="mostrarSenhaConfirmacao" class="password-eye password-eye-open" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.3-5 9.5-5 9.5 5 9.5 5-3.3 5-9.5 5-9.5-5-9.5-5Z"></path><circle cx="12" cy="12" r="2.5"></circle></svg><svg v-else class="password-eye password-eye-closed" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18"></path><path d="M10.6 6.9A10.8 10.8 0 0 1 12 6.8c6.2 0 9.5 5.2 9.5 5.2a17.8 17.8 0 0 1-3.1 3.3"></path><path d="M6.6 8.2C4.2 9.4 2.5 12 2.5 12s3.3 5.2 9.5 5.2c1.3 0 2.5-.3 3.5-.7"></path></svg></button></div><small v-if="senhaConfirmacao" class="password-match" :class="{matching: senhasCoincidem}">{{ senhasCoincidem ? 'As senhas coincidem.' : 'As senhas não coincidem.' }}</small></label><p v-if="aviso" class="react-profile-notice" :class="{error: avisoErro}" role="status">{{ aviso }}</p><button class="react-button" :disabled="enviando || senhaForca.pontos < 4 || !senhasCoincidem">{{ enviando ? 'Enviando…' : 'Enviar confirmação por e-mail' }}</button></form></template></div></section></template></Layout>` };
const ExcluirConta = { setup() {
  const aberto = ref(false); const senha = ref(''); const mostrarSenha = ref(false); const confirmacao = ref(''); const enviando = ref(false); const erro = ref(''); const concluido = ref(false);
  const excluir = async () => {
    if (confirmacao.value !== 'EXCLUIR') { erro.value = 'Digite EXCLUIR para confirmar.'; return; }
    enviando.value = true; erro.value = '';
    try {
      const response = await fetch('/api/perfil', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ senha_atual: senha.value, confirmacao: confirmacao.value }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Não foi possível excluir a conta.');
      concluido.value = true; senha.value = ''; confirmacao.value = '';
    } catch (error) { erro.value = error.message || 'Não foi possível excluir a conta.'; }
    finally { enviando.value = false; }
  };
  const fechar = () => { aberto.value = false; senha.value = ''; confirmacao.value = ''; erro.value = ''; mostrarSenha.value = false; };
  return { aberto, senha, mostrarSenha, confirmacao, enviando, erro, concluido, excluir, fechar };
}, template: `<section class="profile-danger-zone" aria-labelledby="profile-delete-heading"><div><span class="profile-danger-eyebrow">Ação permanente</span><h3 id="profile-delete-heading">Excluir minha conta</h3><p>Exclua seu acesso e seus anúncios. Essa ação não pode ser desfeita.</p></div><button type="button" class="profile-danger-trigger" @click="aberto = true">Excluir conta</button><div v-if="aberto" class="profile-delete-backdrop" @click.self="!enviando && !concluido && fechar()"><section class="profile-delete-dialog" role="alertdialog" aria-modal="true" aria-labelledby="profile-delete-title" aria-describedby="profile-delete-description"><template v-if="!concluido"><span class="profile-danger-eyebrow">Confirmação necessária</span><h2 id="profile-delete-title">Excluir sua conta?</h2><p id="profile-delete-description">Sua conta e todos os seus anúncios serão excluídos permanentemente. As fotos dos anúncios e os dados vinculados a eles também serão removidos.</p><form @submit.prevent="excluir"><label>Senha atual<div class="password-field"><input v-model="senha" :type="mostrarSenha ? 'text' : 'password'" autocomplete="current-password" required maxlength="256"><button type="button" class="password-toggle" @click="mostrarSenha = !mostrarSenha" :aria-label="mostrarSenha ? 'Ocultar senha' : 'Mostrar senha'" :aria-pressed="mostrarSenha"><svg v-if="mostrarSenha" class="password-eye password-eye-open" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.3-5 9.5-5 9.5 5 9.5 5-3.3 5-9.5 5-9.5-5-9.5-5Z"></path><circle cx="12" cy="12" r="2.5"></circle></svg><svg v-else class="password-eye password-eye-closed" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18"></path><path d="M10.6 6.9A10.8 10.8 0 0 1 12 6.8c6.2 0 9.5 5.2 9.5 5.2a17.8 17.8 0 0 1-3.1 3.3"></path><path d="M6.6 8.2C4.2 9.4 2.5 12 2.5 12s3.3 5.2 9.5 5.2c1.3 0 2.5-.3 3.5-.7"></path></svg></button></div></label><label>Para confirmar, digite <strong>EXCLUIR</strong><input v-model="confirmacao" autocomplete="off" maxlength="6" required></label><p v-if="erro" class="react-profile-notice error" role="alert">{{ erro }}</p><div class="profile-delete-actions"><button type="button" class="react-button secondary" :disabled="enviando" @click="fechar">Cancelar</button><button type="submit" class="profile-danger-trigger" :disabled="enviando || !senha || confirmacao !== 'EXCLUIR'">{{ enviando ? 'Excluindo…' : 'Excluir permanentemente' }}</button></div></form></template><template v-else><span class="profile-danger-eyebrow">Solicitação concluída</span><h2 id="profile-delete-title">Conta excluída</h2><p id="profile-delete-description">Sua conta e seus anúncios foram excluídos. Você não poderá mais entrar com esse cadastro.</p><div class="profile-delete-actions"><a class="react-button" href="index.html">Ir para a página inicial</a></div></template></section></div></section>` };
Profile.components.ExcluirConta = ExcluirConta;
Profile.template = Profile.template.replace("</form></template><template v-else-if=\"aba === 'email'\">", "</form><ExcluirConta /></template><template v-else-if=\"aba === 'email'\">");

const ConfirmarAlteracao = { components: { Layout }, setup() { const tipo = params().get('tipo') === 'email' ? 'email' : 'senha'; const token = params().get('token') || ''; const processando = ref(true); const sucesso = ref(false); const mensagem = ref('Validando o link de confirmação…'); onMounted(async () => { try { if (!token) throw new Error('O link está incompleto. Solicite uma nova confirmação pelo seu perfil.'); const response = await fetch('/api/perfil/confirmar-alteracao', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ tipo, token }) }); const result = await response.json(); if (!response.ok) throw new Error(result.error || 'Não foi possível confirmar a alteração.'); sucesso.value = true; mensagem.value = result.message; } catch (error) { mensagem.value = error.message || 'Não foi possível confirmar a alteração.'; } finally { processando.value = false; } }); return { tipo, processando, sucesso, mensagem }; }, template: `<Layout eyebrow="Segurança da conta"><section class="password-reset-success profile-confirmation" aria-live="polite"><div v-if="processando" class="password-loading-spinner profile-confirm-spinner" aria-hidden="true"></div><div v-else class="password-reset-success-icon" :class="{'profile-confirm-error': !sucesso}" aria-hidden="true">{{ sucesso ? '✓' : '!' }}</div><h1>{{ processando ? 'Confirmando alteração…' : sucesso ? (tipo === 'email' ? 'E-mail confirmado.' : 'Senha atualizada.') : 'Não foi possível confirmar.' }}</h1><p>{{ mensagem }}</p><a v-if="!processando" class="react-button" href="login.html">{{ sucesso ? 'Entrar novamente' : 'Voltar ao login' }}</a></section></Layout>` };

const Success = { components: { Layout }, setup() { const seconds = ref(5); const tipo = params().get('tipo'); let timer; onMounted(() => { timer = setInterval(() => seconds.value--, 1000); setTimeout(() => location.href = tipo === 'usuario' ? 'cadastro.html?modo=imovel' : 'index.html', 5000); }); onBeforeUnmount(() => clearInterval(timer)); return { seconds, tipo }; }, template: `<Layout eyebrow="Tudo certo"><div class="react-success"><span>✓</span><template v-if="tipo === 'usuario'"><h1>Cadastro concluído.</h1><p>Sua conta foi criada com sucesso. Agora você já pode cadastrar seu imóvel.</p><div><a class="react-button" href="cadastro.html?modo=imovel">Cadastrar meu imóvel</a><a class="react-button secondary" href="index.html">Fazer isso depois</a></div></template><template v-else><h1>Cadastro concluído.</h1><p>O imóvel foi cadastrado com sucesso.</p><div><a class="react-button" href="cadastro.html?modo=imovel">Cadastrar outro imóvel</a><a class="react-button secondary" href="index.html">Página inicial</a></div></template><small>Redirecionando em {{ Math.max(seconds, 0) }} segundos.</small></div></Layout>` };

const Cadastro = { setup() { const etapa = ref('perfil'); const perfil = ref({ tipo_usuario: '', nome_usuario: '', telefone_usuario: '', email_usuario: '', senha_usuario: '', senha_confirmacao: '', aceite_privacidade: false, aceite_termos: false }); const mostrarConfirmacaoSenha = ref(false); const imovel = ref({ titulo: '', tipo: '', tipos_transacao: [], categoria: '', preco: '', preco_venda: '', preco_aluguel: '', agua_inclusa: false, luz_inclusa: false, internet_inclusa: false, condominio_incluso: false, descricao: '', endereco: '', cep: '', rua: '', numero: '', bairro: '', cidade: '', estado: '', latitude: '', longitude: '', perimetro: null, caracteristicas: {} }); const permitePerimetro = computed(() => ['Terreno', 'Chácara / Sítio'].includes(String(imovel.value.categoria || ''))); const fotos = ref([]); const existentes = ref([]); const historico = ref([]); const historicoAberto = ref(false); const mensagem = ref(''); const localizacaoMensagem = ref(''); const perimetroTexto = ref(''); const mapaEl = ref(null); let mapa; let marcador; let perimetroLayer; let perimetroPreview; let perimetroPontos = []; const desenhandoPerimetro = ref(false); const editId = params().get('id'); const isEdit = params().get('modo') === 'editar' && editId; const adminMode = Boolean(isEdit && params().get('admin') === '1'); const logado = params().get('modo') === 'imovel';
    imovel.value.video_youtube_url = '';
    const senhaForca = computed(() => { const senha = perfil.value.senha_usuario || ''; const criterios = { tamanho: senha.length >= 8, maiuscula: /[A-Z]/.test(senha), minuscula: /[a-z]/.test(senha), numero: /\d/.test(senha) }; const pontos = Object.values(criterios).filter(Boolean).length; return { criterios, pontos, percentual: pontos * 25, rotulo: pontos === 0 ? 'Ainda não informada' : pontos < 3 ? 'Fraca' : pontos < 4 ? 'Média' : 'Forte' }; });
    const senhaConfirmacaoStatus = computed(() => { const senha = perfil.value.senha_usuario || ''; const confirmacao = perfil.value.senha_confirmacao || ''; if (!confirmacao) return ''; return senha === confirmacao ? 'As senhas coincidem.' : 'As senhas não coincidem.'; });
    const formatarTelefone = event => { const digits = event.target.value.replace(/\D/g, '').slice(0, 11); const formatted = digits.length <= 10 ? digits.replace(/(\d{2})(\d{0,4})(\d{0,4})/, '($1) $2-$3').replace(/-$/, '') : digits.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3').replace(/-$/, ''); perfil.value.telefone_usuario = formatted; event.target.value = formatted; };
    const geocodificar = async endereco => { const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(endereco)}.json?access_token=${MAPBOX_TOKEN}&language=pt-BR&country=br&limit=5&types=address,postcode,neighborhood,locality,place`; const data = await fetch(url).then(response => response.json()); return data.features || []; };
    const atualizarEnderecoImovel = () => { imovel.value.endereco = PropertyAddress.display(imovel.value); };
    const formatarEstadoImovel = event => { imovel.value.estado = event.target.value.slice(0, 2).toUpperCase(); event.target.value = imovel.value.estado; atualizarEnderecoImovel(); };
    const posicionarImovelPorEndereco = async () => {
      const endereco = PropertyAddress.query(imovel.value);
      if (!imovel.value.cep || !imovel.value.rua || !imovel.value.numero || !imovel.value.bairro || !imovel.value.cidade || !imovel.value.estado) {
        localizacaoMensagem.value = 'Preencha CEP, rua, número, bairro, cidade e estado antes de localizar o imóvel.';
        return;
      }
      localizacaoMensagem.value = 'Localizando endereço…';
      try {
        if (!mapa && mapaEl.value) iniciarMapa();
        const encontrados = await geocodificar(endereco);
        const ponto = encontrados[0]?.center;
        if (!ponto || !mapa) throw new Error('endereco-nao-encontrado');
        mapa.setView([ponto[1], ponto[0]], 17);
        await marcar(ponto[1], ponto[0], false);
        atualizarEnderecoImovel();
        localizacaoMensagem.value = 'Endereço localizado e marcador criado no mapa.';
      } catch (_) {
        localizacaoMensagem.value = 'Não foi possível localizar esse endereço. Confira os dados ou marque o ponto diretamente no mapa.';
      }
    };
    const escolherPerfil = async tipo => { perfil.value.tipo_usuario = tipo; if (logado || isEdit) return; etapa.value = 'usuario'; };
    const normalizarPerimetro = value => { if (!value) return null; let data = value; if (typeof data === 'string') { try { data = JSON.parse(data); } catch (_) { return null; } } if (data?.type === 'Feature' && data.geometry?.type === 'Polygon') return data; if (data?.type === 'Polygon') return { type: 'Feature', properties: {}, geometry: data }; return null; };
    const preencherImovel = found => { const types = PropertyOffers.normalizeTypes(found.tipos_transacao, found.tipo); imovel.value = { ...imovel.value, titulo: found.titulo, tipo: found.tipo, tipos_transacao: types, categoria: found.categoria, preco_venda: PropertyOffers.format(found.preco_venda ?? (found.tipo === 'Venda' ? found.preco : null)), preco_aluguel: PropertyOffers.format(found.preco_aluguel ?? (found.tipo === 'Aluguel' ? found.preco : null)), agua_inclusa: PropertyOffers.isChecked(found.agua_inclusa), luz_inclusa: PropertyOffers.isChecked(found.luz_inclusa), internet_inclusa: PropertyOffers.isChecked(found.internet_inclusa), condominio_incluso: PropertyOffers.isChecked(found.condominio_incluso), condominio_valor: PropertyOffers.format(found.condominio_valor), descricao: found.descricao, endereco: found.endereco, ...PropertyAddress.fromStored(found), latitude: found.coordenadas.latitude, longitude: found.coordenadas.longitude, perimetro: normalizarPerimetro(found.perimetro), video_youtube_url: YouTubeVideo.watchUrl(found.youtube_video_id), caracteristicas: found.caracteristicas || {} }; existentes.value = found.fotos || []; };
    const carregarConta = async () => { const r = await fetch('/api/minha-conta'); if (!r.ok) return false; const data = await r.json(); perfil.value = { ...perfil.value, ...Object.fromEntries(Object.entries(data.usuario).map(([k, v]) => [`${k}_usuario`, v])) }; perfil.value.nome_usuario = data.usuario.nome; perfil.value.tipo_usuario = data.usuario.tipo_usuario; if (isEdit) { const found = data.imoveis.find(x => x.id === Number(editId)); if (!found) return false; preencherImovel(found); } etapa.value = 'imovel'; return true; };
    const carregarEdicaoAdmin = async () => { const response = await fetch(`/api/admin/imoveis/${editId}`); if (!response.ok) return false; const data = await response.json(); preencherImovel(data); historico.value = data.historico || []; etapa.value = 'imovel'; return true; };
    const formatarLog = item => { const detalhes = typeof item.detalhes === 'string' ? (() => { try { return JSON.parse(item.detalhes); } catch (_) { return {}; } })() : (item.detalhes || {}); return JSON.stringify(detalhes, null, 2); }; const abrirHistorico = () => { historicoAberto.value = true; }; const fecharHistorico = () => { historicoAberto.value = false; };
    const cepImovelConsultando = ref(false); const formatarCepImovel = async event => { const digits = event.target.value.replace(/\D/g, '').slice(0, 8); imovel.value.cep = PropertyAddress.formatCep(digits); event.target.value = imovel.value.cep; localizacaoMensagem.value = ''; if (digits.length !== 8) return; cepImovelConsultando.value = true; try { const resposta = await fetch(`https://viacep.com.br/ws/${digits}/json/`); const endereco = await resposta.json(); if (endereco.erro) throw new Error(); imovel.value.rua = endereco.logradouro || imovel.value.rua; imovel.value.bairro = endereco.bairro || imovel.value.bairro; imovel.value.cidade = endereco.localidade || imovel.value.cidade; imovel.value.estado = endereco.uf || imovel.value.estado; atualizarEnderecoImovel(); } catch (_) { localizacaoMensagem.value = 'Não foi possível consultar este CEP. Você pode preencher o endereço manualmente.'; } finally { cepImovelConsultando.value = false; } };
    const desenharPerimetroCamada = () => { if (perimetroLayer && mapa) mapa.removeLayer(perimetroLayer); perimetroLayer = null; const feature = normalizarPerimetro(imovel.value.perimetro); if (feature && mapa) perimetroLayer = L.geoJSON(feature, { style: { color: '#e5651c', weight: 3, fillColor: '#e5651c', fillOpacity: .18 } }).addTo(mapa); };
    const atualizarPreviewPerimetro = () => { if (perimetroPreview && mapa) mapa.removeLayer(perimetroPreview); perimetroPreview = null; if (perimetroPontos.length < 2 || !mapa) return; perimetroPreview = perimetroPontos.length >= 3 ? L.polygon(perimetroPontos, { color: '#08716d', weight: 3, dashArray: '6 5', fillColor: '#08716d', fillOpacity: .12 }).addTo(mapa) : L.polyline(perimetroPontos, { color: '#08716d', weight: 3, dashArray: '6 5' }).addTo(mapa); };
    const iniciarDesenhoPerimetro = () => { if (!mapa) return; desenhandoPerimetro.value = true; perimetroPontos = []; imovel.value.perimetro = null; desenharPerimetroCamada(); atualizarPreviewPerimetro(); localizacaoMensagem.value = 'Clique nos vértices do imóvel. Use “Finalizar perímetro” quando houver pelo menos 3 pontos.'; };
    const adicionarPontoPerimetro = latlng => { if (!desenhandoPerimetro.value) return false; perimetroPontos.push([latlng.lat, latlng.lng]); atualizarPreviewPerimetro(); return true; };
    const finalizarDesenhoPerimetro = () => {
      if (!desenhandoPerimetro.value || perimetroPontos.length < 3) { localizacaoMensagem.value = 'Marque pelo menos 3 pontos para formar o perímetro.'; return; }
      const first = perimetroPontos[0]; const last = perimetroPontos[perimetroPontos.length - 1];
      const closed = first[0] === last[0] && first[1] === last[1] ? perimetroPontos : [...perimetroPontos, first];
      const coordinates = closed.map(([lat, lng]) => [Number(lng.toFixed(7)), Number(lat.toFixed(7))]);
      imovel.value.perimetro = { type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [coordinates] } };
      desenhandoPerimetro.value = false;
      if (perimetroPreview && mapa) mapa.removeLayer(perimetroPreview);
      perimetroPreview = null; desenharPerimetroCamada();
      localizacaoMensagem.value = 'Perímetro definido. Ele será salvo junto com o imóvel.';
    };
    const cancelarDesenhoPerimetro = () => { desenhandoPerimetro.value = false; perimetroPontos = []; if (perimetroPreview && mapa) mapa.removeLayer(perimetroPreview); perimetroPreview = null; localizacaoMensagem.value = imovel.value.perimetro ? 'Desenho cancelado. O perímetro salvo foi preservado.' : 'Desenho do perímetro cancelado.'; };
    const limparPerimetro = () => { desenhandoPerimetro.value = false; perimetroPontos = []; imovel.value.perimetro = null; if (perimetroPreview && mapa) mapa.removeLayer(perimetroPreview); if (perimetroLayer && mapa) mapa.removeLayer(perimetroLayer); perimetroPreview = null; perimetroLayer = null; localizacaoMensagem.value = 'Perímetro removido. O marcador do imóvel foi preservado.'; };
    const validarPerimetroImportado = feature => { const ring = feature?.geometry?.coordinates?.[0]; if (!feature || !Array.isArray(ring) || ring.length < 4) throw new Error('O perímetro precisa ter pelo menos 3 vértices.'); const first = ring[0]; const last = ring[ring.length - 1]; const closed = Number(first[0]) === Number(last[0]) && Number(first[1]) === Number(last[1]); const normalized = closed ? ring : [...ring, first]; if (normalized.some(point => !Array.isArray(point) || point.length < 2 || !Number.isFinite(Number(point[0])) || !Number.isFinite(Number(point[1])))) throw new Error('As coordenadas do perímetro são inválidas.'); return { type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [normalized.map(point => [Number(point[0]), Number(point[1])])] } }; };
    const importarPerimetroTexto = texto => { let feature; try { feature = normalizarPerimetro(texto); } catch (_) { feature = null; } if (!feature) throw new Error('Informe um GeoJSON válido de um polígono.'); return validarPerimetroImportado(feature); };
    const aplicarPerimetroImportado = () => { try { imovel.value.perimetro = importarPerimetroTexto(perimetroTexto.value); desenharPerimetroCamada(); if (mapa && perimetroLayer) mapa.fitBounds(perimetroLayer.getBounds(), { padding: [24, 24] }); localizacaoMensagem.value = 'Perímetro importado e exibido no mapa. Ele será salvo junto com o imóvel.'; } catch (error) { localizacaoMensagem.value = error.message; } };
    const importarArquivoPerimetro = event => { const file = event.target.files?.[0]; if (!file) return; const reader = new FileReader(); reader.onload = () => { try { const text = String(reader.result || ''); if (file.name.toLowerCase().endsWith('.kml')) { const xml = new DOMParser().parseFromString(text, 'application/xml'); const coordinates = xml.querySelector('Polygon outerBoundaryIs LinearRing coordinates,Polygon coordinates')?.textContent?.trim().split(/\s+/).map(value => value.split(',').slice(0, 2).map(Number)); if (!coordinates?.length) throw new Error('Não foi encontrado um polígono no KML.'); imovel.value.perimetro = validarPerimetroImportado({ type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [coordinates] } }); } else { perimetroTexto.value = text; imovel.value.perimetro = importarPerimetroTexto(text); } desenharPerimetroCamada(); if (mapa && perimetroLayer) mapa.fitBounds(perimetroLayer.getBounds(), { padding: [24, 24] }); localizacaoMensagem.value = 'Perímetro importado e exibido no mapa.'; } catch (error) { localizacaoMensagem.value = error.message || 'Não foi possível importar este arquivo.'; } finally { event.target.value = ''; } }; reader.readAsText(file); };
    const iniciarMapa = () => { if (mapa || !mapaEl.value) return; mapa = L.map(mapaEl.value).setView([Number(imovel.value.latitude) || TATUI[0], Number(imovel.value.longitude) || TATUI[1]], 14); PropertyMapLayers.addControl(mapa, MAPBOX_TOKEN); mapa.on('click', e => { if (!adicionarPontoPerimetro(e.latlng)) marcar(e.latlng.lat, e.latlng.lng, true); }); if (imovel.value.latitude) marcar(imovel.value.latitude, imovel.value.longitude, false); desenharPerimetroCamada(); setTimeout(() => mapa.invalidateSize(), 100); };
const marcar = async (lat, lng, atualizarCampos = true) => { if (!marcador) marcador = L.marker([lat, lng], { draggable: true }).addTo(mapa); else marcador.setLatLng([lat, lng]); marcador.off('dragend').on('dragend', () => { const p = marcador.getLatLng(); marcar(p.lat, p.lng, true); }); imovel.value.latitude = Number(lat).toFixed(6); imovel.value.longitude = Number(lng).toFixed(6); if (!atualizarCampos) return; try { const response = await fetch(`https://api.mapbox.com/geocoding/v5/mapbox.places/${lng},${lat}.json?access_token=${MAPBOX_TOKEN}&language=pt-BR&country=br&limit=1&types=address,postcode,neighborhood,locality,place,region`); const data = await response.json(); const feature = data.features?.[0]; if (feature) { Object.assign(imovel.value, PropertyAddress.fromMapFeature(feature)); atualizarEnderecoImovel(); localizacaoMensagem.value = 'Endereço preenchido a partir da localização selecionada. Confira os campos sem informação.'; } else localizacaoMensagem.value = 'O mapa marcou o ponto, mas não encontrou os dados do endereço. Preencha os campos manualmente.'; } catch (_) { localizacaoMensagem.value = 'O mapa marcou o ponto, mas não foi possível consultar os dados do endereço.'; } };
    const adicionarFotos = files => { const validas = [...files].filter(f => ['image/jpeg', 'image/png', 'image/webp'].includes(f.type) && f.size <= 5 * 1024 * 1024).map(f => Object.assign(f, { previewUrl: URL.createObjectURL(f) })); fotos.value = [...fotos.value, ...validas].slice(0, 10); };
    const removerFotoNova = index => { const foto = fotos.value[index]; if (foto?.previewUrl) URL.revokeObjectURL(foto.previewUrl); fotos.value.splice(index, 1); };
    const salvarPerfil = async event => { event.preventDefault(); if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(perfil.value.senha_usuario) && !logado && !isEdit) return mensagem.value = 'A senha deve ter 8 caracteres, letra maiúscula, minúscula e número.'; if (!logado && !isEdit && perfil.value.senha_usuario !== perfil.value.senha_confirmacao) return mensagem.value = 'As senhas não coincidem. Confira os dois campos.'; if (!logado && !isEdit) { mensagem.value = 'Criando sua conta…'; try { const response = await fetch('/api/usuarios', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(perfil.value) }); const responseText = await response.text(); let result = {}; try { result = responseText.trim() ? JSON.parse(responseText) : {}; } catch (_) { /* Exibe o status HTTP abaixo quando a resposta do proxy não for JSON. */ } if (!response.ok) throw new Error(result.error || `Não foi possível concluir o cadastro (HTTP ${response.status}). Confira se consegue entrar com o e-mail informado antes de tentar novamente.`); if (!result.usuario) throw new Error(`O servidor não confirmou o cadastro (HTTP ${response.status}). Confira se consegue entrar com o e-mail informado antes de tentar novamente.`); location.href = 'perfil.html'; } catch (error) { mensagem.value = error.message || 'Não foi possível confirmar a resposta do servidor. Verifique se consegue entrar antes de repetir o cadastro.'; } return; } etapa.value = 'imovel'; setTimeout(() => iniciarMapa(), 50); };
    const salvar = async event => {
      event.preventDefault();
      if (!YouTubeVideo.isValidInput(imovel.value.video_youtube_url)) return mensagem.value = 'Informe um link válido de vídeo do YouTube ou deixe o campo vazio.';
      if (!imovel.value.latitude || !imovel.value.longitude) return mensagem.value = 'Marque a localização do imóvel no mapa.';
      mensagem.value = 'Salvando…';
      const types = PropertyOffers.normalizeTypes(imovel.value.tipos_transacao);
      const sale = types.includes('Venda') ? PropertyOffers.amount(imovel.value.preco_venda) : null;
      const rent = types.includes('Aluguel') ? PropertyOffers.amount(imovel.value.preco_aluguel) : null;
      if (!types.length || (types.includes('Venda') && !(sale > 0)) || (types.includes('Aluguel') && !(rent > 0))) return mensagem.value = 'Selecione ao menos uma modalidade e informe seu valor.';
      const condoClosed = imovel.value.categoria !== 'Comercial' && Boolean(imovel.value.caracteristicas?.condominio);
      const condoAmount = condoClosed && !imovel.value.condominio_incluso ? PropertyOffers.amount(imovel.value.condominio_valor) : null;
      if (condoClosed && !imovel.value.condominio_incluso && !(condoAmount > 0)) return mensagem.value = 'Informe o valor mensal do condomínio ou marque que ele está incluso.';
      const body = { ...perfil.value, ...imovel.value, titulo: PropertyOffers.displayTitle(imovel.value), tipo: PropertyOffers.primaryType(types), tipos_transacao: JSON.stringify(types), preco_venda: sale ?? '', preco_aluguel: rent ?? '', preco: sale ?? rent ?? 0, agua_inclusa: types.includes('Aluguel') && imovel.value.agua_inclusa, luz_inclusa: types.includes('Aluguel') && imovel.value.luz_inclusa, internet_inclusa: types.includes('Aluguel') && imovel.value.internet_inclusa, condominio_incluso: condoClosed && imovel.value.condominio_incluso, condominio_valor: condoAmount ?? '', endereco: PropertyAddress.display(imovel.value), perimetro: permitePerimetro.value && imovel.value.perimetro ? JSON.stringify(imovel.value.perimetro) : '' };
      const lerResposta = async response => {
        const result = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(result.error || `Falha ao salvar (HTTP ${response.status}).`);
        return result;
      };
      try {
        let response;
        if (isEdit) {
          response = await fetch(`${adminMode ? '/api/admin' : '/api'}/imoveis/${editId}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
          await lerResposta(response);
          if (fotos.value.length) {
            const fd = new FormData();
            fotos.value.forEach(f => fd.append('fotos', f, f.name));
            await lerResposta(await fetch(`${adminMode ? '/api/admin' : '/api'}/imoveis/${editId}/fotos`, { method: 'POST', body: fd }));
          }
          if (adminMode) { const refreshed = await fetch(`/api/admin/imoveis/${editId}`).then(r => r.json()); historico.value = refreshed.historico || []; existentes.value = refreshed.fotos || []; mensagem.value = 'Alterações salvas e registradas no histórico administrativo.'; } else location.href = `imovel.html?id=${editId}`;
        } else {
          const fd = new FormData();
          Object.entries(body).forEach(([k, v]) => fd.append(k, v ?? ''));
          fotos.value.forEach(f => fd.append('fotos', f, f.name));
          response = await fetch('/api/imoveis', { method: 'POST', body: fd });
          const result = await lerResposta(response);
          location.href = `sucesso.html?nome=${encodeURIComponent(perfil.value.nome_usuario)}&id=${result.id}`;
        }
      } catch (error) {
        mensagem.value = error.message || 'Não foi possível salvar. Confira os dados e tente novamente.';
      }
    };
    const excluirFoto = async foto => { const r = await fetch(`${adminMode ? '/api/admin' : '/api'}/imoveis/${editId}/fotos/${foto.id}`, { method: 'DELETE' }); if (r.ok) { existentes.value = existentes.value.filter(x => x.id !== foto.id); if (adminMode) { const refreshed = await fetch(`/api/admin/imoveis/${editId}`); if (refreshed.ok) { const data = await refreshed.json(); historico.value = data.historico || []; existentes.value = data.fotos || []; } } } };
    const limparMarcador = () => { if (marcador && mapa) { mapa.removeLayer(marcador); marcador = null; } };
    const inserirChromeCadastro = () => { if (document.querySelector('.cadastro-site-header')) return; document.body.insertAdjacentHTML('afterbegin', '<header class="react-header cadastro-site-header"><a class="react-brand" href="index.html"><img src="assets/tatui-imoveis-logo.svg" alt="Tatuí Imóveis — O portal de imóveis de Tatuí"></a><nav class="react-nav"><a href="imoveis.html">Imóveis</a><a href="cadastro.html">Anunciar</a><a class="react-action" href="login.html">Área do usuário</a></nav></header>'); document.body.insertAdjacentHTML('beforeend', '<footer class="site-footer"><a class="site-footer-brand" href="index.html"><img src="assets/tatui-imoveis-logo-light.svg" alt="Tatuí Imóveis"><span>O portal de imóveis de Tatuí.</span></a><nav><a href="imoveis.html">Comprar</a><a href="imoveis.html?tipo=Aluguel">Alugar</a><a href="imoveis.html">Imóveis</a><a href="index.html#contato">Contato</a><a href="privacidade.html">Política de Privacidade</a></nav><span class="site-footer-note">Tatuí, a cidade que a gente ama.</span></footer>'); };
    onMounted(async () => { inserirChromeCadastro(); if (adminMode) { const ok = await carregarEdicaoAdmin(); if (!ok) location.href = 'admin'; else setTimeout(() => iniciarMapa(), 100); } else if (logado || isEdit) { etapa.value = 'imovel'; const ok = await carregarConta(); if (!ok && isEdit) location.href = 'login.html'; else setTimeout(() => iniciarMapa(), 100); } });
    return { etapa, perfil, mostrarConfirmacaoSenha, imovel, YouTubeVideo, permitePerimetro, cepImovelConsultando, formatarCepImovel, atualizarEnderecoImovel, formatarEstadoImovel, posicionarImovelPorEndereco, fotos, existentes, historico, historicoAberto, formatarLog, abrirHistorico, fecharHistorico, adminMode, mensagem, localizacaoMensagem, senhaForca, senhaConfirmacaoStatus, mapaEl, escolherPerfil, salvarPerfil, salvar, adicionarFotos, removerFotoNova, excluirFoto, formatarTelefone, limparMarcador, iniciarDesenhoPerimetro, finalizarDesenhoPerimetro, cancelarDesenhoPerimetro, limparPerimetro, desenhandoPerimetro, perimetroTexto, aplicarPerimetroImportado, importarArquivoPerimetro, isEdit };
  }, template: `<main class="form-page vue-cadastro"><section class="form-intro"><p class="eyebrow">{{ isEdit ? 'Editar anúncio' : 'Novo anúncio' }}</p><h1>{{ isEdit ? 'Edite seu imóvel.' : 'Cadastre um imóvel.' }}</h1><p>Preencha as informações para publicar uma nova oportunidade no Tatuí Imóveis.</p></section><section v-if="etapa === 'perfil'" class="user-type-selection"><p class="selection-label">Quem está cadastrando?</p><div class="user-type-grid"><button v-for="tipo in ['Proprietário Direto','Corretor','Imobiliária']" :key="tipo" class="user-type-card" type="button" @click="escolherPerfil(tipo)"><strong>{{ tipo }}</strong><small>{{ tipo === 'Corretor' ? 'Apresente imóveis da sua carteira.' : tipo === 'Imobiliária' ? 'Gerencie seus anúncios profissionais.' : 'Cadastre seu próprio imóvel.' }}</small></button></div><a class="back-link" href="index.html">← Voltar</a></section><form v-else-if="etapa === 'usuario'" class="user-form" @submit="salvarPerfil"><div class="form-section"><div class="section-heading"><span>01</span><h2>Dados do anunciante</h2></div><div class="fields-grid"><label class="field field-wide">Nome completo<input v-model="perfil.nome_usuario" placeholder="Ex.: Maria da Silva" autocomplete="name" required></label><label class="field">Telefone<input v-model="perfil.telefone_usuario" @input="formatarTelefone" inputmode="tel" placeholder="(15) 99999-9999" autocomplete="tel" required></label><label class="field field-wide">E-mail<input type="email" v-model="perfil.email_usuario" placeholder="exemplo@email.com" autocomplete="email" required></label><label class="field field-wide">Senha<input type="password" v-model="perfil.senha_usuario" placeholder="Mínimo de 8 caracteres" minlength="8" autocomplete="new-password" required><div class="password-strength"><div class="password-strength-head"><span>Força da senha</span><strong>{{ senhaForca.rotulo }}</strong></div><div class="password-strength-track"><i :style="{ width: senhaForca.percentual + '%' }" :class="'strength-' + senhaForca.pontos"></i></div><ul><li :class="{ valid: senhaForca.criterios.tamanho }">8 caracteres</li><li :class="{ valid: senhaForca.criterios.maiuscula }">1 letra maiúscula</li><li :class="{ valid: senhaForca.criterios.minuscula }">1 letra minúscula</li><li :class="{ valid: senhaForca.criterios.numero }">1 número</li></ul></div></label><label class="field">CEP<input v-model="perfil.cep_usuario" @input="formatarCep" inputmode="numeric" placeholder="Ex.: 18274-558" autocomplete="postal-code"><small v-if="cepConsultando" class="field-help">Consultando endereço…</small></label><label class="field field-wide">Rua<input v-model="perfil.rua_usuario" placeholder="Ex.: Rua Onze de Agosto" autocomplete="address-line1"></label><label class="field">Número<input v-model="perfil.numero_usuario" placeholder="Ex.: 123" inputmode="numeric" autocomplete="address-line2"></label><label class="field">Bairro<input v-model="perfil.bairro_usuario" placeholder="Ex.: Centro" autocomplete="address-level3"></label><label class="field">Cidade<input v-model="perfil.cidade_usuario" placeholder="Ex.: Tatuí" autocomplete="address-level2"></label><label class="field">Estado<input v-model="perfil.estado_usuario" maxlength="2" placeholder="Ex.: SP" autocomplete="address-level1"></label><label v-if="perfil.tipo_usuario === 'Corretor'" class="field">CRECI<input v-model="perfil.creci_usuario" placeholder="Ex.: 123456-F"></label><label v-if="perfil.tipo_usuario === 'Imobiliária'" class="field">CNPJ<input v-model="perfil.cnpj_usuario" @input="formatarCnpj" inputmode="numeric" placeholder="00.000.000/0000-00"></label></div></div><p class="react-error">{{ mensagem }}</p><button class="react-button form-next-button" type="submit"><span>Continuar para o imóvel</span><strong aria-hidden="true">→</strong></button></form><form v-else class="property-form" @submit="salvar"><div class="form-section"><div class="section-heading"><span>01</span><h2>Informações do imóvel</h2></div><div class="fields-grid"><label class="field field-wide">Título do anúncio<input v-model="imovel.titulo" required></label><label class="field">Tipo de transação<select v-model="imovel.tipo" required><option value="">Selecione</option><option>Venda</option><option>Aluguel</option></select></label><label class="field">Tipo de imóvel<select v-model="imovel.categoria" required><option value="">Selecione</option><option>Casa</option><option>Apartamento</option><option>Terreno</option><option>Chácara / Sítio</option><option>Comercial</option></select></label><label class="field">Preço (R$)<input v-model="imovel.preco" inputmode="decimal" required></label><label class="field field-wide">Descrição<textarea v-model="imovel.descricao" rows="4"></textarea></label></div></div><div class="form-section"><div class="section-heading"><span>02</span><h2>Localização</h2></div><div class="fields-grid"><label class="field field-wide">Endereço ou bairro<input v-model="imovel.endereco" required></label><div class="map-picker-field field-wide"><div class="map-picker-label"><span>Localização no mapa</span><small>Clique para marcar o imóvel</small></div><div ref="mapaEl" id="location-map"></div><p class="coordinates-message">{{ imovel.latitude ? 'Local selecionado: ' + imovel.latitude + ', ' + imovel.longitude : 'Nenhum local selecionado.' }}</p></div></div></div><div class="form-section"><div class="section-heading"><span>03</span><h2>Fotos do imóvel</h2></div><label class="photo-dropzone" @dragover.prevent @drop.prevent="adicionarFotos($event.dataTransfer.files)"><strong>Arraste as fotos para cá</strong><span>ou clique para escolher no computador</span><small>JPG, PNG ou WEBP · até 10 fotos, 5 MB cada</small><input type="file" accept="image/png,image/jpeg,image/webp" multiple hidden @change="adicionarFotos($event.target.files)"></label><div class="photo-preview"><div v-for="foto in existentes" :key="foto.id" class="photo-preview-item"><img :src="foto.url" :alt="foto.nome"><button type="button" @click="excluirFoto(foto)">×</button></div><div v-for="(foto, index) in fotos" :key="foto.name + index" class="photo-preview-item"><img :src="foto.previewUrl" :alt="foto.name"><button type="button" @click="removerFotoNova(index)">×</button></div></div></div><p class="react-error">{{ mensagem }}</p><button class="react-button" type="submit">{{ isEdit ? 'Salvar alterações' : 'Publicar imóvel' }}</button></form></main>` };

Cadastro.template = Cadastro.template.replace('<label class="field field-wide">Título do anúncio<input v-model="imovel.titulo" required></label>', '');
Cadastro.template = Cadastro.template.replace('</p></section><section v-if="etapa === \'perfil\'"', '</p></section><section v-if="etapa === \'imovel\'" class="generated-property-name" aria-live="polite"><span>Nome do anúncio</span><strong>{{ tituloImovel || \'Selecione o tipo e informe o bairro\' }}</strong><small>Este nome é montado automaticamente com o tipo do imóvel e o bairro.</small></section><section v-if="etapa === \'perfil\'"');
Cadastro.template = Cadastro.template.replace('<main class="form-page vue-cadastro"><section class="form-intro">', '<main class="form-page vue-cadastro"><div v-if="adminMode" class="admin-edit-banner" role="status"><div><strong>Acesso administrativo</strong><span>Você está editando este imóvel como administrador.</span></div><button type="button" class="react-button secondary" @click="abrirHistorico">Ver histórico de alterações</button></div><section class="form-intro">');
Cadastro.template = Cadastro.template.replace('</form></main>', '</form><div v-if="adminMode" class="admin-history-modal"><section class="admin-history-card" role="dialog" aria-modal="true" aria-labelledby="admin-history-title"><button type="button" class="modal-close" aria-label="Fechar histórico">×</button><h2 id="admin-history-title">Histórico de alterações</h2><p>Cada registro mostra o estado do imóvel antes e depois da alteração.</p><div v-if="historico.length" class="admin-history-list"><article v-for="item in historico" :key="item.id || item.created_at + item.acao" class="admin-history-item"><header><strong>{{ item.acao.replaceAll("_", " ") }}</strong><time>{{ new Date(item.created_at).toLocaleString("pt-BR") }}</time></header><small v-if="item.administrador">Administrador: {{ item.administrador }}</small><pre>{{ formatarLog(item) }}</pre></article></div><p v-else>Nenhuma alteração registrada.</p></section></div></main>');
const cadastroSetupOriginal = Cadastro.setup;
Cadastro.setup = () => { const state = cadastroSetupOriginal(); state.imovel.value.caracteristicas ||= {}; const opcoesCaracteristicas = computed(() => { const comuns = [{ key: 'area', label: 'Área (m²)', type: 'number', placeholder: 'Ex.: 120' }]; const categorias = { Casa: [...comuns, { key: 'quartos', label: 'Quartos', type: 'number', placeholder: 'Ex.: 3' }, { key: 'banheiros', label: 'Banheiros', type: 'number', placeholder: 'Ex.: 2' }, { key: 'vagas', label: 'Vagas de garagem', type: 'number', placeholder: 'Ex.: 2' }, { key: 'suite', label: 'Suíte', type: 'check' }, { key: 'quintal', label: 'Quintal', type: 'check' }, { key: 'piscina', label: 'Piscina', type: 'check' }, { key: 'churrasqueira', label: 'Churrasqueira', type: 'check' }], Apartamento: [...comuns, { key: 'quartos', label: 'Quartos', type: 'number', placeholder: 'Ex.: 2' }, { key: 'banheiros', label: 'Banheiros', type: 'number', placeholder: 'Ex.: 1' }, { key: 'vagas', label: 'Vagas de garagem', type: 'number', placeholder: 'Ex.: 1' }, { key: 'suite', label: 'Suíte', type: 'check' }, { key: 'sacada', label: 'Sacada', type: 'check' }, { key: 'elevador', label: 'Elevador', type: 'check' }, { key: 'condominio', label: 'Condomínio fechado', type: 'check' }], Terreno: [{ key: 'area', label: 'Área (m²)', type: 'number', placeholder: 'Ex.: 700' }, { key: 'frente', label: 'Frente (m)', type: 'number', placeholder: 'Ex.: 20' }, { key: 'topografia', label: 'Topografia', type: 'select', options: ['Plano', 'Aclive', 'Declive', 'Irregular'] }, { key: 'agua', label: 'Água encanada', type: 'check' }, { key: 'energia', label: 'Energia elétrica', type: 'check' }, { key: 'rua_asfaltada', label: 'Rua asfaltada', type: 'check' }], 'Chácara / Sítio': [...comuns, { key: 'quartos', label: 'Quartos', type: 'number', placeholder: 'Ex.: 3' }, { key: 'banheiros', label: 'Banheiros', type: 'number', placeholder: 'Ex.: 2' }, { key: 'piscina', label: 'Piscina', type: 'check' }, { key: 'area_verde', label: 'Área verde', type: 'check' }, { key: 'nascente', label: 'Nascente ou lago', type: 'check' }, { key: 'energia', label: 'Energia elétrica', type: 'check' }], Comercial: [...comuns, { key: 'banheiros', label: 'Banheiros', type: 'number', placeholder: 'Ex.: 2' }, { key: 'vagas', label: 'Vagas', type: 'number', placeholder: 'Ex.: 3' }, { key: 'salas', label: 'Salas ou ambientes', type: 'number', placeholder: 'Ex.: 4' }, { key: 'acessibilidade', label: 'Acessibilidade', type: 'check' }, { key: 'estacionamento', label: 'Estacionamento', type: 'check' }, { key: 'ar_condicionado', label: 'Ar-condicionado', type: 'check' }] }; return categorias[state.imovel.value.categoria] || comuns; }); const formatarDescricao = command => { document.execCommand(command); }; const sincronizarDescricao = event => { state.imovel.value.descricao = event.target.innerHTML; }; const salvarOriginal = state.salvar; state.salvar = event => { state.imovel.value.caracteristicas = { ...state.imovel.value.caracteristicas }; return salvarOriginal(event); }; return { ...state, opcoesCaracteristicas, formatarDescricao, sincronizarDescricao }; };
Cadastro.template = Cadastro.template.replace('<div class="form-section"><div class="section-heading"><span>03</span><h2>Fotos do imóvel</h2></div>', '<div class="form-section property-features-section"><div class="section-heading"><span>03</span><h2>O que o imóvel possui?</h2></div><p class="features-help">Selecione apenas as características que fazem sentido para este tipo de imóvel.</p><div class="features-grid"><template v-for="opcao in opcoesCaracteristicas" :key="opcao.key"><label v-if="opcao.type !== \'check\'" class="feature-field">{{ opcao.label }}<select v-if="opcao.type === \'select\'" v-model="imovel.caracteristicas[opcao.key]"><option value="">Selecione</option><option v-for="item in opcao.options" :key="item">{{ item }}</option></select><input v-else v-model="imovel.caracteristicas[opcao.key]" :type="opcao.type" :placeholder="opcao.placeholder"></label><label v-else class="feature-check"><input type="checkbox" v-model="imovel.caracteristicas[opcao.key]"><span>{{ opcao.label }}</span></label></template></div></div><div class="form-section"><div class="section-heading"><span>04</span><h2>Fotos do imóvel</h2></div>');
Cadastro.template = Cadastro.template.replace('<label class="field field-wide">Descrição<textarea v-model="imovel.descricao" rows="4"></textarea></label>', '<div class="field field-wide description-editor-field"><span>Descrição</span><div class="description-toolbar" role="toolbar" aria-label="Ferramentas de edição"><button type="button" @mousedown.prevent="formatarDescricao(\'bold\')" title="Negrito"><strong>B</strong></button><button type="button" @mousedown.prevent="formatarDescricao(\'italic\')" title="Itálico"><em>I</em></button><button type="button" @mousedown.prevent="formatarDescricao(\'insertUnorderedList\')" title="Lista">☷</button><button type="button" @mousedown.prevent="formatarDescricao(\'justifyLeft\')" title="Alinhar à esquerda">≡</button><button type="button" @mousedown.prevent="formatarDescricao(\'removeFormat\')" title="Limpar formatação">Tx</button></div><div class="description-editor" contenteditable="true" role="textbox" aria-multiline="true" v-html="imovel.descricao" @input="sincronizarDescricao" data-placeholder="Descreva o imóvel, seus diferenciais e condições..."></div></div>');
Cadastro.template = Cadastro.template.replace('data-placeholder="Descreva o imóvel, seus diferenciais e condições..."></div></div>', 'data-placeholder="Descreva o imóvel, seus diferenciais e condições..."></div><small class="description-editor-help">Ao colar um texto, cada linha será preservada como um tópico. Emojis também são mantidos.</small></div>');
const featureMarker = '<div class="form-section property-features-section">'; const photoMarker = '<div class="form-section"><div class="section-heading"><span>04</span><h2>Fotos do imóvel</h2></div>'; const featureStart = Cadastro.template.indexOf(featureMarker); const photoStart = Cadastro.template.indexOf(photoMarker); if (featureStart >= 0 && photoStart > featureStart) { const featureBlock = Cadastro.template.slice(featureStart, photoStart).replace('<div class="section-heading"><span>03</span><h2>O que o imóvel possui?</h2></div>', '<div class="section-heading"><h2>O que o imóvel possui?</h2></div>'); Cadastro.template = Cadastro.template.slice(0, featureStart) + Cadastro.template.slice(photoStart); const priceMarker = '<label class="field">Preço (R$)'; Cadastro.template = Cadastro.template.replace(priceMarker, featureBlock + priceMarker).replace('<span>04</span><h2>Fotos do imóvel</h2>', '<span>03</span><h2>Fotos do imóvel</h2>'); }
Cadastro.template = Cadastro.template.replace('<div class="section-heading"><span>03</span><h2>Fotos do imóvel</h2></div>', '<div class="section-heading"><span>03</span><h2>Fotos do imóvel</h2></div><div class="property-video-form-section"><h3>Vídeo do imóvel <span>(opcional)</span></h3><p class="field-help">Cole um link de vídeo do YouTube para apresentar o imóvel. O vídeo aparecerá na página de detalhes.</p><label class="field field-wide">Link do YouTube<input v-model="imovel.video_youtube_url" type="url" inputmode="url" maxlength="500" placeholder="https://www.youtube.com/watch?v=..." autocomplete="url"><small v-if="imovel.video_youtube_url && !YouTubeVideo.isValidInput(imovel.video_youtube_url)" class="field-error" role="alert">Informe um link válido de vídeo do YouTube.</small></label></div>');
Cadastro.template = Cadastro.template.replace('<label class="field field-wide">Endereço ou bairro<input v-model="imovel.endereco" required></label>', '<label class="field">CEP<input v-model="imovel.cep" @input="formatarCepImovel" inputmode="numeric" placeholder="Ex.: 18274-558" autocomplete="postal-code" required><small v-if="cepImovelConsultando" class="field-help">Consultando CEP…</small></label><label class="field">Rua<input v-model="imovel.rua" @input="atualizarEnderecoImovel" placeholder="Ex.: Rua Onze de Agosto" autocomplete="address-line1" required></label><label class="field">Número<input v-model="imovel.numero" @input="atualizarEnderecoImovel" placeholder="Ex.: 420" autocomplete="address-line2" required></label><label class="field">Bairro<input v-model="imovel.bairro" @input="atualizarEnderecoImovel" placeholder="Ex.: Centro" autocomplete="address-level3" required></label><label class="field">Cidade<input v-model="imovel.cidade" @input="atualizarEnderecoImovel" placeholder="Ex.: Tatuí" autocomplete="address-level2" required></label><label class="field">Estado<input v-model="imovel.estado" @input="formatarEstadoImovel" maxlength="2" placeholder="Ex.: SP" autocomplete="address-level1" required></label>');
Cadastro.template = Cadastro.template.replace('<div class="map-picker-field field-wide"><div class="map-picker-label"><span>Localização no mapa</span><small>Clique para marcar o imóvel</small></div>', '<div class="map-picker-field field-wide"><div class="map-picker-label"><span>Localização no mapa</span><small>Clique no mapa para preencher o endereço</small></div>');
Cadastro.template = Cadastro.template.replace('<p class="coordinates-message">{{ imovel.latitude ?', '<div class="address-map-actions"><button class="react-button secondary" type="button" @click="posicionarImovelPorEndereco">Localizar e marcar endereço</button><small>Ou clique diretamente no mapa para preencher os dados do endereço.</small></div><p v-if="localizacaoMensagem" class="coordinates-message">{{ localizacaoMensagem }}</p><p class="coordinates-message">{{ imovel.latitude ?');
Cadastro.template = Cadastro.template.replace('Clique no mapa para preencher o endereço', 'Clique no mapa para preencher o endereço · o marcador pode ser arrastado');
Cadastro.template = Cadastro.template.replace('<div class="address-map-actions"><button class="react-button secondary" type="button" @click="posicionarImovelPorEndereco">Localizar e marcar endereço</button>', '<div class="address-map-actions"><button class="react-button secondary" type="button" @click="posicionarImovelPorEndereco" :disabled="cepImovelConsultando">{{ cepImovelConsultando ? \'Consultando CEP…\' : \'Localizar e marcar endereço\' }}</button><button v-if="imovel.latitude" class="map-clear-button" type="button" @click="limparLocalizacao">Remover marcador</button>');
Cadastro.template = Cadastro.template.replace('<p v-if="localizacaoMensagem" class="coordinates-message">{{ localizacaoMensagem }}</p>', '<p v-if="localizacaoMensagem" class="coordinates-message" :class="\'coordinates-message-\' + localizacaoStatus" role="status">{{ localizacaoMensagem }}</p>');
Cadastro.template = Cadastro.template.replace('<small>Ou clique diretamente no mapa para preencher os dados do endereço.</small></div>', '<small>Ou clique diretamente no mapa para preencher os dados do endereço.</small></div><div v-if="permitePerimetro" class="perimeter-panel"><div class="perimeter-panel-heading"><div><strong>Perímetro do imóvel <em>(opcional)</em></strong><small>Disponível para terrenos e chácaras/sítios. Desenhe a área do lote ou importe um arquivo GeoJSON/KML. Você pode seguir sem preencher.</small></div><span v-if="imovel.perimetro" class="perimeter-status">Definido</span></div><div class="perimeter-actions"><button class="react-button secondary" type="button" @click="iniciarDesenhoPerimetro">{{ imovel.perimetro ? \'Redesenhar perímetro\' : \'Desenhar perímetro\' }}</button><button v-if="desenhandoPerimetro" class="react-button secondary" type="button" @click="finalizarDesenhoPerimetro">Finalizar perímetro</button><button v-if="desenhandoPerimetro" class="map-clear-button" type="button" @click="cancelarDesenhoPerimetro">Cancelar</button><button v-if="imovel.perimetro && !desenhandoPerimetro" class="map-clear-button" type="button" @click="limparPerimetro">Remover perímetro</button></div><div class="perimeter-import"><label>Importar arquivo<input type="file" accept=".geojson,.json,.kml,application/geo+json,application/vnd.google-earth.kml+xml" @change="importarArquivoPerimetro"></label><label class="perimeter-textarea-label">Ou cole um GeoJSON<textarea v-model="perimetroTexto" rows="2" placeholder="{ &quot;type&quot;: &quot;Polygon&quot;, &quot;coordinates&quot;: [...] }"></textarea></label><button class="map-clear-button" type="button" @click="aplicarPerimetroImportado">Aplicar coordenadas</button></div></div>');
Cadastro.template = Cadastro.template.replace('<label class="field">Preço (R$)<input v-model="imovel.preco" inputmode="decimal" required>', '<section class="price-fields-section field-wide" v-if="imovel.tipos_transacao.includes(\'Venda\') || imovel.tipos_transacao.includes(\'Aluguel\')"><div class="section-heading"><h2>Valores do imóvel</h2></div><div class="price-fields-grid"><label v-if="imovel.tipos_transacao.includes(\'Venda\')" class="field">Preço de venda (R$)<input :value="imovel.preco_venda" @input="formatarPreco($event, \'preco_venda\')" inputmode="numeric" placeholder="R$ 0,00" autocomplete="off" required></label><label v-if="imovel.tipos_transacao.includes(\'Aluguel\')" class="field">Preço de aluguel (R$)<span class="price-suffix"><input :value="imovel.preco_aluguel" @input="formatarPreco($event, \'preco_aluguel\')" inputmode="numeric" placeholder="R$ 0,00" autocomplete="off" required><b>/mês</b></span></label><fieldset v-if="imovel.tipos_transacao.includes(\'Aluguel\')" class="price-included-options"><legend>Incluso no aluguel</legend><label><input type="checkbox" v-model="imovel.agua_inclusa"> Água</label><label><input type="checkbox" v-model="imovel.luz_inclusa"> Luz</label><label><input type="checkbox" v-model="imovel.internet_inclusa"> Internet</label></fieldset><label v-if="imovel.caracteristicas.condominio" class="condo-included-option"><input type="checkbox" v-model="imovel.condominio_incluso"> Condomínio incluso no valor</label></div></section>');
Cadastro.template = Cadastro.template.replace('<label class="field">Tipo de transação<select v-model="imovel.tipo" required><option value="">Selecione</option><option>Venda</option><option>Aluguel</option></select></label>', `<fieldset class="transaction-field field"><legend>Tipo de transação</legend><div class="transaction-type-choices"><label><input type="checkbox" v-model="imovel.tipos_transacao" value="Venda"> Venda</label><label><input type="checkbox" v-model="imovel.tipos_transacao" value="Aluguel"> Aluguel</label><label><input type="checkbox" v-model="imovel.tipos_transacao" value="Permuta"> Permuta</label></div></fieldset>`);
Cadastro.template = Cadastro.template.replace(`v-if="imovel.tipos_transacao.includes('Venda') || imovel.tipos_transacao.includes('Aluguel')"`, `v-if="imovel.tipos_transacao.includes('Venda') || imovel.tipos_transacao.includes('Aluguel') || imovel.caracteristicas.condominio"`);
Cadastro.template = Cadastro.template.replace('<label v-if="imovel.caracteristicas.condominio" class="condo-included-option"><input type="checkbox" v-model="imovel.condominio_incluso"> Condomínio incluso no valor</label>', '<label v-if="imovel.caracteristicas.condominio" class="condo-included-option"><input type="checkbox" v-model="imovel.condominio_incluso"> Condomínio incluso no valor</label><label v-if="imovel.caracteristicas.condominio && !imovel.condominio_incluso" class="field condo-fee-field">Valor mensal do condomínio (R$)<input :value="imovel.condominio_valor" @input="formatarPreco($event, \'condominio_valor\')" inputmode="numeric" placeholder="R$ 0,00" autocomplete="off" required></label>');
Cadastro.template = Cadastro.template.replace('v-if="opcao.type !== \'check\'"', 'v-if="opcao.type !== \'check\' || opcao.key === \'suite\'"').replace('{{ opcao.label }}<select v-if="opcao.type === \'select\'"', '{{ opcao.key === \'suite\' ? \'Suítes\' : opcao.label }}<select v-if="opcao.type === \'select\'"').replace(':type="opcao.type" :placeholder="opcao.placeholder"', ':type="opcao.key === \'suite\' ? \'number\' : opcao.type" :min="opcao.key === \'suite\' ? 0 : null" :placeholder="opcao.key === \'suite\' ? \'Ex.: 1\' : opcao.placeholder"');
Cadastro.template = Cadastro.template.replace('contenteditable="true" role="textbox" aria-multiline="true" v-html="imovel.descricao"', 'contenteditable="true" role="textbox" aria-multiline="true" ref="descricaoEditor"');
Cadastro.template = Cadastro.template.replace('@input="sincronizarDescricao" data-placeholder=', '@input="sincronizarDescricao" @paste="colarDescricao" data-placeholder=');
Cadastro.template = Cadastro.template.replace(/<label class="field">CEP[\s\S]*?(?=<label v-if="perfil\.tipo_usuario === 'Corretor'")/, '');
const cadastroSetupComCamposOriginal = Cadastro.setup;
Cadastro.setup = () => {
  const state = cadastroSetupComCamposOriginal();
  const moedaBRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  const formatarPreco = (event, campo = 'preco_venda') => {
    const digits = event.target.value.replace(/\D/g, '').slice(0, 14);
    const formatted = digits ? moedaBRL.format(Number(digits) / 100) : '';
    state.imovel.value[campo] = formatted;
    event.target.value = formatted;
  };
  const descricaoEditor = ref(null);
  for (const campo of ['preco_venda', 'preco_aluguel', 'condominio_valor']) watch(() => state.imovel.value[campo], value => {
    if (typeof value === 'number' && Number.isFinite(value)) state.imovel.value[campo] = moedaBRL.format(value);
  }, { immediate: true });
  watch(() => [state.etapa.value, state.imovel.value.titulo], () => {
    const editor = descricaoEditor.value;
    if (!editor || (state.isEdit && !state.imovel.value.titulo)) return;
    editor.innerHTML = state.imovel.value.descricao || '';
  }, { immediate: true });
  const tituloImovel = computed(() => {
    const titulo = PropertyOffers.displayTitle(state.imovel.value);
    return titulo === 'Imóvel' ? '' : titulo;
  });
  return { ...state, formatarPreco, descricaoEditor, tituloImovel };
};
const cadastroSetupComColagemOriginal = Cadastro.setup;
Cadastro.setup = () => {
  const state = cadastroSetupComColagemOriginal();
  const colarDescricao = event => {
    const texto = event.clipboardData?.getData('text/plain');
    if (typeof texto !== 'string') return;
    event.preventDefault();
    document.execCommand('insertHTML', false, PropertyDescription.textoParaHtml(texto));
    state.imovel.value.descricao = event.currentTarget.innerHTML;
  };
  return { ...state, colarDescricao };
};
Cadastro.template = Cadastro.template.replace('<form v-else class="property-form" @submit="salvar">', '<template v-else><div class="cadastro-progress" aria-label="Etapas do cadastro"><div class="cadastro-progress-step is-active"><span>1</span><strong>Informações</strong></div><div class="cadastro-progress-line"></div><div class="cadastro-progress-step is-active"><span>2</span><strong>Localização</strong></div><div class="cadastro-progress-line"></div><div class="cadastro-progress-step"><span>3</span><strong>Fotos</strong></div></div><form class="property-form" @submit="salvar">');
Cadastro.template = Cadastro.template.replace('<span>Continuar para o imóvel</span>', '<span>Finalizar cadastro</span>');
Cadastro.template = Cadastro.template.replace('</button></form></main>` };', '</button></form></template></main>` };');
const passwordEyeIcons = (condition) => `<span v-if="${condition}" class="material-symbol-icon password-eye password-eye-open" aria-hidden="true">visibility</span><span v-else class="material-symbol-icon password-eye password-eye-closed" aria-hidden="true">visibility_off</span>`;
Cadastro.template = Cadastro.template.replace('<input type="password" v-model="perfil.senha_usuario" placeholder="Mínimo de 8 caracteres" minlength="8" autocomplete="new-password" required>', '<div class="password-field"><input :type="mostrarSenha ? \'text\' : \'password\'" v-model="perfil.senha_usuario" placeholder="Ex.: CasaTatuí2026" minlength="8" autocomplete="new-password" required><button type="button" class="password-toggle" @click="mostrarSenha = !mostrarSenha" :aria-label="mostrarSenha ? \'Ocultar senha\' : \'Mostrar senha\'" :title="mostrarSenha ? \'Senha visível — clique para ocultar\' : \'Senha oculta — clique para mostrar\'" :aria-pressed="mostrarSenha"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.3-5 9.5-5 9.5 5 9.5 5-3.3 5-9.5 5-9.5-5-9.5-5Z"></path><circle cx="12" cy="12" r="2.5"></circle></svg></button></div>');
Cadastro.template = Cadastro.template.replace('<label class="field">Preço de venda (R$)<input :value="imovel.preco_venda"', '<label class="field">Preço de venda (R$)<input :value="imovel.preco_venda"');
Cadastro.template = Cadastro.template.replace('<div class="price-fields-grid"><label v-if="imovel.tipos_transacao.includes(\'Venda\')"', '<div class="price-fields-grid"><p class="price-fields-help">Informe os valores em reais. O aluguel é mensal e pode ter itens inclusos.</p><label v-if="imovel.tipos_transacao.includes(\'Venda\')"');
Cadastro.template = Cadastro.template.replace('<small>JPG, PNG ou WEBP · até 10 fotos, 5 MB cada</small>', '<small>JPG, PNG ou WEBP · até 10 fotos, 5 MB cada</small><strong class="photo-count" aria-live="polite">{{ fotos.length + existentes.length }}/10 fotos selecionadas</strong>');
Cadastro.template = Cadastro.template.replace('</div></div><p class="react-error">{{ mensagem }}</p><button class="react-button form-next-button"', '</div></div><label class="privacy-consent"><input v-model="perfil.aceite_privacidade" type="checkbox" required><span>Li e aceito a <a href="privacidade.html" target="_blank" rel="noopener noreferrer">Política de Privacidade</a>.</span></label><label class="privacy-consent"><input v-model="perfil.aceite_termos" type="checkbox" required><span>Li e aceito os <a href="termos-de-uso.html" target="_blank" rel="noopener noreferrer">Termos de Uso</a>.</span></label><p class="react-error">{{ mensagem }}</p><button class="react-button form-next-button"');
Cadastro.template = Cadastro.template.replace(/<label class="field">CEP<input v-model="perfil\.cep_usuario"[\s\S]*?<label v-if="perfil\.tipo_usuario === 'Imobiliária'"[\s\S]*?<\/label>/, '');
Cadastro.template = Cadastro.template.replace('<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.3-5 9.5-5 9.5 5 9.5 5-3.3 5-9.5 5-9.5-5-9.5-5Z"></path><circle cx="12" cy="12" r="2.5"></circle></svg>', passwordEyeIcons('mostrarSenha')).replace('<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.3-5 9.5-5 9.5 5 9.5 5-3.3 5-9.5 5-9.5-5-9.5-5Z"></path><circle cx="12" cy="12" r="2.5"></circle></svg>', passwordEyeIcons('mostrarConfirmacaoSenha'));
const cadastroSetupComUXOriginal = Cadastro.setup;
Cadastro.setup = () => {
  const state = cadastroSetupComUXOriginal();
  const mostrarSenha = ref(false);
  const mostrarConfirmacaoSenha = ref(false);
  return { ...state, mostrarSenha, mostrarConfirmacaoSenha };
};
Detail.template = Detail.template
  .replace('<button class="property-detail-cover" type="button" @click="abrirGaleria(0)"><img :src="item.fotos[0].url" :alt="item.fotos[0].nome || item.categoria"><span>Ver galeria', '<button class="property-detail-cover" type="button" @click="abrirGaleria(0)"><img :src="item.fotos[0].url" :alt="item.fotos[0].nome || item.categoria"><span v-if="item.status && item.status !== \'disponivel\'" class="property-status-watermark" :class="\'property-status-\' + item.status">{{ propertyStatusLabel(item.status) }}</span><span>Ver galeria')
  .replace('<img :src="foto.url" :alt="foto.nome || item.categoria"><span v-if="index === 3', '<img :src="foto.url" :alt="foto.nome || item.categoria"><span v-if="item.status && item.status !== \'disponivel\'" class="property-status-watermark property-status-photo-mini" :class="\'property-status-\' + item.status">{{ propertyStatusLabel(item.status) }}</span><span v-if="index === 3')
  .replace('<img class="lightbox-photo" :src="item.fotos[lightboxIndex].url" :alt="item.fotos[lightboxIndex].nome || item.categoria">', '<img class="lightbox-photo" :src="item.fotos[lightboxIndex].url" :alt="item.fotos[lightboxIndex].nome || item.categoria"><span v-if="item.status && item.status !== \'disponivel\'" class="property-status-watermark" :class="\'property-status-\' + item.status">{{ propertyStatusLabel(item.status) }}</span>');
Detail.template = Detail.template.replace('<button class="react-button" type="button" @click="contact = true">Tenho interesse</button>', '<button v-if="!item.status || item.status === \'disponivel\'" class="react-button" type="button" @click="contact = true">Tenho interesse</button><p v-else class="property-detail-unavailable" role="status">{{ propertyStatusLabel(item.status) }} · este imóvel não está aceitando contatos no momento.</p>');
Cadastro.template = Cadastro.template.replace('Preencha as informações para publicar uma nova oportunidade no Tatuí Imóveis.', 'Preencha as informações para publicar seu imóvel no Tatuí Imóveis. Para publicar uma nova oportunidade no Tatuí Imóveis, acesse Oportunidades.');
Cadastro.template = Cadastro.template.replace('<p class="eyebrow">{{ isEdit ? \'Editar anúncio\' : \'Novo anúncio\' }}</p><h1>{{ isEdit ? \'Edite seu imóvel.\' : \'Cadastre um imóvel.\' }}</h1><p>Preencha as informações para publicar seu imóvel no Tatuí Imóveis. Para publicar uma nova oportunidade no Tatuí Imóveis, acesse Oportunidades.</p>', '<p class="eyebrow">{{ etapa === \'imovel\' ? (isEdit ? \'Editar anúncio\' : \'Novo anúncio\') : \'Criar conta\' }}</p><h1>{{ etapa === \'imovel\' ? (isEdit ? \'Edite seu imóvel.\' : \'Cadastre seu imóvel.\') : etapa === \'perfil\' ? \'Vamos começar pelo seu perfil.\' : \'Crie sua conta.\' }}</h1><p v-if="etapa === \'perfil\'">Escolha como você atua para criarmos seu acesso à plataforma.</p><p v-else-if="etapa === \'usuario\'">Preencha seus dados para criar sua conta e acessar sua área de usuário.</p><p v-else>Informe as características, a localização e as fotos do imóvel que deseja anunciar.</p>');
const cadastroSetupComMapaOriginal = Cadastro.setup;
Cadastro.setup = () => {
  const state = cadastroSetupComMapaOriginal();
  const localizacaoStatus = computed(() => {
    if (state.imovel.value.latitude && state.imovel.value.longitude) return 'confirmada';
    if (state.cepImovelConsultando.value) return 'consultando';
    if (state.imovel.value.cep || state.imovel.value.rua || state.imovel.value.numero || state.imovel.value.bairro) return 'pendente';
    return 'vazia';
  });
  const limparLocalizacao = () => {
    state.limparMarcador();
    state.imovel.value.latitude = '';
    state.imovel.value.longitude = '';
    state.localizacaoMensagem.value = 'Preencha o endereço e clique em “Localizar e marcar endereço”, ou selecione um ponto no mapa.';
  };
  return { ...state, localizacaoStatus, limparLocalizacao };
};
const cadastroSetupComAceiteIntermediacao = Cadastro.setup;
Cadastro.setup = () => {
  const state = cadastroSetupComAceiteIntermediacao();
  const termosProprietario = ref(null);
  const aceiteTermosProprietario = ref(false);
  const mensagemTermosProprietario = ref('');
  const termosCorretorParceiro = ref(null);
  const aceiteTermosCorretorParceiro = ref(false);
  const ehParceiroProfissional = computed(() => ['corretor', 'imobiliaria'].includes(String(state.perfil.value.tipo_usuario || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase()));
  const ehProprietarioDireto = computed(() => !state.adminMode && String(state.perfil.value.tipo_usuario || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase() === 'proprietario direto');
  const mensagemTermosCorretorParceiro = ref('');
  const criandoContaNova = !state.isEdit && params().get('modo') !== 'imovel';
  const precisaAceiteProprietarioCadastro = computed(() => criandoContaNova && ehProprietarioDireto.value);
  const salvarPerfilOriginal = state.salvarPerfil;
  state.salvarPerfil = event => {
    if (precisaAceiteProprietarioCadastro.value) {
      if (!termosProprietario.value) { state.mensagem.value = 'Carregando os termos do proprietário. Aguarde um instante e tente novamente.'; return; }
      if (!aceiteTermosProprietario.value) { state.mensagem.value = 'Leia e aceite a declaração do proprietário para criar a conta.'; return; }
      state.perfil.value.aceite_termos_proprietario = true;
      state.perfil.value.termos_proprietario_versao = termosProprietario.value.versao;
    }
    if (criandoContaNova && ehParceiroProfissional.value) {
      if (!termosCorretorParceiro.value) { state.mensagem.value = 'Carregando os termos da parceria. Aguarde um instante e tente novamente.'; return; }
      if (!aceiteTermosCorretorParceiro.value) { state.mensagem.value = 'Leia e aceite os Termos do Corretor Parceiro para criar uma conta profissional.'; return; }
      state.perfil.value.aceite_termos_corretor_parceiro = true;
      state.perfil.value.termos_corretor_parceiro_versao = termosCorretorParceiro.value.versao;
    }
    mensagemTermosCorretorParceiro.value = '';
    return salvarPerfilOriginal(event);
  };
  const precisaAceiteTermosProprietario = computed(() => ehProprietarioDireto.value && Number(state.imovel.value.termos_proprietario_versao || state.perfil.value.termos_proprietario_versao_usuario || 0) !== Number(termosProprietario.value?.versao || 0));
  const salvarOriginal = state.salvar;
  state.salvar = event => {
    if (precisaAceiteTermosProprietario.value && !termosProprietario.value) {
      mensagemTermosProprietario.value = 'Carregando os termos vigentes. Aguarde um instante e tente novamente.';
      return;
    }
    if (precisaAceiteTermosProprietario.value && !aceiteTermosProprietario.value) {
      mensagemTermosProprietario.value = 'Leia e aceite os Termos de Uso e Intermediação do Proprietário para publicar o imóvel.';
      return;
    }
    mensagemTermosProprietario.value = '';
    if (precisaAceiteTermosProprietario.value) {
      state.imovel.value.aceite_termos_proprietario = true;
      state.imovel.value.termos_proprietario_versao = termosProprietario.value.versao;
    }
    return salvarOriginal(event);
  };
  onMounted(async () => {
    try {
      const response = await fetch('/api/conteudos/termos_proprietario');
      if (!response.ok) throw new Error('Não foi possível carregar os termos vigentes.');
      termosProprietario.value = await response.json();
    } catch (error) { mensagemTermosProprietario.value = error.message; }
    try {
      const response = await fetch('/api/conteudos/termos_corretor_parceiro');
      if (!response.ok) throw new Error('Não foi possível carregar os termos da parceria.');
      termosCorretorParceiro.value = await response.json();
    } catch (error) { mensagemTermosCorretorParceiro.value = error.message; }
  });
  return { ...state, termosProprietario, aceiteTermosProprietario, mensagemTermosProprietario, precisaAceiteTermosProprietario, termosCorretorParceiro, aceiteTermosCorretorParceiro, mensagemTermosCorretorParceiro, ehParceiroProfissional, ehProprietarioDireto, precisaAceiteProprietarioCadastro };
};
Cadastro.template = Cadastro.template.replace('<div class="photo-preview">', '<label v-if="precisaAceiteTermosProprietario" class="owner-terms-consent"><input v-model="aceiteTermosProprietario" type="checkbox" required><span>Declaro que sou responsável pela regularidade da documentação do imóvel, aceito os <a href="termos-proprietario.html" target="_blank" rel="noopener noreferrer">Termos de Uso e Intermediação</a> e concordo com o pagamento de 6% de corretagem sobre o valor total da negociação caso haja conversão da intermediação em negócio.</span></label><p v-if="mensagemTermosProprietario" class="owner-terms-status" role="status">{{ mensagemTermosProprietario }}</p><div class="photo-preview">');
Cadastro.template = Cadastro.template.replace('<label class="privacy-consent"><input v-model="perfil.aceite_termos" type="checkbox" required><span>Li e aceito os <a href="termos-de-uso.html" target="_blank" rel="noopener noreferrer">Termos de Uso</a>.</span></label><p class="react-error">{{ mensagem }}</p>', '<label class="privacy-consent"><input v-model="perfil.aceite_termos" type="checkbox" required><span>Li e aceito os <a href="termos-de-uso.html" target="_blank" rel="noopener noreferrer">Termos de Uso</a>.</span></label><label v-if="ehParceiroProfissional" class="owner-terms-consent partner-terms-consent"><input v-model="aceiteTermosCorretorParceiro" type="checkbox" required><span>Declaro estar ciente e concordar que, nas negociações originadas pelo TATUÍ IMÓVEIS, a corretagem padrão será de 6% sobre o valor total da negociação, sendo, na parceria padrão, 4,15% destinados ao Corretor responsável pelo imóvel e 1,85% destinados à Corretora de Imóveis Drielly Runge – CRECI/SP 273083-F, quando houver sua participação na captação do interessado e/ou intermediação da negociação. <a href="termos-corretor-parceiro.html" target="_blank" rel="noopener noreferrer">Ler os Termos do Corretor Parceiro</a></span></label><p v-if="ehParceiroProfissional && mensagemTermosCorretorParceiro" class="owner-terms-status" role="status">{{ mensagemTermosCorretorParceiro }}</p><p class="react-error">{{ mensagem }}</p>');
Cadastro.template = Cadastro.template.replace('<label v-if="ehParceiroProfissional" class="owner-terms-consent partner-terms-consent">', '<label v-if="precisaAceiteProprietarioCadastro" class="owner-terms-consent"><input v-model="aceiteTermosProprietario" type="checkbox" required><span><strong>Declaro que sou responsável pela regularidade da documentação do imóvel, aceito os <a href="termos-proprietario.html" target="_blank" rel="noopener noreferrer">Termos de Uso e Intermediação</a> e concordo com o pagamento de 6% de corretagem sobre o valor total da negociação caso haja conversão da intermediação em negócio.</strong></span></label><label v-if="ehParceiroProfissional" class="owner-terms-consent partner-terms-consent">');
Cadastro.template = Cadastro.template.replace('<label class="privacy-consent"><input v-model="perfil.aceite_privacidade"', '<div class="registration-consents"><label class="registration-accept-all"><input type="checkbox" :checked="todosAceites" @change="definirTodosAceites($event.target.checked)"><span>Aceitar todos <small>Política de Privacidade e Termos de Uso</small></span></label><label class="privacy-consent"><input v-model="perfil.aceite_privacidade"').replace('<p class="react-error">{{ mensagem }}</p><button class="react-button form-next-button"', '</div><p class="react-error">{{ mensagem }}</p><button class="react-button form-next-button"');
const cadastroSetupComAceitarTodos = Cadastro.setup;
Cadastro.setup = () => {
  const state = cadastroSetupComAceitarTodos();
  const todosAceites = computed(() => Boolean(state.perfil.value.aceite_privacidade && state.perfil.value.aceite_termos));
  const definirTodosAceites = aceito => {
    state.perfil.value.aceite_privacidade = Boolean(aceito);
    state.perfil.value.aceite_termos = Boolean(aceito);
  };
  return { ...state, todosAceites, definirTodosAceites };
};
const appendOriginal = FormData.prototype.append;
FormData.prototype.append = function(name, value, filename) {
  if (name === 'caracteristicas' && value && typeof value === 'object') value = JSON.stringify(value);
  return filename === undefined
    ? appendOriginal.call(this, name, value)
    : appendOriginal.call(this, name, value, filename);
};
const MeusImoveis = { components: { Layout, PropertyCard }, setup() {
  const data = ref(null); const imovelParaExcluir = ref(null); const excluindo = ref(false); const erroExclusao = ref('');
  const tituloExclusao = computed(() => imovelParaExcluir.value ? PropertyOffers.displayTitle(imovelParaExcluir.value) : '');
  const carregar = async () => { const response = await fetch('/api/minha-conta/imoveis'); if (!response.ok) return location.href = 'login.html'; data.value = await response.json(); };
  const prepararExclusao = item => { imovelParaExcluir.value = item; erroExclusao.value = ''; };
  const cancelarExclusao = () => { if (!excluindo.value) imovelParaExcluir.value = null; };
  const excluirImovel = async () => { if (!imovelParaExcluir.value || excluindo.value) return; excluindo.value = true; erroExclusao.value = ''; try { const response = await fetch(`/api/imoveis/${imovelParaExcluir.value.id}`, { method: 'DELETE' }); const result = await response.json(); if (!response.ok) throw new Error(result.error || 'Não foi possível excluir este anúncio.'); const id = imovelParaExcluir.value.id; data.value.imoveis = data.value.imoveis.filter(item => item.id !== id); imovelParaExcluir.value = null; } catch (error) { erroExclusao.value = error.message || 'Não foi possível excluir este anúncio.'; } finally { excluindo.value = false; } };
  const logout = async () => { await fetch('/api/logout', { method: 'POST' }); location.href = 'login.html'; };
  onMounted(carregar); return { data, imovelParaExcluir, tituloExclusao, excluindo, erroExclusao, prepararExclusao, cancelarExclusao, excluirImovel, logout };
}, template: `<Layout eyebrow="Área do anunciante" :usuario="data?.usuario" @logout="logout"><div class="react-account-head"><div><h1>Meus imóveis.</h1><p class="react-lead">Gerencie os anúncios publicados na sua conta.</p></div><a class="react-button" href="cadastro.html?modo=imovel">+ Cadastrar imóvel</a></div><p v-if="!data">Carregando seus imóveis…</p><div v-else-if="!data.imoveis.length" class="listing-empty"><strong>Você ainda não cadastrou imóveis.</strong><br><a class="react-button" href="cadastro.html?modo=imovel">Cadastrar meu primeiro imóvel</a></div><section v-else class="listing-results account-property-results" aria-label="Lista dos seus imóveis"><div class="react-property-grid"><PropertyCard :show-edit="true" v-for="item in data.imoveis" :key="item.id" :item="item" @delete="prepararExclusao"/></div></section><div v-if="imovelParaExcluir" class="react-modal property-delete-modal" @click.self="cancelarExclusao"><section class="react-modal-card property-delete-dialog" role="alertdialog" aria-modal="true" aria-labelledby="property-delete-title" aria-describedby="property-delete-description"><button class="modal-close" type="button" aria-label="Fechar confirmação" :disabled="excluindo" @click="cancelarExclusao">×</button><span class="property-delete-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6"></path></svg></span><p class="eyebrow">Remover anúncio</p><h2 id="property-delete-title">Excluir este imóvel?</h2><p id="property-delete-description">“{{ tituloExclusao }}” será removido da lista pública e da sua conta. Esta ação não pode ser desfeita.</p><p v-if="erroExclusao" class="react-error" role="alert">{{ erroExclusao }}</p><div class="property-delete-actions"><button class="react-button secondary" type="button" :disabled="excluindo" @click="cancelarExclusao">Cancelar</button><button class="property-delete-confirm" type="button" :disabled="excluindo" @click="excluirImovel">{{ excluindo ? 'Excluindo…' : 'Excluir imóvel' }}</button></div></section></div></Layout>` };
MeusImoveis.template = MeusImoveis.template.replace('<div class="react-account-head">', '<div class="owner-properties-notice"><strong>Você está visualizando os imóveis cadastrados por você.</strong><span>Acompanhe os anúncios, consulte os detalhes e edite cada imóvel.</span><small class="owner-property-metrics-caption">Indicadores acumulados: aberturas dos detalhes, ações de compartilhamento (inclui link copiado) e formulários enviados pelo “Tenho interesse”.</small></div><div class="react-account-head">');
MeusImoveis.template = MeusImoveis.template.replace('<PropertyCard v-for="item in data.imoveis"', '<PropertyCard :show-edit="true" v-for="item in data.imoveis"');
Header.template = Header.template.replace('href="perfil.html#seus-imoveis">Meus imóveis', 'href="meus-imoveis.html">Meus imóveis');
Header.template = Header.template.replace('href="cadastro.html">Anunciar</a>', ':href="usuario ? \'cadastro.html?modo=imovel\' : \'login.html?fluxo=anunciar\'">Anunciar</a>');
Home.template = Home.template.replace('href="cadastro.html">Anunciar agora grátis', ':href="usuario ? \'cadastro.html?modo=imovel\' : \'login.html?fluxo=anunciar\'">Anunciar agora grátis');
Listing.template = Listing.template.replace('href="cadastro.html">Anunciar imóvel', ':href="usuario ? \'cadastro.html?modo=imovel\' : \'login.html?fluxo=anunciar\'">Anunciar imóvel');
Login.template = Login.template.replace('<p class="react-lead">Ainda não tem cadastro? <a href="cadastro.html">Cadastre um imóvel</a>.</p>', '<div class="login-register-promo"><p>Ainda não tem cadastro?</p><a class="login-register-cta" href="cadastro.html?novo=conta&amp;fluxo=anunciar"><span>Criar conta para anunciar</span><span class="login-register-cta-arrow" aria-hidden="true">→</span></a><small>Crie seu acesso grátis e anuncie em poucos passos.</small></div>');
Login.template = Login.template.replace('<p v-if="message" class="react-error">{{ message }}</p><button class="react-button">Entrar</button>', '<p class="login-forgot-password"><a href="recuperar-senha.html">Esqueci minha senha</a></p><p v-if="message" class="react-error">{{ message }}</p><button class="react-button">Entrar</button>');
Login.template = Login.template.replace('<label>Senha<input type="password" v-model="senha" required></label>', '<label>Senha<div class="password-field"><input :type="mostrarSenha ? \'text\' : \'password\'" v-model="senha" autocomplete="current-password" required><button type="button" class="password-toggle" @click="mostrarSenha = !mostrarSenha" :aria-label="mostrarSenha ? \'Ocultar senha\' : \'Mostrar senha\'" :aria-pressed="mostrarSenha"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.3-5 9.5-5 9.5 5 9.5 5-3.3 5-9.5 5-9.5-5-9.5-5Z"></path><circle cx="12" cy="12" r="2.5"></circle></svg></button></div></label>').replace('<button class="react-button">Entrar</button>', '<button class="react-button" :disabled="submetendo">{{ submetendo ? \'Entrando…\' : \'Entrar\' }}</button>');
Login.template = Login.template.replace('<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.3-5 9.5-5 9.5 5 9.5 5-3.3 5-9.5 5-9.5-5-9.5-5Z"></path><circle cx="12" cy="12" r="2.5"></circle></svg>', passwordEyeIcons('mostrarSenha'));
const loginSetupOriginal = Login.setup;
Login.setup = () => {
  const state = loginSetupOriginal();
  const fluxoAnuncio = params().get('fluxo') === 'anunciar';
  const mostrarSenha = ref(false);
  const submetendo = ref(false);
  const entrar = async () => {
    if (submetendo.value) return;
    submetendo.value = true;
    state.message.value = 'Entrando…';
    try {
      const response = await fetch('/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: state.email.value, senha: state.senha.value }) });
      const result = await response.json();
      if (!response.ok) { state.message.value = result.error || 'Não foi possível entrar.'; return; }
      const destino = params().get('redirect'); location.href = destino || (fluxoAnuncio ? 'cadastro.html?modo=imovel' : 'meus-imoveis.html');
    } catch (_) { state.message.value = 'Não foi possível conectar. Tente novamente.'; } finally { submetendo.value = false; }
  };
  onMounted(async () => {
    if (!fluxoAnuncio) return;
    try {
      const response = await fetch('/api/minha-conta');
      if (response.ok) location.replace('cadastro.html?modo=imovel');
    } catch (_) {}
  });
  return { ...state, submit: entrar, mostrarSenha, submetendo };
};
const cadastroSetupAntesDoGate = Cadastro.setup;
Cadastro.setup = () => {
  const state = cadastroSetupAntesDoGate();
  onMounted(() => {
    const linkAnunciar = document.querySelector('.cadastro-site-header .react-nav a[href="cadastro.html"]');
    if (linkAnunciar) linkAnunciar.href = 'login.html?fluxo=anunciar';
  });
  if (params().get('modo') === 'imovel') onMounted(async () => {
    try {
      const response = await fetch('/api/minha-conta');
      if (!response.ok) location.replace('login.html?fluxo=anunciar');
    } catch (_) { location.replace('login.html?fluxo=anunciar'); }
  });
  if (state.isEdit) onMounted(async () => {
    try {
      const response = await fetch('/api/minha-conta');
      if (!response.ok) return;
      const account = await response.json();
      const property = account.imoveis.find(item => item.id === Number(params().get('id')));
      if (property) {
        state.imovel.value.numero = property.numero || '';
        state.imovel.value.condominio_valor = PropertyOffers.format(property.condominio_valor);
      }
    } catch (_) {}
  });
  return state;
};
const cadastroSetupSuiteBase = Cadastro.setup;
Cadastro.setup = () => {
  const state = cadastroSetupSuiteBase();
  const subetapa = ref(1);
  const direcao = ref('avancar');
  const etapaMensagem = ref('');
  const campoEtapa = ref('');
  const validarEtapa = etapa => {
    etapaMensagem.value = '';
    campoEtapa.value = '';
    if (etapa === 1) {
      const types = PropertyOffers.normalizeTypes(state.imovel.value.tipos_transacao, state.imovel.value.tipo);
      if (!types.length) {
        campoEtapa.value = 'tipos_transacao';
        etapaMensagem.value = 'Selecione ao menos uma modalidade: Venda, Aluguel ou Permuta.';
        return false;
      }
      if (!String(state.imovel.value.categoria || '').trim()) {
        campoEtapa.value = 'categoria';
        etapaMensagem.value = 'Selecione o tipo de imóvel para continuar.';
        return false;
      }
      if (types.includes('Venda') && !(PropertyOffers.amount(state.imovel.value.preco_venda) > 0)) {
        campoEtapa.value = 'preco_venda';
        etapaMensagem.value = 'Informe um preço de venda maior que zero.';
        return false;
      }
      if (types.includes('Aluguel') && !(PropertyOffers.amount(state.imovel.value.preco_aluguel) > 0)) {
        campoEtapa.value = 'preco_aluguel';
        etapaMensagem.value = 'Informe um preço de aluguel maior que zero.';
        return false;
      }
      const condoClosed = state.imovel.value.categoria !== 'Comercial' && Boolean(state.imovel.value.caracteristicas?.condominio);
      if (condoClosed && !state.imovel.value.condominio_incluso && !(PropertyOffers.amount(state.imovel.value.condominio_valor) > 0)) {
        campoEtapa.value = 'condominio_valor';
        etapaMensagem.value = 'Informe o valor mensal do condomínio ou marque que ele está incluso.';
        return false;
      }
      return true;
    }
    if (etapa === 2) {
      const obrigatorios = [['cep', 'CEP'], ['rua', 'Rua'], ['numero', 'Número'], ['bairro', 'Bairro'], ['cidade', 'Cidade'], ['estado', 'Estado']];
      const faltante = obrigatorios.find(([campo]) => !String(state.imovel.value[campo] || '').trim());
      if (faltante) {
        campoEtapa.value = faltante[0];
        etapaMensagem.value = `Preencha o campo ${faltante[1]} para continuar.`;
        return false;
      }
      if (!String(state.imovel.value.latitude || '').trim() || !String(state.imovel.value.longitude || '').trim()) {
        campoEtapa.value = 'mapa';
        etapaMensagem.value = 'Localize o endereço no mapa ou clique no mapa para criar o marcador.';
        return false;
      }
      return true;
    }
    return true;
  };
  const avancarEtapa = () => {
    if (subetapa.value >= 3 || !validarEtapa(subetapa.value)) return;
    direcao.value = 'avancar';
    subetapa.value += 1;
    if (subetapa.value === 2) setTimeout(() => window.dispatchEvent(new Event('resize')), 60);
  };
  const voltarEtapa = () => { if (subetapa.value > 1) { etapaMensagem.value = ''; campoEtapa.value = ''; direcao.value = 'voltar'; subetapa.value -= 1; } };
  const salvarValidado = event => {
    if (!validarEtapa(1)) { direcao.value = 'voltar'; subetapa.value = 1; return; }
    if (!validarEtapa(2)) { direcao.value = 'avancar'; subetapa.value = 2; setTimeout(() => window.dispatchEvent(new Event('resize')), 60); return; }
    return state.salvar(event);
  };
  state.imovel.value.condominio_valor ??= '';
  const opcoesBase = state.opcoesCaracteristicas;
  const opcoesCaracteristicas = computed(() => { const options = opcoesBase.value.flatMap(option => option.key === 'area' ? [{ key: 'area_total', label: 'Área total (m²)', type: 'number', placeholder: 'Ex.: 300' }, { key: 'area_construida', label: 'Área construída (m²)', type: 'number', placeholder: 'Ex.: 120' }] : [option]); return PropertyCharacteristics.withCondoOption(state.imovel.value.categoria, options); });
  watch(() => state.imovel.value.categoria, category => {
    if (category === 'Comercial') {
      delete state.imovel.value.caracteristicas.condominio;
      state.imovel.value.condominio_incluso = false;
      state.imovel.value.condominio_valor = '';
    }
  });
  watch(() => state.imovel.value.caracteristicas?.suite, value => {
    if (value === true) state.imovel.value.caracteristicas.suite = 1;
    else if (value === false) delete state.imovel.value.caracteristicas.suite;
  }, { immediate: true });
  if (state.adminMode) onMounted(() => { const open = document.querySelector('.admin-edit-banner button'); const modal = document.querySelector('.admin-history-modal'); const close = modal?.querySelector('.modal-close'); if (open && modal) open.addEventListener('click', () => modal.classList.add('is-open')); if (close && modal) close.addEventListener('click', () => modal.classList.remove('is-open')); if (modal) modal.addEventListener('click', event => { if (event.target === modal) modal.classList.remove('is-open'); }); });
  return { ...state, opcoesCaracteristicas, subetapa, direcao, etapaMensagem, campoEtapa, validarEtapa, avancarEtapa, voltarEtapa, salvar: salvarValidado };
};
Cadastro.template = Cadastro.template.replace('<div class="cadastro-progress-step is-active"><span>1</span>', '<div class="cadastro-progress-step" :class="{ \'is-active\': subetapa >= 1, \'is-current\': subetapa === 1 }"><span>1</span>');
Cadastro.template = Cadastro.template.replace('<div class="cadastro-progress-step is-active"><span>2</span>', '<div class="cadastro-progress-step" :class="{ \'is-active\': subetapa >= 2, \'is-current\': subetapa === 2 }"><span>2</span>');
Cadastro.template = Cadastro.template.replace('<div class="cadastro-progress-step"><span>3</span>', '<div class="cadastro-progress-step" :class="{ \'is-active\': subetapa >= 3, \'is-current\': subetapa === 3 }"><span>3</span>');
Cadastro.template = Cadastro.template.replace('<div class="form-section"><div class="section-heading"><span>01</span><h2>Informações do imóvel</h2></div>', '<section v-show="subetapa === 1" class="cadastro-step-panel" :class="direcao === \'avancar\' ? \'cadastro-step-enter-forward\' : \'cadastro-step-enter-backward\'"><div class="form-section"><div class="section-heading"><span>01</span><h2>Informações do imóvel</h2></div>');
Cadastro.template = Cadastro.template.replace('</div></div><div class="form-section"><div class="section-heading"><span>02</span><h2>Localização</h2></div>', '</div></div></section><div v-show="subetapa === 1" class="cadastro-step-navigation"><button class="react-button" type="button" @click="avancarEtapa">Continuar para localização <span aria-hidden="true">→</span></button></div><section v-show="subetapa === 2" class="cadastro-step-panel" :class="direcao === \'avancar\' ? \'cadastro-step-enter-forward\' : \'cadastro-step-enter-backward\'"><div class="form-section"><div class="section-heading"><span>02</span><h2>Localização</h2></div>');
Cadastro.template = Cadastro.template.replace('</div></div><div class="form-section"><div class="section-heading"><span>03</span><h2>Fotos do imóvel</h2></div>', '</div></div></section><div v-show="subetapa === 2" class="cadastro-step-navigation"><button class="react-button secondary" type="button" @click="voltarEtapa">← Informações</button><button class="react-button" type="button" @click="avancarEtapa">Continuar para fotos <span aria-hidden="true">→</span></button></div><section v-show="subetapa === 3" class="cadastro-step-panel" :class="direcao === \'avancar\' ? \'cadastro-step-enter-forward\' : \'cadastro-step-enter-backward\'"><div class="form-section"><div class="section-heading"><span>03</span><h2>Fotos do imóvel</h2></div>');
Cadastro.template = Cadastro.template.replace('</div></div><p class="react-error">{{ mensagem }}</p><button class="react-button" type="submit">{{ isEdit ? \'Salvar alterações\' : \'Publicar imóvel\' }}</button></form>', '</div></div></section><div v-show="subetapa === 3" class="cadastro-step-navigation cadastro-step-navigation-final"><button class="react-button secondary" type="button" @click="voltarEtapa">← Localização</button><div><p class="react-error">{{ mensagem }}</p><button class="react-button" type="submit">{{ isEdit ? \'Salvar alterações\' : \'Publicar imóvel\' }}</button></div></div></form>');
Cadastro.template = Cadastro.template.replace('<div v-show="subetapa === 1" class="cadastro-step-navigation"><button', '<div v-show="subetapa === 1" class="cadastro-step-navigation"><p v-if="etapaMensagem" class="step-validation-message" role="alert">{{ etapaMensagem }}</p><button');
Cadastro.template = Cadastro.template.replace('<div v-show="subetapa === 2" class="cadastro-step-navigation"><button', '<div v-show="subetapa === 2" class="cadastro-step-navigation"><p v-if="etapaMensagem" class="step-validation-message" role="alert">{{ etapaMensagem }}</p><button');
Cadastro.template = Cadastro.template.replace('<form class="property-form" @submit="salvar">', '<form class="property-form" @submit="salvar" novalidate>');
const RecuperarSenha = { components: { Layout }, setup() { const token = ref(params().get('token') || ''); const email = ref(''); const senha = ref(''); const confirmacao = ref(''); const mensagem = ref(''); const sucesso = ref(false); const enviando = ref(false); const redirecionando = ref(false); const mostrarSenha = ref(false); const mostrarConfirmacao = ref(false); let redirectTimer; const senhaForca = computed(() => { const valor = senha.value || ''; const criterios = { tamanho: valor.length >= 8, maiuscula: /[A-Z]/.test(valor), minuscula: /[a-z]/.test(valor), numero: /\d/.test(valor) }; const pontos = Object.values(criterios).filter(Boolean).length; return { criterios, pontos, percentual: pontos * 25, rotulo: pontos === 0 ? 'Ainda não informada' : pontos < 3 ? 'Fraca' : pontos < 4 ? 'Média' : 'Forte' }; }); const senhasCoincidem = computed(() => Boolean(confirmacao.value) && senha.value === confirmacao.value); const solicitar = async () => { if (enviando.value) return; enviando.value = true; mensagem.value = ''; try { const response = await fetch('/api/recuperar-senha', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: email.value }) }); const result = await response.json(); mensagem.value = result.message || 'Se o e-mail estiver cadastrado, enviaremos um link para recuperação de senha.'; sucesso.value = response.ok; } catch (_) { mensagem.value = 'Não foi possível concluir a solicitação. Tente novamente.'; } finally { enviando.value = false; } }; const redefinir = async () => { if (senhaForca.value.pontos < 4 || !senhasCoincidem.value) { mensagem.value = senhaForca.value.pontos < 4 ? 'A senha deve ter 8 caracteres, letra maiúscula, minúscula e número.' : 'As senhas não coincidem. Confira os dois campos.'; return; } enviando.value = true; mensagem.value = ''; try { const response = await fetch('/api/redefinir-senha', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token: token.value, senha: senha.value, senha_confirmacao: confirmacao.value }) }); const result = await response.json(); mensagem.value = result.message || result.error; sucesso.value = response.ok; if (response.ok) { redirecionando.value = true; redirectTimer = setTimeout(() => location.replace('meus-imoveis.html'), 3000); } } catch (_) { mensagem.value = 'Não foi possível alterar a senha. Tente novamente.'; } finally { enviando.value = false; } }; onBeforeUnmount(() => clearTimeout(redirectTimer)); return { token, email, senha, confirmacao, mensagem, sucesso, enviando, redirecionando, mostrarSenha, mostrarConfirmacao, senhaForca, senhasCoincidem, solicitar, redefinir }; }, template: `<Layout eyebrow="Segurança da conta"><template v-if="!token"><h1>Recupere sua senha.</h1><p class="react-lead">Informe o e-mail cadastrado e enviaremos um link para criar uma nova senha.</p><form class="react-form" @submit.prevent="solicitar"><label>E-mail<input type="email" v-model="email" autocomplete="email" required></label><p v-if="mensagem" :class="sucesso ? 'react-success-message' : 'react-error'">{{ mensagem }}</p><button class="react-button" :disabled="enviando">{{ enviando ? 'Enviando…' : 'Enviar link de recuperação' }}</button></form></template><template v-else-if="!sucesso"><h1>Crie uma nova senha.</h1><p class="react-lead">Use uma senha com pelo menos 8 caracteres, uma letra maiúscula, uma minúscula e um número.</p><form class="react-form" @submit.prevent="redefinir"><label>Nova senha<div class="password-field"><input :type="mostrarSenha ? 'text' : 'password'" v-model="senha" autocomplete="new-password" required><button type="button" class="password-toggle" :class="{ 'is-visible': mostrarSenha }" @click="mostrarSenha = !mostrarSenha" :aria-label="mostrarSenha ? 'Ocultar senha' : 'Mostrar senha'" :title="mostrarSenha ? 'Senha visível — clique para ocultar' : 'Senha oculta — clique para mostrar'" :aria-pressed="mostrarSenha">${passwordEyeIcons('mostrarSenha')}</button></div><div class="password-strength"><div class="password-strength-head"><span>Força da senha</span><strong>{{ senhaForca.rotulo }}</strong></div><div class="password-strength-track"><i :style="{ width: senhaForca.percentual + '%' }" :class="'strength-' + senhaForca.pontos"></i></div><ul><li :class="{ valid: senhaForca.criterios.tamanho }">8 caracteres</li><li :class="{ valid: senhaForca.criterios.maiuscula }">1 letra maiúscula</li><li :class="{ valid: senhaForca.criterios.minuscula }">1 letra minúscula</li><li :class="{ valid: senhaForca.criterios.numero }">1 número</li></ul></div></label><label>Confirme a nova senha<div class="password-field"><input :type="mostrarConfirmacao ? 'text' : 'password'" v-model="confirmacao" autocomplete="new-password" required><button type="button" class="password-toggle" :class="{ 'is-visible': mostrarConfirmacao }" @click="mostrarConfirmacao = !mostrarConfirmacao" :aria-label="mostrarConfirmacao ? 'Ocultar confirmação de senha' : 'Mostrar confirmação de senha'" :title="mostrarConfirmacao ? 'Confirmação visível — clique para ocultar' : 'Confirmação oculta — clique para mostrar'" :aria-pressed="mostrarConfirmacao">${passwordEyeIcons('mostrarConfirmacao')}</button></div><small v-if="confirmacao" class="password-match" :class="{ matching: senhasCoincidem }">{{ senhasCoincidem ? 'As senhas coincidem.' : 'As senhas não coincidem.' }}</small></label><p v-if="mensagem" class="react-error">{{ mensagem }}</p><button class="react-button" :disabled="enviando || senhaForca.pontos < 4 || !senhasCoincidem">{{ enviando ? 'Salvando…' : 'Alterar senha' }}</button></form></template><section v-else class="password-reset-success" aria-live="polite"><div class="password-reset-success-icon" aria-hidden="true">✓</div><h1>Senha alterada com sucesso.</h1><p><span>Você já pode entrar com a nova senha.</span></p><button class="react-button password-redirect-button" type="button" disabled><span class="password-loading-spinner" aria-hidden="true"></span>Redirecionando para Meus imóveis</button><small>Você será direcionado automaticamente em 3 segundos.</small></section><p v-if="!redirecionando" class="react-lead"><a href="login.html">Voltar para o login</a></p></Layout>` };
 const path = location.pathname === '/' ? '/index.html' : location.pathname.endsWith('.html') ? location.pathname : `${location.pathname}.html`; const Page = path.endsWith('meus-imoveis.html') ? MeusImoveis : path.endsWith('imoveis.html') ? Listing : path.endsWith('imovel.html') ? Detail : path.endsWith('login.html') ? Login : path.endsWith('recuperar-senha.html') ? RecuperarSenha : path.endsWith('confirmar-alteracao.html') ? ConfirmarAlteracao : path.endsWith('perfil.html') ? Profile : path.endsWith('sucesso.html') ? Success : path.endsWith('cadastro.html') ? Cadastro : Home;
if (!Cadastro.template.includes('registration-password-confirmation')) {
  const confirmationField = '<label class="field field-wide registration-password-confirmation">Confirme sua senha<div class="password-field"><input :type="mostrarConfirmacaoSenha ? \'text\' : \'password\'" v-model="perfil.senha_confirmacao" placeholder="Digite a senha novamente" autocomplete="new-password" required><button type="button" class="password-toggle" @click="mostrarConfirmacaoSenha = !mostrarConfirmacaoSenha" :aria-label="mostrarConfirmacaoSenha ? \'Ocultar confirmação de senha\' : \'Mostrar confirmação de senha\'" :title="mostrarConfirmacaoSenha ? \'Confirmação visível — clique para ocultar\' : \'Confirmação oculta — clique para mostrar\'" :aria-pressed="mostrarConfirmacaoSenha">' + passwordEyeIcons('mostrarConfirmacaoSenha') + '</button></div><small v-if="senhaConfirmacaoStatus" class="password-match" :class="{ matching: senhaConfirmacaoStatus === \'As senhas coincidem.\' }">{{ senhaConfirmacaoStatus }}</small></label>';
  const confirmationInsertionPoint = '<div class="registration-consents">';
  if (Cadastro.template.includes(confirmationInsertionPoint)) {
    Cadastro.template = Cadastro.template.replace(confirmationInsertionPoint, confirmationField + confirmationInsertionPoint);
  }
}
function materializeVueIcons(template) {
  const symbols = { 'password-eye-open': 'visibility', 'password-eye-closed': 'visibility_off', 'property-share-icon': 'share', 'property-delete-icon': 'delete', 'listing-search-icon': 'search', 'listing-photo-prev': 'arrow_back', 'listing-photo-next': 'arrow_forward' };
  let result = template.replace(/<svg\b([^>]*)>[\s\S]*?<\/svg>/g, (svg, attributes, offset, source) => {
    if (/listing-whatsapp-icon/.test(attributes) || source.slice(Math.max(0, offset - 600), offset).includes('advertiser-help-contact')) return svg;
    const className = attributes.match(/\bclass="([^"]*)"/)?.[1] || '';
    const nearby = `${source.slice(Math.max(0, offset - 180), offset)} ${source.slice(offset + svg.length, offset + svg.length + 260)}`;
    const icon = symbols[className.split(/\s+/).find(name => symbols[name])] ||
      (/Meu perfil/i.test(nearby) ? 'person' : /Meus imóveis/i.test(nearby) ? 'home_work' : /Sair|Encerrar sessão/i.test(nearby) ? 'logout' :
      /compartilh/i.test(nearby) ? 'share' : /excluir|remover/i.test(nearby) ? 'delete' : /lightbox-prev|anterior|previous|voltar/i.test(`${className} ${nearby}`) ? 'arrow_back' :
        /lightbox-next|próxim|seguinte|next/i.test(`${className} ${nearby}`) ? 'arrow_forward' : /fechar|modal-close/i.test(`${className} ${nearby}`) ? 'close' :
          /perto de mim|minha localização/i.test(nearby) ? 'my_location' : /localiza|endereço|bairro|cidade/i.test(nearby) ? 'location_on' : /buscar|pesquisar|filtro/i.test(nearby) ? 'search' :
            /senha|password/i.test(nearby) ? 'visibility' : /camada/i.test(nearby) ? 'layers' : 'auto_awesome');
    const classValue = `material-symbol-icon ${className.split(/\s+/).filter(value => value && value !== 'phosphor-icon').join(' ')}`.trim();
    const preserved = [...attributes.matchAll(/\s((?:v-[\w-]+|:[\w-]+|@[\w.-]+|aria-(?!hidden)[\w-]+|title|role)(?:=(?:"([^"]*)"|'([^']*)'))?)/g)].map(match => ` ${match[1]}`).join('');
    return `<span class="${classValue}"${preserved} aria-hidden="true">${icon}</span>`;
  });
  const glyphs = { '←': 'arrow_back', '→': 'arrow_forward', '‹': 'arrow_back', '›': 'arrow_forward', '×': 'close', '✓': 'check', '⌂': 'home', '⌖': 'location_on', '⌕': 'search', '↔': 'swap_horiz' };
  return result.replace(/>(←|→|‹|›|×|✓|⌂|⌖|⌕|↔)</g, (_, glyph) => `><span class="material-symbol-icon" aria-hidden="true">${glyphs[glyph]}</span><`);
}
const transformedComponents = new Set();
function transformVueComponent(component) {
  if (!component || typeof component !== 'object' || transformedComponents.has(component)) return;
  transformedComponents.add(component);
  if (typeof component.template === 'string') component.template = materializeVueIcons(component.template);
  Object.values(component.components || {}).forEach(transformVueComponent);
}
transformVueComponent(Page);
 const app = createApp(Page);
app.config.errorHandler = (error, instance, info) => {
  console.error(`Falha ao renderizar a aplicação (${info}).`, error);
  const root = document.querySelector('#app');
  if (root) root.innerHTML = '<main class="react-page property-detail-not-found" role="alert"><h1>Não foi possível exibir esta página.</h1><p>Ocorreu um erro ao montar a tela. Atualize a página ou volte à lista de imóveis.</p><a href="imoveis.html">Voltar para a lista</a></main>';
};
app.mount('#app');
if (!document.querySelector('.advertiser-help-contact') && !location.pathname.startsWith('/admin')) {
  const advertiserHelp = document.createElement('a');
  advertiserHelp.className = 'advertiser-help-contact';
  advertiserHelp.href = 'https://wa.me/5515998134885?text=Ol%C3%A1%21%20Sou%20anunciante%20no%20Tatu%C3%AD%20Im%C3%B3veis%20e%20estou%20com%20uma%20d%C3%BAvida.%20Pode%20me%20ajudar%3F';
  advertiserHelp.target = '_blank';
  advertiserHelp.rel = 'noopener noreferrer';
  advertiserHelp.setAttribute('aria-label', 'Dúvidas para anunciar? Fale com a equipe pelo WhatsApp');
  advertiserHelp.innerHTML = '<svg class="listing-whatsapp-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.29.173-1.414-.074-.123-.272-.198-.57-.347M12.051 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.99 2.898a9.825 9.825 0 0 1 2.894 6.993c-.002 5.45-4.437 9.885-9.889 9.885m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.334.157 11.89c0 2.096.547 4.142 1.588 5.946L.057 24l6.304-1.654a11.88 11.88 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.334 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg><span><strong>Precisa de ajuda?</strong><small>Fale com a gente</small></span>';
  document.body.append(advertiserHelp);
}
if (location.search.includes('admin=1')) setTimeout(() => document.addEventListener('click', event => { if (event.target.closest('.admin-edit-banner button')) document.querySelector('.admin-history-modal')?.classList.add('is-open'); if (event.target.closest('.admin-history-modal') === event.target || event.target.closest('.modal-close')) document.querySelector('.admin-history-modal')?.classList.remove('is-open'); }), 0);


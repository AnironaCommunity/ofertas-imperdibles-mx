import { esOfertaImperdible } from '../lib/oferta-imperdible.js';
import { generarDetalleCupon, actualizarDetalleAutomatico } from '../lib/detalle-cupon.js';
import { aplicarFondo } from '../js/fondo-cupones.js';
import { normalizarFondo } from '../lib/fondo-cupones.js';
const LOGO_CUPON_TIENDA_PREDETERMINADO = "/img/logo-cupon-tienda-predeterminado.jpg";
const loginPanel = document.querySelector("#login-panel");
const adminPanel = document.querySelector("#admin-panel");
const passwordInput = document.querySelector("#admin-password");
const loginButton = document.querySelector("#login-button");
const loginMessage = document.querySelector("#login-message");
const logoutButton = document.querySelector("#cerrar-sesion");

const tabCoupons = document.querySelector("#tab-cupones");
const tabAds = document.querySelector("#tab-publicidad");
const tabOfertazo = document.querySelector("#tab-ofertazo");
const tabBanners = document.querySelector("#tab-banners");
const tabAppearance = document.querySelector("#tab-apariencia");
const tabEvents = document.querySelector("#tab-eventos");
const couponsSection = document.querySelector("#seccion-cupones");
const adsSection = document.querySelector("#seccion-publicidad");
const ofertazoSection = document.querySelector("#seccion-ofertazo");
const bannersSection = document.querySelector("#seccion-banners");
const appearanceSection = document.querySelector("#seccion-apariencia");
const eventsSection = document.querySelector("#seccion-eventos");

const heroConfigForm = document.querySelector("#hero-config-form");
const siteMainLogo = document.querySelector("#site-main-logo");
const siteMainLogoUrl = document.querySelector("#site-main-logo-url");
const siteMainLogoPreviewWrapper = document.querySelector("#site-main-logo-preview-wrapper");
const siteMainLogoPreview = document.querySelector("#site-main-logo-preview");
const siteMainLogoRemove = document.querySelector("#site-main-logo-remove");
const heroImage = document.querySelector("#hero-image");
const heroImageUrl = document.querySelector("#hero-image-url");
const heroPreviewWrapper = document.querySelector("#hero-preview-wrapper");
const heroPreview = document.querySelector("#hero-preview");
const heroRemoveImage = document.querySelector("#hero-remove-image");
const heroColorStart = document.querySelector("#hero-color-start");
const heroColorEnd = document.querySelector("#hero-color-end");
const heroAdminPreview = document.querySelector("#hero-admin-preview");
const heroAdminPreviewImage = document.querySelector("#hero-admin-preview-image");
const heroConfigMessage = document.querySelector("#hero-config-message");
const heroBarName = document.querySelector("#hero-bar-name");
const heroText = document.querySelector("#hero-text");
const heroAllButtonName = document.querySelector("#hero-all-button-name");
const heroStoreButtonName = document.querySelector("#hero-store-button-name");
const couponStoreLabel = document.querySelector("#coupon-store-label");
const couponStoreColor = document.querySelector("#coupon-store-color");
const couponExclusiveLabel = document.querySelector("#coupon-exclusive-label");
const couponExclusiveColor = document.querySelector("#coupon-exclusive-color");
const couponActionColor = document.querySelector("#coupon-action-color");
const heroBankButtonName = document.querySelector("#hero-bank-button-name");
const heroExclusiveButtonName = document.querySelector("#hero-exclusive-button-name");
const heroWhatsappUrl = document.querySelector("#hero-whatsapp-url");
const heroFacebookUrl = document.querySelector("#hero-facebook-url");
const heroShowPattern = document.querySelector("#hero-show-pattern");
const heroPatternPosition = document.querySelector("#hero-pattern-position");
const heroAdminPreviewText = document.querySelector("#hero-admin-preview-text");
const heroAdminPreviewName = document.querySelector("#hero-admin-preview-name");
let preservedHeroConfig = {};

/* Cupones */
const couponForm = document.querySelector("#coupon-form");
const couponId = document.querySelector("#coupon-id");
const couponTitle = document.querySelector("#coupon-title");
const couponCode = document.querySelector("#coupon-code");
const couponMinimum = document.querySelector("#coupon-minimum");
const couponSaving = document.querySelector("#coupon-saving");
const couponCategory = document.querySelector("#coupon-category");
const couponBank = document.querySelector("#coupon-bank");
const couponBankWrapper = document.querySelector("#coupon-bank-wrapper");
let detalleAutomaticoAnterior = '';
const couponBankDetail = document.querySelector("#coupon-bank-detail");
const couponBankDetailWrapper = document.querySelector("#coupon-bank-detail-wrapper");
const couponBankDetailLabel = document.querySelector("#coupon-bank-detail-label");
const couponBankDetailHelp = document.querySelector("#coupon-bank-detail-help");
const couponShareEligible = document.querySelector("#coupon-share-eligible");
const couponShareEligibleWrapper = document.querySelector("#coupon-share-eligible-wrapper");
const couponStart = document.querySelector("#coupon-start");
const couponEnd = document.querySelector("#coupon-end");
const couponLink = document.querySelector("#coupon-link");
const couponImage = document.querySelector("#coupon-image");
const couponBankExtra = document.querySelector("#coupon-bank-extra");
const couponBankExtraUrl = document.querySelector("#coupon-bank-extra-url");
const couponBankExtraPreview = document.querySelector("#coupon-bank-extra-preview");
const couponBankExtraPreviewWrapper = document.querySelector("#coupon-bank-extra-preview-wrapper");
const couponBankExtraWrapper = document.querySelector("#coupon-bank-extra-wrapper");
const couponBankExtraRemove = document.querySelector("#coupon-bank-extra-remove");

const couponImageUrl = document.querySelector("#coupon-image-url");
const couponImagePreviewWrapper = document.querySelector(
  "#coupon-image-preview-wrapper"
);
const couponImagePreview = document.querySelector(
  "#coupon-image-preview"
);
const couponImageRemove = document.querySelector(
  "#coupon-image-remove"
);
const couponWatermarkWrapper = document.querySelector("#coupon-watermark-wrapper");
const couponWatermark = document.querySelector("#coupon-watermark");
const couponWatermarkUrl = document.querySelector("#coupon-watermark-url");
const couponWatermarkPreviewWrapper = document.querySelector("#coupon-watermark-preview-wrapper");
const couponWatermarkPreview = document.querySelector("#coupon-watermark-preview");
const couponWatermarkRemove = document.querySelector("#coupon-watermark-remove");
const couponActive = document.querySelector("#coupon-active");
const couponMeliPlus = document.querySelector("#coupon-meli-plus");
const couponSoldOut = document.querySelector("#coupon-sold-out");
const couponPublishNew = document.querySelector("#coupon-publish-new");
const couponFormTitle = document.querySelector("#coupon-form-title");
const couponFormMessage = document.querySelector("#coupon-form-message");
const cancelCoupon = document.querySelector("#cancelar-cupon");
const newCoupon = document.querySelector("#nuevo-cupon");
const refreshCoupons = document.querySelector("#actualizar-cupones");
const couponList = document.querySelector("#coupon-list");
const couponListMessage = document.querySelector("#coupon-list-message");
const couponStatusFilter = document.querySelector("#coupon-status-filter");
const deleteFilteredCoupons = document.querySelector("#eliminar-cupones-filtrados");

/* Resumen para compartir */
const shareSummaryLink = document.querySelector("#resumen-liga");
const shareSummaryCategory = document.querySelector("#resumen-categoria");
const shareSummaryLimit = document.querySelector("#resumen-limite");
const generateShareSummary = document.querySelector("#generar-resumen");
const copyShareSummaryText = document.querySelector("#copiar-resumen-texto");
const downloadShareSummaryImage = document.querySelector("#descargar-resumen-imagen");
const shareShareSummaryImage = document.querySelector("#compartir-resumen-imagen");
const printShareSummaryCards = document.querySelector("#imprimir-resumen-tarjetas");
const shareSummaryMessage = document.querySelector("#resumen-compartir-mensaje");
const shareSummaryResult = document.querySelector("#resumen-compartir-resultado");
const shareSummaryText = document.querySelector("#resumen-texto");
const shareSummaryPreview = document.querySelector("#resumen-imagen-preview");
const shareSummaryCanvas = document.querySelector("#resumen-canvas");
let shareSummaryBlob = null;
let shareSummarySelectedCoupons = [];

/* Importador */
const importerPanel = document.querySelector("#importador-panel");
const showImporter = document.querySelector("#mostrar-importador");
const closeImporter = document.querySelector("#cerrar-importador");
const importText = document.querySelector("#texto-importacion");
const processImport = document.querySelector("#procesar-importacion");
const clearImport = document.querySelector("#limpiar-importacion");
const saveImport = document.querySelector("#guardar-importacion");
const importMessage = document.querySelector("#import-message");
const importPreview = document.querySelector("#import-preview");
const importPublishNew = document.querySelector("#import-publish-new");
const importList = document.querySelector("#import-list");
const importGeneralLink = document.querySelector("#import-general-link");
const importGeneralDetail = document.querySelector("#import-general-detail");
const importUseGeneralLink = document.querySelector("#import-use-general-link");
const importSummary = document.querySelector("#import-summary");
const importCategory = document.querySelector("#import-category");
const importExpirationTime = document.querySelector("#import-expiration-time");

/* Ofertazo */
const ofertazoForm = document.querySelector("#ofertazo-form");
const ofertazoId = document.querySelector("#ofertazo-id");
const ofertazoImageUrl = document.querySelector("#ofertazo-image-url");
const ofertazoCategoria = document.querySelector("#ofertazo-categoria");
const ofertazoTitulo = document.querySelector("#ofertazo-titulo");
const ofertazoPrecioActual = document.querySelector("#ofertazo-precio-actual");
const ofertazoPrecioAnterior = document.querySelector("#ofertazo-precio-anterior");
const ofertazoExpira = document.querySelector("#ofertazo-expira");
const ofertazoOrden = document.querySelector("#ofertazo-orden");
const ofertazoEnlace = document.querySelector("#ofertazo-enlace");
const ofertazoDescripcion = document.querySelector("#ofertazo-descripcion");
const ofertazoImagen = document.querySelector("#ofertazo-imagen");
const ofertazoPreviewWrapper = document.querySelector("#ofertazo-preview-wrapper");
const ofertazoPreview = document.querySelector("#ofertazo-preview");
const ofertazoActivo = document.querySelector("#ofertazo-activo");
const ofertazoFormTitle = document.querySelector("#ofertazo-form-title");
const ofertazoFormMessage = document.querySelector("#ofertazo-form-message");
const cancelarOfertazo = document.querySelector("#cancelar-ofertazo");
const nuevoOfertazo = document.querySelector("#nuevo-ofertazo");
const actualizarOfertazo = document.querySelector("#actualizar-ofertazo");
const ofertazoListMessage = document.querySelector("#ofertazo-list-message");
const ofertazoLista = document.querySelector("#ofertazo-lista");

/* Publicidad */
const adForm = document.querySelector("#ad-form");
const adId = document.querySelector("#ad-id");
const adImageUrl = document.querySelector("#ad-image-url");
const adTitle = document.querySelector("#ad-title");
const adDescription = document.querySelector("#ad-description");
const adLinkMercadoLibre = document.querySelector("#ad-link-mercado-libre");
const adDisponibleMercadoLibre = document.querySelector("#ad-disponible-mercado-libre");
const adLinkAmazon = document.querySelector("#ad-link-amazon");
const adDisponibleAmazon = document.querySelector("#ad-disponible-amazon");
const adPrecioMercadoLibre = document.querySelector("#ad-precio-mercado-libre");
const adPrecioAmazon = document.querySelector("#ad-precio-amazon");
const adEsNuevo = document.querySelector("#ad-es-nuevo");
const adFechaNuevo = document.querySelector("#ad-fecha-nuevo");
const adEsMasVendido = document.querySelector("#ad-es-mas-vendido");
function valorBooleanoAdmin(value, fallback = false) {
  if (value === true || value === 1) return true;
  if (value === false || value === 0 || value == null) return false;
  const text = String(value).trim().toLowerCase();
  if (["true", "1", "t", "on", "yes", "si", "sí"].includes(text)) return true;
  if (["false", "0", "f", "off", "no", ""].includes(text)) return false;
  return fallback;
}

const adEsOtraRecomendacion = document.querySelector("#ad-es-otra-recomendacion");
const adEsBannerCupones = document.querySelector("#ad-es-banner-cupones");
const adPricePublished = document.querySelector("#ad-price-published");
const adPriceCoupon = document.querySelector("#ad-price-coupon");
const adCouponCode = document.querySelector("#ad-coupon-code");
const adCouponRecommendation = document.querySelector(
  "#ad-coupon-recommendation"
);
const bulkPricesList = document.querySelector("#precios-masivos-lista");
const bulkPricesMessage = document.querySelector("#precios-masivos-mensaje");
const recalculateBulkPrices = document.querySelector(
  "#recalcular-precios-masivos"
);
const saveBulkPrices = document.querySelector("#guardar-precios-masivos");

const adActive = document.querySelector("#ad-active");
const adImage = document.querySelector("#ad-image");
const adPreviewWrapper = document.querySelector("#ad-preview-wrapper");
const adPreview = document.querySelector("#ad-preview");
const adFormTitle = document.querySelector("#ad-form-title");
const adFormMessage = document.querySelector("#ad-form-message");
const cancelAd = document.querySelector("#cancelar-publicidad");
const newAd = document.querySelector("#nueva-publicidad");
const refreshAds = document.querySelector("#actualizar-publicidad");
const adList = document.querySelector("#ad-list");
const adListMessage = document.querySelector("#ad-list-message");

const adSearch = document.querySelector("#buscar-publicaciones");

/* Compartir producto externo (sin registrarlo como publicidad) */
const quickShareForm = document.querySelector("#producto-rapido-form");
const quickShareTitle = document.querySelector("#producto-rapido-titulo");
const quickSharePrice = document.querySelector("#producto-rapido-precio");
const quickShareLink = document.querySelector("#producto-rapido-enlace");
const quickShareCoupon = document.querySelector("#producto-rapido-cupon");
const quickSharePreview = document.querySelector("#producto-rapido-texto");
const quickShareCopy = document.querySelector("#producto-rapido-copiar");
const quickShareMessage = document.querySelector("#producto-rapido-mensaje");

/* Banners debajo de cupones */
const bannerForm = document.querySelector("#banner-form");
const bannerId = document.querySelector("#banner-id");
const bannerImageUrl = document.querySelector("#banner-image-url");
const bannerTitle = document.querySelector("#banner-title");
const bannerLink = document.querySelector("#banner-link");
const bannerOrder = document.querySelector("#banner-order");
const bannerActive = document.querySelector("#banner-active");
const bannerImage = document.querySelector("#banner-image");
const bannerPreviewWrapper = document.querySelector("#banner-preview-wrapper");
const bannerPreview = document.querySelector("#banner-preview");
const bannerFormTitle = document.querySelector("#banner-form-title");
const bannerFormMessage = document.querySelector("#banner-form-message");
const cancelBanner = document.querySelector("#cancelar-banner");
const newBanner = document.querySelector("#nuevo-banner");
const refreshBanners = document.querySelector("#actualizar-banners");
const bannerList = document.querySelector("#banner-list");
const bannerListMessage = document.querySelector("#banner-list-message");

const adsTotal = document.querySelector("#ads-total");
const adsNew = document.querySelector("#ads-nuevos");
const adsBestSellers = document.querySelector("#ads-mas-vendidos");
const adsRecommendations = document.querySelector("#ads-recomendaciones");
const generateCommunityList = document.querySelector(
  "#generar-lista-comunidad"
);
const communityListText = document.querySelector(
  "#texto-lista-comunidad"
);
const copyCommunityList = document.querySelector(
  "#copiar-lista-comunidad"
);
const downloadCommunityList = document.querySelector(
  "#descargar-lista-comunidad"
);
const communityListMessage = document.querySelector(
  "#mensaje-lista-comunidad"
);

let adminPassword = sessionStorage.getItem("adminPassword") || "";
let coupons = [];
let ads = [];
let detectedCoupons = [];
let bulkDeleteRunning = false;

function setMessage(element, text = "", isError = false) {
  element.textContent = text;
  element.classList.toggle("error", isError);
}

function readableError(error, fallback = "No fue posible completar la operación.") {
  if (!error) return fallback;

  if (typeof error === "string") return error;

  if (error instanceof Error && typeof error.message === "string") {
    return error.message;
  }

  if (typeof error.message === "string") return error.message;
  if (typeof error.error === "string") return error.error;
  if (typeof error.details === "string") return error.details;
  if (typeof error.hint === "string") return error.hint;

  if (error.error && typeof error.error === "object") {
    return readableError(error.error, fallback);
  }

  if (error.message && typeof error.message === "object") {
    return readableError(error.message, fallback);
  }

  try {
    const serialized = JSON.stringify(error);
    return serialized && serialized !== "{}" ? serialized : fallback;
  } catch {
    return fallback;
  }
}

async function api(url, options = {}) {
  const headers = new Headers(options.headers || {});

  headers.set("Accept", "application/json");
  headers.set("x-admin-password", adminPassword);

  if (options.body) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(url, {
    ...options,
    headers,
    cache: "no-store",
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      readableError(
        data,
        `Error ${response.status}: no fue posible completar la operación.`
      )
    );
  }

  return data;
}

async function login() {
  const password = passwordInput.value.trim() || adminPassword;

  if (!password) {
    setMessage(loginMessage, "Ingresa la contraseña.", true);
    return;
  }

  loginButton.disabled = true;

  try {
    adminPassword = password;
    await api("/api/admin-cupones");

    sessionStorage.setItem("adminPassword", password);
    loginPanel.hidden = true;
    adminPanel.hidden = false;

    await Promise.all([loadCoupons(), loadAds()]);
  } catch (error) {
    adminPassword = "";
    sessionStorage.removeItem("adminPassword");
    setMessage(loginMessage, error.message, true);
  } finally {
    loginButton.disabled = false;
  }
}

function logout() {
  adminPassword = "";
  sessionStorage.removeItem("adminPassword");

  adminPanel.hidden = true;
  loginPanel.hidden = false;
  passwordInput.value = "";
}

function showSection(section) {
  const isCoupons = section === "cupones";
  const isAds = section === "publicidad";
  const isOfertazo = section === "ofertazo";
  const isBanners = section === "banners";
  const isEvents = section === "eventos";
  const isAppearance = section === "apariencia";

  tabCoupons.classList.toggle("activo", isCoupons);
  tabAds.classList.toggle("activo", isAds);
  tabOfertazo?.classList.toggle("activo", isOfertazo);
  tabBanners?.classList.toggle("activo", isBanners);
  tabEvents?.classList.toggle("activo", isEvents);
  tabAppearance.classList.toggle("activo", isAppearance);

  couponsSection.hidden = !isCoupons;
  adsSection.hidden = !isAds;
  if (ofertazoSection) ofertazoSection.hidden = !isOfertazo;
  if (bannersSection) bannersSection.hidden = !isBanners;
  if (eventsSection) eventsSection.hidden = !isEvents;
  appearanceSection.hidden = !isAppearance;

  if (isAppearance) loadHeroConfig();
  if (isBanners) renderBannersAdmin();
  if (isOfertazo) renderOfertazoAdmin();
}

/* ================= CUPONES ================= */
function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

const MEXICO_TIME_ZONE = "America/Mexico_City";

function partsInMexico(date) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: MEXICO_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);

  return Object.fromEntries(
    parts
      .filter((part) => part.type !== "literal")
      .map((part) => [part.type, part.value])
  );
}

function mexicoLocalToIso(value) {
  if (!value) return null;

  const [datePart, timePart] = value.split("T");
  const [year, month, day] = datePart.split("-").map(Number);
  const [hour, minute] = timePart.split(":").map(Number);

  const desiredAsUtc = Date.UTC(
    year,
    month - 1,
    day,
    hour,
    minute,
    0
  );

  let guess = desiredAsUtc;

  /*
    Ajuste iterativo para interpretar datetime-local como hora de México,
    independientemente de la zona horaria del teléfono o computadora.
  */
  for (let index = 0; index < 3; index += 1) {
    const parts = partsInMexico(new Date(guess));

    const representedAsUtc = Date.UTC(
      Number(parts.year),
      Number(parts.month) - 1,
      Number(parts.day),
      Number(parts.hour),
      Number(parts.minute),
      Number(parts.second)
    );

    guess += desiredAsUtc - representedAsUtc;
  }

  return new Date(guess).toISOString();
}

function isoToMexicoLocal(value) {
  if (!value) return "";

  const parts = partsInMexico(new Date(value));

  return (
    `${parts.year}-${parts.month}-${parts.day}` +
    `T${parts.hour}:${parts.minute}`
  );
}

function formatMexicoDate(value) {
  if (!value) return "Sin definir";

  return new Intl.DateTimeFormat("es-MX", {
    timeZone: MEXICO_TIME_ZONE,
    dateStyle: "short",
    timeStyle: "short",
  }).format(new Date(value));
}

function couponAutomaticStatus(coupon) {
  if (!coupon.activo) {
    return {
      key: "inactivo",
      label: "⚪ Inactivo",
    };
  }

  const now = Date.now();
  const start = coupon.fecha_inicio
    ? new Date(coupon.fecha_inicio).getTime()
    : null;
  const end = coupon.fecha_fin
    ? new Date(coupon.fecha_fin).getTime()
    : null;

  if (start !== null && start > now) {
    return {
      key: "programado",
      label: "🟡 Programado",
    };
  }

  if (end !== null && end <= now) {
    return {
      key: "finalizado",
      label: "🔴 Finalizado",
    };
  }

  if (coupon.agotado === true) {
    return {
      key: "agotado",
      label: "⛔ Agotado",
    };
  }

  return {
    key: "activo",
    label: "🟢 Activo",
  };
}

function resetCouponForm() {
  couponForm.reset();
  detalleAutomaticoAnterior = "";
  couponId.value = "";
  couponCategory.value = "tienda";
  if (couponBank) couponBank.value = "";
  if (couponBankDetail) couponBankDetail.value = "";
  actualizarSelectorBanco();
  couponBankExtra.value = "";
  couponBankExtraUrl.value = "";
  couponBankExtraPreview.src = "";
  couponBankExtraPreviewWrapper.hidden = true;
  couponStart.value = "";
  couponEnd.value = "";
  couponActive.checked = true;
  if (couponMeliPlus) couponMeliPlus.checked = false;
  if (couponSoldOut) couponSoldOut.checked = false;
  couponPublishNew.checked = true;
  if (couponWatermark) couponWatermark.value = "";
  if (couponWatermarkUrl) couponWatermarkUrl.value = "";
  if (couponWatermarkPreview) couponWatermarkPreview.src = "";
  if (couponWatermarkPreviewWrapper) couponWatermarkPreviewWrapper.hidden = true;
  couponFormTitle.textContent = "Agregar cupón";
  cancelCoupon.hidden = true;
  setMessage(couponFormMessage);
}

function editCoupon(coupon) {
  couponId.value = coupon.id;
  couponTitle.value = coupon.titulo || "";
  couponCode.value = coupon.codigo || "";
  couponMinimum.value = coupon.compra_minima || "";
  couponSaving.value = coupon.ahorro_maximo || "";
  if (couponBankDetail) couponBankDetail.value = coupon.detalle_bancario || generarDetalleCupon(coupon);
  detalleAutomaticoAnterior = generarDetalleCupon(coupon);
  couponCategory.value = ["tienda", "exclusivo", "bancarios"].includes(coupon.categoria)
    ? coupon.categoria
    : "tienda";
  if (couponShareEligible) couponShareEligible.checked = coupon.considerar_compartir === true;
  couponStart.value = isoToMexicoLocal(coupon.fecha_inicio);
  couponEnd.value = isoToMexicoLocal(coupon.fecha_fin);
  couponLink.value = coupon.enlace || "";
  couponBankExtra.value = "";
  couponBankExtraUrl.value = coupon.imagen_adicional_url || "";
  couponBankExtraPreview.src = coupon.imagen_adicional_url || "";
  couponBankExtraPreviewWrapper.hidden = !coupon.imagen_adicional_url;
  couponImage.value = "";
  couponImageUrl.value = coupon.imagen_url || (coupon.categoria === "bancarios" ? "" : LOGO_CUPON_TIENDA_PREDETERMINADO);
  couponImagePreview.src = coupon.imagen_url || (coupon.categoria === "bancarios" ? "" : LOGO_CUPON_TIENDA_PREDETERMINADO);
  couponImagePreviewWrapper.hidden = !couponImagePreview.src;
  if (couponWatermark) couponWatermark.value = "";
  if (couponWatermarkUrl) couponWatermarkUrl.value = coupon.marca_agua_url || "";
  if (couponWatermarkPreview) couponWatermarkPreview.src = coupon.marca_agua_url || "";
  if (couponWatermarkPreviewWrapper) couponWatermarkPreviewWrapper.hidden = !coupon.marca_agua_url;
  if (couponBank && coupon.categoria === "bancarios") {
    const imagenBanco = String(coupon.imagen_url || "").replace(/\.png(?:\?.*)?$/i, ".jpg");
    const existe = [...couponBank.options].some(o => o.value === imagenBanco);
    couponBank.value = existe ? imagenBanco : "";
  }
  actualizarSelectorBanco();
  actualizarImagenAdicionalBanco();
  couponActive.checked = Boolean(coupon.activo);
  if (couponMeliPlus) couponMeliPlus.checked = coupon.solo_meli_plus === true;
  if (couponSoldOut) couponSoldOut.checked = coupon.agotado === true;
  couponPublishNew.checked = false;

  couponFormTitle.textContent = `Editar cupón: ${coupon.titulo}`;
  cancelCoupon.hidden = false;

  couponFormTitle.scrollIntoView({ behavior: "smooth", block: "start" });
  couponTitle.focus({ preventScroll: true });
}

const COUPON_STATUS_LABELS = {
  activo: "Activos", finalizado: "Finalizados", agotado: "Agotados",
  programado: "Programados", inactivo: "Inactivos",
};

function filteredCoupons() {
  const status = couponStatusFilter.value;
  return status === "todos"
    ? coupons
    : coupons.filter((coupon) => couponAutomaticStatus(coupon).key === status);
}

function renderCoupons() {
  couponList.replaceChildren();
  const visibles = filteredCoupons();
  const status = couponStatusFilter.value;
  deleteFilteredCoupons.disabled = bulkDeleteRunning || status === "todos" || visibles.length === 0;
  deleteFilteredCoupons.textContent = status === "todos"
    ? "Selecciona un estado para eliminar"
    : `Eliminar ${visibles.length} ${COUPON_STATUS_LABELS[status]?.toLowerCase() || "cupones"}`;

  if (!visibles.length) {
    couponList.innerHTML =
      `<tr><td colspan="8">${coupons.length ? "No hay cupones en este estado." : "No hay cupones registrados."}</td></tr>`;
    return;
  }

  for (const coupon of visibles) {
    const row = document.createElement("tr");

    const automaticStatus = couponAutomaticStatus(coupon);

    row.innerHTML = `
      <td>${escapeHtml(coupon.titulo)}</td>
      <td>${escapeHtml(coupon.codigo)}</td>
      <td>${escapeHtml(coupon.compra_minima || "—")}</td>
      <td>${
        coupon.categoria === "bancarios"
          ? "💳 Bancarios"
          : coupon.categoria === "exclusivo"
            ? "⭐ Exclusivo"
            : "🛒 Tienda"
      }</td>
      <td>${Number(coupon.clics || 0)}</td>
      <td>
        <div class="programacion-detalle">
          <div><strong>Inicio:</strong> ${escapeHtml(formatMexicoDate(coupon.fecha_inicio))}</div>
          <div><strong>Fin:</strong> ${escapeHtml(formatMexicoDate(coupon.fecha_fin))}</div>
        </div>
      </td>
      <td>
        <span class="estado-automatico ${automaticStatus.key}">
          ${automaticStatus.label}
        </span>
      </td>
      <td>
        <div class="acciones-tabla">
          <button class="editar" data-action="edit" data-id="${coupon.id}">
            Editar
          </button>

          <button class="estado" data-action="toggle" data-id="${coupon.id}">
            ${coupon.activo ? "Desactivar" : "Activar"}
          </button>

          <button class="estado estado-agotado" data-action="soldout" data-id="${coupon.id}">
            ${coupon.agotado === true ? "Restaurar" : "Agotado"}
          </button>

          <button class="eliminar" data-action="delete" data-id="${coupon.id}">
            Eliminar
          </button>
        </div>
      </td>
    `;

    couponList.appendChild(row);
  }
}

async function loadCoupons() {
  refreshCoupons.disabled = true;
  setMessage(couponListMessage, "Cargando cupones...");

  try {
    coupons = await api("/api/admin-cupones");
    renderCoupons();
    setMessage(couponListMessage, `${filteredCoupons().length} de ${coupons.length} cupones mostrados.`);
  } catch (error) {
    setMessage(couponListMessage, error.message, true);
  } finally {
    refreshCoupons.disabled = false;
  }
}

async function deleteCouponsByStatus() {
  if (bulkDeleteRunning) return;
  const status = couponStatusFilter.value;
  const visibles = filteredCoupons();
  if (!COUPON_STATUS_LABELS[status] || !visibles.length) return;

  const count = visibles.length;
  if (!confirm(`¿Eliminar definitivamente ${count} cupones ${COUPON_STATUS_LABELS[status].toLowerCase()}? Esta acción no se puede deshacer.`)) return;

  bulkDeleteRunning = true;
  deleteFilteredCoupons.disabled = true;
  couponStatusFilter.disabled = true;
  setMessage(couponListMessage, `Eliminando ${count} cupones...`);
  let deleted = 0;
  try {
    for (let i = 0; i < visibles.length; i += 100) {
      const ids = visibles.slice(i, i + 100).map((coupon) => Number(coupon.id));
      const result = await api("/api/admin-cupones?action=eliminar-por-estado", {
        method: "POST",
        body: JSON.stringify({ estado: status, ids }),
      });
      deleted += result.eliminados;
      if (result.eliminados !== ids.length) {
        throw new Error("No se eliminaron todos los cupones del lote. Revisa la lista actualizada.");
      }
      setMessage(couponListMessage, `Eliminados ${deleted} de ${count} cupones...`);
    }
    await loadCoupons();
    setMessage(couponListMessage, `Se eliminaron ${deleted} cupones ${COUPON_STATUS_LABELS[status].toLowerCase()}.`);
  } catch (error) {
    await loadCoupons();
    setMessage(couponListMessage, `Se eliminaron ${deleted} cupones. ${error.message}`, true);
  } finally {
    bulkDeleteRunning = false;
    couponStatusFilter.disabled = false;
    renderCoupons();
  }
}


function activeCouponsForSharing() {
  return coupons.filter((coupon) => couponAutomaticStatus(coupon).key === "activo");
}

function couponPublishedTimestamp(coupon) {
  const published = Date.parse(coupon?.fecha_publicacion || "");
  if (Number.isFinite(published)) return published;
  const created = Date.parse(coupon?.fecha_creacion || "");
  if (Number.isFinite(created)) return created;
  return Number(coupon?.id || 0);
}

function couponsForShareCategory(activeCoupons, category) {
  const normalized = String(category || "todos").toLowerCase();
  const filtered = normalized === "todos"
    ? [...activeCoupons]
    : activeCoupons.filter((coupon) => String(coupon.categoria || "tienda").toLowerCase() === normalized);

  // El resumen de “últimos publicados” siempre parte del más reciente.
  return filtered.sort((a, b) => couponPublishedTimestamp(b) - couponPublishedTimestamp(a));
}

function shareSummaryDate() {
  return new Intl.DateTimeFormat("es-MX", {
    timeZone: MEXICO_TIME_ZONE,
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());
}

const SHARE_BANKS = {
  bbva: { label: "BBVA", aliases: ["bbva", "bbva88", "bbvagol"] },
  banamex: { label: "Banamex", aliases: ["banamex", "citibanamex", "citi banamex", "bnmx", "bnmx88"] },
  santander: { label: "Santander", aliases: ["santander", "sant", "sant88", "santgol"] },
  hsbc: { label: "HSBC", aliases: ["hsbc", "hsbc88", "hsbcgol"] },
  "american-express": { label: "American Express", aliases: ["american-express", "american_express", "american express", "amex"] },
  afirme: { label: "Afirme", aliases: ["afirme", "afrm", "afrm88", "afrmgol"] },
  inbursa: { label: "Inbursa", aliases: ["inbursa", "inbr", "inbr88"] },
  banorte: { label: "Banorte", aliases: ["banorte", "bnrto", "bano"] },
  scotiabank: { label: "Scotiabank", aliases: ["scotiabank", "scotia"] },
  openbank: { label: "Openbank", aliases: ["openbank", "open bank", "opba", "opba88"] },
  invex: { label: "Invex", aliases: ["invex", "inve", "inve88"] },
  mifel: { label: "Mifel", aliases: ["mifel", "mife", "mife88", "mifegol"] },
  "mercado-pago-visa": { label: "Mercado Pago Visa", aliases: ["mercado-pago-visa", "mercado_pago_visa", "mercado pago visa"] },
  "mercado-pago": { label: "Mercado Pago", aliases: ["mercado-pago", "mercado_pago", "mercado pago", "tcmp", "tcmpgol", "melimas", "melimasgol"] },
  "didi-card": { label: "DiDi Card", aliases: ["didi-card", "didi_card", "didi card", "didi"] },
  falabella: { label: "Falabella", aliases: ["falabella"] },
};

function normalizeBankSearchText(value) {
  let text = String(value || "");
  try { text = decodeURIComponent(text); } catch {}
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function shareBankKey(coupon) {
  const entries = Object.entries(SHARE_BANKS).sort((a, b) =>
    Math.max(...b[1].aliases.map((alias) => normalizeBankSearchText(alias).length)) -
    Math.max(...a[1].aliases.map((alias) => normalizeBankSearchText(alias).length))
  );
  // El código identifica al banco antes que las condiciones de pago del detalle.
  const sources = [coupon?.codigo, coupon?.imagen_url, coupon?.titulo, coupon?.detalle_bancario, coupon?.enlace];
  for (const value of sources) {
    const source = normalizeBankSearchText(value);
    if (!source) continue;
    const match = entries.find(([, bank]) => bank.aliases.some((alias) =>
      source.includes(normalizeBankSearchText(alias))
    ));
    if (match) return match[0];
  }
  return "";
}

function shareBankName(coupon) {
  const key = shareBankKey(coupon);
  return SHARE_BANKS[key]?.label || "Cupón bancario";
}

function shareDiscountText(coupon) {
  const raw = String(coupon?.titulo || "Cupón disponible").replace(/\s+/g, " ").trim();
  const percentage = raw.match(/(\d+(?:[.,]\d+)?)\s*%/i);
  if (percentage) return `${percentage[1]}% OFF`;
  const money = raw.match(/\$\s*([\d,.]+)/i);
  if (money) return `$${money[1]} OFF`;
  const numericOff = raw.match(/(?:^|\s)([\d,.]+)\s*OFF\b/i);
  if (numericOff) return `${numericOff[1]} OFF`;
  return /\boff\b/i.test(raw) ? raw : `${raw} OFF`;
}

function shareMoneyText(value, bankStyle = false) {
  const raw = String(value || "Consultar").trim();
  if (!bankStyle) return raw;
  const numeric = Number(raw.replace(/[^0-9.-]/g, ""));
  if (!Number.isFinite(numeric)) return raw;
  return numeric.toLocaleString("es-MX", { style: "currency", currency: "MXN", minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function buildShareSummaryText(selectedCoupons, link, totalActive) {
  const date = shareSummaryDate().toUpperCase();
  const lines = [
    `🔥 *CUPONES DISPONIBLES HOY | ${date}*`,
    "",
    "💰 *Ahorra en tus compras de Mercado Libre con los cupones disponibles de hoy.*",
    "",
    "Consulta, copia y canjea tu cupón aquí 👇",
    link,
    "",
  ];

  selectedCoupons.forEach((coupon) => {
    const category = String(coupon?.categoria || "tienda").toLowerCase();
    const isBank = category === "bancarios";
    const discount = shareDiscountText(coupon);
    const minimum = shareMoneyText(coupon.compra_minima, isBank);
    const searchable = [
      coupon?.titulo,
      coupon?.detalle,
      coupon?.descripcion,
      coupon?.condiciones,
      coupon?.etiqueta,
      coupon?.tipo,
    ].filter(Boolean).join(" ").toLowerCase();
    const isMeliPlus = /meli\s*\+|meli\s*plus|mercado\s*puntos|nivel\s*6/.test(searchable);

    if (isBank) {
      const cap = shareMoneyText(coupon.ahorro_maximo, true);
      lines.push(`💳 *${shareBankName(coupon)} · ${discount}* · Desde ${minimum}${cap && cap !== "Consultar" ? ` · Tope ${cap}` : ""}`);
    } else {
      lines.push(`🎟️ *${discount}* · Desde ${minimum}${isMeliPlus ? " · _Meli+_" : ""}`);
    }
  });

  if (selectedCoupons.length < totalActive) {
    lines.push("", `➕ Hay ${totalActive - selectedCoupons.length} cupones activos más disponibles en la página.`);
  }

  lines.push("", "💛 *Elige el cupón que más te convenga y ahorra en tu compra.*");
  return lines.join("\n");
}

function roundedRect(context, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  context.beginPath();
  context.moveTo(x + r, y);
  context.arcTo(x + width, y, x + width, y + height, r);
  context.arcTo(x + width, y + height, x, y + height, r);
  context.arcTo(x, y + height, x, y, r);
  context.arcTo(x, y, x + width, y, r);
  context.closePath();
}

function wrapCanvasText(context, text, maxWidth) {
  const words = String(text || "").split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (context.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

async function loadShareImage(src) {
  const image = new Image();
  image.decoding = "async";
  image.src = src;
  try {
    await image.decode();
    return image;
  } catch {
    return null;
  }
}

function drawImageContain(context, image, x, y, width, height) {
  if (!image?.naturalWidth || !image?.naturalHeight) return;
  const scale = Math.min(width / image.naturalWidth, height / image.naturalHeight);
  const drawWidth = image.naturalWidth * scale;
  const drawHeight = image.naturalHeight * scale;
  context.drawImage(image, x + (width - drawWidth) / 2, y + (height - drawHeight) / 2, drawWidth, drawHeight);
}

async function drawShareSummaryImage(selectedCoupons, link, totalActive) {
  const canvas = shareSummaryCanvas;
  const context = canvas.getContext("2d");

  // V81.50.10 — Mejora de legibilidad móvil en textos secundarios del resumen.
  const width = 1200;
  const outerPadding = 24;
  const contentPadding = 28;
  const headerHeight = 132;
  const columns = selectedCoupons.length <= 2 ? 2 : selectedCoupons.length <= 6 ? 3 : 5;
  const columnGap = 16;
  const rowGap = 18;
  const cardHeight = 248;
  const rows = Math.ceil(selectedCoupons.length / columns);
  const cardsAreaHeight = rows * cardHeight + Math.max(0, rows - 1) * rowGap;
  const footerHeight = 132;
  const cardsTop = outerPadding + headerHeight + 20;
  const footerTop = cardsTop + cardsAreaHeight + 24;
  const height = footerTop + footerHeight + outerPadding;

  canvas.width = width;
  canvas.height = height;
  context.clearRect(0, 0, width, height);

  context.fillStyle = "#f8fafc";
  context.fillRect(0, 0, width, height);

  // Encabezado limpio: deliberadamente sin logo.
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, width, outerPadding + headerHeight);
  const summaryGreen = couponActionColor?.value || "#1cac17";
  context.fillStyle = "#10213d";
  context.textAlign = "left";
  context.font = "800 39px \"Segoe UI\", Arial, sans-serif";
  context.fillText("CUPONES Y DESCUENTOS", outerPadding + contentPadding, outerPadding + 46);
  context.fillStyle = summaryGreen;
  context.font = "900 40px \"Segoe UI\", Arial, sans-serif";
  context.fillText("ACTIVOS", outerPadding + contentPadding, outerPadding + 86);

  // Franja de beneficio: deja claro desde el primer vistazo que son descuentos.
  context.fillStyle = "#ffe600";
  roundedRect(context, outerPadding + contentPadding, outerPadding + 99, 515, 27, 13);
  context.fill();
  context.fillStyle = "#172033";
  context.font = "800 13px \"Segoe UI\", Arial, sans-serif";
  context.fillText("APROVECHA LOS MEJORES DESCUENTOS HOY EN MERCADO LIBRE", outerPadding + contentPadding + 14, outerPadding + 117);

  const badgeWidth = 260;
  const badgeX = width - outerPadding - contentPadding - badgeWidth;
  const badgeY = outerPadding + 20;
  context.save();
  context.shadowColor = "rgba(15, 23, 42, .10)";
  context.shadowBlur = 14;
  context.shadowOffsetY = 4;
  roundedRect(context, badgeX, badgeY, badgeWidth, 72, 16);
  context.fillStyle = "#ffffff";
  context.fill();
  context.restore();
  context.fillStyle = "#16a34a";
  context.beginPath();
  context.arc(badgeX + 34, badgeY + 36, 19, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = "#ffffff";
  context.font = "800 18px \"Segoe UI\", Arial, sans-serif";
  context.textAlign = "center";
  context.fillText("✓", badgeX + 34, badgeY + 43);
  context.textAlign = "left";
  context.fillStyle = "#111827";
  context.font = "700 19px \"Segoe UI\", Arial, sans-serif";
  context.fillText("Cupones vigentes", badgeX + 64, badgeY + 31);
  context.fillStyle = "#64748b";
  context.font = "500 16px \"Segoe UI\", Arial, sans-serif";
  context.fillText(shareSummaryDate(), badgeX + 64, badgeY + 52);

  const contentWidth = width - (outerPadding + contentPadding) * 2;
  const cardWidth = (contentWidth - columnGap * (columns - 1)) / columns;

  const bankPalette = {
    bbva: { accent: "#1464d2", soft: "#eef5ff" },
    banamex: { accent: "#1464d2", soft: "#eef5ff" },
    santander: { accent: "#e5242a", soft: "#fff1f1" },
    hsbc: { accent: "#e5242a", soft: "#fff1f1" },
    "american-express": { accent: "#1464d2", soft: "#eef5ff" },
    afirme: { accent: "#159447", soft: "#effaf3" },
    inbursa: { accent: "#173b7a", soft: "#f1f5fb" },
    banorte: { accent: "#e5242a", soft: "#fff1f1" },
    scotiabank: { accent: "#e5242a", soft: "#fff1f1" },
    openbank: { accent: "#5b2a86", soft: "#f7f1fb" },
    invex: { accent: "#173b7a", soft: "#f1f5fb" },
    mifel: { accent: "#173b7a", soft: "#f1f5fb" },
    "mercado-pago": { accent: "#1687d9", soft: "#eef8ff" },
    "mercado-pago-visa": { accent: "#1687d9", soft: "#eef8ff" },
    "didi-card": { accent: "#f97316", soft: "#fff7ed" },
    falabella: { accent: "#159447", soft: "#effaf3" },
  };

  function normalizeDiscount(coupon) {
    const raw = String(coupon.titulo || "Cupón disponible").replace(/\s+/g, " ").trim();
    const percentage = raw.match(/(\d+(?:[.,]\d+)?)\s*%/i);
    if (percentage) return `${percentage[1]}%`;
    const money = raw.match(/\$\s*([\d,.]+)/i);
    if (money) return `$${money[1]}`;
    const numericOff = raw.match(/(?:^|\s)([\d,.]+)\s*OFF\b/i);
    if (numericOff) return numericOff[1];
    return raw.replace(/\boff\b/i, "").trim();
  }

  function fittedText(text, x, y, maxWidth, preferredSize, minimumSize, weight = 700) {
    const safeText = String(text || "").trim();
    let fontSize = preferredSize;
    while (fontSize > minimumSize) {
      context.font = `${weight} ${fontSize}px \"Segoe UI\", Arial, sans-serif`;
      if (context.measureText(safeText).width <= maxWidth) break;
      fontSize -= 1;
    }
    context.fillText(safeText, x, y);
  }

  function bankKey(coupon) {
    return shareBankKey(coupon);
  }

  // Usar logos bancarios LOCALES del mismo dominio.
  // Esto evita que una imagen remota sin CORS contamine el canvas ("tainted canvas")
  // y permite exportar el resumen con canvas.toBlob().
  const bankLocalAssets = {
    bbva: ["bbva.png", "bbva.jpg"],
    banamex: ["banamex.png", "banamex.jpg"],
    santander: ["santander.jpg"],
    hsbc: ["hsbc.png", "hsbc.jpg"],
    "american-express": ["american-express.png", "american-express.jpg"],
    afirme: ["afirme.png", "afirme.jpg"],
    inbursa: ["inbursa.png", "inbursa.jpg"],
    banorte: ["banorte.jpg"],
    scotiabank: ["scotiabank.png", "scotiabank.jpg"],
    openbank: ["openbank.png", "openbank.jpg"],
    invex: ["invex.png", "invex.jpg"],
    mifel: ["mifel.png", "mifel.jpg"],
    "mercado-pago": ["mercado-pago.png", "mercado-pago.jpg"],
    "mercado-pago-visa": ["mercado-pago-visa.png", "mercado-pago-visa.jpg"],
    "didi-card": ["didi-card.png", "didi-card.jpg"],
    falabella: ["falabella.png", "falabella.jpg"],
  };

  async function loadLocalBankLogo(key) {
    const candidates = bankLocalAssets[key] || [];
    for (const filename of candidates) {
      const url = new URL(`../img/bancos/${filename}`, window.location.href).href;
      const image = await loadShareImage(url);
      if (image) return image;
    }
    return null;
  }

  const cardAssets = await Promise.all(selectedCoupons.map(async (coupon) => {
    if (String(coupon.categoria || "").toLowerCase() !== "bancarios") return null;
    return loadLocalBankLogo(bankKey(coupon));
  }));

  selectedCoupons.forEach((coupon, index) => {
    const column = index % columns;
    const row = Math.floor(index / columns);
    const x = outerPadding + contentPadding + column * (cardWidth + columnGap);
    const y = cardsTop + row * (cardHeight + rowGap);
    const category = String(coupon.categoria || "tienda").toLowerCase();
    const isBank = category === "bancarios";
    const key = bankKey(coupon);
    // V81.51.4 — En Tienda/Exclusivo el amarillo se conserva como acento,
    // pero el texto principal usa un tono oscuro para mantener contraste en móvil.
    const palette = isBank
      ? (bankPalette[key] || { accent: "#1464d2", soft: "#eef5ff", label: "#1464d2", labelText: "#ffffff" })
      : { accent: "#172033", soft: "#f0f9f2", label: "#ffe600", labelText: "#172033" };

    context.save();
    context.shadowColor = "rgba(15, 23, 42, .10)";
    context.shadowBlur = 12;
    context.shadowOffsetY = 4;
    roundedRect(context, x, y, cardWidth, cardHeight, 14);
    context.fillStyle = "#ffffff";
    context.fill();
    context.restore();

    context.save();
    roundedRect(context, x, y, cardWidth, cardHeight, 14);
    context.clip();
    context.fillStyle = palette.soft;
    context.fillRect(x, y, cardWidth, 54);
    context.fillStyle = palette.accent;
    context.fillRect(x, y + cardHeight - 4, cardWidth, 4);
    context.restore();

    // Encabezado de tarjeta: logo bancario si existe; Tienda/Exclusivo usa solo texto.
    if (isBank && cardAssets[index]) {
      drawImageContain(context, cardAssets[index], x + 24, y + 11, cardWidth - 48, 32);
    } else {
      context.fillStyle = palette.accent;
      context.textAlign = "center";
      context.font = "700 14px \"Segoe UI\", Arial, sans-serif";
      context.fillText(category === "exclusivo" ? "EXCLUSIVO" : isBank ? "CUPÓN BANCARIO" : "TIENDA", x + cardWidth / 2, y + 33);
    }

    // Etiqueta de descuento: refuerza que cada tarjeta representa un ahorro.
    const discountLabelWidth = Math.min(118, cardWidth - 36);
    roundedRect(context, x + (cardWidth - discountLabelWidth) / 2, y + 66, discountLabelWidth, 25, 7);
    context.fillStyle = palette.label || palette.accent;
    context.fill();
    context.fillStyle = palette.labelText || "#ffffff";
    context.textAlign = "center";
    context.font = "800 12px \"Segoe UI\", Arial, sans-serif";
    context.fillText("DESCUENTO", x + cardWidth / 2, y + 83);

    context.fillStyle = palette.accent;
    fittedText(normalizeDiscount(coupon), x + cardWidth / 2, y + 133, cardWidth - 24, 43, 29, 800);
    context.font = "700 15px \"Segoe UI\", Arial, sans-serif";
    context.fillText("OFF", x + cardWidth / 2, y + 156);

    // Sin código, sin botón y sin el texto “En productos seleccionados”.
    const infoY = y + 174;
    context.fillStyle = "#f8fafc";
    context.fillRect(x, infoY, cardWidth, cardHeight - (infoY - y));
    context.strokeStyle = "#e2e8f0";
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(x + cardWidth / 2, infoY + 14);
    context.lineTo(x + cardWidth / 2, y + cardHeight - 16);
    context.stroke();

    context.fillStyle = "#475569";
    context.font = "600 14px \"Segoe UI\", Arial, sans-serif";
    context.textAlign = "center";
    context.fillText("Compra mínima", x + cardWidth * 0.25, infoY + 24);
    context.fillText("Descuento máx.", x + cardWidth * 0.75, infoY + 24);
    context.fillStyle = "#111827";
    fittedText(String(coupon.compra_minima || "Consultar"), x + cardWidth * 0.25, infoY + 49, cardWidth * 0.42, 17, 12, 800);
    fittedText(String(coupon.ahorro_maximo || "Consultar"), x + cardWidth * 0.75, infoY + 49, cardWidth * 0.42, 17, 12, 800);
  });

  // Tips de uso + liga de consulta. No se muestran códigos en la imagen.
  const footerX = outerPadding + contentPadding;
  context.fillStyle = "#ffffff";
  roundedRect(context, footerX, footerTop, contentWidth, footerHeight, 14);
  context.fill();

  context.fillStyle = "#168c3a";
  context.font = "800 20px \"Segoe UI\", Arial, sans-serif";
  context.textAlign = "left";
  context.fillText("Tips para usar tu cupón:", footerX + 20, footerTop + 29);

  const steps = [
    "Copia el código",
    "Ve a Mercado Libre",
    "Entra a Cupones",
    "Selecciona “Ingresar código”",
    "Pega el código",
  ];
  const stepsStartX = footerX + 245;
  const stepsWidth = contentWidth - 265;
  const stepWidth = stepsWidth / steps.length;
  steps.forEach((step, index) => {
    const centerX = stepsStartX + stepWidth * index + stepWidth / 2;
    context.fillStyle = "#168c3a";
    context.beginPath();
    context.arc(centerX - stepWidth * 0.36, footerTop + 25, 12, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#ffffff";
    context.font = "800 11px \"Segoe UI\", Arial, sans-serif";
    context.textAlign = "center";
    context.fillText(String(index + 1), centerX - stepWidth * 0.36, footerTop + 29);
    context.fillStyle = "#334155";
    context.font = "600 12px \"Segoe UI\", Arial, sans-serif";
    const lines = wrapCanvasText(context, step, stepWidth - 34).slice(0, 2);
    lines.forEach((line, lineIndex) => {
      context.fillText(line, centerX + 7, footerTop + 21 + lineIndex * 15);
    });
  });

  context.strokeStyle = "#e2e8f0";
  context.lineWidth = 1;
  context.beginPath();
  context.moveTo(footerX + 20, footerTop + 63);
  context.lineTo(footerX + contentWidth - 20, footerTop + 63);
  context.stroke();

  const cleanLink = String(link || "").replace(/^https?:\/\//i, "").replace(/\/$/, "");
  context.fillStyle = "#475569";
  context.textAlign = "left";
  context.font = "700 15px \"Segoe UI\", Arial, sans-serif";
  context.fillText("Consulta los cupones:", footerX + 20, footerTop + 98);
  context.fillStyle = "#168c3a";
  fittedText(cleanLink, footerX + 174, footerTop + 98, contentWidth - 370, 15, 12, 700);

  if (selectedCoupons.length < totalActive) {
    context.fillStyle = "#168c3a";
    context.textAlign = "right";
    context.font = "700 15px \"Segoe UI\", Arial, sans-serif";
    context.fillText(`+${totalActive - selectedCoupons.length} cupones más`, footerX + contentWidth - 20, footerTop + 98);
  }

  return await new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("No fue posible generar la imagen."));
    }, "image/png", 0.95);
  });
}


/* =========================================================
   V82.34 — Impresión exacta de tarjetas activas
   Genera una vista de impresión usando el MISMO HTML/clases y el MISMO CSS
   de las tarjetas públicas. No redibuja la tarjeta en canvas.
   ========================================================= */
const PRINT_COUPON_PALETTE = [
  "#0FAF72", "#F28C18", "#7A43C6", "#1E73D8", "#12AEB3", "#E85C9E", "#EF5A4C", "#1AA57A",
  "#087EA4", "#8B4DD1", "#F07A20", "#D93C78", "#4B78A8", "#4F46B8", "#C9369E", "#26734D",
];

const PRINT_BANKS = [
  { patron: /TCMP|MERCADO(?:\s|-|_)*PAGO.*VISA|MERCADO-PAGO-VISA/i, banco: "mercado-pago-visa", logo: "../img/bancos/mercado-pago-visa.jpg", color: "#ffe600" },
  { patron: /MESES|MST|MERCADO(?:\s|-|_)*PAGO|MERCADO-PAGO/i, banco: "mercado-pago", logo: "../img/bancos/mercado-pago.jpg", color: "#ffe600" },
  { patron: /BNMX|BANAMEX/i, banco: "banamex", logo: "../img/bancos/banamex.jpg", color: "#e71950" },
  { patron: /BBVA/i, banco: "bbva", logo: "../img/bancos/bbva.jpg", color: "#00549f" },
  { patron: /HSBC/i, banco: "hsbc", logo: "../img/bancos/hsbc.jpg", color: "#db0011" },
  { patron: /AMEX|AMERICAN/i, banco: "american-express", logo: "../img/bancos/american-express.jpg", color: "#0077a8" },
  { patron: /INVE|INVEX/i, banco: "invex", logo: "../img/bancos/invex.jpg", color: "#c60045" },
  { patron: /SCOT|SCOTIA/i, banco: "scotiabank", logo: "../img/bancos/scotiabank.jpg", color: "#ec111a" },
  { patron: /AFRM|AFIRME/i, banco: "afirme", logo: "../img/bancos/afirme.jpg", color: "#009c76" },
  { patron: /MIFE|MIFEL/i, banco: "mifel", logo: "../img/bancos/mifel.jpg", color: "#003b67" },
  { patron: /INBR|INBURSA/i, banco: "inbursa", logo: "../img/bancos/inbursa.jpg", color: "#00457c" },
  { patron: /FALA|FALABELLA/i, banco: "falabella", logo: "../img/bancos/falabella.jpg", color: "#19b81f" },
  { patron: /DIDI/i, banco: "didi-card", logo: "../img/bancos/didi-card.jpg", color: "#ff5a00" },
  { patron: /OPBA|OPENBANK/i, banco: "openbank", logo: "../img/bancos/openbank.jpg", color: "#111111" },
  { patron: /BNRTO|BANO|BANORTE/i, banco: "banorte", logo: "../img/bancos/banorte.jpg", color: "#e30613" },
  { patron: /SANT|SANTANDER/i, banco: "santander", logo: "../img/bancos/santander.jpg", color: "#ec0000" },
];

function printEscape(value = "") {
  return String(value)
    .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&#039;");
}

function printCouponCategory(coupon) {
  const raw = String(coupon?.categoria || "tienda").toLowerCase();
  if (raw === "bancario" || raw === "bancarios") return "bancarios";
  if (raw === "exclusivo" || raw === "exclusivos") return "exclusivo";
  return "tienda";
}

function printCouponColor(coupon) {
  const seed = String(coupon?.id ?? coupon?.codigo ?? coupon?.titulo ?? "cupon-tienda");
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) hash = ((hash << 5) - hash + seed.charCodeAt(i)) | 0;
  return PRINT_COUPON_PALETTE[Math.abs(hash) % PRINT_COUPON_PALETTE.length];
}

function printBankVisual(coupon) {
  const selectedImage = String(coupon?.imagen_url || "");
  const selectedFile = selectedImage.split(/[?#]/, 1)[0].split("/").pop().toLowerCase();
  return PRINT_BANKS.find((item) => item.logo.split("/").pop().toLowerCase() === selectedFile) || {
    banco: "generico", logo: selectedImage, color: "#17139d",
  };
}

function printIconShare() { return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 16a3 3 0 0 0-2.39 1.19L8.91 13.7a3.1 3.1 0 0 0 0-3.4l6.7-3.49A3 3 0 1 0 15 5c0 .23.03.45.08.66l-6.7 3.49a3 3 0 1 0 0 5.7l6.7 3.49A3 3 0 1 0 18 16Z"/></svg>`; }
function printIconLike() { return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h4v12Zm2 0V9.38l3.21-5.35A2 2 0 0 1 17.93 5v3h2.38a2.69 2.69 0 0 1 2.62 3.29l-1.38 6A4.69 4.69 0 0 1 16.98 21H11Z"/></svg>`; }
function printIconView() { return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5c5.4 0 9.2 4.8 10.4 6.6a.75.75 0 0 1 0 .8C21.2 14.2 17.4 19 12 19S2.8 14.2 1.6 12.4a.75.75 0 0 1 0-.8C2.8 9.8 6.6 5 12 5Zm0 2C8.1 7 5 10.2 3.7 12 5 13.8 8.1 17 12 17s7-3.2 8.3-5C19 10.2 15.9 7 12 7Zm0 1.5A3.5 3.5 0 1 1 12 15a3.5 3.5 0 0 1 0-7Zm0 2A1.5 1.5 0 1 0 12 13.5a1.5 1.5 0 0 0 0-3Z"/></svg>`; }
function printIconCopy() { return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 7V5a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-2v3a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3h2Zm3 1h3a3 3 0 0 1 3 3v2h2V5h-8v3Zm3 3H6v8h8v-8Z"/></svg>`; }

function printCouponRemaining(coupon) {
  const end = coupon?.fecha_fin ? new Date(coupon.fecha_fin).getTime() : NaN;
  if (!Number.isFinite(end)) return "";
  const ms = Math.max(0, end - Date.now());
  const total = Math.floor(ms / 1000);
  const days = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return days > 0
    ? `Termina en ${days}d ${String(hours).padStart(2, "0")}h`
    : `Termina en ${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function printMoneyValue(value) {
  const text = String(value ?? "").replace(/\s/g, "").replace(/,/g, "").replace(/[^0-9.-]/g, "");
  const num = Number.parseFloat(text);
  return Number.isFinite(num) ? Math.max(0, num) : 0;
}
function printTopIds(list, getValue, proportion = .20) {
  const ranked = list.map(c => ({ c, v: Number(getValue(c)) || 0 })).filter(x => x.v > 0).sort((a,b) => b.v-a.v);
  if (!ranked.length) return new Set();
  return new Set(ranked.slice(0, Math.max(1, Math.ceil(ranked.length * proportion))).map(x => Number(x.c.id)));
}
function printCouponDate(c) {
  const value = c?.fecha_publicacion || c?.fecha_inicio || c?.fecha_creacion;
  const d = value ? new Date(value) : null;
  return d && !Number.isNaN(d.getTime()) ? d : null;
}
function printCouponTags(coupon, activeList) {
  const tags = [];
  const remaining = coupon?.fecha_fin ? new Date(coupon.fecha_fin).getTime() - Date.now() : Infinity;
  if (remaining > 0 && remaining <= 2 * 60 * 60 * 1000) tags.push(["ultima-oportunidad", "🔴 Última oportunidad"]);
  else if (remaining > 2 * 60 * 60 * 1000 && remaining <= 24 * 60 * 60 * 1000) tags.push(["ultimas-horas", "⏰ Últimas horas"]);
  const idsUsed = printTopIds(activeList, c => c.clics);
  const idsPopular = printTopIds(activeList, c => c.likes);
  const idsSaving = printTopIds(activeList, c => printMoneyValue(c.ahorro_maximo));
  const top = [...activeList].filter(c => Number(c.clics||0)>0 || Number(c.likes||0)>0).sort((a,b) => (Number(b.clics||0)+Number(b.likes||0)*2)-(Number(a.clics||0)+Number(a.likes||0)*2))[0];
  if (idsUsed.has(Number(coupon.id))) tags.push(["mas-usado", "⚡ Más usado"]);
  if (idsPopular.has(Number(coupon.id))) tags.push(["popular-integrada", "🔥 Popular"]);
  if (idsSaving.has(Number(coupon.id))) tags.push(["mayor-ahorro", "💰 Mayor ahorro"]);
  if (top && Number(top.id) === Number(coupon.id)) tags.push(["top", "⭐ Top"]);
  const d = printCouponDate(coupon);
  if (d && Date.now() - d.getTime() >= 0 && Date.now() - d.getTime() < 60*60*1000) tags.push(["nuevo", "🆕 Nuevo"]);
  return tags.slice(0, 2).map(([cls,label]) => `<span class="etiqueta-cupon etiqueta-${cls}">${label}</span>`).join("");
}

function printCouponCardHtml(coupon, activeList) {
  const category = printCouponCategory(coupon);
  const bank = category === "bancarios";
  const exclusive = category === "exclusivo";
  const soldOut = coupon?.agotado === true;
  const tags = printCouponTags(coupon, activeList);
  const title = printEscape(String(coupon?.titulo || (bank ? "Beneficio" : "")).replace(/\s*OFF\s*$/i, "").trim());
  const remaining = printCouponRemaining(coupon);
  const likes = Number(coupon?.likes || 0);
  const clicks = Number(coupon?.clics || 0);
  const copyButton = `${printIconCopy()}<span>Copiar código</span>`;
  const social = `<div class="hc16-social acciones-secundarias" aria-label="Actividad del cupón"><button class="boton-compartir hc16-icono hc20-compartir" type="button">${printIconShare()}</button><span class="hc16-separador"></span><button class="boton-like hc16-icono" type="button">${printIconLike()}</button><span class="numero-likes hc16-numero">${likes}</span><span class="hc16-separador"></span><span class="estadistica-item estadistica-usos hc16-usos hc16-vistas">${printIconView()} <span class="numero-clics">${clicks}</span></span></div>`;

  if (bank) {
    const b = printBankVisual(coupon);
    return `<article class="cupon cupon-horizontal-v16 cupon-bancario-unificado${soldOut ? " cupon-agotado" : ""}" data-banco="${printEscape(b.banco)}" style="--hc16-accent:${b.color};--categoria-cupon-color:${b.color};--banco-color:${b.color};--ticket-cutout-bg:#fff"><span class="ticket-notch ticket-notch-top"></span><span class="ticket-notch ticket-notch-bottom"></span><div class="hc16-valor hc25-banco-valor">${b.logo ? `<img class="banco-logo hc25-banco-logo" src="${printEscape(new URL(b.logo, location.href).href)}" alt="">` : `<span class="banco-logo-fallback">BANCO</span>`}<h2 class="hc16-descuento descuento">${title}<span class="hc19-off">OFF</span></h2></div><div class="hc16-info hc25-banco-info"><div class="hc16-categoria">${soldOut ? "CUPÓN AGOTADO" : "CUPÓN BANCARIO"}</div><div class="hc16-condiciones"><p class="hc16-condicion">Compra mínima <strong>${printEscape(coupon?.compra_minima || "Consultar")}</strong></p></div>${coupon?.ahorro_maximo ? `<p class="hc16-detalle">Tope de descuento <strong>${printEscape(coupon.ahorro_maximo)}</strong></p>` : ""}${coupon?.detalle_bancario ? `<p class="hc16-detalle hc25-banco-detalle">${printEscape(coupon.detalle_bancario)}</p>` : ""}<div class="hc16-etiquetas">${tags}</div></div><div class="hc16-acciones"><div class="hc16-cta acciones-cupon"><button class="boton-canjear hc16-copiar" type="button">${copyButton}</button></div><p class="mensaje hc16-mensaje"></p>${social}<div class="estado-programacion hc16-tiempo">${printEscape(remaining)}</div></div></article>`;
  }

  const color = printCouponColor(coupon);
  const categoryText = exclusive ? "EXCLUSIVO" : "CUPÓN TIENDA";
  const percent = /%|por\s*ciento/i.test(String(coupon?.titulo || ""));
  const image = coupon?.imagen_url ? `<img class="hc16-logo cupon-logo" src="${printEscape(new URL(coupon.imagen_url, location.href).href)}" alt="">` : "";
  const watermark = exclusive && coupon?.marca_agua_url ? `<span class="hc16-marca-agua" aria-hidden="true"><img src="${printEscape(new URL(coupon.marca_agua_url, location.href).href)}" alt=""></span>` : "";
  const detail = String(coupon?.detalle_bancario || "").trim();
  return `<article class="cupon cupon-horizontal-v16${exclusive ? " cupon-exclusivo" : ""}${soldOut ? " cupon-agotado" : ""}" style="--categoria-cupon-color:${color};--categoria-cupon-texto:#fff;--ticket-cutout-bg:#fff"><span class="ticket-notch ticket-notch-top"></span><span class="ticket-notch ticket-notch-bottom"></span>${watermark}<div class="hc16-valor">${image}<h2 class="hc16-descuento descuento">${title}<span class="hc19-off">OFF</span></h2><span class="hc19-porcentaje">%</span></div><div class="hc16-info"><div class="hc16-categoria">${soldOut ? "CUPÓN AGOTADO" : categoryText}</div><div class="hc16-condiciones"><p class="hc16-condicion">En compras desde <strong>${printEscape(coupon?.compra_minima || "Consultar")}</strong></p></div>${detail ? `<p class="hc16-detalle">${printEscape(detail)}</p>` : ""}${percent ? `<p class="hc16-ahorro-extra">Ahorra hasta <strong>${printEscape(coupon?.ahorro_maximo || "Consultar")}</strong></p>` : ""}<div class="hc16-etiquetas">${tags}</div></div><div class="hc16-acciones"><div class="hc16-cta acciones-cupon"><button class="boton-canjear hc16-copiar" type="button">${copyButton}</button></div><p class="mensaje hc16-mensaje"></p>${social}<div class="estado-programacion hc16-tiempo">${printEscape(remaining)}</div></div></article>`;
}


/* =========================================================
   V82.79 — Imagen del resumen como LISTA de tarjetas reales
   Usa el mismo HTML y CSS público de las tarjetas. La imagen
   compartible ya no redibuja los cupones con un diseño distinto.
   ========================================================= */
async function shareFetchText(url) {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error(`No fue posible cargar ${url}.`);
  return response.text();
}

const SHARE_TRANSPARENT_PIXEL = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";

async function shareUrlToDataUrl(url) {
  try {
    const response = await fetch(url, { cache: "force-cache", mode: "cors" });
    if (!response.ok) return null;
    const blob = await response.blob();
    if (!blob.type || !blob.type.toLowerCase().startsWith("image/")) return null;
    return await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || "") || null);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

async function shareEmbedCardImages(html) {
  const template = document.createElement("template");
  template.innerHTML = html;
  const images = [...template.content.querySelectorAll("img[src]")];
  await Promise.all(images.map(async (image) => {
    const absolute = new URL(image.getAttribute("src"), location.href).href;
    const embedded = await shareUrlToDataUrl(absolute);
    image.setAttribute("src", embedded || SHARE_TRANSPARENT_PIXEL);
    if (!embedded) image.style.visibility = "hidden";
    image.removeAttribute("loading");
    image.removeAttribute("decoding");
  }));
  return template.innerHTML;
}

function shareSanitizeCssForSvg(css = "") {
  return String(css)
    // Un SVG usado como imagen no puede resolver de forma fiable recursos externos.
    // Las tarjetas no dependen de estos fondos, así que se neutralizan para la exportación.
    .replace(/url\(([^)]+)\)/gi, (match, raw) => {
      const value = String(raw || "").trim().replace(/^(["'])(.*)\1$/, "$2");
      return /^data:/i.test(value) ? match : "none";
    })
    .replace(/@font-face\s*\{[^}]*\}/gi, "");
}

function shareLoadSvgImage(url) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    const timer = window.setTimeout(() => {
      image.src = "";
      reject(new Error("La imagen del resumen tardó demasiado en prepararse."));
    }, 10000);
    image.onload = () => {
      window.clearTimeout(timer);
      resolve(image);
    };
    image.onerror = () => {
      window.clearTimeout(timer);
      reject(new Error("No fue posible convertir la lista de tarjetas en imagen."));
    };
    image.src = url;
  });
}

function shareWaitForFrame(frame) {
  return new Promise((resolve, reject) => {
    const timer = window.setTimeout(() => reject(new Error("La vista previa tardó demasiado en cargar.")), 8000);
    frame.addEventListener("load", () => {
      window.clearTimeout(timer);
      resolve();
    }, { once: true });
  });
}

async function renderShareCardListImage(selectedCoupons) {
  if (!selectedCoupons.length) throw new Error("No hay tarjetas para generar la imagen.");

  // V82.81 — Resumen compartible dibujado DIRECTAMENTE en Canvas.
  // No usa SVG/foreignObject/HTMLImageElement para convertir el DOM, por lo que
  // evita de raíz los errores de decodificación observados en Chrome/Safari.
  const canvas = shareSummaryCanvas;
  const context = canvas.getContext("2d");
  const width = 1080;
  const side = 34;
  const top = 34;
  const gap = 18;
  const cardWidth = width - side * 2;
  const cardHeight = 224;
  const footerHeight = 122;
  const height = top + selectedCoupons.length * cardHeight + Math.max(0, selectedCoupons.length - 1) * gap + footerHeight + 34;
  const scale = 2;
  canvas.width = width * scale;
  canvas.height = height * scale;
  context.setTransform(scale, 0, 0, scale, 0, 0);
  context.clearRect(0, 0, width, height);
  context.fillStyle = "#f7faf8";
  context.fillRect(0, 0, width, height);
  context.textBaseline = "alphabetic";

  const palette = {
    green: "#0faf72",
    orange: "#f28c18",
    purple: "#7a43c6",
    blue: "#1e73d8",
    teal: "#12aeb3",
    pink: "#e85c9e",
    red: "#ef5a4c",
    dark: "#111827",
    muted: "#64748b",
    line: "#dce4e8",
    yellow: "#ffe600",
  };

  function text(value) { return String(value ?? "").replace(/\s+/g, " ").trim(); }
  function titleDiscount(coupon) {
    const raw = text(coupon?.titulo || "Cupón");
    return raw.replace(/\s*OFF\s*$/i, "").trim() || raw;
  }
  function colorForCoupon(coupon) {
    if (printCouponCategory(coupon) === "bancarios") return printBankVisual(coupon).color || palette.blue;
    return printCouponColor(coupon);
  }
  function font(weight, size) { context.font = `${weight} ${size}px "Segoe UI", Arial, sans-serif`; }
  function fit(value, maxWidth, startSize, minSize, weight = 700) {
    const str = text(value);
    let size = startSize;
    while (size > minSize) {
      font(weight, size);
      if (context.measureText(str).width <= maxWidth) break;
      size -= 1;
    }
    return size;
  }
  function roundRectFill(x, y, w, h, r, fill, stroke = null, lineWidth = 1) {
    roundedRect(context, x, y, w, h, r);
    context.fillStyle = fill;
    context.fill();
    if (stroke) {
      context.strokeStyle = stroke;
      context.lineWidth = lineWidth;
      context.stroke();
    }
  }
  function ticketPath(x, y, w, h, r, notchX, notchR) {
    const nx = Math.max(x + r + notchR + 2, Math.min(x + w - r - notchR - 2, notchX));
    context.beginPath();
    context.moveTo(x + r, y);
    context.lineTo(nx - notchR, y);
    context.arc(nx, y, notchR, Math.PI, 0, true); // corte superior hacia adentro
    context.lineTo(x + w - r, y);
    context.quadraticCurveTo(x + w, y, x + w, y + r);
    context.lineTo(x + w, y + h - r);
    context.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    context.lineTo(nx + notchR, y + h);
    context.arc(nx, y + h, notchR, 0, Math.PI, true); // corte inferior hacia adentro
    context.lineTo(x + r, y + h);
    context.quadraticCurveTo(x, y + h, x, y + h - r);
    context.lineTo(x, y + r);
    context.quadraticCurveTo(x, y, x + r, y);
    context.closePath();
  }
  function drawCopyIcon(cx, cy) {
    context.save();
    context.strokeStyle = "#171717";
    context.lineWidth = 3;
    context.strokeRect(cx - 8, cy - 8, 10, 11);
    context.strokeRect(cx - 3, cy - 12, 10, 11);
    context.restore();
  }
  function drawEye(cx, cy) {
    context.save();
    context.strokeStyle = "#718096";
    context.lineWidth = 1.8;
    context.beginPath();
    context.ellipse(cx, cy, 8, 5, 0, 0, Math.PI * 2);
    context.stroke();
    context.beginPath(); context.arc(cx, cy, 2, 0, Math.PI * 2); context.fillStyle = "#718096"; context.fill();
    context.restore();
  }
  function drawShare(cx, cy) {
    context.save(); context.strokeStyle = "#718096"; context.fillStyle = "#718096"; context.lineWidth = 1.8;
    const pts = [[cx-7,cy],[cx+5,cy-7],[cx+5,cy+7]];
    context.beginPath(); context.moveTo(pts[0][0],pts[0][1]); context.lineTo(pts[1][0],pts[1][1]); context.moveTo(pts[0][0],pts[0][1]); context.lineTo(pts[2][0],pts[2][1]); context.stroke();
    pts.forEach(([px,py])=>{context.beginPath();context.arc(px,py,3,0,Math.PI*2);context.fill();});
    context.restore();
  }
  function drawLike(cx, cy) {
    context.save(); context.fillStyle = "#718096"; font(700, 16); context.textAlign = "center"; context.fillText("♥", cx, cy + 5); context.restore();
  }
  function tagData(coupon, list) {
    const tags = [];
    const remaining = coupon?.fecha_fin ? new Date(coupon.fecha_fin).getTime() - Date.now() : Infinity;
    if (remaining > 0 && remaining <= 2*60*60*1000) tags.push(["Última oportunidad", "#ffe3e8", "#df334f"]);
    else if (remaining > 2*60*60*1000 && remaining <= 24*60*60*1000) tags.push(["Últimas horas", "#fff0e6", "#ef5a2a"]);
    const idsUsed = printTopIds(list, c => c.clics);
    const idsPopular = printTopIds(list, c => c.likes);
    const idsSaving = printTopIds(list, c => printMoneyValue(c.ahorro_maximo));
    const topCoupon = [...list].filter(c => Number(c.clics||0)>0 || Number(c.likes||0)>0).sort((a,b)=>(Number(b.clics||0)+Number(b.likes||0)*2)-(Number(a.clics||0)+Number(a.likes||0)*2))[0];
    if (idsUsed.has(Number(coupon.id))) tags.push(["Más usado", "#e7f1ff", "#2676d9"]);
    if (idsPopular.has(Number(coupon.id))) tags.push(["Popular", "#ffe7eb", "#e83b58"]);
    if (idsSaving.has(Number(coupon.id))) tags.push(["Mayor ahorro", "#e5f8ec", "#148a4c"]);
    if (topCoupon && Number(topCoupon.id) === Number(coupon.id)) tags.push(["Top", "#fff3d5", "#a26800"]);
    const d = printCouponDate(coupon);
    if (d && Date.now()-d.getTime() >= 0 && Date.now()-d.getTime() < 60*60*1000) tags.push(["Nuevo", "#e7f1ff", "#2676d9"]);
    return tags.slice(0, 2);
  }

  // Carga logos bancarios locales únicamente. Si un logo falla, se dibuja el nombre
  // del banco y la imagen completa sigue generándose correctamente.
  const bankLocalAssets = {
    bbva:["bbva.png","bbva.jpg"],banamex:["banamex.png","banamex.jpg"],santander:["santander.jpg"],hsbc:["hsbc.png","hsbc.jpg"],
    "american-express":["american-express.png","american-express.jpg"],afirme:["afirme.png","afirme.jpg"],inbursa:["inbursa.png","inbursa.jpg"],
    banorte:["banorte.jpg"],scotiabank:["scotiabank.png","scotiabank.jpg"],openbank:["openbank.png","openbank.jpg"],invex:["invex.png","invex.jpg"],
    mifel:["mifel.png","mifel.jpg"],"mercado-pago":["mercado-pago.png","mercado-pago.jpg"],"mercado-pago-visa":["mercado-pago-visa.png","mercado-pago-visa.jpg"],
    "didi-card":["didi-card.png","didi-card.jpg"],falabella:["falabella.png","falabella.jpg"]
  };
  async function safeBankLogo(coupon) {
    if (printCouponCategory(coupon) !== "bancarios") return null;
    const key = shareBankKey(coupon);
    for (const filename of (bankLocalAssets[key] || [])) {
      const src = new URL(`../img/bancos/${filename}`, location.href).href;
      const img = await loadShareImage(src);
      if (img) return img;
    }
    return null;
  }
  const logos = await Promise.all(selectedCoupons.map(safeBankLogo));

  selectedCoupons.forEach((coupon, index) => {
    const x = side;
    const y = top + index * (cardHeight + gap);
    const category = printCouponCategory(coupon);
    const isBank = category === "bancarios";
    const exclusive = category === "exclusivo";
    const accent = colorForCoupon(coupon);
    const splitX = x + Math.round(cardWidth * 0.65);
    const leftW = 250;
    const infoX = x + leftW + 22;
    const infoW = splitX - infoX - 18;
    const actionsX = splitX + 24;
    const actionsW = x + cardWidth - actionsX - 20;
    const notchR = 12;

    // Sombra + silueta tipo boleto con muescas reales.
    context.save();
    context.shadowColor = "rgba(15,23,42,.10)";
    context.shadowBlur = 14;
    context.shadowOffsetY = 5;
    ticketPath(x, y, cardWidth, cardHeight, 19, splitX, notchR);
    context.fillStyle = "#ffffff";
    context.fill();
    context.restore();
    ticketPath(x, y, cardWidth, cardHeight, 19, splitX, notchR);
    context.strokeStyle = accent;
    context.globalAlpha = .42;
    context.lineWidth = 1.25;
    context.stroke();
    context.globalAlpha = 1;

    // Separador punteado, igual al de las tarjetas públicas.
    context.save();
    context.strokeStyle = "#cbd5e1";
    context.lineWidth = 1.5;
    context.setLineDash([6, 6]);
    context.beginPath(); context.moveTo(splitX, y + 18); context.lineTo(splitX, y + cardHeight - 18); context.stroke();
    context.restore();

    // Marca de agua % muy sutil en zona izquierda.
    context.save(); context.globalAlpha = .07; context.fillStyle = accent; font(800, 86); context.textAlign = "left"; context.fillText("%", x + 32, y + cardHeight - 18); context.restore();

    // Valor / logo.
    if (isBank && logos[index]) {
      drawImageContain(context, logos[index], x + 34, y + 49, 155, 42);
    } else if (isBank) {
      context.fillStyle = accent; font(800, 16); context.textAlign = "center";
      context.fillText((printBankVisual(coupon).banco || "BANCO").replace(/-/g," ").toUpperCase(), x + leftW/2, y + 75);
    }
    const discount = titleDiscount(coupon);
    const discountY = isBank ? y + 150 : y + 118;
    context.textAlign = "left";
    context.fillStyle = accent;
    const discountSize = fit(discount, leftW - 70, isBank ? 43 : 46, 30, 800);
    font(800, discountSize);
    const discountWidth = context.measureText(discount).width;
    context.fillText(discount, x + 34, discountY);
    font(800, 17);
    context.fillText("OFF", x + 40 + discountWidth, discountY);

    // Información central.
    const categoryText = isBank ? "CUPÓN BANCARIO" : exclusive ? "EXCLUSIVO" : "CUPÓN TIENDA";
    font(800, 18); context.textAlign = "left";
    const badgeW = Math.min(infoW, context.measureText(categoryText).width + 34);
    context.fillStyle = `${accent}16`;
    // Canvas no siempre acepta #RRGGBBAA en todos los navegadores viejos; fallback suave.
    context.save(); context.globalAlpha = .09; roundRectFill(infoX, y + 31, badgeW, 34, 0, accent); context.restore();
    context.fillStyle = accent; context.fillText(categoryText, infoX + 12, y + 54);

    context.fillStyle = "#1f2937"; font(700, 18);
    const minLabel = isBank ? "Compra mínima" : "En compras desde";
    context.fillText(minLabel, infoX, y + 93);
    const labelW = context.measureText(minLabel).width;
    context.fillStyle = "#111827"; font(800, 18); context.fillText(text(coupon.compra_minima || "Consultar"), infoX + labelW + 7, y + 93);

    let detailY = y + 124;
    if (isBank && coupon?.ahorro_maximo) {
      context.fillStyle = "#374151"; font(500, 15); context.fillText("Tope de descuento", infoX, detailY);
      font(700, 15); context.fillStyle = "#111827"; context.fillText(text(coupon.ahorro_maximo), infoX + 126, detailY); detailY += 24;
    }
    if (coupon?.detalle_bancario) {
      context.fillStyle = "#374151"; font(500, 14);
      const lines = wrapCanvasText(context, text(coupon.detalle_bancario), infoW).slice(0, 2);
      lines.forEach((line, i) => context.fillText(line, infoX, detailY + i*20));
      detailY += lines.length*20 + 2;
    } else if (!isBank && /%|por\s*ciento/i.test(text(coupon?.titulo))) {
      context.fillStyle = "#374151"; font(500, 14); context.fillText("Ahorra hasta", infoX, detailY);
      context.fillStyle = "#111827"; font(700, 14); context.fillText(text(coupon.ahorro_maximo || "Consultar"), infoX + 86, detailY); detailY += 24;
    }

    // Etiquetas.
    let tx = infoX;
    tagData(coupon, selectedCoupons).forEach(([label,bg,fg]) => {
      font(700, 11); const tw = context.measureText(label).width + 24;
      roundRectFill(tx, y + cardHeight - 48, tw, 25, 12, bg);
      context.fillStyle = fg; context.textAlign = "center"; context.fillText(label, tx + tw/2, y + cardHeight - 31);
      tx += tw + 8;
    });

    // Botón amarillo de Copiar código.
    const buttonW = Math.min(272, actionsW - 12);
    const buttonX = actionsX + (actionsW - buttonW) / 2;
    context.save(); context.shadowColor = "rgba(15,23,42,.16)"; context.shadowBlur = 10; context.shadowOffsetY = 4;
    roundRectFill(buttonX, y + 27, buttonW, 58, 15, palette.yellow, "#d7bd00", 1.3); context.restore();
    drawCopyIcon(buttonX + 39, y + 58);
    context.fillStyle = "#111"; font(800, 17); context.textAlign = "center"; context.fillText("Copiar código", buttonX + buttonW/2 + 14, y + 64);

    // Compartir | Me gusta | vistas centrados.
    const socialY = y + 121;
    const groupCenter = actionsX + actionsW/2;
    drawShare(groupCenter - 82, socialY);
    context.strokeStyle = "#cbd5e1"; context.lineWidth = 1; context.beginPath(); context.moveTo(groupCenter - 50, socialY - 12); context.lineTo(groupCenter - 50, socialY + 12); context.stroke();
    drawLike(groupCenter - 20, socialY);
    context.fillStyle = "#64748b"; font(500, 14); context.textAlign = "left"; context.fillText(String(Number(coupon?.likes || 0)), groupCenter - 8, socialY + 5);
    context.beginPath(); context.moveTo(groupCenter + 23, socialY - 12); context.lineTo(groupCenter + 23, socialY + 12); context.stroke();
    drawEye(groupCenter + 51, socialY);
    context.fillStyle = "#64748b"; context.fillText(String(Number(coupon?.clics || 0)), groupCenter + 64, socialY + 5);

    context.fillStyle = "#1f2937"; font(500, 16); context.textAlign = "center";
    context.fillText(printCouponRemaining(coupon), groupCenter, y + cardHeight - 33);
  });

  // Pie simple para compartir: enlace y fecha, sin alterar las tarjetas.
  const footerY = top + selectedCoupons.length * cardHeight + Math.max(0, selectedCoupons.length - 1) * gap + 28;
  roundRectFill(side, footerY, cardWidth, 78, 16, "#ffffff");
  context.fillStyle = "#111827"; font(800, 18); context.textAlign = "left"; context.fillText("Consulta y canjea los cupones aquí:", side + 22, footerY + 31);
  const link = validShareLink(shareSummaryLink?.value || "https://ofertasimperdibles.store/");
  const cleanLink = link.replace(/^https?:\/\//i, "").replace(/\/$/, "");
  context.fillStyle = "#0f9f6e"; font(700, 17); context.fillText(cleanLink, side + 22, footerY + 57);
  context.fillStyle = "#64748b"; font(600, 15); context.textAlign = "right"; context.fillText(shareSummaryDate(), side + cardWidth - 22, footerY + 57);

  context.setTransform(1, 0, 0, 1, 0, 0);
  return await new Promise((resolve, reject) => {
    canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("No fue posible crear la imagen del resumen.")), "image/png", 0.96);
  });
}

function printExactCouponCards() {
  const active = activeCouponsForSharing();
  const category = shareSummaryCategory?.value || "todos";
  const filtered = couponsForShareCategory(active, category);
  const limitValue = shareSummaryLimit?.value || "all";
  const limit = limitValue === "all" ? filtered.length : Math.max(1, Number(limitValue) || filtered.length);
  const selected = filtered.slice(0, limit);
  if (!selected.length) {
    setMessage(shareSummaryMessage, "No hay cupones activos para imprimir con los filtros seleccionados.", true);
    return;
  }

  const cssUrl = new URL("../css/tarjetas-cupon-descuento.css?v=83.17", location.href).href;
  const rootCssUrl = new URL("../style.css?v=81.69.4", location.href).href;
  const cards = selected.map(c => printCouponCardHtml(c, selected)).join("");
  const win = window.open("", "_blank");
  if (!win) {
    setMessage(shareSummaryMessage, "Permite ventanas emergentes para imprimir las tarjetas.", true);
    return;
  }
  win.document.open();
  win.document.write(`<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Cupones activos</title><link rel="stylesheet" href="${rootCssUrl}"><link rel="stylesheet" href="${cssUrl}"><style>
    html,body{margin:0!important;padding:0!important;background:#fff!important;color:#111!important;font-family:Inter,Segoe UI,Arial,sans-serif!important}
    body{padding:12mm!important}.print-title{font-size:17px;font-weight:800;margin:0 0 10px}.print-sub{font-size:11px;color:#64748b;margin:0 0 14px}
    #cupones{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important;width:100%!important;max-width:none!important;margin:0!important;padding:0!important}
    #cupones>.cupon-horizontal-v16{break-inside:avoid!important;page-break-inside:avoid!important}
    #cupones button{pointer-events:none!important}
    @page{size:A4 landscape;margin:8mm}
    @media print{body{padding:0!important}.print-title,.print-sub{display:none!important}#cupones{gap:7mm 6mm!important}.cupon-horizontal-v16{box-shadow:none!important}}
    @media(max-width:900px){#cupones{grid-template-columns:1fr!important}}
  </style></head><body><h1 class="print-title">Cupones activos</h1><p class="print-sub">Copia exacta de las tarjetas visibles en la página.</p><section id="cupones" class="cupones-grid-compacta">${cards}</section><script>window.addEventListener('load',()=>setTimeout(()=>window.print(),450));<\/script></body></html>`);
  win.document.close();
  setMessage(shareSummaryMessage, `✅ Vista de impresión abierta con ${selected.length} tarjetas activas usando el diseño actual de la página.`);
}

function validShareLink(value) {
  const text = String(value || "").trim();
  try {
    const url = new URL(text);
    if (!["http:", "https:"].includes(url.protocol)) throw new Error();
    return url.toString();
  } catch {
    throw new Error("Ingresa una liga válida para consultar los cupones.");
  }
}

async function createShareSummary() {
  generateShareSummary.disabled = true;
  setMessage(shareSummaryMessage, "Generando resumen...");
  try {
    if (!coupons.length) await loadCoupons();
    const active = activeCouponsForSharing();
    if (!active.length) throw new Error("No hay cupones activos y vigentes para incluir.");

    const link = validShareLink(shareSummaryLink.value);
    const category = shareSummaryCategory?.value || "todos";
    const filtered = couponsForShareCategory(active, category);
    if (!filtered.length) throw new Error("No hay cupones activos en la categoría seleccionada.");

    const limitValue = shareSummaryLimit.value;
    const limit = limitValue === "all" ? filtered.length : Math.max(1, Number(limitValue) || filtered.length);
    const selected = filtered.slice(0, limit);
    shareSummarySelectedCoupons = [...selected];
    shareSummaryText.value = buildShareSummaryText(selected, link, filtered.length);
    shareSummaryBlob = await renderShareCardListImage(selected);
    if (shareSummaryPreview.src) URL.revokeObjectURL(shareSummaryPreview.src);
    shareSummaryPreview.src = URL.createObjectURL(shareSummaryBlob);
    shareSummaryResult.hidden = false;
    copyShareSummaryText.disabled = false;
    downloadShareSummaryImage.disabled = false;
    shareShareSummaryImage.disabled = false;
    if (printShareSummaryCards) printShareSummaryCards.disabled = false;
    setMessage(shareSummaryMessage, `✅ Resumen generado con ${selected.length} de ${filtered.length} cupones activos. La imagen usa las tarjetas actuales en formato de lista y no incluye los códigos.`);
  } catch (error) {
    setMessage(shareSummaryMessage, readableError(error), true);
  } finally {
    generateShareSummary.disabled = false;
  }
}

async function copyGeneratedShareText() {
  if (!shareSummaryText.value) return;
  try {
    await navigator.clipboard.writeText(shareSummaryText.value);
  } catch {
    shareSummaryText.focus();
    shareSummaryText.select();
    document.execCommand("copy");
  }
  setMessage(shareSummaryMessage, "✅ Texto copiado. No contiene códigos de cupón.");
}

function downloadGeneratedShareImage() {
  if (!shareSummaryBlob) return;
  const url = URL.createObjectURL(shareSummaryBlob);
  const anchor = document.createElement("a");
  const day = new Intl.DateTimeFormat("es-MX", { timeZone: MEXICO_TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()).replaceAll("/", "-");
  anchor.href = url;
  anchor.download = `cupones-disponibles-${day}.png`;
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function shareGeneratedImage() {
  if (!shareSummaryBlob) return;
  const file = new File([shareSummaryBlob], "cupones-disponibles.png", { type: "image/png" });
  if (navigator.share && (!navigator.canShare || navigator.canShare({ files: [file] }))) {
    try {
      await navigator.share({
        title: "Cupones disponibles hoy",
        text: "Consulta los cupones activos desde nuestra página.",
        files: [file],
      });
      return;
    } catch (error) {
      if (error?.name === "AbortError") return;
    }
  }
  downloadGeneratedShareImage();
  setMessage(shareSummaryMessage, "Tu navegador no permite compartir la imagen directamente; se descargó para que puedas enviarla.");
}

async function uploadCouponImage() {
  const file = couponImage.files[0];

  if (!file) {
    return couponImageUrl.value;
  }

  if (!file.type.startsWith("image/")) {
    throw new Error("Selecciona una imagen válida para el cupón.");
  }

  const dataUrl = await optimizeImage(file);

  const result = await api("/api/admin-publicidad-imagen", {
    method: "POST",
    body: JSON.stringify({
      data_url: dataUrl,
      nombre: `cupon-${file.name}`,
    }),
  });

  return result.imagen_url;
}

async function uploadCouponWatermark() {
  const file = couponWatermark?.files?.[0];

  if (!file) return couponWatermarkUrl?.value || "";
  if (!file.type.startsWith("image/")) {
    throw new Error("Selecciona una imagen válida para la marca de agua.");
  }

  const dataUrl = await optimizeImage(file);
  const result = await api("/api/admin-publicidad-imagen", {
    method: "POST",
    body: JSON.stringify({
      data_url: dataUrl,
      nombre: `marca-agua-cupon-${file.name}`,
    }),
  });

  return result.imagen_url;
}

async function saveCoupon(event) {
  event.preventDefault();

  const submit = couponForm.querySelector('button[type="submit"]');
  const id = Number(couponId.value);

  submit.disabled = true;
  setMessage(couponFormMessage, "Guardando cupón...");

  try {
    actualizarDetalleDelFormulario();
    const imageUrl = couponCategory.value === "bancarios" && couponBank?.value
      ? couponBank.value
      : await uploadCouponImage();
    let bankExtraUrl = couponCategory.value === "bancarios" ? couponBankExtraUrl.value : "";
    if (couponCategory.value === "bancarios" && couponBankExtra.files[0]) {
      const file = couponBankExtra.files[0];
      if (!file.type.startsWith("image/")) throw new Error("La imagen adicional debe ser una imagen válida.");
      const dataUrl = await optimizeImage(file);
      const result = await api("/api/admin-publicidad-imagen", {
        method: "POST",
        body: JSON.stringify({ data_url: dataUrl, nombre: `banco-extra-${file.name}` })
      });
      bankExtraUrl = result.imagen_url;
    }
    const watermarkUrl = await uploadCouponWatermark();

    const payload = {
      titulo: couponTitle.value.trim(),
      codigo: couponCode.value.trim(),
      compra_minima: couponMinimum.value.trim(),
      ahorro_maximo: couponSaving.value.trim(),
      detalle_bancario: ["tienda", "bancarios", "exclusivo"].includes(couponCategory.value)
        ? (couponBankDetail?.value || "").trim()
        : "",
      considerar_compartir: couponCategory.value === "exclusivo"
        ? Boolean(couponShareEligible?.checked)
        : false,
      categoria: couponCategory.value,
      fecha_inicio: mexicoLocalToIso(couponStart.value),
      fecha_fin: mexicoLocalToIso(couponEnd.value),
      enlace: couponLink.value.trim(),
      imagen_url: imageUrl || (couponCategory.value === "bancarios" ? "" : LOGO_CUPON_TIENDA_PREDETERMINADO),
      imagen_adicional_url: bankExtraUrl,
      marca_agua_url: watermarkUrl || "",
      activo: couponActive.checked,
      agotado: Boolean(couponSoldOut?.checked),
      solo_meli_plus: Boolean(couponMeliPlus?.checked),
      publicar_como_nuevo: couponPublishNew.checked,
    };

    await api("/api/admin-cupones", {
      method: id ? "PUT" : "POST",
      body: JSON.stringify(id ? { id, ...payload } : payload),
    });

    resetCouponForm();
    await loadCoupons();
  } catch (error) {
    setMessage(couponFormMessage, error.message, true);
  } finally {
    submit.disabled = false;
  }
}

async function handleCouponList(event) {
  if (bulkDeleteRunning) return;
  const button = event.target.closest("button[data-action]");

  if (!button) return;

  const id = Number(button.dataset.id);
  const coupon = coupons.find((item) => Number(item.id) === id);

  if (!coupon) return;

  if (button.dataset.action === "edit") {
    editCoupon(coupon);
    return;
  }

  if (button.dataset.action === "toggle") {
    await api("/api/admin-cupones", {
      method: "PUT",
      body: JSON.stringify({
        id,
        activo: !coupon.activo,
      }),
    });

    await loadCoupons();
    return;
  }

  if (button.dataset.action === "soldout") {
    await api("/api/admin-cupones", {
      method: "PUT",
      body: JSON.stringify({
        id,
        agotado: coupon.agotado !== true,
      }),
    });

    await loadCoupons();
    return;
  }

  if (button.dataset.action === "delete") {
    if (!confirm(`¿Eliminar el cupón "${coupon.titulo}"?`)) return;

    await api(`/api/admin-cupones?id=${id}`, {
      method: "DELETE",
    });

    await loadCoupons();
  }
}

/* Importador */
function normalizeLine(line) {
  return line
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeImportedMoney(value) {
  const raw = String(value || "")
    .replace(/[^\d.,-]/g, "")
    .trim();

  if (!raw) return "";

  let normalized = raw;
  const lastComma = raw.lastIndexOf(",");
  const lastDot = raw.lastIndexOf(".");

  if (lastComma >= 0 && lastDot >= 0) {
    const decimalSeparator = lastComma > lastDot ? "," : ".";
    const thousandsSeparator = decimalSeparator === "," ? "." : ",";
    normalized = raw.split(thousandsSeparator).join("").replace(decimalSeparator, ".");
  } else if (/^\d{1,3}([.,]\d{3})+$/.test(raw)) {
    normalized = raw.replace(/[.,]/g, "");
  } else if (lastComma >= 0) {
    normalized = raw.replace(/,/g, ".");
  }

  const amount = Number(normalized);
  if (!Number.isFinite(amount)) return "";

  return `$${amount.toLocaleString("es-MX", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}

function extractMoney(line) {
  const match = String(line || "").match(/\$?\s*[\d,.]+/);
  return match ? normalizeImportedMoney(match[0]) : "";
}

function normalizeDiscountTitle(line) {
  const value = normalizeLine(line);
  const percentMatch = value.match(/([\d.,]+)\s*%\s*(?:de\s*descuento|off)?/i);

  if (percentMatch) {
    const percent = Number(percentMatch[1].replace(",", "."));
    return Number.isFinite(percent) ? `${percent.toLocaleString("es-MX")}% OFF` : "";
  }

  const amountMatch = value.match(/\$\s*[\d,.]+\s*(?:de\s*descuento|off)?/i);
  if (amountMatch) {
    const amount = extractMoney(amountMatch[0]);
    return amount ? `${amount} OFF` : "";
  }

  return /\boff\b/i.test(value) ? value : "";
}

function isValidImportLink(value) {
  try {
    const url = new URL(String(value || "").trim());
    return ["http:", "https:"].includes(url.protocol);
  } catch {
    return false;
  }
}

function detectImportFormat(lines) {
  if (lines.some((line) => /^\s*🎟️?\s*cup[oó]n\s*:/i.test(line))) {
    return "Mercado Libre";
  }

  return "Clásico";
}

function parseImportBlock(block, options = {}) {
  const lines = block
    .split("\n")
    .map(normalizeLine)
    .filter(Boolean);

  const format = detectImportFormat(lines);
  const couponLine = lines.find((line) => /^\s*🎟️?\s*cup[oó]n\s*:/i.test(line));
  const blockLink = lines.find((line) => /^https?:\/\/\S+/i.test(line)) || "";
  const generalLink = String(options.generalLink || "").trim();
  const link = options.useGeneralLink ? generalLink : blockLink;

  const minimumLine = lines.find((line) =>
    /compra\s*m[ií]nima|m[ií]nimo/i.test(line)
  );

  const detailLine = lines.find((line) => /^\s*(?:detalle\s*(?:del\s*cup[oó]n)?|descripci[oó]n)\s*:/i.test(line));

  const savingLine = lines.find((line) =>
    /ahorra\s*hasta|descuento\s*m[aá]ximo|tope/i.test(line)
  );

  const discountLine = lines.find((line) =>
    /(?:[\d.,]+\s*%|\$\s*[\d,.]+)\s*(?:de\s*descuento|off)/i.test(line)
  );

  const title = normalizeDiscountTitle(discountLine || "") ||
    normalizeDiscountTitle(lines.find((line) => /%|\boff\b|^\$\s*[\d,.]+/i.test(line)) || "");

  let code = couponLine
    ? couponLine.replace(/^\s*🎟️?\s*cup[oó]n\s*:\s*/i, "")
    : "";

  if (!code) {
    code = lines.find((line) => {
      if ([title, discountLine, blockLink, minimumLine, savingLine].includes(line)) return false;
      if (/cup[oó]n\s*:|compra|ahorra|descuento|tope/i.test(line)) return false;
      return /^[A-ZÁÉÍÓÚÑ0-9_-]{3,40}$/i.test(line.replace(/\s+/g, ""));
    }) || "";
  }

  code = code.replace(/\s+/g, "").toUpperCase();
  const compraMinima = minimumLine ? extractMoney(minimumLine) : "";
  const ahorroMaximo = savingLine ? extractMoney(savingLine) : "";
  const detalleCupon = (detailLine ? detailLine.replace(/^\s*[^:]+:\s*/, "").trim() : String(options.generalDetail || "").trim()).slice(0, 120);

  const missing = [];
  if (!title) missing.push("título");
  if (!code) missing.push("código");
  if (!link) missing.push("enlace");
  else if (!isValidImportLink(link)) missing.push("enlace válido");

  return {
    titulo: title,
    codigo: code,
    compra_minima: compraMinima,
    ahorro_maximo: ahorroMaximo,
    detalle_bancario: detalleCupon,
    enlace: link,
    categoria: "tienda",
    fecha_inicio: null,
    fecha_fin: null,
    activo: true,
    valid: missing.length === 0,
    result: missing.length ? `Falta: ${missing.join(", ")}` : "Listo",
    format,
  };
}

function renderImportSummary() {
  const validCoupons = detectedCoupons.filter((item) => item.valid);
  const fixed = validCoupons.filter((item) => /^\$/i.test(item.titulo)).length;
  const percentages = validCoupons.filter((item) => /%\s*OFF/i.test(item.titulo)).length;
  const formats = [...new Set(detectedCoupons.map((item) => item.format).filter(Boolean))];
  const generalLinkApplied = importUseGeneralLink.checked && importGeneralLink.value.trim();
  const categoryLabel = importCategory.value === "bancarios" ? "💳 Bancarios" : "🛒 Tienda";
  const expirationLabel = importExpirationTime.value
    ? `${importExpirationTime.value} h (Ciudad de México)`
    : "Sin vencimiento asignado";

  importSummary.innerHTML = `
    <strong>✓ ${validCoupons.length} cupón${validCoupons.length === 1 ? "" : "es"} listo${validCoupons.length === 1 ? "" : "s"}</strong>
    <span>${fixed} de monto fijo · ${percentages} porcentual${percentages === 1 ? "" : "es"}</span>
    <span>${categoryLabel} · 🕒 ${escapeHtml(expirationLabel)}</span>
    <span>Formato: ${escapeHtml(formats.join(" y ") || "Sin identificar")}</span>
    <span>${generalLinkApplied
      ? `🔗 Liga general: ${escapeHtml(importGeneralLink.value.trim())}`
      : "🔗 Se usarán las ligas individuales."}</span>
    <span>${importPublishNew.checked ? "✨ Se publicarán como Nuevo durante una hora." : "Sin etiqueta Nuevo."}</span>
  `;
}


function getMexicoTodayDate() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Mexico_City",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function getImportExpirationIso() {
  const time = importExpirationTime.value;
  if (!time) return null;
  return mexicoLocalToIso(`${getMexicoTodayDate()}T${time}`);
}

function analyzeImport() {
  const generalLink = importGeneralLink.value.trim();

  if (importUseGeneralLink.checked && !isValidImportLink(generalLink)) {
    detectedCoupons = [];
    importList.replaceChildren();
    importPreview.hidden = true;
    setMessage(importMessage, "Escribe una liga general válida antes de analizar.", true);
    return;
  }

  const expirationIso = getImportExpirationIso();

  detectedCoupons = importText.value
    .trim()
    .split(/\n\s*\n+/)
    .map((block) => ({
      ...parseImportBlock(block, {
        generalLink,
        generalDetail: importGeneralDetail.value,
        useGeneralLink: importUseGeneralLink.checked,
      }),
      categoria: importCategory.value,
      imagen_url: importCategory.value === "bancarios" ? "" : LOGO_CUPON_TIENDA_PREDETERMINADO,
      fecha_fin: expirationIso,
    }))
    .filter((item) => item.titulo || item.codigo || item.enlace);

  importList.replaceChildren();

  for (const coupon of detectedCoupons) {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${escapeHtml(coupon.titulo)}</td>
      <td>${escapeHtml(coupon.codigo)}</td>
      <td>${escapeHtml(coupon.compra_minima)}</td>
      <td>${escapeHtml(coupon.ahorro_maximo)}</td>
      <td>${escapeHtml(coupon.detalle_bancario || "—")}</td>
      <td>${escapeHtml(coupon.enlace)}</td>
      <td class="${coupon.valid ? "resultado-ok" : "resultado-error"}">
        ${escapeHtml(coupon.result)}
      </td>
    `;

    importList.appendChild(row);
  }

  importPreview.hidden = detectedCoupons.length === 0;
  renderImportSummary();

  const valid = detectedCoupons.filter((item) => item.valid).length;

  setMessage(
    importMessage,
    `${valid} cupones listos de ${detectedCoupons.length} detectados. Revisa la vista previa antes de publicar.`,
    valid !== detectedCoupons.length
  );
}

async function publishImport() {
  const validCoupons = detectedCoupons.filter((item) => item.valid);

  if (!validCoupons.length) {
    setMessage(importMessage, "No hay cupones válidos para publicar.", true);
    return;
  }

  const confirmation = confirm(
    `Se publicarán ${validCoupons.length} cupón${validCoupons.length === 1 ? "" : "es"}.\n\n` +
    `${validCoupons.filter((item) => /^\$/i.test(item.titulo)).length} de monto fijo\n` +
    `${validCoupons.filter((item) => /%\s*OFF/i.test(item.titulo)).length} porcentual(es)\n` +
    `Categoría: ${importCategory.value === "bancarios" ? "Bancarios" : "Tienda"}\n` +
    `Vencimiento: ${importExpirationTime.value || "Sin vencimiento"}\n` +
    `Nuevo durante 1 hora: ${importPublishNew.checked ? "Sí" : "No"}\n\n` +
    "¿Deseas continuar?"
  );

  if (!confirmation) return;

  saveImport.disabled = true;
  let published = 0;
  const errors = [];

  try {
    for (const coupon of validCoupons) {
      try {
        await api("/api/admin-cupones", {
          method: "POST",
          body: JSON.stringify({
            ...coupon,
            publicar_como_nuevo: importPublishNew.checked,
          }),
        });
        published += 1;
      } catch (error) {
        errors.push(`${coupon.codigo}: ${error.message}`);
      }
    }

    if (errors.length === 0) {
      importText.value = "";
      importPublishNew.checked = true;
      detectedCoupons = [];
      importPreview.hidden = true;
      setMessage(importMessage, `✅ Importación finalizada: ${published} cupones publicados, 0 errores.`);
    } else {
      setMessage(
        importMessage,
        `Importación parcial: ${published} publicados y ${errors.length} con error. ${errors.join(" | ")}`,
        true
      );
    }

    await loadCoupons();
  } finally {
    saveImport.disabled = false;
  }
}


function normalizarSeccionesPublicidad(valor, categoria = "ofertas_dia") {
  let valores = [];

  if (Array.isArray(valor)) {
    valores = valor;
  } else if (typeof valor === "string") {
    const texto = valor.trim();

    if (texto) {
      try {
        const parsed = JSON.parse(texto);
        valores = Array.isArray(parsed) ? parsed : [];
      } catch {
        valores = texto
          .replace(/^\{|\}$/g, "")
          .split(",")
          .map((item) =>
            item.trim().replace(/^"|"$/g, "")
          )
          .filter(Boolean);
      }
    }
  }

  const permitidas = new Set([
    "ofertas_dia",
    "ofertas_mercado_libre",
    "ofertas_amazon",
    "comunidad_anirona",
  ]);

  const unicas = [...new Set(
    valores
      .map((item) => String(item || "").trim())
      .filter((item) => permitidas.has(item))
  )];

  const categoriaNormalizada = permitidas.has(categoria)
    ? categoria
    : "ofertas_dia";

  return unicas.length ? unicas : [categoriaNormalizada];
}


function updateCouponValidationByPlatform({
  recalculate = true,
  showMessage = true,
} = {}) {
  adPriceCoupon.disabled = false;
  adCouponCode.disabled = false;

  return recalculate
    ? applyBestCouponToAdForm({ showMessage })
    : null;
}

const AD_SECTION_LABELS = {
  ofertas_dia: "Ofertas del día",
  ofertas_mercado_libre: "Ofertas Mercado Libre",
  ofertas_amazon: "Ofertas Amazon",
  comunidad_anirona: "Comunidad Anirona",
};


/* ================= CÁLCULO AUTOMÁTICO DE CUPONES ================= */
function parseMoney(value) {
  if (typeof value === "number" && Number.isFinite(value)) return value;

  let text = String(value || "")
    .trim()
    .replace(/\s+/g, "")
    .replace(/MXN/gi, "")
    .replace(/\$/g, "");

  if (!text) return 0;

  if (text.includes(",") && text.includes(".")) {
    text = text.replace(/,/g, "");
  } else if (text.includes(",")) {
    const decimals = text.split(",").pop();
    text = decimals.length <= 2
      ? text.replace(",", ".")
      : text.replace(/,/g, "");
  } else if (text.includes(".")) {
    const parts = text.split(".");
    const last = parts.at(-1);

    if (parts.length > 2 || (last.length === 3 && parts[0].length <= 3)) {
      text = text.replace(/\./g, "");
    }
  }

  const number = Number(text.replace(/[^\d.-]/g, ""));
  return Number.isFinite(number) ? Math.max(0, number) : 0;
}

function formatMoney(value) {
  const number = Number(value) || 0;

  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: Number.isInteger(number) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(number);
}

function activeStoreCoupons() {
  const now = Date.now();

  return coupons.filter((coupon) => {
    if (!coupon.activo) return false;

    const categoria = String(coupon.categoria || "tienda").toLowerCase();
    const elegible =
      categoria === "tienda" ||
      (categoria === "exclusivo" && coupon.considerar_compartir === true);

    if (!elegible) return false;

    const start = coupon.fecha_inicio
      ? new Date(coupon.fecha_inicio).getTime()
      : null;
    const end = coupon.fecha_fin
      ? new Date(coupon.fecha_fin).getTime()
      : null;

    if (start !== null && Number.isFinite(start) && start > now) return false;
    if (end !== null && Number.isFinite(end) && end <= now) return false;

    return Boolean(String(coupon.codigo || "").trim());
  });
}

function calculateCouponDiscount(coupon, productPrice) {
  const minimum = parseMoney(coupon.compra_minima);
  if (productPrice <= 0 || productPrice < minimum) return null;

  const title = String(coupon.titulo || "").toUpperCase();
  const maximum = parseMoney(coupon.ahorro_maximo);
  const percentMatch = title.match(/(\d+(?:[.,]\d+)?)\s*%/);
  const fixedMatch = title.match(/\$?\s*([\d,.]+)\s*(?:OFF|DE DESCUENTO)/i);

  let discount = 0;

  if (percentMatch) {
    const percentage = Number(percentMatch[1].replace(",", "."));
    discount = productPrice * (percentage / 100);
    if (maximum > 0) discount = Math.min(discount, maximum);
  } else if (fixedMatch) {
    discount = parseMoney(fixedMatch[1]);
    if (maximum > 0) discount = Math.min(discount, maximum);
  } else if (maximum > 0) {
    discount = maximum;
  }

  discount = Math.min(Math.max(discount, 0), productPrice);
  if (discount <= 0) return null;

  return {
    coupon,
    discount,
    finalPrice: productPrice - discount,
    minimum,
  };
}

function findBestCoupon(productPrice) {
  return activeStoreCoupons()
    .map((coupon) => calculateCouponDiscount(coupon, productPrice))
    .filter(Boolean)
    .sort((a, b) => {
      if (b.discount !== a.discount) return b.discount - a.discount;
      return b.minimum - a.minimum;
    })[0] || null;
}

function applyBestCouponToAdForm({ showMessage = true } = {}) {
  const price = parseMoney(adPricePublished.value);
  const recommendation = findBestCoupon(price);

  if (!price) {
    adPriceCoupon.value = "";
    adCouponCode.value = "";

    if (showMessage) {
      adCouponRecommendation.textContent =
        "Escribe el precio publicado para calcular el mejor cupón.";
      adCouponRecommendation.className = "recomendacion-cupon";
    }

    return null;
  }

  if (!recommendation) {
    adPriceCoupon.value = "";
    adCouponCode.value = "";

    if (showMessage) {
      adCouponRecommendation.textContent =
        "No existe un cupón activo y vigente que aplique a este precio.";
      adCouponRecommendation.className =
        "recomendacion-cupon sin-cupon";
    }

    return null;
  }

  adCouponCode.value = recommendation.coupon.codigo;
  adPriceCoupon.value = formatMoney(recommendation.finalPrice);

  if (showMessage) {
    adCouponRecommendation.textContent =
      `${recommendation.coupon.codigo}: ahorro estimado de ` +
      `${formatMoney(recommendation.discount)}.`;
    adCouponRecommendation.className =
      "recomendacion-cupon con-cupon";
  }

  return recommendation;
}

function renderBulkPrices() {
  bulkPricesList.replaceChildren();
  const productos = ads.filter(esProductoPublicidad);

  if (!productos.length) {
    bulkPricesList.innerHTML =
      '<tr><td colspan="5">No hay productos registrados.</td></tr>';
    return;
  }

  for (const ad of productos) {
    const currentPrice = parseMoney(ad.precio_publicado);
    const platform =
      String(ad.plataforma || "").toLowerCase() === "amazon"
        ? "amazon"
        : "mercadolibre";
    const recommendation =
      platform === "amazon"
        ? null
        : findBestCoupon(currentPrice);
    const row = document.createElement("tr");

    row.dataset.id = String(ad.id);
    row.dataset.platform = platform;
    row.innerHTML = `
      <td>
        <strong>${escapeHtml(ad.titulo)}</strong>

        <a
          class="producto-enlace-revision"
          href="${escapeHtml(ad.enlace || "#")}"
          target="_blank"
          rel="noopener noreferrer"
          ${ad.enlace ? "" : 'aria-disabled="true"'}
        >
          Abrir producto en ${String(ad.enlace || "").includes("amazon") ? "Amazon" : "Mercado Libre"}
        </a>

        <small class="producto-secciones">
          ${escapeHtml(
            normalizarSeccionesPublicidad(ad.secciones, ad.categoria)
              .map((value) => AD_SECTION_LABELS[value] || value)
              .join(", ")
          )}
        </small>
      </td>
      <td>${currentPrice ? escapeHtml(formatMoney(currentPrice)) : "Sin precio"}</td>
      <td>
        <input
          class="precio-masivo-input"
          type="text"
          inputmode="decimal"
          value="${escapeHtml(ad.precio_publicado || "")}"
          data-original="${escapeHtml(ad.precio_publicado || "")}"
          aria-label="Nuevo precio de ${escapeHtml(ad.titulo)}"
          placeholder="$0"
        />
      </td>
      <td class="cupon-masivo">
        ${platform === "amazon"
          ? `<span>No aplica para Amazon</span>`
          : recommendation
            ? `<strong>${escapeHtml(recommendation.coupon.codigo)}</strong>
               <small>Ahorra ${escapeHtml(formatMoney(recommendation.discount))}</small>`
            : `<span>Sin cupón aplicable</span>`}
      </td>
      <td class="precio-final-masivo">
        ${recommendation
          ? escapeHtml(formatMoney(recommendation.finalPrice))
          : "—"}
      </td>
    `;

    bulkPricesList.appendChild(row);
  }
}

function recalculateBulkPriceRow(row) {
  const input = row.querySelector(".precio-masivo-input");
  const couponCell = row.querySelector(".cupon-masivo");
  const finalCell = row.querySelector(".precio-final-masivo");
  const price = parseMoney(input.value);
  const isAmazon = row.dataset.platform === "amazon";
  const recommendation = isAmazon ? null : findBestCoupon(price);

  row.dataset.price = price ? formatMoney(price) : "";
  row.dataset.coupon = recommendation?.coupon.codigo || "";
  row.dataset.finalPrice = recommendation
    ? formatMoney(recommendation.finalPrice)
    : "";

  if (isAmazon) {
    couponCell.innerHTML = "<span>No aplica para Amazon</span>";
    finalCell.textContent = "—";
    return;
  }

  if (!price) {
    couponCell.innerHTML = "<span>Ingresa un precio</span>";
    finalCell.textContent = "—";
    return;
  }

  if (!recommendation) {
    couponCell.innerHTML = "<span>Sin cupón aplicable</span>";
    finalCell.textContent = "—";
    return;
  }

  couponCell.innerHTML = `
    <strong>${escapeHtml(recommendation.coupon.codigo)}</strong>
    <small>Ahorra ${escapeHtml(formatMoney(recommendation.discount))}</small>
  `;
  finalCell.textContent = formatMoney(recommendation.finalPrice);
}

function recalculateAllBulkPrices() {
  bulkPricesList
    .querySelectorAll("tr[data-id]")
    .forEach(recalculateBulkPriceRow);

  setMessage(
    bulkPricesMessage,
    "Cálculos actualizados. Revisa los resultados antes de guardar."
  );
}

async function saveAllBulkPrices() {
  const rows = [...bulkPricesList.querySelectorAll("tr[data-id]")];

  const changes = rows
    .map((row) => {
      recalculateBulkPriceRow(row);

      const input = row.querySelector(".precio-masivo-input");
      const originalPrice = parseMoney(input.dataset.original);
      const currentPrice = parseMoney(input.value);

      const product = ads.find(
        (item) => Number(item.id) === Number(row.dataset.id)
      );

      const originalCoupon = String(product?.codigo_cupon || "").trim();
      const originalFinalPrice = parseMoney(product?.precio_cupon);

      const calculatedCoupon = String(row.dataset.coupon || "").trim();
      const calculatedFinalPrice = parseMoney(row.dataset.finalPrice);

      const priceChanged = currentPrice !== originalPrice;
      const couponChanged = calculatedCoupon !== originalCoupon;
      const finalPriceChanged =
        calculatedFinalPrice !== originalFinalPrice;

      if (!priceChanged && !couponChanged && !finalPriceChanged) {
        return null;
      }

      return {
        id: Number(row.dataset.id),
        precio_publicado: row.dataset.price,
        codigo_cupon: calculatedCoupon,
        precio_cupon: row.dataset.finalPrice,
        plataforma:
          product?.plataforma === "amazon"
            ? "amazon"
            : "mercadolibre",
        row,
      };
    })
    .filter(Boolean);

  if (!changes.length) {
    setMessage(bulkPricesMessage, "No hay cambios de precio o cupón para guardar.");
    return;
  }

  saveBulkPrices.disabled = true;
  recalculateBulkPrices.disabled = true;
  setMessage(
    bulkPricesMessage,
    `Actualizando ${changes.length} productos...`
  );

  const results = await Promise.allSettled(
    changes.map((change) =>
      api("/api/admin-publicidad", {
        method: "PUT",
        body: JSON.stringify({
          id: change.id,
          precio_publicado: change.precio_publicado,
          codigo_cupon: change.codigo_cupon,
          precio_cupon: change.precio_cupon,
          plataforma: change.plataforma,
        }),
      })
    )
  );

  const correct = results.filter(
    (result) => result.status === "fulfilled"
  ).length;
  const errors = results.length - correct;

  if (correct) {
    await loadAds();
  }

  setMessage(
    bulkPricesMessage,
    `${correct} productos actualizados.` +
      (errors ? ` ${errors} no pudieron guardarse.` : ""),
    errors > 0
  );

  saveBulkPrices.disabled = false;
  recalculateBulkPrices.disabled = false;
}

let adPriceTimer = null;

/* ================= PUBLICIDAD ================= */
const MARCA_BANNER_CUPONES = "[BANNER_CUPONES]";

function esBannerCupones(ad) {
  return String(ad?.descripcion || "")
    .trim()
    .startsWith(MARCA_BANNER_CUPONES);
}

function descripcionVisibleAd(ad) {
  const descripcion = String(ad?.descripcion || "").trim();
  if (!descripcion.startsWith(MARCA_BANNER_CUPONES)) return descripcion;
  return descripcion.slice(MARCA_BANNER_CUPONES.length).trim();
}

function descripcionParaGuardarAd() {
  const descripcion = adDescription.value.trim().slice(0, 250);
  if (!adEsBannerCupones?.checked) return descripcion;
  return `${MARCA_BANNER_CUPONES}${descripcion ? ` ${descripcion}` : ""}`;
}

const DURACION_NUEVO_PRODUCTO_MS = 5 * 24 * 60 * 60 * 1000;

function productoNuevoVigente(ad) {
  if (!ad?.es_nuevo || !ad?.fecha_nuevo) return false;
  const fecha = new Date(ad.fecha_nuevo).getTime();
  return Number.isFinite(fecha) && Date.now() - fecha < DURACION_NUEVO_PRODUCTO_MS;
}

function resetAdForm() {
  adForm.reset();
  adId.value = "";
  adImageUrl.value = "";
  adLinkMercadoLibre.value = "";
  adDisponibleMercadoLibre.checked = true;
  if (adLinkAmazon) adLinkAmazon.value = "";
  if (adDisponibleAmazon) adDisponibleAmazon.checked = true;
  if (adPrecioMercadoLibre) adPrecioMercadoLibre.value = "";
  if (adPrecioAmazon) adPrecioAmazon.value = "";
  adEsNuevo.checked = false;
  adFechaNuevo.value = "";
  adEsMasVendido.checked = false;
  adEsOtraRecomendacion.checked = false;
  if (adEsBannerCupones) adEsBannerCupones.checked = false;
  adPricePublished.value = "";
  adPriceCoupon.value = "";
  adCouponCode.value = "";
  updateCouponValidationByPlatform({
    recalculate: false,
    showMessage: false,
  });
  adActive.checked = true;
  adPreviewWrapper.hidden = true;
  adPreview.src = "";
  adFormTitle.textContent = "Agregar producto";
  cancelAd.hidden = true;
  setMessage(adFormMessage);
  adCouponRecommendation.textContent =
    "Escribe el precio publicado para calcular el mejor cupón.";
  adCouponRecommendation.className = "recomendacion-cupon";
}

function editAd(ad) {
  adId.value = ad.id;
  adTitle.value = ad.titulo || "";
  adDescription.value = descripcionVisibleAd(ad);
  if (adEsBannerCupones) adEsBannerCupones.checked = esBannerCupones(ad);
  const enlaceLegacy = String(ad.enlace || "").trim();
  const enlaceMercadoLibreGuardado = String(ad.enlace_mercado_libre || "").trim();
  const enlaceAmazonGuardado = String(ad.enlace_amazon || "").trim();
  const usaSoloEnlaceLegacy = !enlaceMercadoLibreGuardado && !enlaceAmazonGuardado && enlaceLegacy;

  adLinkMercadoLibre.value = enlaceMercadoLibreGuardado ||
    (usaSoloEnlaceLegacy && ad.plataforma !== "amazon" ? enlaceLegacy : "");
  adDisponibleMercadoLibre.checked = ad.disponible_mercado_libre !== false;
  if (adLinkAmazon) adLinkAmazon.value = enlaceAmazonGuardado ||
    (usaSoloEnlaceLegacy && ad.plataforma === "amazon" ? enlaceLegacy : "");
  if (adDisponibleAmazon) adDisponibleAmazon.checked = ad.disponible_amazon !== false;
  if (adPrecioMercadoLibre) adPrecioMercadoLibre.value = ad.precio_mercado_libre || "";
  if (adPrecioAmazon) adPrecioAmazon.value = ad.precio_amazon || "";
  // Al editar, las casillas deben reflejar exactamente lo que está guardado.
  // La vigencia de 5 días sólo controla la etiqueta/orden público, no el estado del checkbox.
  adEsNuevo.checked = valorBooleanoAdmin(ad.es_nuevo);
  adFechaNuevo.value = adEsNuevo.checked ? String(ad.fecha_nuevo || "") : "";
  adEsMasVendido.checked = valorBooleanoAdmin(ad.es_mas_vendido);
  adEsOtraRecomendacion.checked = valorBooleanoAdmin(ad.es_otra_recomendacion);
  adPricePublished.value = ad.precio_publicado || "";
  adPriceCoupon.value = ad.precio_cupon || "";
  adCouponCode.value = ad.codigo_cupon || "";
  updateCouponValidationByPlatform();
  adActive.checked = Boolean(ad.activo);
  adImageUrl.value = ad.imagen_url || "";

  adPreview.src = ad.imagen_url || "";
  adPreviewWrapper.hidden = !ad.imagen_url;

  adFormTitle.textContent = `Editar: ${ad.titulo}`;
  cancelAd.hidden = false;

  adFormTitle.scrollIntoView({ behavior: "smooth", block: "start" });
  adTitle.focus({ preventScroll: true });
}

function adMarketplaceLinks(ad) {
  const mercadoLibre = String(ad.enlace_mercado_libre || "").trim();
  const amazon = String(ad.enlace_amazon || "").trim();
  const legacy = String(ad.enlace || "").trim();
  const plataforma = String(ad.plataforma || "").toLowerCase();

  return {
    mercadoLibre: mercadoLibre || (!amazon && plataforma !== "amazon" ? legacy : ""),
    amazon: amazon || (!mercadoLibre && plataforma === "amazon" ? legacy : ""),
  };
}

function productWebUrl(ad) {
  const url = new URL("https://ofertasimperdibles.store/");
  url.searchParams.set("seccion", "anirona");
  url.searchParams.set("novedad_tipo", "producto");
  url.searchParams.set("novedad_id", String(ad.id));
  return url.toString();
}

function updateAdsSummary() {
  const publicaciones = ads.filter(esProductoPublicidad);
  if (adsTotal) adsTotal.textContent = String(publicaciones.length);
  if (adsNew) adsNew.textContent = String(publicaciones.filter(productoNuevoVigente).length);
  if (adsBestSellers) adsBestSellers.textContent = String(publicaciones.filter((ad) => valorBooleanoAdmin(ad.es_mas_vendido)).length);
  if (adsRecommendations) adsRecommendations.textContent = String(publicaciones.filter((ad) => valorBooleanoAdmin(ad.es_otra_recomendacion)).length);
}

function filteredAds() {
  const query = String(adSearch?.value || "").trim().toLocaleLowerCase("es");
  const publicaciones = ads.filter(esProductoPublicidad);
  if (!query) return publicaciones;

  return publicaciones.filter((ad) => {
    const links = adMarketplaceLinks(ad);
    return [
      ad.titulo,
      descripcionVisibleAd(ad),
      links.mercadoLibre,
      links.amazon,
      valorBooleanoAdmin(ad.es_mas_vendido) ? "más vendido" : "",
      productoNuevoVigente(ad) ? "nuevo" : "",
      valorBooleanoAdmin(ad.es_otra_recomendacion) ? "otra recomendación" : "",
    ].some((value) => String(value || "").toLocaleLowerCase("es").includes(query));
  });
}

function renderAdBadges(ad) {
  const badges = [];
  if (productoNuevoVigente(ad)) badges.push('<span class="publicacion-badge badge-nuevo">NUEVO</span>');
  if (valorBooleanoAdmin(ad.es_mas_vendido)) badges.push('<span class="publicacion-badge badge-mas-vendido">MÁS VENDIDO</span>');
  if (valorBooleanoAdmin(ad.es_otra_recomendacion)) badges.push('<span class="publicacion-badge badge-recomendacion">OTRA RECOMENDACIÓN</span>');
  if (esBannerCupones(ad)) badges.push('<span class="publicacion-badge badge-banner">BANNER CUPONES</span>');
  if (!ad.activo) badges.push('<span class="publicacion-badge badge-inactivo">INACTIVA</span>');
  return badges.join("");
}

function renderAds() {
  adList.replaceChildren();
  updateAdsSummary();

  const visibleAds = filteredAds();
  if (!visibleAds.length) {
    adList.innerHTML = ads.some(esProductoPublicidad)
      ? "<p>No se encontraron publicaciones con ese criterio.</p>"
      : "<p>No hay productos registrados en Publicidad.</p>";
    return;
  }

  const fragment = document.createDocumentFragment();
  for (const ad of visibleAds) {
    const links = adMarketplaceLinks(ad);
    const item = document.createElement("article");
    item.className = "ad-item ad-item-productivo";

    const quickLinks = [
      links.mercadoLibre
        ? `<a class="acceso-marketplace-logo" href="${escapeHtml(links.mercadoLibre)}" target="_blank" rel="noopener noreferrer" aria-label="Abrir ${escapeHtml(ad.titulo)} en Mercado Libre" title="Abrir en Mercado Libre"><img src="../img/mercado-libre-boton.png" alt="Mercado Libre" /></a>`
        : "",
      links.amazon
        ? `<a class="acceso-marketplace-logo" href="${escapeHtml(links.amazon)}" target="_blank" rel="noopener noreferrer" aria-label="Abrir ${escapeHtml(ad.titulo)} en Amazon" title="Abrir en Amazon"><img src="../img/amazon-boton.png" alt="Amazon" /></a>`
        : "",
      links.mercadoLibre
        ? `<button class="acceso-rapido acceso-copiar acceso-copiar-ml" data-action="copy-link-ml" data-id="${ad.id}" type="button">Copiar ML</button>`
        : "",
      `<a class="acceso-rapido acceso-web" href="${escapeHtml(productWebUrl(ad))}" target="_blank" rel="noopener noreferrer" aria-label="Ver ${escapeHtml(ad.titulo)} en la página">WEB</a>`,
    ].join("");

    item.innerHTML = `
      <img src="${escapeHtml(ad.imagen_url)}" alt="" loading="lazy" />

      <div class="ad-info">
        <div class="publicacion-titulo-fila">
          <h3>${escapeHtml(ad.titulo)}</h3>
          <div class="publicacion-badges">${renderAdBadges(ad)}</div>
        </div>
        <div class="accesos-rapidos" aria-label="Accesos rápidos">
          ${quickLinks}
        </div>

        <small>
          Clics: ${Number(ad.clics || 0)} ·
          Visitas: ${Number(ad.visitas || 0)}
        </small>
      </div>

      <div class="ad-actions">
        <button class="compartir-producto" data-action="share-product" data-id="${ad.id}" type="button">Compartir</button>
        <button class="editar" data-action="edit" data-id="${ad.id}" type="button">Editar</button>
        <button class="duplicar" data-action="duplicate" data-id="${ad.id}" type="button">Duplicar</button>
        <button class="estado" data-action="toggle" data-id="${ad.id}" type="button">
          ${ad.activo ? "Desactivar" : "Activar"}
        </button>
        <button class="eliminar" data-action="delete" data-id="${ad.id}" type="button">Eliminar</button>
      </div>
    `;

    fragment.appendChild(item);
  }

  adList.appendChild(fragment);
}



/* ================= OFERTAZO ADMIN ================= */
function esRegistroOfertazo(ad) {
  const sections = normalizarSeccionesPublicidad(ad?.secciones, ad?.categoria);
  return sections.includes("ofertas_mercado_libre") || ad?.categoria === "ofertas_mercado_libre";
}

function esProductoPublicidad(ad) {
  return !esBannerCupones(ad) && !esRegistroOfertazo(ad);
}

function ofertazoLocalDateTime(value) {
  if (!value) return "";
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return "";
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function resetOfertazoForm() {
  if (!ofertazoForm) return;
  ofertazoForm.reset();
  ofertazoId.value = "";
  ofertazoImageUrl.value = "";
  ofertazoOrden.value = "0";
  ofertazoActivo.checked = true;
  ofertazoPreview.src = "";
  ofertazoPreviewWrapper.hidden = true;
  ofertazoFormTitle.textContent = "Agregar producto";
  cancelarOfertazo.hidden = true;
  setMessage(ofertazoFormMessage, "");
}

function editarOfertazo(ad) {
  ofertazoId.value = ad.id;
  ofertazoCategoria.value = ad.categoria_producto || "";
  ofertazoTitulo.value = ad.titulo || "";
  ofertazoPrecioActual.value = ad.precio_publicado || "";
  ofertazoPrecioAnterior.value = ad.precio_anterior || "";
  ofertazoExpira.value = ofertazoLocalDateTime(ad.fecha_expiracion);
  ofertazoOrden.value = Number(ad.orden || 0);
  ofertazoEnlace.value = ad.enlace_mercado_libre || ad.enlace || "";
  ofertazoDescripcion.value = ad.descripcion || "";
  ofertazoImageUrl.value = ad.imagen_url || "";
  ofertazoActivo.checked = Boolean(ad.activo);
  if (ad.imagen_url) {
    ofertazoPreview.src = ad.imagen_url;
    ofertazoPreviewWrapper.hidden = false;
  }
  ofertazoFormTitle.textContent = `Editar: ${ad.titulo || "producto"}`;
  cancelarOfertazo.hidden = false;
  setMessage(ofertazoFormMessage, "");
  window.scrollTo({ top: ofertazoSection.offsetTop, behavior: "smooth" });
}

function renderOfertazoAdmin() {
  if (!ofertazoLista) return;
  const items = ads.filter(esRegistroOfertazo).sort((a,b) => Number(a.orden||0)-Number(b.orden||0) || Number(a.id||0)-Number(b.id||0));
  ofertazoLista.replaceChildren();
  if (!items.length) {
    ofertazoLista.innerHTML = "<p>No hay productos registrados en Ofertazo.</p>";
    setMessage(ofertazoListMessage, "0 productos en Ofertazo.");
    return;
  }
  const fragment = document.createDocumentFragment();
  for (const ad of items) {
    const item = document.createElement("article");
    item.className = "ofertazo-admin-item";
    const actual = String(ad.precio_publicado || "").trim();
    const anterior = String(ad.precio_anterior || "").trim();
    const expira = ad.fecha_expiracion ? new Date(ad.fecha_expiracion).toLocaleString("es-MX", {dateStyle:"short", timeStyle:"short"}) : "Sin vencimiento";
    item.innerHTML = `
      <img src="${escapeHtml(ad.imagen_url || "")}" alt="" loading="lazy" />
      <div class="ofertazo-admin-info">
        <span class="ofertazo-admin-badge">OFERTAZO</span>
        <h3>${escapeHtml(ad.titulo || "Sin título")}</h3>
        <p>${escapeHtml(ad.categoria_producto || "Sin categoría")} · <span class="ofertazo-admin-precio">${escapeHtml(actual || "Sin precio")}</span>${anterior ? ` · Antes ${escapeHtml(anterior)}` : ""}</p>
        <small>Orden: ${Number(ad.orden||0)} · ${ad.activo ? "Activo" : "Inactivo"} · Expira: ${escapeHtml(expira)} · Visitas: ${Number(ad.visitas||0)}</small>
      </div>
      <div class="ofertazo-admin-acciones">
        <button class="editar" data-ofertazo-action="edit" data-id="${ad.id}" type="button">Editar</button>
        <button class="estado" data-ofertazo-action="toggle" data-id="${ad.id}" type="button">${ad.activo ? "Desactivar" : "Activar"}</button>
        <button class="eliminar" data-ofertazo-action="delete" data-id="${ad.id}" type="button">Eliminar</button>
      </div>`;
    fragment.appendChild(item);
  }
  ofertazoLista.appendChild(fragment);
  setMessage(ofertazoListMessage, `${items.length} producto${items.length===1?"":"s"} en Ofertazo.`);
}

async function subirImagenOfertazo() {
  const file = ofertazoImagen?.files?.[0];
  if (!file) return ofertazoImageUrl.value;
  if (!file.type.startsWith("image/")) throw new Error("Selecciona una imagen válida.");
  const dataUrl = await optimizeImage(file);
  const result = await api("/api/admin-publicidad-imagen", {
    method: "POST",
    body: JSON.stringify({ data_url: dataUrl, nombre: file.name }),
  });
  return result.imagen_url;
}

async function guardarOfertazo(event) {
  event.preventDefault();
  const submit = ofertazoForm.querySelector('button[type="submit"]');
  submit.disabled = true;
  setMessage(ofertazoFormMessage, "Guardando producto...");
  try {
    const imageUrl = await subirImagenOfertazo();
    if (!imageUrl) throw new Error("Selecciona una foto del producto.");
    const link = ofertazoEnlace.value.trim();
    if (!link) throw new Error("Ingresa el enlace de Mercado Libre.");
    const payload = {
      titulo: ofertazoTitulo.value.trim(),
      descripcion: ofertazoDescripcion.value.trim().slice(0, 150),
      categoria_producto: ofertazoCategoria.value.trim(),
      precio_publicado: ofertazoPrecioActual.value.trim(),
      precio_anterior: ofertazoPrecioAnterior.value.trim(),
      fecha_expiracion: ofertazoExpira.value ? new Date(ofertazoExpira.value).toISOString() : null,
      enlace: link,
      enlace_mercado_libre: link,
      enlace_amazon: "",
      plataforma: "mercadolibre",
      categoria: "ofertas_mercado_libre",
      secciones: ["ofertas_mercado_libre"],
      imagen_url: imageUrl,
      orden: Number(ofertazoOrden.value) || 0,
      activo: ofertazoActivo.checked,
    };
    if (!payload.titulo || !payload.precio_publicado) throw new Error("Nombre y precio de oferta son obligatorios.");
    const id = Number(ofertazoId.value);
    await api("/api/admin-publicidad", { method: id ? "PUT" : "POST", body: JSON.stringify(id ? {id, ...payload} : payload) });
    resetOfertazoForm();
    await loadAds();
    renderOfertazoAdmin();
    setMessage(ofertazoFormMessage, id ? "Producto actualizado." : "Producto agregado a Ofertazo.");
  } catch (error) {
    setMessage(ofertazoFormMessage, error.message, true);
  } finally {
    submit.disabled = false;
  }
}

async function manejarListaOfertazo(event) {
  const button = event.target.closest("button[data-ofertazo-action]");
  if (!button) return;
  const id = Number(button.dataset.id);
  const ad = ads.find((item) => Number(item.id) === id && esRegistroOfertazo(item));
  if (!ad) return;
  const action = button.dataset.ofertazoAction;
  if (action === "edit") return editarOfertazo(ad);
  if (action === "toggle") {
    await api("/api/admin-publicidad", {method:"PUT", body:JSON.stringify({id, activo:!ad.activo})});
    await loadAds(); renderOfertazoAdmin(); return;
  }
  if (action === "delete") {
    if (!confirm(`¿Eliminar de Ofertazo "${ad.titulo}"?`)) return;
    await api(`/api/admin-publicidad?id=${id}`, {method:"DELETE"});
    await loadAds(); renderOfertazoAdmin();
  }
}

/* ================= COMPARTIR PRODUCTO CON CUPÓN ================= */
function activeProductShareCoupons() {
  const now = Date.now();

  return coupons.filter((coupon) => {
    if (!coupon.activo || coupon.agotado === true || !String(coupon.codigo || "").trim()) return false;

    const categoria = String(coupon.categoria || "tienda").trim().toLowerCase();
    if (categoria !== "tienda") return false;

    const start = coupon.fecha_inicio ? new Date(coupon.fecha_inicio).getTime() : null;
    const end = coupon.fecha_fin ? new Date(coupon.fecha_fin).getTime() : null;
    if (start !== null && Number.isFinite(start) && start > now) return false;
    if (end !== null && Number.isFinite(end) && end <= now) return false;
    return true;
  });
}

function couponOptionsForPrice(productPrice) {
  return activeProductShareCoupons()
    .map((coupon) => calculateCouponDiscount(coupon, productPrice))
    .filter(Boolean)
    .sort((a, b) => {
      if (b.discount !== a.discount) return b.discount - a.discount;
      return b.minimum - a.minimum;
    });
}

function productShareLink(ad) {
  const links = adMarketplaceLinks(ad);
  return links.mercadoLibre || links.amazon || ad.enlace || productWebUrl(ad);
}

function formatProductShareTitle(value) {
  const title = String(value || "Producto").trim().replace(/^\*+|\*+$/g, "");
  const match = title.match(/^([^|]+(?:OFF|DE DESCUENTO))\s*\|\s*(.+)$/i);
  if (!match) return `*${title}*`;
  return `*${match[1].trim()}* | ${match[2].trim()}`;
}

function buildProductShareText(ad, productPrice, recommendation) {
  const link = productShareLink(ad);
  const title = formatProductShareTitle(ad.titulo);
  const priceText = formatMoney(productPrice);
  const lines = [
    title,
    "",
    `💰 Precio actual: *${priceText}*`,
    `🛒 Consíguelo aquí con descuento: ${link}`,
  ];

  if (recommendation) {
    lines.push(`🎟️ Usa el cupón: ${recommendation.coupon.codigo} y paga solo *${formatMoney(recommendation.finalPrice)}*`);
  }

  lines.push("", "Consulta y canjea más cupones aquí 👇", "https://ofertasimperdibles.store/");
  return lines.join("\n");
}

function buildQuickProductShareText({ title, price, link, recommendation }) {
  return buildProductShareText({ titulo: title, enlace_mercado_libre: link, enlace: link, plataforma: "mercadolibre" }, price, recommendation);
}

function ensureProductShareDialog() {
  let dialog = document.querySelector("#compartir-producto-dialogo");
  if (dialog) return dialog;

  dialog = document.createElement("dialog");
  dialog.id = "compartir-producto-dialogo";
  dialog.className = "compartir-producto-dialogo";
  dialog.innerHTML = `
    <form method="dialog" class="compartir-producto-panel">
      <div class="compartir-producto-cabecera">
        <div>
          <span class="compartir-producto-etiqueta">Texto listo para WhatsApp</span>
          <h3 id="compartir-producto-titulo">Compartir producto</h3>
        </div>
        <button class="compartir-producto-cerrar" value="cancel" type="submit" aria-label="Cerrar">×</button>
      </div>

      <label class="compartir-producto-precio">
        <span>Precio actual del producto</span>
        <input id="compartir-producto-precio" inputmode="decimal" autocomplete="off" placeholder="$0" />
      </label>

      <div id="compartir-producto-cupones" class="compartir-producto-cupones"></div>

      <label class="compartir-producto-texto-label" for="compartir-producto-texto">Vista previa</label>
      <textarea id="compartir-producto-texto" rows="7" readonly></textarea>

      <p id="compartir-producto-mensaje" class="mensaje" aria-live="polite"></p>

      <div class="compartir-producto-acciones">
        <button id="compartir-producto-copiar" class="boton-principal" type="button">📋 Copiar texto</button>
        <button class="boton-secundario" value="cancel" type="submit">Cerrar</button>
      </div>
    </form>`;

  document.body.appendChild(dialog);
  return dialog;
}

function openProductShareDialog(ad) {
  const dialog = ensureProductShareDialog();
  const title = dialog.querySelector("#compartir-producto-titulo");
  const priceInput = dialog.querySelector("#compartir-producto-precio");
  const couponList = dialog.querySelector("#compartir-producto-cupones");
  const textArea = dialog.querySelector("#compartir-producto-texto");
  const message = dialog.querySelector("#compartir-producto-mensaje");
  const copyButton = dialog.querySelector("#compartir-producto-copiar");

  title.textContent = ad.titulo || "Compartir producto";
  priceInput.value = ad.precio_publicado || "";
  couponList.replaceChildren();
  textArea.value = "";
  setMessage(message);

  const update = () => {
    const price = parseMoney(priceInput.value);
    couponList.replaceChildren();

    if (!price) {
      textArea.value = buildProductShareText(ad, 0, null).replace(
        "💰 Precio actual: *$0*",
        "💰 Precio actual: *Ingresa el precio*"
      );
      couponList.innerHTML = '<p class="compartir-producto-ayuda">Ingresa el precio para buscar los cupones que aplican.</p>';
      copyButton.disabled = true;
      return;
    }

    const options = couponOptionsForPrice(price);
    let selected = options[0] || null;

    if (!options.length) {
      couponList.innerHTML = '<p class="compartir-producto-ayuda">No hay cupones activos que cumplan la compra mínima. Puedes copiar el producto solo con su precio actual.</p>';
    } else {
      options.forEach((option, index) => {
        const label = document.createElement("label");
        label.className = "compartir-producto-cupon";
        label.innerHTML = `
          <input type="radio" name="compartir-cupon" value="${escapeHtml(String(option.coupon.id || option.coupon.codigo))}" ${index === 0 ? "checked" : ""}>
          <span class="compartir-producto-cupon-contenido">
            <span class="compartir-producto-cupon-fila">
              <strong>${escapeHtml(option.coupon.codigo)}</strong>
              ${index === 0 ? '<em>🏆 Mejor ahorro</em>' : ""}
            </span>
            <span>${escapeHtml(option.coupon.titulo || "Cupón")}</span>
            <small>Ahorro ${escapeHtml(formatMoney(option.discount))} · Paga ${escapeHtml(formatMoney(option.finalPrice))}</small>
          </span>`;
        label.querySelector("input").addEventListener("change", () => {
          selected = option;
          textArea.value = buildProductShareText(ad, price, selected);
        });
        couponList.appendChild(label);
      });
    }

    textArea.value = buildProductShareText(ad, price, selected);
    copyButton.disabled = false;
  };

  priceInput.oninput = update;
  copyButton.onclick = async () => {
    try {
      await copyTextSafely(textArea.value);
      setMessage(message, "✅ Texto copiado. Ya puedes pegarlo en WhatsApp o Facebook.");
    } catch (error) {
      setMessage(message, error.message, true);
    }
  };

  update();
  dialog.showModal();
  window.setTimeout(() => {
    priceInput.focus();
    priceInput.select();
  }, 50);
}

async function copyTextSafely(text) {
  if (!text) throw new Error("Esta publicación no tiene enlace disponible.");
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();
  if (!copied) throw new Error("No fue posible copiar el enlace.");
}

function duplicateAd(ad) {
  editAd(ad);
  adId.value = "";
  adFormTitle.textContent = `Duplicar: ${ad.titulo}`;
  adTitle.value = `${ad.titulo} (copia)`;
  cancelAd.hidden = false;
  setMessage(adFormMessage, "Copia preparada. Cambia lo necesario y guarda como una publicación nueva.");
  adTitle.select();
}

function communityProducts() {
  return ads
    .filter((ad) => {
      const sections = normalizarSeccionesPublicidad(
        ad.secciones,
        ad.categoria
      );

      return Boolean(ad.activo) && sections.includes("comunidad_anirona");
    })
    .sort((a, b) => Number(productoNuevoVigente(b)) - Number(productoNuevoVigente(a)) ||
      (Number(b.visitas) || 0) - (Number(a.visitas) || 0) ||
      new Date(b.fecha_creacion || 0).getTime() - new Date(a.fecha_creacion || 0).getTime());
}

function buildCommunityListText() {
  const products = communityProducts();

  if (!products.length) return "";

  return products
    .map((product) => {
      const publishedPrice = product.precio_publicado || "No disponible";
      const couponPrice = product.precio_cupon || "No aplica";
      const couponCode = product.codigo_cupon || "No aplica";
      const link = product.enlace || "No disponible";

      return [
        `Nombre del producto: ${product.titulo || "Sin nombre"}`,
        `Precio publicado: ${publishedPrice}`,
        `Precio con cupón: ${couponPrice}`,
        `Utiliza el cupón: ${couponCode}`,
        `Link del producto: ${link}`,
      ].join("\n");
    })
    .join("\n--\n");
}

function generateCommunityProductsList() {
  const text = buildCommunityListText();
  const total = communityProducts().length;

  communityListText.value = text;
  copyCommunityList.disabled = !text;
  downloadCommunityList.disabled = !text;

  if (!text) {
    setMessage(
      communityListMessage,
      "No hay productos activos publicados en Comunidad Anirona.",
      true
    );
    return;
  }

  setMessage(
    communityListMessage,
    `${total} producto${total === 1 ? "" : "s"} incluido${
      total === 1 ? "" : "s"
    } en la lista.`
  );
}

async function copyCommunityProductsList() {
  const text = communityListText.value.trim();

  if (!text) return;

  try {
    await navigator.clipboard.writeText(text);
    setMessage(communityListMessage, "Lista copiada al portapapeles.");
  } catch {
    communityListText.focus();
    communityListText.select();
    document.execCommand("copy");
    setMessage(communityListMessage, "Lista copiada al portapapeles.");
  }
}

function downloadCommunityProductsList() {
  const text = communityListText.value.trim();

  if (!text) return;

  const blob = new Blob([`\ufeff${text}`], {
    type: "text/plain;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const date = new Date().toISOString().slice(0, 10);

  link.href = url;
  link.download = `productos-comunidad-anirona-${date}.txt`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);

  setMessage(communityListMessage, "Archivo TXT descargado.");
}

async function loadAds() {
  refreshAds.disabled = true;
  setMessage(adListMessage, "Cargando publicidad...");

  try {
    ads = (await api("/api/admin-publicidad")).filter(item => !esOfertaImperdible(item));
    renderAds();
    renderBannersAdmin();
    renderBulkPrices();
    renderOfertazoAdmin();
    const totalPublicidades = ads.filter(esProductoPublicidad).length;
    setMessage(adListMessage, `${totalPublicidades} productos registrados en Publicidad.`);
  } catch (error) {
    setMessage(adListMessage, error.message, true);
  } finally {
    refreshAds.disabled = false;
  }
}

async function optimizeImage(file) {
  const bitmap = await createImageBitmap(file);
  const maximum = 1200;
  const scale = Math.min(
    1,
    maximum / Math.max(bitmap.width, bitmap.height)
  );

  const canvas = document.createElement("canvas");

  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));

  const context = canvas.getContext("2d");

  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  return canvas.toDataURL("image/webp", 0.82);
}

async function uploadAdImage() {
  const file = adImage.files[0];

  if (!file) {
    return adImageUrl.value;
  }

  if (!file.type.startsWith("image/")) {
    throw new Error("Selecciona una imagen válida.");
  }

  const dataUrl = await optimizeImage(file);

  const result = await api("/api/admin-publicidad-imagen", {
    method: "POST",
    body: JSON.stringify({
      data_url: dataUrl,
      nombre: file.name,
    }),
  });

  return result.imagen_url;
}

async function saveAd(event) {
  event.preventDefault();

  const submit = adForm.querySelector('button[type="submit"]');

  submit.disabled = true;
  setMessage(adFormMessage, "Guardando publicidad...");

  try {
    updateCouponValidationByPlatform();
    const imageUrl = await uploadAdImage();

    if (!imageUrl) {
      throw new Error("Selecciona una foto del producto.");
    }

    const enlaceMercadoLibre = adLinkMercadoLibre.value.trim();
    const enlaceAmazon = adLinkAmazon ? adLinkAmazon.value.trim() : "";
    if (!enlaceMercadoLibre && !enlaceAmazon) throw new Error("Agrega al menos un enlace: Mercado Libre o Amazon.");

    const payload = {
      titulo: adTitle.value.trim(),
      descripcion: descripcionParaGuardarAd(),
      enlace: enlaceMercadoLibre || enlaceAmazon,
      enlace_mercado_libre: enlaceMercadoLibre,
      enlace_amazon: enlaceAmazon,
      disponible_mercado_libre: enlaceMercadoLibre ? adDisponibleMercadoLibre.checked : false,
      disponible_amazon: enlaceAmazon ? (adDisponibleAmazon ? adDisponibleAmazon.checked : true) : false,
      precio_mercado_libre: enlaceMercadoLibre && adPrecioMercadoLibre ? adPrecioMercadoLibre.value.trim() : "",
      precio_amazon: enlaceAmazon && adPrecioAmazon ? adPrecioAmazon.value.trim() : "",
      es_nuevo: adEsNuevo.checked,
      fecha_nuevo: adEsNuevo.checked
        ? (adFechaNuevo.value || new Date().toISOString())
        : null,
      es_mas_vendido: adEsMasVendido.checked,
      es_otra_recomendacion: adEsOtraRecomendacion.checked,
      precio_publicado: adPricePublished.value.trim(),
      precio_cupon: adPriceCoupon.value.trim(),
      codigo_cupon: adCouponCode.value.trim(),
      plataforma: "mercadolibre",
      secciones: ["comunidad_anirona"],
      categoria: "comunidad_anirona",
      imagen_url: imageUrl,
      activo: adActive.checked,
    };

    const id = Number(adId.value);

    await api("/api/admin-publicidad", {
      method: id ? "PUT" : "POST",
      body: JSON.stringify(id ? { id, ...payload } : payload),
    });

    resetAdForm();
    await loadAds();
  } catch (error) {
    setMessage(adFormMessage, error.message, true);
  } finally {
    submit.disabled = false;
  }
}

async function handleAdList(event) {
  const button = event.target.closest("button[data-action]");

  if (!button) return;

  const id = Number(button.dataset.id);
  const ad = ads.find((item) => Number(item.id) === id && esProductoPublicidad(item));

  if (!ad) return;

  if (button.dataset.action === "edit") {
    editAd(ad);
    return;
  }

  if (button.dataset.action === "duplicate") {
    duplicateAd(ad);
    return;
  }

  if (button.dataset.action === "share-product") {
    if (!coupons.length) await loadCoupons();
    openProductShareDialog(ad);
    return;
  }

  if (button.dataset.action === "copy-link-ml") {
    const links = adMarketplaceLinks(ad);
    try {
      await copyTextSafely(links.mercadoLibre);
      setMessage(adListMessage, `✅ Link de Mercado Libre copiado: ${ad.titulo}`);
    } catch (error) { setMessage(adListMessage, error.message, true); }
    return;
  }

  if (button.dataset.action === "toggle") {
    await api("/api/admin-publicidad", {
      method: "PUT",
      body: JSON.stringify({
        id,
        activo: !ad.activo,
      }),
    });

    await loadAds();
    return;
  }

  if (button.dataset.action === "delete") {
    if (!confirm(`¿Eliminar la publicidad "${ad.titulo}"?`)) return;

    await api(`/api/admin-publicidad?id=${id}`, {
      method: "DELETE",
    });

    await loadAds();
  }
}



/* ================= COMPARTIR PRODUCTO EXTERNO ================= */
async function ensureCouponsForQuickShare() {
  if (!coupons.length) await loadCoupons();
}

async function updateQuickProductShare() {
  if (!quickShareForm) return;
  await ensureCouponsForQuickShare();
  const title = String(quickShareTitle?.value || "").trim();
  const price = parseMoney(quickSharePrice?.value);
  const link = String(quickShareLink?.value || "").trim();
  if (!title || !price || !link) {
    if (quickShareCoupon) quickShareCoupon.innerHTML = '<span class="producto-rapido-sin-cupon">Completa nombre, precio y enlace para calcular.</span>';
    if (quickSharePreview) quickSharePreview.value = "";
    if (quickShareCopy) quickShareCopy.disabled = true;
    return;
  }
  const recommendation = couponOptionsForPrice(price)[0] || null;
  if (quickShareCoupon) {
    quickShareCoupon.innerHTML = recommendation
      ? `<strong>${escapeHtml(recommendation.coupon.codigo)}</strong><span>Ahorra ${escapeHtml(formatMoney(recommendation.discount))} · Paga ${escapeHtml(formatMoney(recommendation.finalPrice))}</span>`
      : '<span class="producto-rapido-sin-cupon">No hay cupón Tienda activo que aplique a este monto.</span>';
  }
  if (quickSharePreview) quickSharePreview.value = buildQuickProductShareText({ title, price, link, recommendation });
  if (quickShareCopy) quickShareCopy.disabled = false;
}

let quickShareDebounce = 0;
quickShareForm?.addEventListener("input", () => {
  window.clearTimeout(quickShareDebounce);
  quickShareDebounce = window.setTimeout(updateQuickProductShare, 120);
});
quickShareCopy?.addEventListener("click", async () => {
  await updateQuickProductShare();
  if (!quickSharePreview?.value) return;
  try {
    await copyTextSafely(quickSharePreview.value);
    setMessage(quickShareMessage, "✅ Publicación copiada.");
  } catch (error) { setMessage(quickShareMessage, error.message, true); }
});


/* ================= BANNERS DEBAJO DE CUPONES ================= */
function bannersRegistrados() {
  return ads
    .filter(esBannerCupones)
    .sort((a, b) =>
      (Number(a?.orden) || 0) - (Number(b?.orden) || 0) ||
      (Number(a?.id) || 0) - (Number(b?.id) || 0)
    );
}

function resetBannerForm() {
  if (!bannerForm) return;
  bannerForm.reset();
  bannerId.value = "";
  bannerImageUrl.value = "";
  bannerOrder.value = "0";
  bannerActive.checked = true;
  bannerPreview.src = "";
  bannerPreviewWrapper.hidden = true;
  bannerFormTitle.textContent = "Agregar banner";
  cancelBanner.hidden = true;
  setMessage(bannerFormMessage);
}

function editBanner(banner) {
  if (!bannerForm) return;
  bannerId.value = banner.id;
  bannerTitle.value = banner.titulo || "";
  bannerLink.value =
    banner.enlace_mercado_libre ||
    banner.enlace ||
    "";
  bannerOrder.value = Number(banner.orden || 0);
  bannerActive.checked = Boolean(banner.activo);
  bannerImageUrl.value = banner.imagen_url || "";
  bannerPreview.src = banner.imagen_url || "";
  bannerPreviewWrapper.hidden = !banner.imagen_url;
  bannerFormTitle.textContent = `Editar: ${banner.titulo || "Banner"}`;
  cancelBanner.hidden = false;

  window.scrollTo({
    top: Math.max(0, (bannersSection?.offsetTop || 0) - 12),
    behavior: "smooth",
  });
}

function renderBannersAdmin() {
  if (!bannerList || !bannerListMessage) return;

  const banners = bannersRegistrados();
  bannerList.replaceChildren();

  if (!banners.length) {
    bannerList.innerHTML =
      '<div class="banner-admin-vacio">No hay banners registrados. Usa “+ Nuevo banner” para agregar el primero.</div>';
    setMessage(bannerListMessage, "0 banners registrados.");
    return;
  }

  const fragment = document.createDocumentFragment();

  for (const banner of banners) {
    const item = document.createElement("article");
    item.className = "banner-admin-item";

    item.innerHTML = `
      <div class="banner-admin-imagen-wrap">
        <img
          src="${escapeHtml(banner.imagen_url || "")}"
          alt="${escapeHtml(banner.titulo || "Banner")}"
          loading="lazy"
        />
      </div>

      <div class="banner-admin-info">
        <div class="banner-admin-titulo-fila">
          <h3>${escapeHtml(banner.titulo || "Banner")}</h3>
          <span class="banner-admin-estado ${banner.activo ? "activo" : "inactivo"}">
            ${banner.activo ? "ACTIVO" : "INACTIVO"}
          </span>
        </div>
        <p>
          <strong>Orden:</strong> ${Number(banner.orden || 0)}
        </p>
        <a
          href="${escapeHtml(banner.enlace_mercado_libre || banner.enlace || "#")}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Abrir enlace de Mercado Libre ↗
        </a>
      </div>

      <div class="banner-admin-acciones">
        <button class="editar" data-banner-action="edit" data-id="${banner.id}" type="button">
          Editar
        </button>
        <button class="estado" data-banner-action="toggle" data-id="${banner.id}" type="button">
          ${banner.activo ? "Desactivar" : "Activar"}
        </button>
        <button class="eliminar" data-banner-action="delete" data-id="${banner.id}" type="button">
          Eliminar
        </button>
      </div>
    `;

    fragment.appendChild(item);
  }

  bannerList.appendChild(fragment);
  setMessage(
    bannerListMessage,
    `${banners.length} banner${banners.length === 1 ? "" : "s"} registrado${banners.length === 1 ? "" : "s"}.`
  );
}

async function uploadBannerImage() {
  const file = bannerImage?.files?.[0];

  if (!file) {
    return bannerImageUrl.value;
  }

  if (!file.type.startsWith("image/")) {
    throw new Error("Selecciona una imagen válida.");
  }

  const dataUrl = await optimizeImage(file);

  const result = await api("/api/admin-publicidad-imagen", {
    method: "POST",
    body: JSON.stringify({
      data_url: dataUrl,
      nombre: file.name,
    }),
  });

  return result.imagen_url;
}

async function saveBanner(event) {
  event.preventDefault();
  if (!bannerForm) return;

  const submit = bannerForm.querySelector('button[type="submit"]');
  submit.disabled = true;
  setMessage(bannerFormMessage, "Guardando banner...");

  try {
    const imageUrl = await uploadBannerImage();
    const link = bannerLink.value.trim();

    if (!imageUrl) {
      throw new Error("Selecciona la imagen del banner.");
    }

    if (!link) {
      throw new Error("Agrega el enlace de Mercado Libre.");
    }

    const payload = {
      titulo: bannerTitle.value.trim(),
      descripcion: MARCA_BANNER_CUPONES,
      imagen_url: imageUrl,
      enlace: link,
      enlace_mercado_libre: link,
      enlace_amazon: "",
      disponible_mercado_libre: true,
      disponible_amazon: false,
      plataforma: "mercadolibre",
      secciones: ["ofertas_dia"],
      categoria: "ofertas_dia",
      precio_publicado: "",
      precio_cupon: "",
      codigo_cupon: "",
      es_nuevo: false,
      fecha_nuevo: null,
      es_mas_vendido: false,
      es_otra_recomendacion: false,
      orden: Number(bannerOrder.value) || 0,
      activo: bannerActive.checked,
    };

    const id = Number(bannerId.value);

    await api("/api/admin-publicidad", {
      method: id ? "PUT" : "POST",
      body: JSON.stringify(id ? { id, ...payload } : payload),
    });

    resetBannerForm();
    await loadAds();
    setMessage(bannerFormMessage, id ? "Banner actualizado." : "Banner agregado.");
  } catch (error) {
    setMessage(bannerFormMessage, error.message, true);
  } finally {
    submit.disabled = false;
  }
}

async function handleBannerList(event) {
  const button = event.target.closest("button[data-banner-action]");
  if (!button) return;

  const id = Number(button.dataset.id);
  const banner = bannersRegistrados().find((item) => Number(item.id) === id);
  if (!banner) return;

  const action = button.dataset.bannerAction;

  if (action === "edit") {
    editBanner(banner);
    return;
  }

  if (action === "toggle") {
    try {
      await api("/api/admin-publicidad", {
        method: "PUT",
        body: JSON.stringify({
          id,
          activo: !banner.activo,
        }),
      });
      await loadAds();
    } catch (error) {
      setMessage(bannerListMessage, error.message, true);
    }
    return;
  }

  if (action === "delete") {
    if (!confirm(`¿Eliminar el banner "${banner.titulo || "Banner"}"?`)) {
      return;
    }

    try {
      await api(`/api/admin-publicidad?id=${id}`, {
        method: "DELETE",
      });
      await loadAds();
    } catch (error) {
      setMessage(bannerListMessage, error.message, true);
    }
  }
}


/* ================= APARIENCIA / LOGO COMPLETO ================= */
function updateHeroAdminPreview() {
  heroAdminPreview.style.background =
    `linear-gradient(135deg, ${heroColorStart.value}, ${heroColorEnd.value})`;

  const image =
    heroImage.files[0]
      ? heroPreview.src
      : heroImageUrl.value || "../img/logo-ofertas-transparente.png?v=63.6";

  heroAdminPreviewImage.src = image;
  if (heroAdminPreviewName) {
    heroAdminPreviewName.textContent = heroBarName?.value.trim() || "Ofertas Imperdibles MX";
  }
  if (heroAdminPreviewText) {
    heroAdminPreviewText.textContent = heroText?.value.trim() ||
      "Cupones, promociones y novedades todos los días.";
    heroAdminPreviewText.hidden = false;
  }
}

async function loadHeroConfig() {
  try {
    const config = await api("/api/admin-cupones?action=hero-config");
    preservedHeroConfig = { ...config };

    siteMainLogoUrl.value = config.logo_icono_url || "";
    heroBarName.value = config.nombre_barra || "Ofertas Imperdibles MX";
    siteMainLogoPreview.src = siteMainLogoUrl.value || "../img/logo-ofertas-transparente.png?v=71.6";
    siteMainLogoPreviewWrapper.hidden = false;

    heroImageUrl.value = config.imagen_url || "";
    heroColorStart.value = config.color_inicio || "#e9cdff";
    heroColorEnd.value = config.color_fin || "#fae8fa";
    heroText.value = config.texto_descriptivo || "Cupones, promociones y novedades todos los días.";
    heroAllButtonName.value = config.nombre_boton_todos || "Todos";
    heroStoreButtonName.value = config.nombre_boton_tienda || "Tienda";
    couponStoreLabel.value = config.nombre_tarjeta_tienda || "CUPÓN DE TIENDA";
    couponStoreColor.value = config.color_tarjeta_tienda || "#22c55e";
    couponExclusiveLabel.value = config.nombre_tarjeta_exclusivo || "CUPÓN EXCLUSIVO";
    couponExclusiveColor.value = config.color_tarjeta_exclusivo || "#f5c400";
    couponActionColor.value = config.color_boton_tienda_exclusivo || "#1cac17";
    heroBankButtonName.value = config.nombre_boton_bancarios || "Bancarios";
    heroExclusiveButtonName.value = config.nombre_boton_exclusivo || "Exclusivos";
    heroWhatsappUrl.value = config.enlace_whatsapp || "https://whatsapp.com/channel/0029Vb75TftCxoAqrcjedS1n";
    heroFacebookUrl.value = config.enlace_facebook || "https://www.facebook.com/OfertasImperdiblesView";
    heroShowPattern.checked = config.mostrar_patron_ofertas !== false;
    heroPatternPosition.value = ["izquierda", "centro", "derecha"].includes(config.posicion_patron_ofertas) ? config.posicion_patron_ofertas : "centro";

    heroPreview.src = config.imagen_url || "";
    heroPreviewWrapper.hidden = !config.imagen_url;

    updateHeroAdminPreview();
    setMessage(heroConfigMessage);
  } catch (error) {
    setMessage(heroConfigMessage, readableError(error), true);
  }
}

async function uploadConfiguredImage(fileInput, currentUrl = "") {
  const file = fileInput?.files?.[0];
  if (!file) return currentUrl;
  if (!file.type.startsWith("image/")) {
    throw new Error("Selecciona una imagen válida.");
  }
  return await optimizeImage(file);
}

async function uploadHeroImage() {
  const file = heroImage.files[0];

  if (!file) {
    return heroImageUrl.value;
  }

  if (!file.type.startsWith("image/")) {
    throw new Error("Selecciona una imagen válida.");
  }

  return await optimizeImage(file);
}

async function saveHeroConfig(event) {
  event.preventDefault();
  const submit = heroConfigForm.querySelector('button[type="submit"]');
  submit.disabled = true;
  setMessage(heroConfigMessage, "Guardando cambios...");

  try {
    const imageUrl = await uploadHeroImage();
    const mainLogoUrl = await uploadConfiguredImage(siteMainLogo, siteMainLogoUrl.value);

    const savedConfig = await api("/api/admin-cupones?action=hero-config", {
      method: "PUT",
      body: JSON.stringify({
        logo_icono_url: mainLogoUrl || "",
        nombre_sitio: preservedHeroConfig.nombre_sitio || "Ofertas Imperdibles MX",
        eslogan: preservedHeroConfig.eslogan || "Las mejores ofertas, siempre",
        mostrar_eslogan: preservedHeroConfig.mostrar_eslogan !== false,
        nombre_barra: heroBarName.value.trim(),
        imagen_url: imageUrl || "",
        color_inicio: heroColorStart.value,
        color_fin: heroColorEnd.value,
        texto_descriptivo: heroText.value.trim(),
        nombre_boton_todos: heroAllButtonName.value.trim(),
        nombre_boton_tienda: heroStoreButtonName.value.trim(),
        nombre_seccion_tienda: preservedHeroConfig.nombre_seccion_tienda || "Cupones de tienda",
        nombre_tarjeta_tienda: couponStoreLabel.value.trim(),
        color_tarjeta_tienda: couponStoreColor.value,
        nombre_tarjeta_exclusivo: couponExclusiveLabel.value.trim(),
        color_tarjeta_exclusivo: couponExclusiveColor.value,
        color_boton_tienda_exclusivo: couponActionColor.value,
        nombre_boton_bancarios: heroBankButtonName.value.trim(),
        nombre_boton_exclusivo: heroExclusiveButtonName.value.trim(),
        nombre_seccion_bancarios: preservedHeroConfig.nombre_seccion_bancarios || "Cupones bancarios",
        nombre_boton_comunidad: preservedHeroConfig.nombre_boton_comunidad || "Comunidad Anirona",
        descripcion_boton_comunidad: preservedHeroConfig.descripcion_boton_comunidad || "Rifas, novedades y publicaciones de la comunidad",
        nombre_seccion_comunidad: preservedHeroConfig.nombre_seccion_comunidad || "Comunidad Anirona",
        nombre_boton_mercado_libre: preservedHeroConfig.nombre_boton_mercado_libre || "Ofertas Mercado Libre",
        enlace_mercado_libre: preservedHeroConfig.enlace_mercado_libre || "https://www.mercadolibre.com.mx/",
        nombre_boton_amazon: preservedHeroConfig.nombre_boton_amazon || "Ofertas Amazon",
        enlace_amazon: preservedHeroConfig.enlace_amazon || "https://www.amazon.com.mx/",
        enlace_whatsapp: heroWhatsappUrl.value.trim(),
        enlace_facebook: heroFacebookUrl.value.trim(),
        enlace_banner_whatsapp: preservedHeroConfig.enlace_banner_whatsapp || preservedHeroConfig.enlace_whatsapp || heroWhatsappUrl.value.trim(),
        mostrar_patron_ofertas: heroShowPattern.checked,
        posicion_patron_ofertas: heroPatternPosition.value,
      }),
    });

    preservedHeroConfig = { ...preservedHeroConfig, ...savedConfig };

    siteMainLogoUrl.value = savedConfig.logo_icono_url || mainLogoUrl || "";
    siteMainLogo.value = "";
    siteMainLogoPreview.src = siteMainLogoUrl.value || "../img/logo-ofertas-transparente.png?v=71.6";
    siteMainLogoPreviewWrapper.hidden = false;

    heroImageUrl.value = savedConfig.imagen_url || imageUrl || "";
    heroImage.value = "";
    heroPreview.src = heroImageUrl.value;
    heroPreviewWrapper.hidden = !heroImageUrl.value;
    updateHeroAdminPreview();
    setMessage(heroConfigMessage, "Cambios guardados correctamente.");
  } catch (error) {
    setMessage(heroConfigMessage, readableError(error), true);
  } finally {
    submit.disabled = false;
  }
}

/* Mantener fecha de inicio de NUEVO consistente con la casilla.
adEsNuevo?.addEventListener("change", () => {
  if (!adEsNuevo.checked) {
    adFechaNuevo.value = "";
    return;
  }

  if (!adFechaNuevo.value) {
    adFechaNuevo.value = new Date().toISOString();
  }
});

/* Eventos */
loginButton.addEventListener("click", login);
passwordInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") login();
});

logoutButton.addEventListener("click", logout);
tabCoupons.addEventListener("click", () => showSection("cupones"));
tabAds.addEventListener("click", () => showSection("publicidad"));
tabOfertazo?.addEventListener("click", () => showSection("ofertazo"));
tabBanners?.addEventListener("click", () => showSection("banners"));
tabEvents?.addEventListener("click", () => showSection("eventos"));
tabAppearance.addEventListener("click", () => showSection("apariencia"));

ofertazoForm?.addEventListener("submit", guardarOfertazo);
ofertazoLista?.addEventListener("click", manejarListaOfertazo);
nuevoOfertazo?.addEventListener("click", () => { resetOfertazoForm(); ofertazoTitulo?.focus(); });
cancelarOfertazo?.addEventListener("click", resetOfertazoForm);
actualizarOfertazo?.addEventListener("click", async () => { await loadAds(); renderOfertazoAdmin(); });
ofertazoImagen?.addEventListener("change", async () => {
  const file = ofertazoImagen.files?.[0];
  if (!file) return;
  try {
    ofertazoPreview.src = await optimizeImage(file);
    ofertazoPreviewWrapper.hidden = false;
  } catch (error) { setMessage(ofertazoFormMessage, error.message, true); }
});

bannerForm?.addEventListener("submit", saveBanner);
bannerList?.addEventListener("click", handleBannerList);
newBanner?.addEventListener("click", () => {
  resetBannerForm();
  bannerTitle?.focus();
});
cancelBanner?.addEventListener("click", resetBannerForm);
refreshBanners?.addEventListener("click", loadAds);

bannerImage?.addEventListener("change", async () => {
  const file = bannerImage.files?.[0];
  if (!file) return;

  try {
    const dataUrl = await optimizeImage(file);
    bannerPreview.src = dataUrl;
    bannerPreviewWrapper.hidden = false;
  } catch (error) {
    setMessage(bannerFormMessage, error.message, true);
  }
});


generateCommunityList?.addEventListener(
  "click",
  generateCommunityProductsList
);
copyCommunityList?.addEventListener("click", copyCommunityProductsList);
downloadCommunityList?.addEventListener(
  "click",
  downloadCommunityProductsList
);

function actualizarSelectorBanco() {
  const categoria = couponCategory?.value || "tienda";
  const esBancario = categoria === "bancarios";
  const esExclusivo = categoria === "exclusivo";
  const esTienda = categoria === "tienda";
  const usaDetalle = esTienda || esBancario || esExclusivo;

  if (couponBankWrapper) couponBankWrapper.hidden = !esBancario;
  if (couponBankDetailWrapper) couponBankDetailWrapper.hidden = !usaDetalle;
  if (couponShareEligibleWrapper) couponShareEligibleWrapper.hidden = !esExclusivo;
  if (couponWatermarkWrapper) couponWatermarkWrapper.hidden = false;

  if (couponBankDetailLabel) {
    couponBankDetailLabel.textContent = esBancario
      ? "Detalle del beneficio bancario"
      : esTienda
        ? "Detalle del cupón"
        : "Detalle del beneficio exclusivo";
  }

  if (couponBankDetailHelp) {
    couponBankDetailHelp.textContent = esBancario
      ? "Este texto aparecerá debajo del porcentaje en la tarjeta bancaria."
      : esTienda
        ? "Este texto aparecerá debajo del monto del cupón. Si queda vacío, se generará con el descuento y los importes."
        : "Este texto aparecerá debajo del monto del cupón exclusivo. Si queda vacío, se generará con el descuento y los importes.";
  }

  if (couponBankDetail) {
    couponBankDetail.placeholder = esBancario
      ? "Captura el detalle del beneficio bancario"
      : esTienda
        ? "Ejemplo: Aplica en productos participantes"
        : "Ejemplo: Exclusivo para productos seleccionados";
  }

  if (!esExclusivo && couponShareEligible) {
    couponShareEligible.checked = false;
  }

  if (esBancario && couponBank?.value) {
    couponImageUrl.value = couponBank.value;
    couponImagePreview.src = couponBank.value;
    couponImagePreviewWrapper.hidden = false;
  }
}

couponCategory?.addEventListener("change", actualizarSelectorBanco);
couponBank?.addEventListener("change", () => {
  if (!couponBank.value) return;
  couponImage.value = "";
  couponImageUrl.value = couponBank.value;
  couponImagePreview.src = couponBank.value;
  couponImagePreviewWrapper.hidden = false;
});
actualizarSelectorBanco();

couponForm.addEventListener("submit", saveCoupon);
couponList.addEventListener("click", handleCouponList);
refreshCoupons.addEventListener("click", loadCoupons);
couponStatusFilter.addEventListener("change", () => {
  renderCoupons();
  setMessage(couponListMessage, `${filteredCoupons().length} de ${coupons.length} cupones mostrados.`);
});
deleteFilteredCoupons.addEventListener("click", deleteCouponsByStatus);
generateShareSummary?.addEventListener("click", createShareSummary);
copyShareSummaryText?.addEventListener("click", copyGeneratedShareText);
downloadShareSummaryImage?.addEventListener("click", downloadGeneratedShareImage);
shareShareSummaryImage?.addEventListener("click", shareGeneratedImage);
printShareSummaryCards?.addEventListener("click", printExactCouponCards);
newCoupon.addEventListener("click", resetCouponForm);
cancelCoupon.addEventListener("click", resetCouponForm);

couponImage.addEventListener("change", () => {
  const file = couponImage.files[0];

  if (!file) return;

  const objectUrl = URL.createObjectURL(file);
  couponImagePreview.src = objectUrl;
  couponImagePreviewWrapper.hidden = false;
});

couponImageRemove.addEventListener("click", () => {
  couponImage.value = "";
  couponImageUrl.value = "";
  couponImagePreview.src = "";
  couponImagePreviewWrapper.hidden = true;
});

couponWatermark?.addEventListener("change", () => {
  const file = couponWatermark.files[0];
  if (!file) return;
  couponWatermarkPreview.src = URL.createObjectURL(file);
  couponWatermarkPreviewWrapper.hidden = false;
});

couponWatermarkRemove?.addEventListener("click", () => {
  couponWatermark.value = "";
  couponWatermarkUrl.value = "";
  couponWatermarkPreview.src = "";
  couponWatermarkPreviewWrapper.hidden = true;
});

showImporter.addEventListener("click", () => {
  importerPanel.hidden = false;
});

closeImporter.addEventListener("click", () => {
  importerPanel.hidden = true;
});

let importPreviewTimer = 0;
function scheduleImportPreview() {
  window.clearTimeout(importPreviewTimer);
  importPreviewTimer = window.setTimeout(() => {
    if (importText.value.trim()) {
      analyzeImport();
    } else {
      detectedCoupons = [];
      importList.replaceChildren();
      importPreview.hidden = true;
      setMessage(importMessage);
    }
  }, 280);
}

processImport.addEventListener("click", analyzeImport);
importUseGeneralLink.addEventListener("change", () => {
  importGeneralLink.disabled = !importUseGeneralLink.checked;
  scheduleImportPreview();
});
[importText, importGeneralLink, importGeneralDetail, importCategory, importExpirationTime, importPublishNew].forEach((control) => {
  control?.addEventListener("input", scheduleImportPreview);
  control?.addEventListener("change", scheduleImportPreview);
});
importGeneralLink.disabled = true;
clearImport.addEventListener("click", () => {
  importText.value = "";
  importGeneralLink.value = "";
  importGeneralDetail.value = "";
  importUseGeneralLink.checked = false;
  importCategory.value = "tienda";
  importExpirationTime.value = "23:59";
  importPublishNew.checked = true;
  detectedCoupons = [];
  importList.replaceChildren();
  importPreview.hidden = true;
  setMessage(importMessage);
});

saveImport.addEventListener("click", publishImport);

adForm.addEventListener("submit", saveAd);
adList.addEventListener("click", handleAdList);
adSearch?.addEventListener("input", renderAds);
refreshAds.addEventListener("click", loadAds);
newAd.addEventListener("click", resetAdForm);
cancelAd.addEventListener("click", resetAdForm);

adPricePublished.addEventListener("input", () => {
  window.clearTimeout(adPriceTimer);
  adPriceTimer = window.setTimeout(() => {
    applyBestCouponToAdForm();
  }, 300);
});

adPricePublished.addEventListener("change", () => {
  applyBestCouponToAdForm();
});

bulkPricesList.addEventListener("input", (event) => {
  const input = event.target.closest(".precio-masivo-input");
  if (!input) return;
  const row = input.closest("tr[data-id]");
  if (row) recalculateBulkPriceRow(row);
});

recalculateBulkPrices.addEventListener("click", recalculateAllBulkPrices);
saveBulkPrices.addEventListener("click", saveAllBulkPrices);

[heroText, heroColorStart, heroColorEnd].forEach((input) => {
  input?.addEventListener("input", updateHeroAdminPreview);
});
siteMainLogo?.addEventListener("change", () => {
  const file = siteMainLogo.files?.[0];
  if (!file) return;
  const objectUrl = URL.createObjectURL(file);
  siteMainLogoPreview.src = objectUrl;
  siteMainLogoPreviewWrapper.hidden = false;
});
siteMainLogoRemove?.addEventListener("click", () => {
  siteMainLogo.value = "";
  siteMainLogoUrl.value = "";
  siteMainLogoPreview.src = "../img/logo-ofertas-transparente.png?v=71.6";
  siteMainLogoPreviewWrapper.hidden = false;
});
[heroBarName].forEach((element) => {
  element?.addEventListener("input", updateHeroAdminPreview);
  element?.addEventListener("change", updateHeroAdminPreview);
});

heroConfigForm.addEventListener("submit", saveHeroConfig);

heroColorStart.addEventListener("input", updateHeroAdminPreview);
heroColorEnd.addEventListener("input", updateHeroAdminPreview);

heroImage.addEventListener("change", () => {
  const file = heroImage.files[0];
  if (!file) return;

  const objectUrl = URL.createObjectURL(file);
  heroPreview.src = objectUrl;
  heroPreviewWrapper.hidden = false;
  updateHeroAdminPreview();
});

heroRemoveImage.addEventListener("click", () => {
  heroImage.value = "";
  heroImageUrl.value = "";
  heroPreview.src = "";
  heroPreviewWrapper.hidden = true;
  updateHeroAdminPreview();
});

adImage.addEventListener("change", async () => {
  const file = adImage.files[0];

  if (!file) return;

  const dataUrl = await optimizeImage(file);

  adPreview.src = dataUrl;
  adPreviewWrapper.hidden = false;
});

if (adminPassword) {
  login();
}


/* ================= LIGA DIRECTA AL REGISTRO ================= */
const eventoEnlaceRegistro = document.querySelector("#evento-enlace-registro");
const eventoCopiarEnlace = document.querySelector("#evento-copiar-enlace");
const eventoEnlaceMensaje = document.querySelector("#evento-enlace-mensaje");
if (eventoEnlaceRegistro) {
  eventoEnlaceRegistro.value = `${window.location.origin}/?sorteo=registro`;
}
eventoCopiarEnlace?.addEventListener("click", async () => {
  const enlace = eventoEnlaceRegistro?.value || `${window.location.origin}/?sorteo=registro`;
  try {
    await navigator.clipboard.writeText(enlace);
    if (eventoEnlaceMensaje) eventoEnlaceMensaje.textContent = "Liga copiada correctamente.";
  } catch {
    eventoEnlaceRegistro?.select();
    document.execCommand("copy");
    if (eventoEnlaceMensaje) eventoEnlaceMensaje.textContent = "Liga copiada correctamente.";
  }
});

/* ================= EVENTOS Y RIFAS V68.0.1 ================= */
{
const $=s=>document.querySelector(s);const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
const tab=$('#tab-eventos'),section=$('#seccion-eventos'),otherTabs=['#tab-cupones','#tab-publicidad','#tab-apariencia'],otherSections=['#seccion-cupones','#seccion-publicidad','#seccion-apariencia'];
let events=[],selected=null,participants=[],winners=[];
const password=()=>sessionStorage.getItem('adminPassword')||'';
async function api(url,opt={}){const r=await fetch(url,{...opt,headers:{'Content-Type':'application/json','x-admin-password':password(),...(opt.headers||{})}});const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||'No fue posible completar la operación.');return d;}
const msg=(el,text='',error=false)=>{el.textContent=text;el.classList.toggle('error',error)};
const formatNo=n=>String(n||0).padStart(6,'0');
const dateText=v=>v?new Intl.DateTimeFormat('es-MX',{dateStyle:'short',timeStyle:'short',timeZone:'America/Mexico_City'}).format(new Date(v)):'—';
function isoToLocal(v){if(!v)return'';const d=new Date(v),parts=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Mexico_City',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(d);const o=Object.fromEntries(parts.filter(x=>x.type!=='literal').map(x=>[x.type,x.value]));return `${o.year}-${o.month}-${o.day}T${o.hour}:${o.minute}`;}
function localToIso(v){if(!v)return null;return new Date(v+':00-06:00').toISOString();}
tab?.addEventListener('click',()=>{otherTabs.forEach(x=>$(x)?.classList.remove('activo'));otherSections.forEach(x=>{if($(x))$(x).hidden=true});tab.classList.add('activo');section.hidden=false;loadEvents();});
otherTabs.forEach(x=>$(x)?.addEventListener('click',()=>{tab?.classList.remove('activo');if(section)section.hidden=true;}));
function resetForm(){selected=null;$('#evento-form').reset();$('#evento-id').value='';$('#evento-prefijo').value='ANI';$('#evento-limite').value='500';$('#evento-ganadores').value='1';$('#evento-mostrar-contador').checked=true;$('#evento-publicar-ganador').checked=true;$('#evento-form-titulo').textContent='Crear evento';$('#evento-imagen-url').value='';$('#evento-imagen-preview').hidden=true;msg($('#evento-form-mensaje'));}
async function loadEvents(){msg($('#eventos-lista-mensaje'),'Cargando…');try{events=await api('/api/admin-cupones?action=eventos');renderEvents();msg($('#eventos-lista-mensaje'));}catch(e){msg($('#eventos-lista-mensaje'),e.message,true);}}
function renderEvents(){const root=$('#eventos-lista');if(!events.length){root.innerHTML='<p>No hay eventos creados.</p>';return;}root.innerHTML=events.map(e=>`<article class="evento-admin-card ${selected?.id===e.id?'activo':''}"><span class="estado-chip ${esc(e.estado)}">${esc(e.estado)}</span><h4>${esc(e.nombre)}</h4><p>${esc(e.producto_nombre)}</p><div class="evento-admin-meta"><span>👥 ${e.participantes_count}/${e.limite_boletos}</span><span>🏆 ${e.cantidad_ganadores}</span><span>📅 ${dateText(e.fecha_sorteo)}</span></div><div class="evento-admin-acciones"><button class="boton-secundario" data-open="${e.id}" type="button">Ver</button><button class="boton-secundario" data-edit="${e.id}" type="button">Editar</button><button class="boton-peligro" data-delete="${e.id}" type="button">Eliminar</button></div></article>`).join('');root.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>openEvent(Number(b.dataset.open)));root.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>editEvent(Number(b.dataset.edit)));root.querySelectorAll('[data-delete]').forEach(b=>b.onclick=()=>deleteEvent(Number(b.dataset.delete)));}
function editEvent(id){const e=events.find(x=>x.id===id);if(!e)return;selected=e;$('#evento-id').value=e.id;$('#evento-nombre').value=e.nombre;$('#evento-tipo').value=e.tipo;$('#evento-prefijo').value=e.prefijo;$('#evento-producto').value=e.producto_nombre;$('#evento-plataforma').value=e.premio_plataforma||'Mercado Libre';$('#evento-enlace').value=e.premio_enlace||'';$('#evento-cupon').value=e.premio_cupon||'';$('#evento-descripcion').value=e.descripcion;$('#evento-imagen-url').value=e.imagen_url;$('#evento-fecha').value=isoToLocal(e.fecha_sorteo);$('#evento-limite').value=e.limite_boletos;$('#evento-ganadores').value=e.cantidad_ganadores;$('#evento-estado').value=e.estado;$('#evento-mostrar-contador').checked=e.mostrar_contador;$('#evento-mostrar-participantes').checked=e.mostrar_participantes;$('#evento-publicar-ganador').checked=e.publicar_ganador;$('#evento-form-titulo').textContent='Editar evento';const im=$('#evento-imagen-preview');if(e.imagen_url){im.src=e.imagen_url;im.hidden=false}else im.hidden=true;window.scrollTo({top:section.offsetTop,behavior:'smooth'});renderEvents();}
async function uploadImage(file){const reader=new FileReader();const dataUrl=await new Promise((ok,no)=>{reader.onload=()=>ok(reader.result);reader.onerror=no;reader.readAsDataURL(file)});const d=await api('/api/admin-publicidad-imagen',{method:'POST',body:JSON.stringify({data_url:dataUrl,nombre:file.name})});return d.imagen_url;}
$('#evento-imagen')?.addEventListener('change',async e=>{const file=e.target.files?.[0];if(!file)return;msg($('#evento-form-mensaje'),'Subiendo imagen…');try{const url=await uploadImage(file);$('#evento-imagen-url').value=url;$('#evento-imagen-preview').src=url;$('#evento-imagen-preview').hidden=false;msg($('#evento-form-mensaje'),'Imagen lista.')}catch(err){msg($('#evento-form-mensaje'),err.message,true);}});
$('#evento-form')?.addEventListener('submit',async ev=>{ev.preventDefault();const id=Number($('#evento-id').value||0),body={id,nombre:$('#evento-nombre').value,tipo:$('#evento-tipo').value,prefijo:$('#evento-prefijo').value,producto_nombre:$('#evento-producto').value,premio_plataforma:$('#evento-plataforma').value,premio_enlace:$('#evento-enlace').value,premio_cupon:$('#evento-cupon').value,descripcion:$('#evento-descripcion').value,imagen_url:$('#evento-imagen-url').value,fecha_sorteo:localToIso($('#evento-fecha').value),limite_boletos:Number($('#evento-limite').value),cantidad_ganadores:Number($('#evento-ganadores').value),estado:$('#evento-estado').value,mostrar_contador:$('#evento-mostrar-contador').checked,mostrar_participantes:$('#evento-mostrar-participantes').checked,publicar_ganador:$('#evento-publicar-ganador').checked};msg($('#evento-form-mensaje'),'Guardando…');try{await api('/api/admin-cupones?action=eventos',{method:id?'PUT':'POST',body:JSON.stringify(body)});msg($('#evento-form-mensaje'),'Evento guardado correctamente.');resetForm();await loadEvents();}catch(e){msg($('#evento-form-mensaje'),e.message,true);}});
async function deleteEvent(id){if(!confirm('¿Eliminar este evento y todos sus registros? Esta acción no se puede deshacer.'))return;try{await api(`/api/admin-cupones?action=eventos&id=${id}`,{method:'DELETE'});if(selected?.id===id){selected=null;$('#evento-detalle').hidden=true}await loadEvents();}catch(e){alert(e.message);}}
async function openEvent(id){selected=events.find(x=>x.id===id);if(!selected)return;$('#evento-detalle').hidden=false;$('#evento-detalle-titulo').textContent=selected.nombre;$('#evento-detalle-subtitulo').textContent=selected.producto_nombre;renderEvents();await loadDetail();}
async function loadDetail(){msg($('#evento-detalle-mensaje'),'Cargando registros…');try{[participants,winners]=await Promise.all([api(`/api/admin-cupones?action=eventos-participantes&evento_id=${selected.id}`),api(`/api/admin-cupones?action=eventos-ganadores&evento_id=${selected.id}`)]);renderDetail();msg($('#evento-detalle-mensaje'));}catch(e){msg($('#evento-detalle-mensaje'),e.message,true);}}
function renderDetail(){const e=selected;$('#evento-stat-participantes').textContent=participants.length;$('#evento-stat-disponibles').textContent=Math.max(0,e.limite_boletos-participants.length);$('#evento-stat-ganadores').textContent=winners.length;$('#evento-stat-estado').textContent=e.estado;renderParticipants();renderWinners();}
function renderParticipants(filter=''){const q=filter.toLowerCase().trim(),rows=participants.filter(p=>!q||[p.numero,p.codigo,p.nombre,p.telefono,p.ciudad].some(v=>String(v||'').toLowerCase().includes(q)));$('#evento-participantes-lista').innerHTML=rows.map(p=>`<tr><td>${formatNo(p.numero)}</td><td>${esc(p.codigo)}</td><td>${esc(p.nombre)}</td><td>${esc(p.telefono)}</td><td>${esc(p.ciudad)}</td><td>${dateText(p.fecha_registro)}</td></tr>`).join('')||'<tr><td colspan="6">Sin participantes.</td></tr>';}
function renderWinners(){$('#evento-ganadores-lista').innerHTML=winners.map(w=>`<div class="ganador-admin"><span>🏆 Ganador ${w.posicion}</span><strong>${formatNo(w.participantes_evento?.numero)} · ${esc(w.participantes_evento?.nombre)}</strong><p>${esc(w.participantes_evento?.telefono)} · ${esc(w.participantes_evento?.codigo)}</p><div class="acciones"><button class="boton-secundario" data-publish="${w.id}" data-value="${!w.publicado}" type="button">${w.publicado?'Ocultar':'Publicar'}</button><button class="boton-secundario" data-delivered="${w.id}" data-value="${!w.premio_entregado}" type="button">${w.premio_entregado?'✓ Premio entregado':'Marcar entregado'}</button><a class="boton-secundario" target="_blank" href="https://wa.me/52${esc(w.participantes_evento?.telefono)}?text=${encodeURIComponent(`🎉 ¡Felicidades! Tu número ${formatNo(w.participantes_evento?.numero)} resultó ganador de ${selected.nombre}. Comunícate con nosotros para validar y coordinar la entrega.`)}">WhatsApp</a></div></div>`).join('')||'<p>Aún no hay ganadores.</p>';document.querySelectorAll('[data-publish]').forEach(b=>b.onclick=()=>updateWinner(Number(b.dataset.publish),{publicado:b.dataset.value==='true'}));document.querySelectorAll('[data-delivered]').forEach(b=>b.onclick=()=>updateWinner(Number(b.dataset.delivered),{premio_entregado:b.dataset.value==='true'}));}
async function updateWinner(id,data){try{await api('/api/admin-cupones?action=eventos-ganador',{method:'PATCH',body:JSON.stringify({id,...data})});await loadDetail();}catch(e){alert(e.message);}}
$('#evento-buscar')?.addEventListener('input',e=>renderParticipants(e.target.value));
$('#evento-sortear')?.addEventListener('click',async()=>{if(!selected||!confirm(`¿Elegir al azar ${selected.cantidad_ganadores-winners.length} ganador(es) entre los participantes activos?`))return;msg($('#evento-detalle-mensaje'),'🎲 Realizando sorteo…');try{await api('/api/admin-cupones?action=eventos-sortear',{method:'POST',body:JSON.stringify({evento_id:selected.id})});await loadEvents();selected=events.find(x=>x.id===selected.id)||selected;await loadDetail();msg($('#evento-detalle-mensaje'),'🏆 Sorteo realizado y ganador publicado.');}catch(e){msg($('#evento-detalle-mensaje'),e.message,true);}});
$('#evento-cerrar')?.addEventListener('click',async()=>{if(!selected)return;try{await api('/api/admin-cupones?action=eventos',{method:'PUT',body:JSON.stringify({...selected,estado:'cerrada'})});await loadEvents();selected=events.find(x=>x.id===selected.id);await loadDetail();}catch(e){alert(e.message);}});
$('#evento-exportar')?.addEventListener('click',()=>{if(!selected)return;const cells=v=>`"${String(v??'').replaceAll('"','""')}"`;const csv=['Número,Código,Nombre,Teléfono,Ciudad,Fecha',...participants.map(p=>[formatNo(p.numero),p.codigo,p.nombre,p.telefono,p.ciudad,p.fecha_registro].map(cells).join(','))].join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));a.download=`participantes-${selected.nombre.toLowerCase().replace(/[^a-z0-9]+/g,'-')}.csv`;a.click();URL.revokeObjectURL(a.href);});
$('.evento-admin-tabs')?.addEventListener('click',e=>{const b=e.target.closest('[data-evento-vista]');if(!b)return;document.querySelectorAll('.evento-admin-tab').forEach(x=>x.classList.toggle('activo',x===b));$('#evento-vista-participantes').hidden=b.dataset.eventoVista!=='participantes';$('#evento-vista-ganadores').hidden=b.dataset.eventoVista!=='ganadores';});
$('#evento-nuevo')?.addEventListener('click',resetForm);$('#evento-cancelar')?.addEventListener('click',resetForm);$('#evento-actualizar')?.addEventListener('click',loadEvents);

}


// v5.21.1: segunda imagen independiente para cupones bancarios.
function actualizarImagenAdicionalBanco() {
  if (couponBankExtraWrapper) couponBankExtraWrapper.hidden = couponCategory.value !== "bancarios";
}
couponCategory.addEventListener("change", actualizarImagenAdicionalBanco);
actualizarImagenAdicionalBanco();
couponBankExtra?.addEventListener("change", () => {
  const file = couponBankExtra.files[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    couponBankExtra.value = "";
    return;
  }
  couponBankExtraPreview.src = URL.createObjectURL(file);
  couponBankExtraPreviewWrapper.hidden = false;
});
couponBankExtraRemove?.addEventListener("click", () => {
  couponBankExtra.value = "";
  couponBankExtraUrl.value = "";
  couponBankExtraPreview.removeAttribute("src");
  couponBankExtraPreviewWrapper.hidden = true;
});

/* Fondo de temporada: configuración independiente de la cabecera. */
{
  const campo = nombre => document.querySelector('#fondo-temporada-' + nombre);
  const form = document.querySelector('#fondo-temporada-form');
  let imagen = '', cargado = false, revision = 0;
  const mensaje = (texto, error = false) => setMessage(campo('mensaje'), texto, error);
  function valores() {
    return normalizarFondo({imagen, activo:campo('activo').checked, intensidad:campo('intensidad').value, posicion:campo('posicion').value, tamano:campo('tamano').value});
  }
  function vista() {
    const config = aplicarFondo(campo('preview'), valores());
    campo('preview').dataset.activo = String(config.activo);
    campo('valor').value = config.intensidad + '%';
  }
  async function cargar() {
    campo('guardar').disabled = true;
    cargado = false;
    mensaje('Cargando fondo...');
    try {
      const config = normalizarFondo(await api('/api/fondo-cupones'));
      imagen = config.imagen;
      campo('archivo').value = '';
      campo('activo').checked = config.activo;
      campo('intensidad').value = config.intensidad;
      campo('posicion').value = config.posicion;
      campo('tamano').value = config.tamano;
      cargado = true; vista(); mensaje('');
    } catch(error) { mensaje(error.message, true); }
    campo('guardar').disabled = !cargado;
  }
  tabAppearance?.addEventListener('click', cargar);
  ['activo','intensidad','posicion','tamano'].forEach(nombre => campo(nombre).addEventListener('input', vista));
  campo('archivo').addEventListener('change', async () => {
    const file = campo('archivo').files[0]; if (!file) return;
    const actual = ++revision;
    campo('guardar').disabled = true;
    mensaje('Preparando imagen...');
    try {
      if (!['image/png','image/jpeg','image/webp'].includes(file.type) || file.size > 10*1024*1024) throw new Error('Selecciona PNG, JPG o WebP de hasta 10 MB.');
      const nueva = await optimizeImage(file);
      normalizarFondo({imagen:nueva});
      if (actual !== revision) return;
      imagen = nueva; vista(); mensaje('Imagen lista. Activa el fondo y guarda para publicarlo.');
    } catch(error) { if (actual === revision) mensaje(error.message, true); }
    finally { if (actual === revision) campo('guardar').disabled = !cargado; }
  });
  campo('quitar').addEventListener('click', () => {
    ++revision; imagen = ''; campo('archivo').value = ''; campo('activo').checked = false;
    vista(); campo('guardar').disabled = !cargado; mensaje('Imagen quitada. Guarda para aplicar el cambio.');
  });
  form.addEventListener('submit', async event => {
    event.preventDefault(); if (!cargado || campo('guardar').disabled) return;
    if (campo('activo').checked && !imagen) { mensaje('Sube una imagen antes de activar el fondo.', true); return; }
    campo('guardar').disabled = true;
    mensaje('Guardando fondo...');
    try {
      const config = await api('/api/fondo-cupones', {method:'PUT',body:JSON.stringify(valores())});
      imagen = config.imagen; vista(); mensaje('Fondo guardado. Se verá al abrir o volver a la página de cupones.');
    } catch(error) { mensaje(error.message, true); }
    finally { campo('guardar').disabled = false; }
  });
}

function actualizarDetalleDelFormulario(forzar=false) {
  if(!couponBankDetail)return;
  const nuevo=generarDetalleCupon({titulo:couponTitle.value,compra_minima:couponMinimum.value,ahorro_maximo:couponSaving.value});
  couponBankDetail.value=forzar?nuevo:actualizarDetalleAutomatico(couponBankDetail.value,detalleAutomaticoAnterior,nuevo);
  detalleAutomaticoAnterior=nuevo;
}
[couponTitle,couponMinimum,couponSaving].forEach(input=>input?.addEventListener('input',()=>actualizarDetalleDelFormulario()));
document.querySelector('#coupon-detail-auto')?.addEventListener('click',()=>actualizarDetalleDelFormulario(true));

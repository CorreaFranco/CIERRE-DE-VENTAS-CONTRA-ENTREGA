const STORAGE = {
  offer: "cod_offer_v1",
  theme: "cod_theme_v1",
  active: "cod_active_tabs_v1",
  scripts: "cod_scripts_v1",
  yape: "cod_yape_v1",
  sidebarCollapsed: "cod_sidebar_collapsed_v1",
};

const DEFAULT_OFFER = {
  producto: "",
  precioOferta: "",
  precioBase: "",
  tieneCombos: false,
  combo1: "",
  combo2: "",
  combo3: "",
  regalo: "",
  separacion: "",
  agencia: "",
  ciudad: "",
};

const CLIENT_DESCRIPTIONS = {
  frio: "Clientes que llegan directo desde botón de WhatsApp, TikTok, anuncio o primer mensaje. Todavía no llenaron datos ni confirmaron compra.",
  caliente: "Clientes que llegan desde página web, formulario o carrito. Ya mostraron intención y están más cerca de confirmar.",
  x: "Bloque libre para ir agregando nuevos flujos: seguimiento, postventa, rechazados, garantías o recompra.",
};

const CLIENT_LABELS = {
  frio: "Cliente frío",
  caliente: "Cliente caliente",
  x: "X",
};

const SECTION_LABELS = {
  lima: "Lima",
  provincia: "Provincia",
  objeciones: "Objeciones",
};

const DEFAULT_SCRIPTS = {
  frio: {
    lima: [
      {
        id: "frio-lima-01",
        title: "Primer mensaje",
        hint: "Cuando el cliente llega por WhatsApp y solo dice: hola, info o precio.",
        text: `Hola 🙌 Sí, aún tenemos disponible el {PRODUCTO}.

Está en oferta a {PRECIO_OFERTA} antes {PRECIO_BASE} y hoy incluye {REGALO}.

¿Eres de Lima o provincia para indicarte el envío?`,
      },
      {
        id: "frio-lima-02",
        title: "Precio + oferta completa",
        hint: "Para responder rápido cuando pregunta por precio.",
        text: `Te cuento 🙌

El {PRODUCTO} está a {PRECIO_OFERTA} antes {PRECIO_BASE}.

Incluye: {REGALO}

También tenemos combos:
{COMBO_1}
{COMBO_2}
{COMBO_3}

En Lima trabajamos contra entrega: pagas recién cuando recibes tu pedido. ¿En qué distrito estás?`,
      },
      {
        id: "frio-lima-03",
        title: "Preguntar distrito",
        hint: "Úsalo para filtrar zona antes de pedir datos.",
        text: `Perfecto 🙌 Para confirmar si llega con envío contra entrega, dime por favor:

¿En qué distrito estás?

Así te confirmo disponibilidad y rango de entrega.`,
      },
      {
        id: "frio-lima-04",
        title: "Explicar contraentrega",
        hint: "Cuando el cliente pregunta si puede pagar al recibir.",
        text: `Sí 🙌 En Lima el pago es contra entrega.

El motorizado lleva tu {PRODUCTO} y tú pagas recién al recibirlo. Puede ser en efectivo, Yape o Plin según coordinación.

Para separarte una unidad, solo necesito tus datos de entrega.`,
      },
      {
        id: "frio-lima-05",
        title: "Pedir datos para envío",
        hint: "Cuando el cliente ya aceptó comprar.",
        text: `Genial 🙌 Para programar tu pedido, envíame estos datos:

✅ Nombre completo:
✅ Distrito:
✅ Dirección exacta:
✅ Referencia:
✅ Celular:
✅ Método de pago al recibir: efectivo / Yape / Plin

Te confirmo el pedido apenas me pases esos datos.`,
      },
      {
        id: "frio-lima-06",
        title: "Confirmar pedido Lima",
        hint: "Mensaje de compromiso para reducir rechazo.",
        text: `Listo 🙌 Tu pedido queda separado:

Producto: {PRODUCTO}
Precio: {PRECIO_OFERTA}
Regalo: {REGALO}
Pago: contra entrega

Importante: por favor ten tu celular activo y confirma si estarás en casa dentro del rango de entrega para evitar que el motorizado llegue en vano.`,
      },
      {
        id: "frio-lima-07",
        title: "Cliente dice: lo pensaré",
        hint: "Cierre suave sin presionar.",
        text: `Claro, normal 🙌 Solo ten en cuenta que la promo de {PRECIO_OFERTA} con {REGALO} depende del stock disponible.

Si deseas, te puedo separar una unidad y programarla contra entrega para que pagues recién al recibir. ¿Te gustaría que te la separe?`,
      },
      {
        id: "frio-lima-08",
        title: "Cliente no responde",
        hint: "Reactivación corta.",
        text: `Hola 🙌 Te escribo para confirmar si aún deseas el {PRODUCTO}.

Aún puedo dejarte la oferta a {PRECIO_OFERTA} con {REGALO}, pero necesito confirmar tus datos para separar stock.`,
      },
    ],
    provincia: [
      {
        id: "frio-prov-01",
        title: "Primer mensaje provincia",
        hint: "Cuando el cliente dice que es de provincia.",
        text: `Perfecto 🙌 Sí hacemos envíos a provincia por {AGENCIA}.

El {PRODUCTO} está a {PRECIO_OFERTA} y hoy incluye {REGALO}.

Para provincia se separa con {SEPARACION} y el saldo lo pagas al recoger en agencia. ¿De qué ciudad eres?`,
      },
      {
        id: "frio-prov-02",
        title: "Explicar envío por agencia",
        hint: "Para explicar el proceso sin asustar al cliente.",
        text: `Te explico cómo trabajamos provincia 🙌

1️⃣ Enviamos tu {PRODUCTO} por {AGENCIA}.
2️⃣ Das una separación de {SEPARACION} para cubrir y asegurar el despacho.
3️⃣ Te pasamos código de seguimiento.
4️⃣ El saldo lo pagas cuando el pedido llegue a tu agencia.

Así no pagas todo por adelantado y puedes recoger con seguridad.`,
      },
      {
        id: "frio-prov-03",
        title: "Pedir agencia cercana",
        hint: "Para ubicar dónde enviar.",
        text: `Genial 🙌 Para avanzar, dime por favor:

3️⃣ Agencia más cercana ({AGENCIA})

Si no la ubicas, déjame una referencia de dónde vives y te ayudo a elegir la más conveniente.`,
      },
      {
        id: "frio-prov-04",
        title: "Explicar separación",
        hint: "Cuando pregunta por qué debe pagar algo antes.",
        text: `Buena pregunta 🙌 La separación de {SEPARACION} es solo para asegurar el despacho por agencia, no es el pago total del producto.

Lo pedimos porque en provincia se envía por agencia y, sin ese compromiso, muchos pedidos quedan abandonados.

Con tu separación te garantizo el despacho y te paso tu código de seguimiento. El saldo lo pagas al recoger.`,
      },
      {
        id: "frio-prov-05",
        title: "Pedir datos provincia",
        hint: "Cuando ya aceptó la separación.",
        text: `Perfecto 🙌 Para preparar tu envío por {AGENCIA}, envíame estos datos:

✅ Nombre completo:
✅ DNI:
✅ Celular:
✅ Ciudad:
✅ Agencia más cercana:
✅ Producto elegido: {PRODUCTO}
✅ Comprobante de separación: {SEPARACION}

Apenas validamos, se programa el despacho.`,
      },
      {
        id: "frio-prov-06",
        title: "Confirmar despacho provincia",
        hint: "Después de recibir separación.",
        text: `Listo 🙌 Ya quedó registrada tu separación de {SEPARACION}.

Producto: {PRODUCTO}
Precio: {PRECIO_OFERTA}
Agencia: {AGENCIA}
Regalo: {REGALO}

Apenas salga tu pedido, te paso el código de seguimiento para que puedas revisarlo.`,
      },
      {
        id: "frio-prov-07",
        title: "Cliente desconfía",
        hint: "Para transmitir seguridad sin sonar agresivo.",
        text: `Te entiendo totalmente 🙌 Por eso no pedimos el pago completo por adelantado.

Solo se separa con {SEPARACION} para asegurar el envío por {AGENCIA}, y el saldo lo pagas cuando llegue a tu agencia.

Además, te enviamos el código de seguimiento para que puedas verificar el envío.`,
      },
    ],
    objeciones: [
      {
        id: "frio-obj-01",
        title: "¿Es contraentrega?",
        hint: "Respuesta general para aclarar Lima/provincia.",
        text: `Sí 🙌 En Lima manejamos contra entrega: pagas al recibir.

Para provincia trabajamos por {AGENCIA}: separas con {SEPARACION} y el saldo lo pagas al recoger en agencia.`,
      },
      {
        id: "frio-obj-02",
        title: "¿Es seguro?",
        hint: "Objeción de confianza.",
        text: `Sí, es seguro 🙌 En Lima pagas recién cuando recibes.

Y en provincia no pedimos el total por adelantado: solo la separación de {SEPARACION} para enviar por {AGENCIA}. Luego te pasamos el código de seguimiento.`,
      },
      {
        id: "frio-obj-03",
        title: "Está caro",
        hint: "Defiende valor sin bajar precio de frente.",
        text: `Te entiendo 🙌 Pero considera que por {PRECIO_OFERTA} te llevas el {PRODUCTO}, además incluye {REGALO} y garantía.

No es solo precio, es que te llegue bien, con atención y soporte si tienes algún inconveniente.`,
      },
      {
        id: "frio-obj-04",
        title: "¿Tiene garantía?",
        hint: "Para aclarar sin sobreprometer.",
        text: `Sí 🙌 El producto cuenta con garantía por falla de fábrica.

Antes de enviarlo se revisa que esté en buen estado. Si tienes algún problema real de funcionamiento, nos escribes y te ayudamos con la garantía.`,
      },
      {
        id: "frio-obj-05",
        title: "¿Puedo pagar todo al recibir en provincia?",
        hint: "Para explicar límite de COD fuera de Lima.",
        text: `En provincia no trabajamos pago total al recibir en casa porque el envío va por agencia 🙌

Lo que hacemos es más seguro para ambos: separas con {SEPARACION}, enviamos por {AGENCIA}, te damos seguimiento y el saldo lo pagas al recoger.`,
      },
      {
        id: "frio-obj-06",
        title: "Mándame fotos reales",
        hint: "Para mantener la conversación viva.",
        text: `Claro 🙌 Te envío fotos/video real del {PRODUCTO}.

También te confirmo que la oferta actual es {PRECIO_OFERTA} e incluye {REGALO}. ¿Estás en Lima o provincia?`,
      },
    ],
  },
  caliente: {
    lima: [
      {
        id: "caliente-lima-01",
        title: "Pedido recibido web",
        hint: "Cuando el cliente llega desde formulario o página.",
        text: `Hola 🙌 Ya tengo tu pedido registrado del {PRODUCTO}.

Precio: {PRECIO_OFERTA}
Regalo: {REGALO}

Solo necesito validar tus datos para programarlo contra entrega en Lima.`,
      },
      {
        id: "caliente-lima-02",
        title: "Validar datos",
        hint: "Para confirmar antes de enviar.",
        text: `Para evitar errores en la entrega, confírmame por favor:

✅ Nombre:
✅ Distrito:
✅ Dirección exacta:
✅ Referencia:
✅ Celular:
✅ Método de pago al recibir:

Con eso dejo tu pedido confirmado.`,
      },
      {
        id: "caliente-lima-03",
        title: "Confirmar precio final",
        hint: "Dejar claro cuánto pagará.",
        text: `Tu pedido quedaría así 🙌

Producto: {PRODUCTO}
Precio final: {PRECIO_OFERTA}
Incluye: {REGALO}
Pago: contra entrega

¿Confirmas para programarlo?`,
      },
      {
        id: "caliente-lima-04",
        title: "Compromiso antes de despacho",
        hint: "Para reducir rechazos.",
        text: `Listo 🙌 Antes de programarlo, solo necesito tu confirmación.

El motorizado irá a la dirección indicada, por eso es importante que haya alguien para recibir y pagar el pedido.

¿Confirmas que podemos enviarlo?`,
      },
      {
        id: "caliente-lima-05",
        title: "No responde después del formulario",
        hint: "Reactivación de cliente caliente.",
        text: `Hola 🙌 Vi que registraste tu pedido del {PRODUCTO}, pero aún falta confirmar tus datos.

Te puedo mantener la oferta a {PRECIO_OFERTA} con {REGALO}. ¿Confirmamos el envío?`,
      },
    ],
    provincia: [
      {
        id: "caliente-prov-01",
        title: "Pedido recibido provincia",
        hint: "Cuando llenó formulario y es provincia.",
        text: `Hola 🙌 Ya tengo tu pedido del {PRODUCTO} registrado.

Para provincia enviamos por {AGENCIA}. Se separa con {SEPARACION} y el saldo lo pagas al recoger en agencia.

Confírmame tu ciudad y agencia más cercana para preparar el envío.`,
      },
      {
        id: "caliente-prov-02",
        title: "Confirmar agencia",
        hint: "Antes de mandar datos de pago.",
        text: `Perfecto 🙌 Solo para validar:

Ciudad: {CIUDAD}
Agencia: {AGENCIA}
Producto: {PRODUCTO}
Precio: {PRECIO_OFERTA}

¿Confirmas que esa agencia te queda bien para recoger?`,
      },
      {
        id: "caliente-prov-03",
        title: "Enviar datos de separación",
        hint: "Cuando ya aceptó el proceso.",
        text: `Genial 🙌 Para separar y despachar tu pedido, debes realizar la separación de {SEPARACION}.

Luego me envías el comprobante y programamos el envío por {AGENCIA}.

El saldo lo pagas cuando llegue a tu agencia.`,
      },
      {
        id: "caliente-prov-04",
        title: "Comprobante recibido",
        hint: "Después de recibir Yape/Plin.",
        text: `Listo 🙌 Comprobante recibido.

Tu pedido queda registrado:
Producto: {PRODUCTO}
Precio: {PRECIO_OFERTA}
Separación: {SEPARACION}
Agencia: {AGENCIA}
Regalo: {REGALO}

Apenas salga, te paso el seguimiento.`,
      },
      {
        id: "caliente-prov-05",
        title: "Recordatorio de recojo",
        hint: "Cuando el pedido ya llegó o está cerca.",
        text: `Hola 🙌 Te aviso que tu pedido del {PRODUCTO} ya está en proceso/listo para recojo por {AGENCIA}.

Recuerda llevar tu DNI y tener listo el saldo pendiente para recoger sin problemas.`,
      },
    ],
    objeciones: [
      {
        id: "caliente-obj-01",
        title: "Ya llené el formulario, ¿ahora qué?",
        hint: "Explica el siguiente paso.",
        text: `Perfecto 🙌 Si ya llenaste el formulario, ahora solo validamos tus datos por WhatsApp para evitar errores.

Luego confirmamos el despacho de tu {PRODUCTO}.`,
      },
      {
        id: "caliente-obj-02",
        title: "¿Cuándo llega mi pedido?",
        hint: "No prometer hora exacta.",
        text: `Te confirmo 🙌 La entrega depende de la zona y ruta del día.

En Lima se coordina con motorizado dentro del rango disponible. En provincia se envía por {AGENCIA} y te pasamos código de seguimiento.`,
      },
      {
        id: "caliente-obj-03",
        title: "¿Puedo cambiar mis datos?",
        hint: "Antes de despacho.",
        text: `Sí 🙌 Si aún no se despachó, podemos corregir tus datos.

Envíame la información correcta:
✅ Dirección/agencia:
✅ Referencia:
✅ Celular:
✅ Nombre de quien recibe:`,
      },
      {
        id: "caliente-obj-04",
        title: "¿Por qué debo confirmar otra vez?",
        hint: "Evitar error y rechazo.",
        text: `Lo hacemos para evitar errores 🙌 A veces el formulario llega con datos incompletos o con una dirección difícil de ubicar.

Confirmando por WhatsApp nos aseguramos de que el {PRODUCTO} llegue correctamente.`,
      },
      {
        id: "caliente-obj-05",
        title: "¿Puedo cancelar?",
        hint: "Mantener firme pero amable.",
        text: `Entiendo 🙌 Antes de cancelar, dime qué duda tienes: precio, entrega, garantía o forma de pago.

Quizá puedo ayudarte a resolverlo y mantenerte la oferta de {PRECIO_OFERTA}.`,
      },
    ],
  },
  x: {
    lima: [
      {
        id: "x-lima-01",
        title: "Seguimiento 10 minutos",
        hint: "Para clientes que dejaron de responder rápido.",
        text: `Hola 🙌 Te confirmo por aquí para no perder tu pedido.

Aún puedo separarte el {PRODUCTO} a {PRECIO_OFERTA}. ¿Lo programamos contra entrega?`,
      },
      {
        id: "x-lima-02",
        title: "Postventa Lima",
        hint: "Después de entregar.",
        text: `Hola 🙌 Solo quería confirmar si recibiste correctamente tu {PRODUCTO}.

Cualquier duda sobre uso o garantía, me escribes por aquí.`,
      },
    ],
    provincia: [
      {
        id: "x-prov-01",
        title: "Seguimiento provincia",
        hint: "Para cliente que no terminó separación.",
        text: `Hola 🙌 Quedó pendiente tu envío por {AGENCIA}.

Para separar el {PRODUCTO}, solo falta la separación de {SEPARACION}. El saldo lo pagas al recoger. ¿Te paso los datos?`,
      },
      {
        id: "x-prov-02",
        title: "Postventa provincia",
        hint: "Después de que llega a agencia.",
        text: `Hola 🙌 Te escribo para confirmar si ya pudiste recoger tu {PRODUCTO} en {AGENCIA}.

Si tienes alguna duda, estoy atento por aquí.`,
      },
    ],
    objeciones: [
      {
        id: "x-obj-01",
        title: "Cliente rechazó pedido",
        hint: "Para intentar recuperar sin discutir.",
        text: `Hola 🙌 Me informan que no se pudo entregar tu pedido.

¿Deseas que lo reprograme o hubo algún inconveniente con el {PRODUCTO}?`,
      },
      {
        id: "x-obj-02",
        title: "Cliente quiere reprogramar",
        hint: "Para mover entrega.",
        text: `No hay problema 🙌 Indícame qué día y rango te queda mejor para recibir el {PRODUCTO}.

Así reviso si podemos reprogramarlo correctamente.`,
      },
    ],
  },
};

let offer = loadJson(STORAGE.offer, DEFAULT_OFFER);
let active = loadJson(STORAGE.active, { client: "frio", section: "lima" });
let customScripts = loadJson(STORAGE.scripts, {});
let yape = loadJson(STORAGE.yape, { name: "Franco Correa", number: "Coloca tu número de Yape", qr: "" });
const savedSidebarState = localStorage.getItem(STORAGE.sidebarCollapsed);
let sidebarCollapsed = savedSidebarState === null ? true : savedSidebarState === "true";

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

const offerFields = ["producto", "precioOferta", "precioBase", "combo1", "combo2", "combo3", "regalo", "separacion", "agencia", "ciudad"];

function loadJson(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? { ...fallback, ...JSON.parse(value) } : { ...fallback };
  } catch (error) {
    console.warn(`No se pudo leer ${key}`, error);
    return { ...fallback };
  }
}

function saveJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function init() {
  initTheme();
  initSidebarToggle();
  initOfferForm();
  initTabs();
  initHungryModal();
  renderAll();
}

function initTheme() {
  const savedTheme = localStorage.getItem(STORAGE.theme) || "light";
  document.documentElement.dataset.theme = savedTheme;
  updateThemeButton(savedTheme);

  $("#themeToggle").addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem(STORAGE.theme, nextTheme);
    updateThemeButton(nextTheme);
  });
}

function updateThemeButton(theme) {
  $("#themeToggle").textContent = theme === "dark" ? "☀️ Modo día" : "🌙 Modo oscuro";
}

function initSidebarToggle() {
  const button = $("#sidebarToggle");
  if (!button) return;

  button.addEventListener("click", () => {
    sidebarCollapsed = !sidebarCollapsed;
    localStorage.setItem(STORAGE.sidebarCollapsed, String(sidebarCollapsed));
    updateSidebarToggle();
  });

  updateSidebarToggle();
}

function updateSidebarToggle() {
  const layout = $("#mainLayout");
  const button = $("#sidebarToggle");
  if (!layout || !button) return;

  layout.classList.toggle("sidebar-collapsed", sidebarCollapsed);
  button.setAttribute("aria-expanded", String(!sidebarCollapsed));
  button.textContent = sidebarCollapsed ? "⚙️ Oferta" : "← Ocultar oferta";
  button.setAttribute("title", sidebarCollapsed ? "Mostrar Configura Oferta" : "Ocultar Configura Oferta");
}

function updateOfferSummary() {
  const summary = $("#offerSummary");
  if (!summary) return;

  const parts = [];
  if (offer.producto) parts.push(offer.producto);
  if (offer.precioOferta) parts.push(`Oferta: ${offer.precioOferta}`);
  if (offer.precioBase) parts.push(`Antes: ${offer.precioBase}`);
  if (offer.regalo) parts.push(`Regalo: ${offer.regalo}`);

  if (offer.tieneCombos) {
    const comboCount = [offer.combo1, offer.combo2, offer.combo3].filter(Boolean).length;
    if (comboCount) parts.push(`${comboCount} combo${comboCount > 1 ? "s" : ""}`);
  }

  summary.textContent = parts.length ? parts.join(" · ") : "Oferta sin configurar";
}

function initOfferForm() {
  offerFields.forEach((field) => {
    const input = document.getElementById(field);
    if (!input) return;
    input.value = offer[field] || "";
    input.addEventListener("input", () => {
      offer[field] = input.value.trim();
      saveJson(STORAGE.offer, offer);
      updateOfferSummary();
      refreshPreviews();
    });
  });

  updateComboUI();
  updateOfferSummary();
  $$("[data-combos]").forEach((button) => {
    button.addEventListener("click", () => {
      offer.tieneCombos = button.dataset.combos === "true";
      saveJson(STORAGE.offer, offer);
      updateComboUI();
      updateOfferSummary();
      refreshPreviews();
    });
  });

  $("#clearOfferBtn").addEventListener("click", () => {
    offer = { ...DEFAULT_OFFER };
    saveJson(STORAGE.offer, offer);
    offerFields.forEach((field) => {
      const input = document.getElementById(field);
      if (input) input.value = "";
    });
    updateComboUI();
    updateOfferSummary();
    refreshPreviews();
    showToast("Oferta limpiada");
  });
}

function updateComboUI() {
  $("#comboFields").hidden = !offer.tieneCombos;
  $("#combosNo").classList.toggle("is-active", !offer.tieneCombos);
  $("#combosSi").classList.toggle("is-active", offer.tieneCombos);
}

function initTabs() {
  $$("#clientTabs [data-client]").forEach((button) => {
    button.addEventListener("click", () => {
      active.client = button.dataset.client;
      saveJson(STORAGE.active, active);
      renderAll();
    });
  });

  $$("#sectionTabs [data-section]").forEach((button) => {
    button.addEventListener("click", () => {
      active.section = button.dataset.section;
      saveJson(STORAGE.active, active);
      renderAll();
    });
  });

  const expandAllBtn = $("#expandAllBtn");
  if (expandAllBtn) {
    expandAllBtn.addEventListener("click", () => {
      $$(".script-card").forEach((card) => (card.open = true));
    });
  }

  $("#collapseAllBtn").addEventListener("click", () => {
    $$(".script-card").forEach((card) => (card.open = false));
  });
}

function initHungryModal() {
  const modal = $("#hungryModal");
  $("#hungryBtn").addEventListener("click", () => {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    renderYape();
  });

  $$('[data-close-modal]').forEach((element) => {
    element.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });

  ["yapeName", "yapeNumber", "yapeQr"].forEach((id) => {
    const input = document.getElementById(id);
    input.addEventListener("input", () => {
      yape = {
        name: $("#yapeName").value.trim(),
        number: $("#yapeNumber").value.trim(),
        qr: $("#yapeQr").value.trim(),
      };
      saveJson(STORAGE.yape, yape);
      renderYape();
    });
  });

  $("#copyYapeBtn").addEventListener("click", () => copyText(yape.number || "Número de Yape"));
}

function closeModal() {
  const modal = $("#hungryModal");
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
}

function renderYape() {
  $("#yapeName").value = yape.name || "";
  $("#yapeNumber").value = yape.number || "";
  $("#yapeQr").value = yape.qr || "";
  $("#yapeNameView").textContent = yape.name || "Nombre del titular";
  $("#yapeNumberView").textContent = yape.number || "Número de Yape";

  const qrBox = $("#qrBox");
  qrBox.innerHTML = "";
  if (yape.qr) {
    const img = document.createElement("img");
    img.src = yape.qr;
    img.alt = "QR de Yape";
    img.onerror = () => {
      qrBox.innerHTML = "<span>QR no cargó</span>";
    };
    qrBox.appendChild(img);
  } else {
    qrBox.innerHTML = "<span>QR Yape</span>";
  }
}

function renderAll() {
  renderTabs();
  renderScripts();
}

function renderTabs() {
  $$("#clientTabs [data-client]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.client === active.client);
  });

  $$("#sectionTabs [data-section]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.section === active.section);
  });

  $("#clientDescription").textContent = CLIENT_DESCRIPTIONS[active.client];
  $("#currentPath").textContent = `${CLIENT_LABELS[active.client]} / ${SECTION_LABELS[active.section]}`;
  $("#scriptTitle").textContent = `Embudo para ${SECTION_LABELS[active.section]}`;
}

function renderScripts() {
  const grid = $("#scriptGrid");
  grid.innerHTML = "";
  const scripts = DEFAULT_SCRIPTS[active.client][active.section] || [];

  scripts.forEach((script, index) => {
    const template = getTemplate(script);
    const card = document.createElement("details");
    card.className = "script-card";
    card.open = index === 0;
    card.innerHTML = `
      <summary class="script-card__summary">
        <div class="script-card__topline">
          <h3>${escapeHtml(script.title)}</h3>
          <span class="badge">${index + 1}</span>
        </div>
        <span class="script-card__hint">${escapeHtml(script.hint || "")}</span>
      </summary>
      <div class="script-card__content">
        <label class="field">
          <span>Texto editable</span>
          <textarea data-template-id="${script.id}" spellcheck="true">${escapeHtml(template)}</textarea>
        </label>
        <div class="preview-box">
          <span class="preview-box__label">Vista WhatsApp</span>
          <div class="whatsapp-bubble" data-preview-id="${script.id}">${formatWhatsAppText(applyVariables(template))}</div>
        </div>
        <div class="card-actions">
          <button class="btn btn--primary" type="button" data-copy-id="${script.id}">Copiar personalizado</button>
          <button class="btn btn--ghost" type="button" data-save-id="${script.id}">Guardar cambio</button>
          <button class="btn btn--danger" type="button" data-reset-id="${script.id}">Restaurar</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  bindScriptEvents();
}

function bindScriptEvents() {
  $$("[data-template-id]").forEach((textarea) => {
    textarea.addEventListener("input", () => {
      const id = textarea.dataset.templateId;
      const preview = $(`[data-preview-id="${id}"]`);
      preview.innerHTML = formatWhatsAppText(applyVariables(textarea.value));
    });
  });

  $$("[data-copy-id]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.copyId;
      const textarea = $(`[data-template-id="${id}"]`);
      copyText(applyVariables(textarea.value));
    });
  });

  $$("[data-save-id]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.saveId;
      const textarea = $(`[data-template-id="${id}"]`);
      customScripts[id] = textarea.value;
      saveJson(STORAGE.scripts, customScripts);
      showToast("Cambio guardado");
    });
  });

  $$("[data-reset-id]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.resetId;
      delete customScripts[id];
      saveJson(STORAGE.scripts, customScripts);
      renderScripts();
      showToast("Texto restaurado");
    });
  });
}

function openScriptCard(index) {
  const cards = $$(".script-card");
  const card = cards[index];
  if (!card) return;

  cards.forEach((item) => (item.open = false));
  card.open = true;
  card.scrollIntoView({ behavior: "smooth", block: "start" });
}

function autoResizeTextarea(textarea) {
  if (!textarea) return;
  textarea.style.height = "auto";
  const nextHeight = Math.min(textarea.scrollHeight + 2, 420);
  textarea.style.height = `${Math.max(nextHeight, 110)}px`;
}

function refreshPreviews() {
  $$('[data-template-id]').forEach((textarea) => {
    const id = textarea.dataset.templateId;
    const preview = $(`[data-preview-id="${id}"]`);
    if (preview) preview.innerHTML = formatWhatsAppText(applyVariables(textarea.value));
    autoResizeTextarea(textarea);
  });
}

function getTemplate(script) {
  return customScripts[script.id] || script.text;
}

function applyVariables(text) {
  const variableMap = {
    PRODUCTO: offer.producto,
    PRECIO_OFERTA: offer.precioOferta,
    PRECIO_BASE: offer.precioBase,
    COMBO_1: offer.tieneCombos ? offer.combo1 : "",
    COMBO_2: offer.tieneCombos ? offer.combo2 : "",
    COMBO_3: offer.tieneCombos ? offer.combo3 : "",
    REGALO: offer.regalo,
    SEPARACION: offer.separacion,
    AGENCIA: offer.agencia,
    CIUDAD: offer.ciudad,
    YAPE: yape.number,
  };

  return text.replace(/\{([A-Z_0-9]+)\}/g, (match, key) => {
    const value = variableMap[key];
    return value && value.trim() ? value.trim() : match;
  });
}

function formatWhatsAppText(text) {
  let html = escapeHtml(text);

  // Formato estilo WhatsApp para la vista previa:
  // *negrita*, _cursiva_, ~tachado~, `monoespaciado`.
  html = html.replace(/```([\s\S]*?)```/g, (_, value) => `<code>${value.replace(/\n/g, "<br>")}</code>`);
  html = html.replace(/\*([^*\n]+)\*/g, "<strong>$1</strong>");
  html = html.replace(/_([^_\n]+)_/g, "<em>$1</em>");
  html = html.replace(/~([^~\n]+)~/g, "<s>$1</s>");
  html = html.replace(/`([^`\n]+)`/g, "<code>$1</code>");
  html = html.replace(/\n/g, "<br>");

  return html;
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast("✅ Copiado");
  } catch (error) {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.setAttribute("readonly", "");
    temp.style.position = "absolute";
    temp.style.left = "-9999px";
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    document.body.removeChild(temp);
    showToast("✅ Copiado");
  }
}

let toastTimer;
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 1800);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

document.addEventListener("DOMContentLoaded", init);

// Estado y configuración del portfolio.
const categorias = [
  { id: "web", titulo: "Desarrollo web" },
  { id: "programacion", titulo: "Programación e IA" },
  { id: "universidad", titulo: "Análisis de datos" }
];

const nombresTecnologias = {
  html: "HTML5", css: "CSS", js: "JavaScript",
  python: "Python", ollama: "Ollama", java: "Java", mysql: "MySQL",
  jupyter: "Jupyter Notebook", pandas: "pandas"
};

let proyectos = [];
const preferenciaSistema = window.matchMedia("(prefers-color-scheme: dark)");
const claveTema = "portfolio-tema";

// Referencias al DOM. Algunas solo existen en una página.
const listaProyectos = document.querySelector("#lista-proyectos");
const filtros = document.querySelector("#filtros");
const contador = document.querySelector("#contador");
const aviso = document.querySelector("#aviso");
const raiz = document.documentElement;
const btnTema = document.querySelector("#btn-tema");
const formularioContacto = document.querySelector("#form-contacto");

// Funciones para consultar los datos y actualizar la interfaz.
function filtrarPorTecnologia(lista, tec) {
  return lista.filter((proyecto) => proyecto.tec.includes(tec));
}

function contarPorTecnologia(lista, tec) {
  return filtrarPorTecnologia(lista, tec).length;
}

function ordenarPorAnio(lista) {
  return lista.toSorted((a, b) => b.anio - a.anio);
}

function titulosDestacados(lista) {
  return lista
    .filter((proyecto) => proyecto.destacado === true)
    .map((proyecto) => proyecto.titulo);
}

function aplicarTema(oscuro) {
  raiz.classList.toggle("oscuro", oscuro);
  raiz.classList.toggle("claro", !oscuro);
  btnTema.setAttribute("aria-pressed", String(oscuro));
}

function crearTexto(etiqueta, texto) {
  const elemento = document.createElement(etiqueta);
  elemento.textContent = texto;
  return elemento;
}

function crearFigura(datosImagen) {
  const figura = document.createElement("figure");
  const imagen = document.createElement("img");
  imagen.src = datosImagen.src;
  imagen.alt = datosImagen.alt;
  imagen.width = datosImagen.ancho;
  imagen.height = datosImagen.alto;
  imagen.loading = "lazy";

  if (datosImagen.marco) {
    const marco = document.createElement("div");
    marco.classList.add(datosImagen.marco);
    marco.append(imagen);
    figura.append(marco);
  } else {
    figura.append(imagen);
  }

  figura.append(crearTexto("figcaption", datosImagen.pie));
  return figura;
}

function crearTarjeta(proyecto) {
  const tarjeta = document.createElement("article");
  tarjeta.id = proyecto.id;
  tarjeta.classList.add("tarjeta", "proyecto");
  if (proyecto.destacado) tarjeta.classList.add("destacada");
  if (proyecto.anchoCompleto) tarjeta.classList.add("proyecto-destacado");

  tarjeta.append(crearTexto("h3", proyecto.titulo));
  if (proyecto.enCurso) {
    tarjeta.classList.add("en-curso");
    const insignia = document.createElement("p");
    insignia.classList.add("insignia");
    insignia.append(crearTexto("mark", "En curso"));
    tarjeta.append(insignia);
  }

  const tecnologias = document.createElement("ul");
  tecnologias.classList.add("tecnologias");
  for (const tec of proyecto.tec) {
    tecnologias.append(crearTexto("li", nombresTecnologias[tec] ?? tec));
  }

  const enlace = crearTexto("a", proyecto.textoEnlace ?? "Ver captura");
  enlace.href = proyecto.enlace;
  if (proyecto.textoEnlace) {
    enlace.target = "_blank";
    enlace.rel = "noopener";
  }

  tarjeta.append(
    crearFigura(proyecto.imagen),
    crearTexto("p", proyecto.descripcion),
    crearTexto("p", `Año: ${proyecto.anio}`),
    tecnologias,
    enlace
  );
  return tarjeta;
}

function pintarProyectos(lista) {
  const secciones = [];
  for (const categoria of categorias) {
    const proyectosCategoria = lista.filter((proyecto) => proyecto.categoria === categoria.id);
    if (proyectosCategoria.length === 0) continue;

    const seccion = document.createElement("section");
    seccion.id = categoria.id;
    const rejilla = document.createElement("div");
    rejilla.classList.add("rejilla-proyectos");
    rejilla.append(...proyectosCategoria.map(crearTarjeta));
    seccion.append(crearTexto("h2", categoria.titulo), rejilla);
    secciones.push(seccion);
  }
  listaProyectos.replaceChildren(...secciones);
  if (contador) {
    contador.textContent = `Mostrando ${lista.length} de ${proyectos.length} proyectos`;
  }
}

async function cargarProyectos() {
  const botones = filtros ? [...filtros.querySelectorAll("button[data-tecnologia]")] : [];
  botones.forEach((boton) => { boton.disabled = true; });
  aviso.textContent = "Cargando proyectos…";
  let cargados = false;

  try {
    const res = await fetch("data/proyectos.json");
    if (!res.ok) {
      throw new Error(`No se pudo leer proyectos.json (HTTP ${res.status})`);
    }

    const datos = await res.json();
    if (!Array.isArray(datos)) {
      throw new Error("Se esperaba un array de proyectos");
    }

    proyectos = datos;
    pintarProyectos(proyectos);
    for (const boton of botones) {
      boton.setAttribute("aria-pressed", String(boton.dataset.tecnologia === "todas"));
    }
    cargados = true;
  } catch {
    proyectos = [];
    pintarProyectos(proyectos);
    if (contador) contador.textContent = "";
    aviso.textContent = "No se pudieron cargar los proyectos.";
  } finally {
    if (cargados) {
      aviso.textContent = "";
      botones.forEach((boton) => { boton.disabled = false; });
    }
  }

  if (cargados && location.hash) {
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }
}

// Eventos del tema, los filtros y el formulario.
if (btnTema) {
  btnTema.addEventListener("click", () => {
    const oscuro = !raiz.classList.contains("oscuro");
    aplicarTema(oscuro);
    localStorage.setItem(claveTema, oscuro ? "oscuro" : "claro");
  });
}

if (filtros && listaProyectos) {
  filtros.addEventListener("click", (evento) => {
    const boton = evento.target.closest("[data-tecnologia]");
    if (!boton || !filtros.contains(boton)) return;

    const tecnologia = boton.dataset.tecnologia;
    const visibles = tecnologia === "todas"
      ? proyectos
      : filtrarPorTecnologia(proyectos, tecnologia);

    for (const opcion of filtros.querySelectorAll("button[data-tecnologia]")) {
      opcion.setAttribute("aria-pressed", String(opcion === boton));
    }

    pintarProyectos(visibles);
  });
}
if (formularioContacto) {
  const erroresPorCampo = {
    nombre: {
      valueMissing: "Escribe tu nombre.",
      tooShort: "El nombre debe tener al menos 2 caracteres."
    },
    email: {
      valueMissing: "Escribe tu correo electrónico.",
      typeMismatch: "Escribe un correo válido, por ejemplo, nombre@ejemplo.com."
    },
    "tipo-proyecto": {
      valueMissing: "Elige un tipo de proyecto."
    },
    "fecha-inicio": {
      valueMissing: "Indica la fecha de inicio.",
      badInput: "Introduce una fecha válida.",
      rangeUnderflow: "Elige el 15 de octubre de 2026 o una fecha posterior."
    },
    mensaje: {
      valueMissing: "Escribe un mensaje.",
      tooLong: "El mensaje puede tener como máximo 500 caracteres."
    },
    telefono: {
      patternMismatch: "Escribe nueve cifras sin espacios, empezando por 6, 7, 8 o 9."
    },
    privacidad: {
      valueMissing: "Marca la casilla para aceptar la política de privacidad."
    }
  };

  const campos = Array.from(formularioContacto.elements).filter(
    (campo) => Object.hasOwn(erroresPorCampo, campo.id)
  );

  const avisoContacto = document.createElement("p");
  avisoContacto.id = "aviso-envio";
  avisoContacto.setAttribute("role", "status");
  formularioContacto.append(avisoContacto);

  function mostrarError(campo) {
    const mensajeError = document.getElementById(`error-${campo.id}`);

    if (campo.validity.valid) {
      campo.removeAttribute("aria-invalid");
      mensajeError.textContent = "";
      return;
    }

    const mensajes = erroresPorCampo[campo.id];
    const regla = Object.keys(mensajes).find((clave) => campo.validity[clave]);
    campo.setAttribute("aria-invalid", "true");
    mensajeError.textContent = mensajes[regla] ?? "Revisa este campo.";
  }

  formularioContacto.addEventListener("blur", (evento) => {
    if (campos.includes(evento.target)) {
      mostrarError(evento.target);
    }
  }, true);

  formularioContacto.addEventListener("reset", () => {
    avisoContacto.textContent = "";
    for (const campo of campos) {
      campo.removeAttribute("aria-invalid");
      document.getElementById(`error-${campo.id}`).textContent = "";
    }
  });

  formularioContacto.addEventListener("submit", (evento) => {
    evento.preventDefault();
    avisoContacto.textContent = "";

    const valido = formularioContacto.checkValidity();
    campos.forEach(mostrarError);

    if (!valido) {
      campos.find((campo) => !campo.validity.valid)?.focus();
      return;
    }

    formularioContacto.reset();
    avisoContacto.textContent = "Mensaje listo para enviar";
  });
}

// Arranque: recuperar el tema y cargar los proyectos en su página.
if (btnTema) {
  const temaGuardado = localStorage.getItem(claveTema);
  const oscuro = temaGuardado === null
    ? preferenciaSistema.matches
    : temaGuardado === "oscuro";

  aplicarTema(oscuro);
}

if (listaProyectos && aviso) {
  cargarProyectos();
}

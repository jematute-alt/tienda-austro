// =========================================================
// Tienda Austro · Datos de productos
// Diseño Web · Semana 8 · Sistemas de maquetación con Astro
// ---------------------------------------------------------
// Por ahora los productos viven en un arreglo de JavaScript.
// Más adelante vendrán de una base de datos o de una API.
// Precios en dólares, con IVA 15 % incluido.
// =========================================================

export const productos = [
  {
    id: 1,
    nombre: "Sombrero de paja toquilla",
    categoria: "Sombreros",
    precio: 45.0,
    imagen: "/img/sombrero.svg",
    descripcion: "Tejido a mano en Sígsig. Fresco, liviano y enrollable.",
    destacado: true,
  },
  {
    id: 2,
    nombre: "Jarrón de cerámica",
    categoria: "Cerámica",
    precio: 28.5,
    imagen: "/img/jarron.svg",
    descripcion: "Cerámica esmaltada con motivos cañaris, hecha en Cuenca.",
    destacado: true,
  },
  {
    id: 3,
    nombre: "Aretes de filigrana",
    categoria: "Joyería",
    precio: 35.0,
    imagen: "/img/aretes.svg",
    descripcion: "Plata 950 trabajada hilo por hilo en Chordeleg.",
    destacado: true,
  },
  {
    id: 4,
    nombre: "Macana de Gualaceo",
    categoria: "Textiles",
    precio: 60.0,
    imagen: "/img/poncho.svg",
    descripcion: "Chal tejido con la técnica ancestral del ikat.",
    destacado: false,
  },
  {
    id: 5,
    nombre: "Taza de barro",
    categoria: "Cerámica",
    precio: 8.75,
    imagen: "/img/taza.svg",
    descripcion: "Ideal para el café de la mañana o un agua de pítimas.",
    destacado: false,
  },
  {
    id: 6,
    nombre: "Bolso de paja",
    categoria: "Accesorios",
    precio: 22.0,
    imagen: "/img/bolso.svg",
    descripcion: "Bolso tejido, resistente y perfecto para el mercado.",
    destacado: false,
  },
  {
    id: 7,
    nombre: "Reloj clásico de péndulo",
    categoria: "Relojería",
    precio: 45.0,
    imagen: "/img/Reloj-clasico.jpg",
    descripcion: "Modelo clásico de inspiración tradicional para decorar el hogar.",
    destacado: false,
  },
  {
    id: 8,
    nombre: "Reloj de pared moderno",
    categoria: "Relojería",
    precio: 24.0,
    imagen: "/img/Reloj-pared.jpg",
    descripcion: "Reloj mural práctico y de lectura clara para distintos espacios.",
    destacado: false,
  },
  {
    id: 9,
    nombre: "Reloj de muñeca analógico",
    categoria: "Relojería",
    precio: 32.0,
    imagen: "/img/Reloj-muneca.jpg",
    descripcion: "Diseño compacto de pulso para uso diario cómodo.",
    destacado: false,
  },
  {
    id: 10,
    nombre: "Fuente de barro esmaltado",
    categoria: "Cerámica",
    precio: 34.0,
    imagen: "/img/fuentebarro.svg",
    descripcion: "Pieza de mesa moldeada a mano con esmalte terracota del Austro.",
    destacado: false,
  },
  {
    id: 11,
    nombre: "Ruana de lana tejida",
    categoria: "Textiles",
    precio: 52.0,
    imagen: "/img/ruanalana.svg",
    descripcion: "Abrigo tradicional tejido en telar para clima frío de altura.",
    destacado: false,
  },
];

export function crearSlug(texto = "") {
  return String(texto)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
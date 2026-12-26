// =========================================================
// artesanos.js · Colección de artesanos del Austro
// =========================================================

export const artesanos = [
  {
    slug: "maria-chavez",
    nombre: "María Chávez",
    oficio: "Tejedora de paja toquilla",
    ubicacion: "Cuenca, Azuay",
    resumen: "Elaboración manual de sombreros finos con fibra tradicional.",
    bio: "Taller familiar dedicado al tejido de paja toquilla, preservando el trenzado fino, el calado y el acabado natural característico del Austro ecuatoriano.",
    imagen: "/img/Artesano1.jpeg",
  },
  {
    slug: "carlos-guzman",
    nombre: "Carlos Guzmán",
    oficio: "Maestro alfarero",
    ubicacion: "San Bartolomé / Cuenca, Azuay",
    resumen: "Cerámica utilitaria y decorativa torneada y esmaltada a mano.",
    bio: "Moldea el barro cocido con técnicas ancestrales transmitidas de generación en generación. Su taller produce vasijas, jarras y piezas decorativas.",
    imagen: "/img/Artesano2.jpeg",
  },
  {
    slug: "elena-ordonez",
    nombre: "Elena Ordóñez",
    oficio: "Orfebre en filigrana",
    ubicacion: "Chordeleg, Azuay",
    resumen: "Joyería en plata trabajada con hilos finos de filigrana.",
    bio: "Especialista en el trenzado y soldado de finos hilos de plata en Chordeleg, con diseños inspirados en motivos del Austro ecuatoriano.",
    imagen: "/img/Artesano3.jpeg",
  },
];

export function obtenerArtesanoPorSlug(slug) {
  return artesanos.find((a) => a.slug === slug);
}
export type MenuSlug = "desayunos" | "comidas" | "legado-hidrocalido";

export type TipoImagen = "real" | "ia" | "pendiente";

export type PresentacionCategoria = "tarjetas" | "lista" | "destacado";

export interface Platillo {
  /** Identificador único estable (ej. "des-carinitos") */
  id: string;
  /** Nombre oficial tal como aparece en la carta impresa */
  nombre: string;
  /** Menú al que pertenece */
  menu: MenuSlug;
  /** ID de la categoría principal dentro del menú */
  categoriaId: string;
  /** Nombre visible de la categoría principal */
  categoria: string;
  /** Subdivisión opcional (ej. "Jugos", "Bebidas Calientes", "Shot Tequila", "Botella Vino Tinto") */
  subdivision?: string;
  /** Descripción oficial del platillo (cuando existe en el menú original) */
  descripcion?: string;
  /** Nota adicional opcional (ej. disponibilidad o prefijo editorial) */
  nota?: string;
  /** Precio numérico exacto en MXN */
  precio: number;
  /** Ruta relativa desde /public (ej. "/menus/desayunos/carinitos.webp") */
  imagen?: string;
  /** Texto alternativo accesible para la fotografía */
  imagenAlt?: string;
  /** Procedencia de la fotografía: real del negocio, generada por IA o pendiente */
  tipoImagen: TipoImagen;
  /** Marca si es una experiencia o platillo insignia con acento visual */
  destacado?: boolean;
  /** Para Legado Hidrocálido: autoras ligadas al platillo */
  autoras?: { id: string; nombre: string }[];
  /** Permite ocultar temporalmente un platillo sin borrarlo (por defecto true) */
  activo?: boolean;
}

export interface CategoriaMenu {
  id: string;
  nombre: string;
  subtitulo?: string;
  /** Cómo se despliega la categoría: tarjetas visuales, lista editorial de bebidas/vinos o bloque destacado */
  presentacion: PresentacionCategoria;
  /** Orden de aparición dentro del menú */
  orden: number;
}

export interface AutoraLegado {
  id: string;
  nombre: string;
  platillo: string;
  biografia: string;
  imagen: string;
  imagenAlt: string;
}

export interface ConfiguracionMenu {
  slug: MenuSlug;
  ruta: string;
  nombre: string;
  tituloPagina: string;
  subtitulo: string;
  lema: string;
  horario: string;
  descripcionSeo: string;
  introduccion: string;
  /** Tono de acento oficial del menú basado en la portada impresa de APAPACHO */
  acento: "ladrillo" | "mayolico" | "oro";
  portadaWebp: string;
  portadaFallback: string;
  categorias: CategoriaMenu[];
  platillos: Platillo[];
}

export function formatearPrecio(
  precio: number,
  incluirDecimales = true,
): string {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: incluirDecimales ? 2 : 0,
    maximumFractionDigits: incluirDecimales ? 2 : 0,
  }).format(precio);
}

/* ============================================================================
 * PLATILLOS COMPARTIDOS ENTRE DESAYUNOS Y COMIDAS
 * (Pa' los Peques, Postres, Jugos, Bebidas Calientes y Apapacha-Té)
 * ========================================================================== */

function crearPeques(
  menu: "desayunos" | "comidas",
  prefijo: string,
): Platillo[] {
  return [
    {
      id: `${prefijo}-berrinches`,
      nombre: "Berrinches",
      menu,
      categoriaId: "pa-los-peques",
      categoria: "Pa' los Peques",
      descripcion: "Tiritas de pollo frito con papas.",
      precio: 106,
      imagen: "/menus/desayunos/berrinches-ia.webp",
      imagenAlt:
        "Berrinches: tiritas de pollo frito dorado servidas con papas a la francesa",
      tipoImagen: "ia",
    },
    {
      id: `${prefijo}-pucheros`,
      nombre: "Pucheros",
      menu,
      categoriaId: "pa-los-peques",
      categoria: "Pa' los Peques",
      descripcion: "Salchipulpos con papas a la francesa.",
      precio: 83,
      imagen: "/menus/desayunos/pucheros-ia.webp",
      imagenAlt:
        "Pucheros: salchipulpos dorados acompañados de papas a la francesa",
      tipoImagen: "ia",
    },
    {
      id: `${prefijo}-pingos`,
      nombre: "Pingos",
      menu,
      categoriaId: "pa-los-peques",
      categoria: "Pa' los Peques",
      descripcion:
        "Orden de 2 Hotcakes con huevo revuelto con jamón o salchicha y frijoles.",
      precio: 119,
      imagen: "/menus/desayunos/pingos-ia.webp",
      imagenAlt:
        "Pingos: dos hotcakes esponjosos con huevo revuelto con jamón y frijoles",
      tipoImagen: "ia",
    },
    {
      id: `${prefijo}-traviesos`,
      nombre: "Traviesos",
      menu,
      categoriaId: "pa-los-peques",
      categoria: "Pa' los Peques",
      descripcion: "Orden de 6 Nuggets de pollo con papas a la francesa.",
      precio: 116,
      imagen: "/menus/desayunos/traviesos-ia.webp",
      imagenAlt:
        "Traviesos: orden de seis nuggets de pollo crujientes con papas a la francesa",
      tipoImagen: "ia",
    },
    {
      id: `${prefijo}-cosquillitas`,
      nombre: "Cosquillitas",
      menu,
      categoriaId: "pa-los-peques",
      categoria: "Pa' los Peques",
      descripcion:
        "Orden de tres quesadillas con tortilla de maíz o harina acompañada de frijoles.",
      precio: 96,
      tipoImagen: "pendiente",
    },
  ];
}

function crearPostres(
  menu: "desayunos" | "comidas",
  prefijo: string,
): Platillo[] {
  return [
    {
      id: `${prefijo}-mordiscos-de-amor`,
      nombre: "Mordiscos de Amor",
      menu,
      categoriaId: "postres",
      categoria: "Postres",
      descripcion:
        "Panna cotta de guayaba, crema montada, gajos de naranja y polvo de galleta.",
      precio: 126,
      imagen: "/menus/desayunos/mordiscos-de-amor-ia.webp",
      imagenAlt:
        "Mordiscos de Amor: panna cotta de guayaba con crema montada, gajos de naranja y polvo de galleta",
      tipoImagen: "ia",
    },
    {
      id: `${prefijo}-suspiro`,
      nombre: "Suspiro",
      menu,
      categoriaId: "postres",
      categoria: "Postres",
      descripcion: "Helado de limón con polvo de galleta bañado en rompope.",
      precio: 93,
      imagen: "/menus/desayunos/suspiro-ia.webp",
      imagenAlt:
        "Suspiro: helado artesanal de limón con polvo de galleta bañado en rompope",
      tipoImagen: "ia",
    },
    {
      id: `${prefijo}-pedacito-de-cielo`,
      nombre: "Pedacito de Cielo",
      menu,
      categoriaId: "postres",
      categoria: "Postres",
      descripcion:
        "Tamal de canela de Sahuayo Michoacán con espejo de rompope de piñón.",
      precio: 63,
      tipoImagen: "pendiente",
    },
    {
      id: `${prefijo}-dulce-tentacion`,
      nombre: "Dulce Tentación",
      menu,
      categoriaId: "postres",
      categoria: "Postres",
      descripcion: "Pay de queso con manzana y canela, flameado con ron.",
      precio: 129,
      tipoImagen: "pendiente",
    },
    {
      id: `${prefijo}-corazonada`,
      nombre: "Corazonada",
      menu,
      categoriaId: "postres",
      categoria: "Postres",
      descripcion:
        "Base de hojuelas de maíz confitado de chocolate, panna cotta de café y whisky con centro de dulce de leche y topping de crema batida decorado con palitos de galleta de moka.",
      precio: 143,
      tipoImagen: "pendiente",
    },
    {
      id: `${prefijo}-pieza-de-pan-dulce`,
      nombre: "Pieza de Pan Dulce",
      menu,
      categoriaId: "postres",
      categoria: "Postres",
      descripcion: "Selección diaria de pan dulce tradicional recién horneado.",
      precio: 19,
      tipoImagen: "pendiente",
    },
  ];
}

function crearBebidasBase(
  menu: "desayunos" | "comidas",
  prefijo: string,
): Platillo[] {
  return [
    // Jugos
    {
      id: `${prefijo}-jugo-de-naranja`,
      nombre: "Jugo de naranja",
      menu,
      categoriaId: "bebidas",
      categoria: "Bebidas",
      subdivision: "Jugos",
      precio: 46,
      tipoImagen: "pendiente",
    },
    {
      id: `${prefijo}-jugo-verde`,
      nombre: "Jugo verde",
      menu,
      categoriaId: "bebidas",
      categoria: "Bebidas",
      subdivision: "Jugos",
      precio: 46,
      tipoImagen: "pendiente",
    },
    // Bebidas calientes
    {
      id: `${prefijo}-cafe-americano`,
      nombre: "Café americano",
      menu,
      categoriaId: "bebidas",
      categoria: "Bebidas",
      subdivision: "Bebidas Calientes",
      precio: 26,
      tipoImagen: "pendiente",
    },
    {
      id: `${prefijo}-cafe-de-olla`,
      nombre: "Café de olla",
      menu,
      categoriaId: "bebidas",
      categoria: "Bebidas",
      subdivision: "Bebidas Calientes",
      precio: 46,
      tipoImagen: "pendiente",
    },
    {
      id: `${prefijo}-cafe-refill`,
      nombre: "Café refill (hasta 3 tazas)",
      menu,
      categoriaId: "bebidas",
      categoria: "Bebidas",
      subdivision: "Bebidas Calientes",
      precio: 49,
      tipoImagen: "pendiente",
    },
    {
      id: `${prefijo}-chocolate-caliente`,
      nombre: "Chocolate caliente",
      menu,
      categoriaId: "bebidas",
      categoria: "Bebidas",
      subdivision: "Bebidas Calientes",
      precio: 49,
      tipoImagen: "pendiente",
    },
    {
      id: `${prefijo}-te`,
      nombre: "Té",
      menu,
      categoriaId: "bebidas",
      categoria: "Bebidas",
      subdivision: "Bebidas Calientes",
      precio: 36,
      tipoImagen: "pendiente",
    },
    {
      id: `${prefijo}-vaso-de-leche`,
      nombre: "Vaso de leche",
      menu,
      categoriaId: "bebidas",
      categoria: "Bebidas",
      subdivision: "Bebidas Calientes",
      precio: 26,
      tipoImagen: "pendiente",
    },
    // Experiencia Apapacha-Té
    {
      id: `${prefijo}-apapacha-te`,
      nombre: "Apapacha-Té",
      menu,
      categoriaId: "bebidas",
      categoria: "Bebidas",
      subdivision: "Experiencia Especial",
      descripcion:
        "Paquete de estudio numerológico y grafológico de tu persona acompañado de una bebida y un postre para pasar un momento de conexión y autoconocimiento. Ábrete a la posibilidad de conocerte desde otra perspectiva.",
      nota: "Dependerá de la disponibilidad y agenda de nuestro fundador quien será el encargado de facilitar este momento mágico de conexión.",
      precio: 369,
      tipoImagen: "pendiente",
      destacado: true,
    },
  ];
}

/* ============================================================================
 * 1. MENÚ DESAYUNOS
 * ========================================================================== */

export const menuDesayunos: ConfiguracionMenu = {
  slug: "desayunos",
  ruta: "/desayunos",
  nombre: "Desayunos",
  tituloPagina: "Menú de Desayunos | APAPACHO",
  subtitulo: "Mañanas en La Casona · Desde las 8:00 a.m.",
  lema: "Sabor que acaricia el alma",
  horario: "Todos los días desde las 8:00 a.m.",
  descripcionSeo:
    "Explora el menú digital de Desayunos de Restaurante APAPACHO en el Barrio del Encino, Aguascalientes: chilaquiles, enmoladas, huevos de autor, postres y café de olla.",
  introduccion:
    "Comienza la mañana en el patio histórico de nuestra casona del siglo XVIII con recetas reconfortantes de herencia familiar, moles artesanales, pan recién horneado y café de olla.",
  acento: "ladrillo",
  portadaWebp: "/optimized/portada-desayunos.webp",
  portadaFallback: "/optimized/portada-desayunos.png",
  categorias: [
    {
      id: "desayunos",
      nombre: "Desayunos",
      subtitulo:
        "Platillos de mañana preparados al momento con ingredientes locales",
      presentacion: "tarjetas",
      orden: 1,
    },
    {
      id: "pa-los-peques",
      nombre: "Pa' los Peques",
      subtitulo: "Opciones pensadas para disfrutar en familia",
      presentacion: "tarjetas",
      orden: 2,
    },
    {
      id: "postres",
      nombre: "Postres",
      subtitulo: "Dulces tradicionales y creaciones de la casa",
      presentacion: "tarjetas",
      orden: 3,
    },
    {
      id: "bebidas",
      nombre: "Bebidas",
      subtitulo:
        "Jugos frescos, bebidas calientes y nuestra experiencia Apapacha-Té",
      presentacion: "lista",
      orden: 4,
    },
  ],
  platillos: [
    {
      id: "des-mi-media-naranja",
      nombre: "Mi Media Naranja",
      menu: "desayunos",
      categoriaId: "desayunos",
      categoria: "Desayunos",
      descripcion:
        "Supremas de naranja, toronja, melón y guayaba, cubos de jícama, jugo de limón, mermelada de habanero, miel de abeja y polvo de cilantro.",
      precio: 63,
      imagen: "/menus/desayunos/mi-media-naranja.webp",
      imagenAlt:
        "Mi Media Naranja servido en tazón de talavera azul con fruta fresca y jugo de naranja",
      tipoImagen: "real",
    },
    {
      id: "des-dulce-recuerdo",
      nombre: "Dulce Recuerdo",
      menu: "desayunos",
      categoriaId: "desayunos",
      categoria: "Desayunos",
      descripcion:
        "Torre de hotcakes de limón, mermelada de guayaba, azúcar glass, crema montada, limones cristalizados y polvo de galletas María.",
      precio: 136,
      imagen: "/menus/desayunos/dulce-recuerdo.webp",
      imagenAlt:
        "Dulce Recuerdo: torre de hotcakes de limón con mermelada de guayaba y crema montada",
      tipoImagen: "real",
    },
    {
      id: "des-triangulo-amoroso",
      nombre: "Triángulo Amoroso",
      menu: "desayunos",
      categoriaId: "desayunos",
      categoria: "Desayunos",
      descripcion:
        "Triángulo de masa frita relleno de chicharrón prensado, decorado con ensaladita de cilantro, epazote y cebolla, queso fresco, crema de ajo rostizado y salsa verde.",
      precio: 139,
      imagen: "/menus/desayunos/triangulo-amoroso.webp",
      imagenAlt:
        "Triángulo Amoroso sobre salsa verde con crema de ajo rostizado, queso fresco y hierbas",
      tipoImagen: "real",
    },
    {
      id: "des-la-bendicion-de-mi-chonita",
      nombre: "La Bendición de mi Chonita",
      menu: "desayunos",
      categoriaId: "desayunos",
      categoria: "Desayunos",
      descripcion:
        "Tres tortillas al comal rellenas de pollo deshebrado, bañadas en mole ALTEÑO (enmoladas alteñitas de pollo) acompañadas con crema ácida, cebolla morada, epazote y queso fresco.",
      precio: 159,
      imagen: "/menus/desayunos/la-bendicion-de-mi-chonita.webp",
      imagenAlt:
        "La Bendición de mi Chonita: enmoladas en mole alteño con crema, cebolla morada y queso fresco",
      tipoImagen: "real",
    },
    {
      id: "des-huevos-don-arandia",
      nombre: "Huevos Don Arandia",
      menu: "desayunos",
      categoriaId: "desayunos",
      categoria: "Desayunos",
      descripcion:
        "Dos tostadas con frijol refrito, aguacate y huevo estrellado bañadas en salsa roja de guajillo y acompañadas con queso fresco, jamón serrano y puré de plátano macho frito.",
      precio: 163,
      imagen: "/menus/desayunos/huevos-don-arandia.webp",
      imagenAlt:
        "Huevos Don Arandia: tostadas con huevo estrellado en salsa roja de guajillo y jamón serrano",
      tipoImagen: "real",
    },
    {
      id: "des-abrazo-del-dia",
      nombre: "Abrazo del Día",
      menu: "desayunos",
      categoriaId: "desayunos",
      categoria: "Desayunos",
      descripcion:
        "Tortilla de huevo (omelette) rellena de chicharrón guisado y queso de bola. Acompañada de papas chasqueadas salteadas con limón, tomate cherry y frijoles.",
      precio: 109,
      imagen: "/menus/desayunos/abrazo-del-dia.webp",
      imagenAlt:
        "Abrazo del Día: omelette relleno acompañado de café en mesa tradicional de Apapacho",
      tipoImagen: "real",
    },
    {
      id: "des-beso-hidrocalido",
      nombre: "Beso Hidrocálido",
      menu: "desayunos",
      categoriaId: "desayunos",
      categoria: "Desayunos",
      descripcion:
        "Tres tortillas al comal rellenas de pollo deshebrado, bañadas en mole AGUASCALIENTES (enmoladas hidrocálidas) acompañadas con crema ácida, cebolla morada, epazote y queso fresco.",
      precio: 159,
      imagen: "/menus/desayunos/beso-hidrocalido.webp",
      imagenAlt:
        "Beso Hidrocálido: enmoladas en mole Aguascalientes con crema ácida, cebolla morada y epazote",
      tipoImagen: "real",
    },
    {
      id: "des-palmaditas-al-corazon",
      nombre: "Palmaditas al Corazón",
      menu: "desayunos",
      categoriaId: "desayunos",
      categoria: "Desayunos",
      descripcion:
        "Enchiladas verdes (salsa de aguacate) o rojas (salsa de guajillo). Tres tortillas al comal, rellenas de huevo revuelto y bañadas en salsa de tu elección, acompañadas con crema ácida, queso fresco y frijoles.",
      precio: 119,
      imagen: "/menus/desayunos/palmaditas-al-corazon.webp",
      imagenAlt:
        "Palmaditas al Corazón: enchiladas bañadas en salsa roja de guajillo con crema y rábano",
      tipoImagen: "real",
    },
    {
      id: "des-carinitos",
      nombre: "Cariñitos",
      menu: "desayunos",
      categoriaId: "desayunos",
      categoria: "Desayunos",
      descripcion:
        "Chilaquiles de pollo o arrachera, bañados en salsa de tu elección: verdes (salsa de aguacate) o rojos (salsa de guajillo). Totopos bañados en salsa con crema, queso fresco, aguacate, pollo deshebrado o fajitas de arrachera, cilantro, epazote y ceniza de cebolla acompañados con frijoles.",
      precio: 136,
      imagen: "/menus/desayunos/carinitos.webp",
      imagenAlt:
        "Cariñitos: chilaquiles verdes servidos en tazón de talavera azul con aguacate y pollo deshebrado",
      tipoImagen: "real",
    },
    {
      id: "des-amor-sin-migajas",
      nombre: "Amor sin Migajas",
      menu: "desayunos",
      categoriaId: "desayunos",
      categoria: "Desayunos",
      descripcion:
        "Pan baguette artesanal relleno de jamón serrano, mermelada de guayaba, queso asadero, queso mozzarella fresco, lechuga, rodajas de jitomate. Acompañado de papas chasqueadas sazonadas con limón y sal.",
      precio: 163,
      imagen: "/menus/desayunos/amor-sin-migajas.webp",
      imagenAlt:
        "Amor sin Migajas: baguette artesanal de jamón serrano con papas chasqueadas, café y jugo",
      tipoImagen: "real",
    },
    {
      id: "des-huevos-reconciliados",
      nombre: "Huevos Reconciliados",
      menu: "desayunos",
      categoriaId: "desayunos",
      categoria: "Desayunos",
      descripcion:
        "Dos huevos estrellados sobre papa chasqueada y manzana rostizada. Decorados con láminas de jamón serrano y acompañados de salsa blanca de ajos rostizados.",
      precio: 169,
      imagen: "/menus/desayunos/huevos-reconciliados.webp",
      imagenAlt:
        "Huevos Reconciliados en tazón de talavera azul con jamón serrano y salsa blanca de ajos rostizados",
      tipoImagen: "real",
    },
    {
      id: "des-huevos-charrasqueados",
      nombre: "Huevos Charrasqueados",
      menu: "desayunos",
      categoriaId: "desayunos",
      categoria: "Desayunos",
      descripcion:
        "Huevos estrellados o revueltos con chilaquiles y una enmolada de pollo con mole de su elección.",
      precio: 119,
      imagen: "/menus/desayunos/huevos-charrasqueados-ia.webp",
      imagenAlt:
        "Huevos Charrasqueados: huevos estrellados con chilaquiles verdes y enmolada de pollo",
      tipoImagen: "ia",
    },
    {
      id: "des-huevos-apapachados",
      nombre: "Huevos Apapachados",
      menu: "desayunos",
      categoriaId: "desayunos",
      categoria: "Desayunos",
      descripcion:
        "Quesudo (pan artesanal relleno de queso) acompañado de 2 huevos estrellados bañados en salsa ranchera con frijoles.",
      precio: 136,
      imagen: "/menus/desayunos/huevos-apapachados-ia.webp",
      imagenAlt:
        "Huevos Apapachados: quesudo artesanal con dos huevos estrellados en salsa ranchera y frijoles",
      tipoImagen: "ia",
    },
    {
      id: "des-corazon-machacado",
      nombre: "Corazón Machacado",
      menu: "desayunos",
      categoriaId: "desayunos",
      categoria: "Desayunos",
      descripcion:
        "Dos huevos estrellados acompañados de salchicha ahumada y un burrito de chicharrón machacado y frijoles.",
      precio: 119,
      imagen: "/menus/desayunos/corazon-machacado-ia.webp",
      imagenAlt:
        "Corazón Machacado: dos huevos estrellados con salchicha ahumada y burrito de chicharrón machacado",
      tipoImagen: "ia",
    },
    {
      id: "des-santo-encanto",
      nombre: "Santo Encanto",
      menu: "desayunos",
      categoriaId: "desayunos",
      categoria: "Desayunos",
      descripcion:
        "Bisquet relleno de huevo estrellado con queso gouda, espinaca, tocino y aderezo de chipotle acompañado de papas gajo.",
      precio: 136,
      imagen: "/menus/desayunos/santo-encanto-ia.webp",
      imagenAlt:
        "Santo Encanto: bisquet relleno de huevo estrellado, queso gouda, espinaca y tocino con papas gajo",
      tipoImagen: "ia",
    },
    {
      id: "des-burro-en-primavera",
      nombre: "Burro en Primavera",
      menu: "desayunos",
      categoriaId: "desayunos",
      categoria: "Desayunos",
      descripcion:
        "Burrito de birria tatemada con cama de frijoles enchilados, guacamole y queso, espejeado con salsa de jícama y chile morita acompañado de papas gajo.",
      precio: 129,
      tipoImagen: "pendiente",
    },
    ...crearPeques("desayunos", "des"),
    ...crearPostres("desayunos", "des"),
    ...crearBebidasBase("desayunos", "des"),
  ],
};

/* ============================================================================
 * 2. MENÚ COMIDAS
 * ========================================================================== */

export const menuComidas: ConfiguracionMenu = {
  slug: "comidas",
  ruta: "/comidas",
  nombre: "Comidas",
  tituloPagina: "Menú de Comidas | APAPACHO",
  subtitulo: "Tardes y Veladas · Cocina de Autor",
  lema: "Sabor que acaricia el alma",
  horario: "Comidas y cenas todos los días",
  descripcionSeo:
    "Consulta el menú digital de Comidas de Restaurante APAPACHO en Aguascalientes: entradas, especialidades de autor, cortes, pizzas, postres, coctelería, mezcales y vinos.",
  introduccion:
    "Entradas para compartir, moles tradicionales de Aguascalientes, cortes selectos, pizzas artesanales y mixología de autor pensados para disfrutarse sin prisas en La Casona.",
  acento: "mayolico",
  portadaWebp: "/optimized/portada-comidas.webp",
  portadaFallback: "/optimized/portada-comidas.png",
  categorias: [
    {
      id: "entradas",
      nombre: "Entradas",
      subtitulo: "Para abrir apetito con aromas y texturas de la casa",
      presentacion: "tarjetas",
      orden: 1,
    },
    {
      id: "para-compartir",
      nombre: "Para Compartir",
      subtitulo:
        "Tablas y cortes pensados para disfrutarse al centro de la mesa",
      presentacion: "tarjetas",
      orden: 2,
    },
    {
      id: "especialidades",
      nombre: "Especialidades",
      subtitulo: "Cocina mexicana contemporánea, cortes y moles insignia",
      presentacion: "tarjetas",
      orden: 3,
    },
    {
      id: "pizzas",
      nombre: "Pizzas",
      subtitulo: "Recetas artesanales con combinaciones de autor",
      presentacion: "tarjetas",
      orden: 4,
    },
    {
      id: "pa-los-peques",
      nombre: "Pa' los Peques",
      subtitulo: "Opciones pensadas para los más pequeños",
      presentacion: "tarjetas",
      orden: 5,
    },
    {
      id: "postres",
      nombre: "Postres",
      subtitulo: "El cierre dulce de tu comida o velada",
      presentacion: "tarjetas",
      orden: 6,
    },
    {
      id: "bebidas",
      nombre: "Bebidas",
      subtitulo: "Jugos, café, refrescos, aguas frescas y Apapacha-Té",
      presentacion: "lista",
      orden: 7,
    },
    {
      id: "cocteleria",
      nombre: "Coctelería y Mixología",
      subtitulo:
        "Coctelería, carajillos, mezcales, ginebras y tequilas preparados",
      presentacion: "lista",
      orden: 8,
    },
    {
      id: "destilados-cerveza",
      nombre: "Destilados y Cerveza",
      subtitulo:
        "Shots, botellas de tequila, licores y cerveza nacional y artesanal",
      presentacion: "lista",
      orden: 9,
    },
    {
      id: "vinos",
      nombre: "Vinos",
      subtitulo:
        "Selección de botellas de vino tinto, vino blanco y Baileys de la casa",
      presentacion: "lista",
      orden: 10,
    },
    {
      id: "paquetenamores",
      nombre: "Paquetenamores",
      subtitulo: "Velada íntima en nuestra cueva subterránea",
      presentacion: "destacado",
      orden: 11,
    },
  ],
  platillos: [
    // ENTRADAS
    {
      id: "com-beso-inesperado",
      nombre: "Beso Inesperado",
      menu: "comidas",
      categoriaId: "entradas",
      categoria: "Entradas",
      descripcion:
        "Crema hecha a base de tomates y ajos rostizados con un toque de epazote. Se sirve con queso fresco, corteza de cerdo, epazote y aceite verde.",
      precio: 129,
      imagen: "/menus/comidas/beso-inesperado.webp",
      imagenAlt:
        "Beso Inesperado: crema de tomates y ajos rostizados servida en mesa sobre queso fresco y corteza de cerdo",
      tipoImagen: "real",
    },
    {
      id: "com-bendita-caricia",
      nombre: "Bendita Caricia",
      menu: "comidas",
      categoriaId: "entradas",
      categoria: "Entradas",
      descripcion:
        "Crema de brócoli y coliflor con queso panela acompañado de chicharrón de serrano y corteza de porcino, aceite y brotes de epazote.",
      precio: 129,
      imagen: "/menus/comidas/bendita-caricia-ia.webp",
      imagenAlt:
        "Bendita Caricia: crema de brócoli y coliflor con queso panela, chicharrón de serrano y brotes de epazote",
      tipoImagen: "ia",
    },
    {
      id: "com-amorcito-corazon",
      nombre: "Amorcito Corazón",
      menu: "comidas",
      categoriaId: "entradas",
      categoria: "Entradas",
      descripcion:
        "Quesudo (pan artesanal relleno de queso) montado sobre cama cremosa de nuez salpicado con ajonjolí tostado.",
      precio: 136,
      imagen: "/menus/comidas/amorcito-corazon-ia.webp",
      imagenAlt:
        "Amorcito Corazón: quesudo artesanal sobre cama cremosa de nuez con ajonjolí tostado",
      tipoImagen: "ia",
    },
    {
      id: "com-ojitos-pispiretos",
      nombre: "Ojitos Pispiretos",
      menu: "comidas",
      categoriaId: "entradas",
      categoria: "Entradas",
      descripcion:
        "Dos tortillas fritas con láminas de New York, mole AGUASCALIENTES, aguacate, cebolla morada encurtida.",
      precio: 163,
      imagen: "/menus/comidas/ojitos-pispiretos-ia.webp",
      imagenAlt:
        "Ojitos Pispiretos: tortillas fritas con láminas de New York, mole Aguascalientes y aguacate",
      tipoImagen: "ia",
    },
    {
      id: "com-pellizcadas-coquetas",
      nombre: "Pellizcadas Coquetas",
      menu: "comidas",
      categoriaId: "entradas",
      categoria: "Entradas",
      descripcion:
        "Dos sopes con frijol yucateco, corteza de porcino y New York con cremoso de aguacate y mix de verduras curtidas con limón y aceite de ajonjolí.",
      precio: 183,
      tipoImagen: "pendiente",
    },
    {
      id: "com-cate-de-mi-corazon",
      nombre: "Cate de mi Corazón",
      menu: "comidas",
      categoriaId: "entradas",
      categoria: "Entradas",
      descripcion:
        "Tradicional guacamole acompañado de tomates cherry, ceniza de cebolla, cubos de New York, cilantro, aceite verde y totopos.",
      precio: 166,
      imagen: "/menus/comidas/cate-de-mi-corazon.webp",
      imagenAlt:
        "Cate de mi Corazón: guacamole en talavera azul con cubos de New York, tomates cherry y totopos",
      tipoImagen: "real",
    },
    {
      id: "com-guinos-divinos",
      nombre: "Guiños Divinos",
      menu: "comidas",
      categoriaId: "entradas",
      categoria: "Entradas",
      descripcion:
        "Dos tacos de pulpo con adobo Apapacho de mango, en cama de frijol negro yucateco acompañado de mango tropical con mix de verduras y cremoso de aguacate.",
      precio: 176,
      tipoImagen: "pendiente",
    },
    {
      id: "com-bendita-comunion",
      nombre: "Bendita Comunión",
      menu: "comidas",
      categoriaId: "entradas",
      categoria: "Entradas",
      descripcion:
        "Puré de berenjena asada con un toque de ajo, ajonjolí y aceite verde y epazote. Acompañado de pan tostado.",
      precio: 116,
      imagen: "/menus/comidas/bendita-comunion.webp",
      imagenAlt:
        "Bendita Comunión: puré de berenjena asada con ajonjolí, aceite verde y pan tostado",
      tipoImagen: "real",
    },
    {
      id: "com-caprichitos-de-la-casa",
      nombre: "Caprichitos de la Casa",
      menu: "comidas",
      categoriaId: "entradas",
      categoria: "Entradas",
      descripcion:
        "Tres tacos de lechón con mix de verdura encurtida acompañados de salsa de chapulín.",
      precio: 96,
      tipoImagen: "pendiente",
    },

    // PARA COMPARTIR
    {
      id: "com-estocada-al-corazon",
      nombre: "Estocada al Corazón",
      menu: "comidas",
      categoriaId: "para-compartir",
      categoria: "Para Compartir",
      descripcion:
        "Plato de jamón serrano, selección de quesos, mermelada de guayaba, mermelada de habanero, pan baguette, cítricos, aceite de oliva y arúgula.",
      precio: 326,
      tipoImagen: "pendiente",
    },
    {
      id: "com-amor-de-los-dos",
      nombre: "Amor de los Dos",
      menu: "comidas",
      categoriaId: "para-compartir",
      categoria: "Para Compartir",
      descripcion:
        "750gr. de Cowboy, pulpo, camarón de temporada o langostino (depende de existencia) acompañado de puré romance y vegetales salteados.",
      precio: 963,
      tipoImagen: "pendiente",
      destacado: true,
    },

    // ESPECIALIDADES
    {
      id: "com-santa-tentacion",
      nombre: "Santa Tentación",
      menu: "comidas",
      categoriaId: "especialidades",
      categoria: "Especialidades",
      descripcion:
        "Tradicional pasta carbonara a base de queso parmesano y yema de huevo, hoja santa y panceta.",
      precio: 139,
      imagen: "/menus/comidas/santa-tentacion.webp",
      imagenAlt:
        "Santa Tentación: pasta carbonara tradicional con parmesano, hoja santa y pan artesanal",
      tipoImagen: "real",
    },
    {
      id: "com-arroz-meloso",
      nombre: "Arroz Meloso",
      menu: "comidas",
      categoriaId: "especialidades",
      categoria: "Especialidades",
      descripcion:
        "Arroz arborio con mantequilla mezclado con queso parmesano, queso azul y queso mozzarella fusionado con manzana asada, un toque de nuez y coronado con jamón serrano.",
      precio: 163,
      tipoImagen: "pendiente",
    },
    {
      id: "com-entre-el-amor-y-el-odio",
      nombre: "Entre el Amor y el Odio",
      menu: "comidas",
      categoriaId: "especialidades",
      categoria: "Especialidades",
      descripcion:
        "Cama de arroz arborio con mantequilla, bañado con mole AGUASCALIENTES y variedad de mariscos.",
      precio: 236,
      tipoImagen: "pendiente",
    },
    {
      id: "com-el-tesoro-de-la-casa",
      nombre: "El Tesoro de la Casa",
      menu: "comidas",
      categoriaId: "especialidades",
      categoria: "Especialidades",
      descripcion:
        "220gr. de picaña en término de tu elección acompañada de puré de papa y ajo, mole AGUASCALIENTES, ensalada de arúgula con vinagreta de limón y ajonjolí tostado.",
      precio: 369,
      imagen: "/menus/comidas/el-tesoro-de-la-casa.webp",
      imagenAlt:
        "El Tesoro de la Casa: picaña sobre puré de papa y ajo con mole Aguascalientes y arúgula",
      tipoImagen: "real",
      destacado: true,
    },
    {
      id: "com-angel-caido",
      nombre: "Ángel Caído",
      menu: "comidas",
      categoriaId: "especialidades",
      categoria: "Especialidades",
      descripcion:
        "160gr. de New York cortado en rebanadas delgadas, acompañado de mayonesa de ajo rostizado, cremoso de aguacate, puré de berenjena asada y salsa de piloncillo con mezcal.",
      precio: 276,
      imagen: "/menus/comidas/angel-caido.webp",
      imagenAlt:
        "Ángel Caído: láminas de New York con puré de berenjena, cremoso de aguacate y salsa de piloncillo con mezcal",
      tipoImagen: "real",
    },
    {
      id: "com-apapacho-del-dia",
      nombre: "Apapacho del Día",
      menu: "comidas",
      categoriaId: "especialidades",
      categoria: "Especialidades",
      descripcion:
        "Déjate sorprender y apapachar por nuestro equipo de cocina.",
      nota: "Recomendación diaria de cocina",
      precio: 293,
      tipoImagen: "pendiente",
      destacado: true,
    },
    {
      id: "com-amor-sin-migajas",
      nombre: "Amor sin Migajas",
      menu: "comidas",
      categoriaId: "especialidades",
      categoria: "Especialidades",
      descripcion:
        "Pan baguette artesanal relleno de jamón serrano, mermelada de guayaba, queso asadero, lechuga y rodajas de jitomate. Acompañado de papas chasqueadas sazonadas con limón y sal.",
      precio: 163,
      imagen: "/menus/desayunos/amor-sin-migajas.webp",
      imagenAlt:
        "Amor sin Migajas: baguette artesanal de jamón serrano con papas chasqueadas",
      tipoImagen: "real",
    },
    {
      id: "com-triangulo-amoroso",
      nombre: "Triángulo Amoroso",
      menu: "comidas",
      categoriaId: "especialidades",
      categoria: "Especialidades",
      descripcion:
        "Triángulo de masa frita relleno de chicharrón prensado, decorado con ensaladita de cilantro, epazote y cebolla, queso fresco, crema de ajo rostizado, ceniza de cebolla y salsa verde.",
      precio: 139,
      imagen: "/menus/desayunos/triangulo-amoroso.webp",
      imagenAlt:
        "Triángulo Amoroso: masa frita rellena de chicharrón prensado sobre salsa verde",
      tipoImagen: "real",
    },
    {
      id: "com-la-bendicion-de-mi-chonita",
      nombre: "La Bendición de mi Chonita",
      menu: "comidas",
      categoriaId: "especialidades",
      categoria: "Especialidades",
      descripcion:
        "Tres tortillas al comal rellenas de pollo deshebrado, bañadas en mole ALTEÑO (enmoladas alteñitas de pollo) acompañadas con crema ácida, cebolla morada, epazote y queso fresco.",
      precio: 159,
      imagen: "/menus/desayunos/la-bendicion-de-mi-chonita.webp",
      imagenAlt:
        "La Bendición de mi Chonita: enmoladas en mole alteño con crema ácida y cebolla morada",
      tipoImagen: "real",
    },
    {
      id: "com-beso-hidrocalido",
      nombre: "Beso Hidrocálido",
      menu: "comidas",
      categoriaId: "especialidades",
      categoria: "Especialidades",
      descripcion:
        "Tres tortillas al comal rellenas de pollo deshebrado, bañadas en mole AGUASCALIENTES (enmoladas hidrocálidas) acompañadas con crema ácida, cebolla morada, epazote y queso fresco.",
      precio: 159,
      imagen: "/menus/desayunos/beso-hidrocalido.webp",
      imagenAlt:
        "Beso Hidrocálido: enmoladas hidrocálidas en mole Aguascalientes",
      tipoImagen: "real",
    },
    {
      id: "com-muletazo-al-alma",
      nombre: "Muletazo al Alma",
      menu: "comidas",
      categoriaId: "especialidades",
      categoria: "Especialidades",
      descripcion:
        "350gr. de Ribeye montado en cama de chasca bañado en mole de AGUASCALIENTES, acompañado de mix de verduras salpicado con puré de betabel y cremoso de aguacate.",
      precio: 453,
      tipoImagen: "pendiente",
    },
    {
      id: "com-chupeton-inolvidable",
      nombre: "Chupetón Inolvidable",
      menu: "comidas",
      categoriaId: "especialidades",
      categoria: "Especialidades",
      descripcion:
        "200gr. de pulpo en adobo Apapacho con puré de piña rostizada y verduras salteadas con aceite de ajonjolí picante.",
      precio: 356,
      tipoImagen: "pendiente",
    },
    {
      id: "com-como-anillo-al-dedo",
      nombre: "Como Anillo al Dedo",
      menu: "comidas",
      categoriaId: "especialidades",
      categoria: "Especialidades",
      descripcion:
        "350gr. de New York con puré a elegir (plátano frito, berenjena, betabel o papa) y ensalada del chef o verduras salteadas.",
      precio: 436,
      tipoImagen: "pendiente",
    },
    {
      id: "com-amor-florido",
      nombre: "Amor Florido",
      menu: "comidas",
      categoriaId: "especialidades",
      categoria: "Especialidades",
      descripcion:
        "Ensalada de mix de lechugas, vinagreta de yerbabuena, miel y limón. Acompañada de fresa, mango y manzana con un toque de queso gorgonzola y nuez.",
      precio: 163,
      tipoImagen: "pendiente",
    },
    {
      id: "com-corazon-contento",
      nombre: "Corazón Contento",
      menu: "comidas",
      categoriaId: "especialidades",
      categoria: "Especialidades",
      descripcion:
        "Baguette de arrachera con queso, aguacate, lechuga y rodajas de jitomate acompañado de papas chasqueadas.",
      precio: 186,
      tipoImagen: "pendiente",
    },

    // PIZZAS
    {
      id: "com-amor-ranchero",
      nombre: "Amor Ranchero",
      menu: "comidas",
      categoriaId: "pizzas",
      categoria: "Pizzas",
      descripcion:
        "Fajitas de pollo con tocino acompañada de cebolla morada, queso mozzarella y aderezo ranch.",
      precio: 136,
      tipoImagen: "pendiente",
    },
    {
      id: "com-amor-a-la-mexicana",
      nombre: "Amor a la Mexicana",
      menu: "comidas",
      categoriaId: "pizzas",
      categoria: "Pizzas",
      descripcion:
        "Fajitas de New York con salsa verde, cebolla, chicharrón de serrano, elote y queso mozzarella.",
      precio: 136,
      tipoImagen: "pendiente",
    },
    {
      id: "com-amor-del-campo",
      nombre: "Amor del Campo",
      menu: "comidas",
      categoriaId: "pizzas",
      categoria: "Pizzas",
      descripcion:
        "Champiñones, pimiento morrón, corazón de alcachofa, aceituna negra.",
      precio: 123,
      tipoImagen: "pendiente",
    },
    {
      id: "com-amore-mio",
      nombre: "Amore Mio",
      menu: "comidas",
      categoriaId: "pizzas",
      categoria: "Pizzas",
      descripcion: "Queso mozzarella y rodajas de pepperoni.",
      precio: 109,
      imagen: "/menus/comidas/amore-mio-ia.webp",
      imagenAlt:
        "Amore Mio: pizza artesanal con queso mozzarella y rodajas de pepperoni",
      tipoImagen: "ia",
    },
    {
      id: "com-amor-de-verano",
      nombre: "Amor de Verano",
      menu: "comidas",
      categoriaId: "pizzas",
      categoria: "Pizzas",
      descripcion: "Queso mozzarella, jamón y piña.",
      precio: 119,
      tipoImagen: "pendiente",
    },
    {
      id: "com-amor-de-cuatro",
      nombre: "Amor de Cuatro",
      menu: "comidas",
      categoriaId: "pizzas",
      categoria: "Pizzas",
      descripcion:
        "Queso mozzarella, queso gouda, queso azul y queso parmesano.",
      precio: 136,
      tipoImagen: "pendiente",
    },
    {
      id: "com-amor-real",
      nombre: "Amor Real",
      menu: "comidas",
      categoriaId: "pizzas",
      categoria: "Pizzas",
      descripcion:
        "Tradicional margarita, queso mozzarella, rodajas de jitomate y albahaca.",
      precio: 113,
      tipoImagen: "pendiente",
    },
    {
      id: "com-amor-puro",
      nombre: "Amor Puro",
      menu: "comidas",
      categoriaId: "pizzas",
      categoria: "Pizzas",
      descripcion:
        "Queso mozzarella, manzana, nuez, queso gorgonzola y arúgula.",
      precio: 149,
      tipoImagen: "pendiente",
    },
    {
      id: "com-amor-naviero",
      nombre: "Amor Naviero",
      menu: "comidas",
      categoriaId: "pizzas",
      categoria: "Pizzas",
      descripcion:
        "Queso mozzarella, champiñones, pimiento morrón, camarón, pulpo, mejillón y chirla.",
      precio: 163,
      tipoImagen: "pendiente",
    },

    // PA' LOS PEQUES y POSTRES
    ...crearPeques("comidas", "com"),
    ...crearPostres("comidas", "com"),

    // BEBIDAS (Jugos + Calientes + Apapacha-Té + Sin Alcohol)
    ...crearBebidasBase("comidas", "com"),
    {
      id: "com-agua-del-dia",
      nombre: "Agua del día",
      menu: "comidas",
      categoriaId: "bebidas",
      categoria: "Bebidas",
      subdivision: "Sin Alcohol",
      precio: 23,
      tipoImagen: "pendiente",
    },
    {
      id: "com-botellin",
      nombre: "Botellín",
      menu: "comidas",
      categoriaId: "bebidas",
      categoria: "Bebidas",
      subdivision: "Sin Alcohol",
      precio: 33,
      tipoImagen: "pendiente",
    },
    {
      id: "com-felix",
      nombre: "Félix",
      menu: "comidas",
      categoriaId: "bebidas",
      categoria: "Bebidas",
      subdivision: "Sin Alcohol",
      descripcion: "Agua mineral gasificada con saborizante.",
      precio: 49,
      tipoImagen: "pendiente",
    },
    {
      id: "com-gasificada-limon",
      nombre: "Gasificada de limón",
      menu: "comidas",
      categoriaId: "bebidas",
      categoria: "Bebidas",
      subdivision: "Sin Alcohol",
      precio: 43,
      tipoImagen: "pendiente",
    },
    {
      id: "com-gasificada-toronja",
      nombre: "Gasificada de toronja",
      menu: "comidas",
      categoriaId: "bebidas",
      categoria: "Bebidas",
      subdivision: "Sin Alcohol",
      precio: 43,
      tipoImagen: "pendiente",
    },
    {
      id: "com-gasificada-limon-amarillo",
      nombre: "Gasificada de limón amarillo",
      menu: "comidas",
      categoriaId: "bebidas",
      categoria: "Bebidas",
      subdivision: "Sin Alcohol",
      precio: 43,
      tipoImagen: "pendiente",
    },
    {
      id: "com-limonada",
      nombre: "Limonada",
      menu: "comidas",
      categoriaId: "bebidas",
      categoria: "Bebidas",
      subdivision: "Sin Alcohol",
      precio: 39,
      tipoImagen: "pendiente",
    },
    {
      id: "com-naranjada",
      nombre: "Naranjada",
      menu: "comidas",
      categoriaId: "bebidas",
      categoria: "Bebidas",
      subdivision: "Sin Alcohol",
      precio: 39,
      tipoImagen: "pendiente",
    },
    {
      id: "com-perrier",
      nombre: "Perrier",
      menu: "comidas",
      categoriaId: "bebidas",
      categoria: "Bebidas",
      subdivision: "Sin Alcohol",
      precio: 59,
      tipoImagen: "pendiente",
    },
    {
      id: "com-pinada",
      nombre: "Piñada",
      menu: "comidas",
      categoriaId: "bebidas",
      categoria: "Bebidas",
      subdivision: "Sin Alcohol",
      precio: 73,
      tipoImagen: "pendiente",
    },
    {
      id: "com-jarra-limonada",
      nombre: "Jarra limonada",
      menu: "comidas",
      categoriaId: "bebidas",
      categoria: "Bebidas",
      subdivision: "Sin Alcohol",
      precio: 119,
      tipoImagen: "pendiente",
    },
    {
      id: "com-jarra-naranjada",
      nombre: "Jarra naranjada",
      menu: "comidas",
      categoriaId: "bebidas",
      categoria: "Bebidas",
      subdivision: "Sin Alcohol",
      precio: 119,
      tipoImagen: "pendiente",
    },
    {
      id: "com-jarra-agua-del-dia",
      nombre: "Jarra agua del día",
      menu: "comidas",
      categoriaId: "bebidas",
      categoria: "Bebidas",
      subdivision: "Sin Alcohol",
      precio: 96,
      tipoImagen: "pendiente",
    },
    {
      id: "com-coca-cola-regular",
      nombre: "Coca Cola regular",
      menu: "comidas",
      categoriaId: "bebidas",
      categoria: "Bebidas",
      subdivision: "Sin Alcohol",
      precio: 30,
      tipoImagen: "pendiente",
    },
    {
      id: "com-coca-zero",
      nombre: "Coca Zero",
      menu: "comidas",
      categoriaId: "bebidas",
      categoria: "Bebidas",
      subdivision: "Sin Alcohol",
      precio: 23,
      tipoImagen: "pendiente",
    },
    {
      id: "com-coca-light",
      nombre: "Coca Light",
      menu: "comidas",
      categoriaId: "bebidas",
      categoria: "Bebidas",
      subdivision: "Sin Alcohol",
      precio: 30,
      tipoImagen: "pendiente",
    },
    {
      id: "com-fanta",
      nombre: "Fanta",
      menu: "comidas",
      categoriaId: "bebidas",
      categoria: "Bebidas",
      subdivision: "Sin Alcohol",
      precio: 30,
      tipoImagen: "pendiente",
    },
    {
      id: "com-manzanita",
      nombre: "Manzanita",
      menu: "comidas",
      categoriaId: "bebidas",
      categoria: "Bebidas",
      subdivision: "Sin Alcohol",
      precio: 30,
      tipoImagen: "pendiente",
    },
    {
      id: "com-sprite",
      nombre: "Sprite",
      menu: "comidas",
      categoriaId: "bebidas",
      categoria: "Bebidas",
      subdivision: "Sin Alcohol",
      precio: 30,
      tipoImagen: "pendiente",
    },
    {
      id: "com-agua-mineral",
      nombre: "Agua mineral",
      menu: "comidas",
      categoriaId: "bebidas",
      categoria: "Bebidas",
      subdivision: "Sin Alcohol",
      precio: 30,
      tipoImagen: "pendiente",
    },

    // COCTELERÍA Y MIXOLOGÍA
    {
      id: "com-baileys-apapacho",
      nombre: "Baileys Apapacho en las rocas",
      menu: "comidas",
      categoriaId: "cocteleria",
      categoria: "Coctelería y Mixología",
      subdivision: "Coctelería",
      precio: 99,
      tipoImagen: "pendiente",
    },
    {
      id: "com-clericot-apapacho",
      nombre: "Clericot Apapacho",
      menu: "comidas",
      categoriaId: "cocteleria",
      categoria: "Coctelería y Mixología",
      subdivision: "Coctelería",
      precio: 66,
      tipoImagen: "pendiente",
    },
    {
      id: "com-clericot-natural",
      nombre: "Clericot natural",
      menu: "comidas",
      categoriaId: "cocteleria",
      categoria: "Coctelería y Mixología",
      subdivision: "Coctelería",
      precio: 93,
      tipoImagen: "pendiente",
    },
    {
      id: "com-copa-vino-tinto",
      nombre: "Copa de vino tinto",
      menu: "comidas",
      categoriaId: "cocteleria",
      categoria: "Coctelería y Mixología",
      subdivision: "Coctelería",
      precio: 96,
      tipoImagen: "pendiente",
    },
    {
      id: "com-copa-vino-casa",
      nombre: "Copa de vino de la casa",
      menu: "comidas",
      categoriaId: "cocteleria",
      categoria: "Coctelería y Mixología",
      subdivision: "Coctelería",
      precio: 106,
      tipoImagen: "pendiente",
    },
    {
      id: "com-maracumix",
      nombre: "Maracumix",
      menu: "comidas",
      categoriaId: "cocteleria",
      categoria: "Coctelería y Mixología",
      subdivision: "Coctelería",
      precio: 66,
      tipoImagen: "pendiente",
    },
    {
      id: "com-margarita",
      nombre: "Margarita",
      menu: "comidas",
      categoriaId: "cocteleria",
      categoria: "Coctelería y Mixología",
      subdivision: "Coctelería",
      precio: 139,
      tipoImagen: "pendiente",
    },
    {
      id: "com-mezcal-preparado",
      nombre: "Mezcal preparado",
      menu: "comidas",
      categoriaId: "cocteleria",
      categoria: "Coctelería y Mixología",
      subdivision: "Coctelería",
      precio: 113,
      tipoImagen: "pendiente",
    },
    {
      id: "com-mimosa",
      nombre: "Mimosa",
      menu: "comidas",
      categoriaId: "cocteleria",
      categoria: "Coctelería y Mixología",
      subdivision: "Coctelería",
      precio: 119,
      tipoImagen: "pendiente",
    },
    {
      id: "com-mojito",
      nombre: "Mojito",
      menu: "comidas",
      categoriaId: "cocteleria",
      categoria: "Coctelería y Mixología",
      subdivision: "Coctelería",
      precio: 126,
      tipoImagen: "pendiente",
    },
    {
      id: "com-pina-colada",
      nombre: "Piña colada",
      menu: "comidas",
      categoriaId: "cocteleria",
      categoria: "Coctelería y Mixología",
      subdivision: "Coctelería",
      precio: 109,
      tipoImagen: "pendiente",
    },
    {
      id: "com-vampiro",
      nombre: "Vampiro",
      menu: "comidas",
      categoriaId: "cocteleria",
      categoria: "Coctelería y Mixología",
      subdivision: "Coctelería",
      precio: 146,
      tipoImagen: "pendiente",
    },
    {
      id: "com-martini-seco",
      nombre: "Martini seco",
      menu: "comidas",
      categoriaId: "cocteleria",
      categoria: "Coctelería y Mixología",
      subdivision: "Coctelería",
      precio: 143,
      tipoImagen: "pendiente",
    },
    {
      id: "com-chamoyada",
      nombre: "Chamoyada",
      menu: "comidas",
      categoriaId: "cocteleria",
      categoria: "Coctelería y Mixología",
      subdivision: "Coctelería",
      precio: 113,
      tipoImagen: "pendiente",
    },

    // Carajillos
    {
      id: "com-apachurro",
      nombre: "Apachurro",
      menu: "comidas",
      categoriaId: "cocteleria",
      categoria: "Coctelería y Mixología",
      subdivision: "Carajillos",
      descripcion:
        "Licor 43 con carga de café espresso acompañado de churro de la casa.",
      precio: 126,
      tipoImagen: "pendiente",
    },
    {
      id: "com-traviesillo",
      nombre: "Traviesillo",
      menu: "comidas",
      categoriaId: "cocteleria",
      categoria: "Coctelería y Mixología",
      subdivision: "Carajillos",
      descripcion: "Licor 43 con carga de café espresso.",
      precio: 93,
      tipoImagen: "pendiente",
    },
    {
      id: "com-mi-pequena-traviesa",
      nombre: "Mi Pequeña Traviesa",
      menu: "comidas",
      categoriaId: "cocteleria",
      categoria: "Coctelería y Mixología",
      subdivision: "Carajillos",
      descripcion: "Café espresso, Licor 43 y leche evaporada.",
      precio: 123,
      tipoImagen: "pendiente",
    },
    {
      id: "com-la-belleza-del-viejo",
      nombre: "La Belleza del Viejo",
      menu: "comidas",
      categoriaId: "cocteleria",
      categoria: "Coctelería y Mixología",
      subdivision: "Carajillos",
      descripcion:
        "Café espresso, Licor 43, jarabe de la casa a base de romero y canela.",
      precio: 133,
      tipoImagen: "pendiente",
    },

    // Mezcales
    {
      id: "com-lena-de-otro-hogar",
      nombre: "Leña de Otro Hogar",
      menu: "comidas",
      categoriaId: "cocteleria",
      categoria: "Coctelería y Mixología",
      subdivision: "Mezcales",
      descripcion:
        "Mezcal, tequila, toronja y mango, escarchado con sal de gusano y chile.",
      precio: 119,
      tipoImagen: "pendiente",
    },
    {
      id: "com-el-eden",
      nombre: "El Edén",
      menu: "comidas",
      categoriaId: "cocteleria",
      categoria: "Coctelería y Mixología",
      subdivision: "Mezcales",
      descripcion: "Mezcal, hierbabuena, limón y cerveza clara.",
      precio: 93,
      tipoImagen: "pendiente",
    },
    {
      id: "com-cielo-rojo",
      nombre: "Cielo Rojo",
      menu: "comidas",
      categoriaId: "cocteleria",
      categoria: "Coctelería y Mixología",
      subdivision: "Mezcales",
      descripcion: "Mezcal de Jamaica, concentrado de jamaica, limón y jarabe.",
      precio: 116,
      tipoImagen: "pendiente",
    },
    {
      id: "com-el-rienda-suelta",
      nombre: "El Rienda Suelta",
      menu: "comidas",
      categoriaId: "cocteleria",
      categoria: "Coctelería y Mixología",
      subdivision: "Mezcales",
      descripcion: "Mezcal frapeado a base de mango y chamoy.",
      precio: 99,
      tipoImagen: "pendiente",
    },
    {
      id: "com-pal-mal-de-amores",
      nombre: "Pa'l Mal de Amores",
      menu: "comidas",
      categoriaId: "cocteleria",
      categoria: "Coctelería y Mixología",
      subdivision: "Mezcales",
      descripcion: "Mezcal a base de chocolate con un toque fresco de menta.",
      precio: 103,
      tipoImagen: "pendiente",
    },

    // Ginebras
    {
      id: "com-la-insoportable",
      nombre: "La Insoportable",
      menu: "comidas",
      categoriaId: "cocteleria",
      categoria: "Coctelería y Mixología",
      subdivision: "Ginebras",
      descripcion: "Ginebra de frutos rojos, jarabe y agua quina.",
      precio: 169,
      tipoImagen: "pendiente",
    },
    {
      id: "com-acabame-de-matar",
      nombre: "Acábame de Matar",
      menu: "comidas",
      categoriaId: "cocteleria",
      categoria: "Coctelería y Mixología",
      subdivision: "Ginebras",
      descripcion: "Ginebra con combinación de jugos, jengibre y cardamomo.",
      precio: 183,
      tipoImagen: "pendiente",
    },
    {
      id: "com-mirada-al-cielo",
      nombre: "Mirada al Cielo",
      menu: "comidas",
      categoriaId: "cocteleria",
      categoria: "Coctelería y Mixología",
      subdivision: "Ginebras",
      descripcion: "Ginebra de cítricos, limón amarillo, toronja y cardamomo.",
      precio: 153,
      tipoImagen: "pendiente",
    },
    {
      id: "com-agua-bendita",
      nombre: "Agua Bendita",
      menu: "comidas",
      categoriaId: "cocteleria",
      categoria: "Coctelería y Mixología",
      subdivision: "Ginebras",
      descripcion: "Bombay, frutos rojos, twist de limón y agua quina.",
      precio: 133,
      tipoImagen: "pendiente",
    },

    // Tequilas preparados
    {
      id: "com-juan-charrasqueado",
      nombre: "Juan Charrasqueado",
      menu: "comidas",
      categoriaId: "cocteleria",
      categoria: "Coctelería y Mixología",
      subdivision: "Tequilas",
      descripcion: "Escarchado de sal, coca cola, jugo de limón y tequila.",
      precio: 93,
      tipoImagen: "pendiente",
    },
    {
      id: "com-brisa-del-mar",
      nombre: "Brisa del Mar",
      menu: "comidas",
      categoriaId: "cocteleria",
      categoria: "Coctelería y Mixología",
      subdivision: "Tequilas",
      descripcion:
        "Escarchado de sal, jugo de limón, refresco de toronja y tequila.",
      precio: 93,
      tipoImagen: "pendiente",
    },
    {
      id: "com-destilando-amor",
      nombre: "Destilando Amor",
      menu: "comidas",
      categoriaId: "cocteleria",
      categoria: "Coctelería y Mixología",
      subdivision: "Tequilas",
      descripcion: "Jugo de piña, naranja, mango, granadina y tequila.",
      precio: 96,
      tipoImagen: "pendiente",
    },

    // DESTILADOS Y CERVEZA — Shot Tequila
    {
      id: "com-shot-cuadra-cristalino",
      nombre: "Cuadra Cristalino",
      menu: "comidas",
      categoriaId: "destilados-cerveza",
      categoria: "Destilados y Cerveza",
      subdivision: "Shot Tequila",
      precio: 119,
      tipoImagen: "pendiente",
    },
    {
      id: "com-shot-centenario-plata",
      nombre: "Centenario Plata",
      menu: "comidas",
      categoriaId: "destilados-cerveza",
      categoria: "Destilados y Cerveza",
      subdivision: "Shot Tequila",
      precio: 106,
      tipoImagen: "pendiente",
    },
    {
      id: "com-shot-centenario-reposado",
      nombre: "Centenario Reposado",
      menu: "comidas",
      categoriaId: "destilados-cerveza",
      categoria: "Destilados y Cerveza",
      subdivision: "Shot Tequila",
      precio: 106,
      tipoImagen: "pendiente",
    },
    {
      id: "com-shot-tequila-chispo",
      nombre: "Tequila Chispo",
      menu: "comidas",
      categoriaId: "destilados-cerveza",
      categoria: "Destilados y Cerveza",
      subdivision: "Shot Tequila",
      precio: 96,
      tipoImagen: "pendiente",
    },
    {
      id: "com-shot-cuadra-anejo",
      nombre: "Cuadra Añejo",
      menu: "comidas",
      categoriaId: "destilados-cerveza",
      categoria: "Destilados y Cerveza",
      subdivision: "Shot Tequila",
      precio: 119,
      tipoImagen: "pendiente",
    },
    {
      id: "com-shot-hacienda-tepa-cristalino",
      nombre: "Hacienda de Tepa Cristalino",
      menu: "comidas",
      categoriaId: "destilados-cerveza",
      categoria: "Destilados y Cerveza",
      subdivision: "Shot Tequila",
      precio: 123,
      tipoImagen: "pendiente",
    },
    {
      id: "com-shot-antigua-cruz",
      nombre: "Antigua Cruz",
      menu: "comidas",
      categoriaId: "destilados-cerveza",
      categoria: "Destilados y Cerveza",
      subdivision: "Shot Tequila",
      precio: 133,
      tipoImagen: "pendiente",
    },
    {
      id: "com-shot-apapacho",
      nombre: "Tequila Apapacho",
      menu: "comidas",
      categoriaId: "destilados-cerveza",
      categoria: "Destilados y Cerveza",
      subdivision: "Shot Tequila",
      precio: 129,
      tipoImagen: "pendiente",
    },

    // Botellas de Tequila
    {
      id: "com-bot-hacienda-tepa-cristalino",
      nombre: "Hacienda de Tepa Cristalino",
      menu: "comidas",
      categoriaId: "destilados-cerveza",
      categoria: "Destilados y Cerveza",
      subdivision: "Botellas de Tequila",
      precio: 986,
      tipoImagen: "pendiente",
    },
    {
      id: "com-bot-hacienda-tepa-blanco",
      nombre: "Hacienda de Tepa Blanco",
      menu: "comidas",
      categoriaId: "destilados-cerveza",
      categoria: "Destilados y Cerveza",
      subdivision: "Botellas de Tequila",
      precio: 679,
      tipoImagen: "pendiente",
    },
    {
      id: "com-bot-hacienda-tepa-reposado",
      nombre: "Hacienda de Tepa Reposado",
      menu: "comidas",
      categoriaId: "destilados-cerveza",
      categoria: "Destilados y Cerveza",
      subdivision: "Botellas de Tequila",
      precio: 769,
      tipoImagen: "pendiente",
    },
    {
      id: "com-bot-antigua-cruz-cristalino",
      nombre: "Antigua Cruz Cristalino",
      menu: "comidas",
      categoriaId: "destilados-cerveza",
      categoria: "Destilados y Cerveza",
      subdivision: "Botellas de Tequila",
      precio: 1369,
      tipoImagen: "pendiente",
    },
    {
      id: "com-bot-antigua-cruz-anejo",
      nombre: "Antigua Cruz Añejo",
      menu: "comidas",
      categoriaId: "destilados-cerveza",
      categoria: "Destilados y Cerveza",
      subdivision: "Botellas de Tequila",
      precio: 1249,
      tipoImagen: "pendiente",
    },
    {
      id: "com-bot-cuadra-cristalino",
      nombre: "Cuadra Cristalino",
      menu: "comidas",
      categoriaId: "destilados-cerveza",
      categoria: "Destilados y Cerveza",
      subdivision: "Botellas de Tequila",
      precio: 1186,
      tipoImagen: "pendiente",
    },
    {
      id: "com-bot-centenario-plata",
      nombre: "Centenario Plata",
      menu: "comidas",
      categoriaId: "destilados-cerveza",
      categoria: "Destilados y Cerveza",
      subdivision: "Botellas de Tequila",
      precio: 896,
      tipoImagen: "pendiente",
    },
    {
      id: "com-bot-centenario-reposado",
      nombre: "Centenario Reposado",
      menu: "comidas",
      categoriaId: "destilados-cerveza",
      categoria: "Destilados y Cerveza",
      subdivision: "Botellas de Tequila",
      precio: 896,
      tipoImagen: "pendiente",
    },
    {
      id: "com-bot-fregon-blanco",
      nombre: "Fregón Blanco",
      menu: "comidas",
      categoriaId: "destilados-cerveza",
      categoria: "Destilados y Cerveza",
      subdivision: "Botellas de Tequila",
      precio: 469,
      tipoImagen: "pendiente",
    },

    // Shots Bacardí & Whisky + Licores
    {
      id: "com-shot-bacardi-blanco",
      nombre: "Bacardí Blanco",
      menu: "comidas",
      categoriaId: "destilados-cerveza",
      categoria: "Destilados y Cerveza",
      subdivision: "Shots Bacardí y Whisky",
      precio: 93,
      tipoImagen: "pendiente",
    },
    {
      id: "com-shot-bacardi-solera",
      nombre: "Bacardí Solera",
      menu: "comidas",
      categoriaId: "destilados-cerveza",
      categoria: "Destilados y Cerveza",
      subdivision: "Shots Bacardí y Whisky",
      precio: 173,
      tipoImagen: "pendiente",
    },
    {
      id: "com-shot-jw-red",
      nombre: "Johnnie Walker Red Label",
      menu: "comidas",
      categoriaId: "destilados-cerveza",
      categoria: "Destilados y Cerveza",
      subdivision: "Shots Bacardí y Whisky",
      precio: 129,
      tipoImagen: "pendiente",
    },
    {
      id: "com-licor-43",
      nombre: "Licor 43",
      menu: "comidas",
      categoriaId: "destilados-cerveza",
      categoria: "Destilados y Cerveza",
      subdivision: "Licores",
      precio: 93,
      tipoImagen: "pendiente",
    },
    {
      id: "com-amaretto-disaronno",
      nombre: "Amaretto Disaronno",
      menu: "comidas",
      categoriaId: "destilados-cerveza",
      categoria: "Destilados y Cerveza",
      subdivision: "Licores",
      precio: 83,
      tipoImagen: "pendiente",
    },
    {
      id: "com-kahlua",
      nombre: "Kahlúa",
      menu: "comidas",
      categoriaId: "destilados-cerveza",
      categoria: "Destilados y Cerveza",
      subdivision: "Licores",
      precio: 73,
      tipoImagen: "pendiente",
    },

    // Cerveza
    {
      id: "com-cerveza-corona",
      nombre: "Corona",
      menu: "comidas",
      categoriaId: "destilados-cerveza",
      categoria: "Destilados y Cerveza",
      subdivision: "Cerveza",
      precio: 46,
      tipoImagen: "pendiente",
    },
    {
      id: "com-cerveza-victoria",
      nombre: "Victoria",
      menu: "comidas",
      categoriaId: "destilados-cerveza",
      categoria: "Destilados y Cerveza",
      subdivision: "Cerveza",
      precio: 46,
      tipoImagen: "pendiente",
    },
    {
      id: "com-cerveza-ultra",
      nombre: "Ultra",
      menu: "comidas",
      categoriaId: "destilados-cerveza",
      categoria: "Destilados y Cerveza",
      subdivision: "Cerveza",
      precio: 49,
      tipoImagen: "pendiente",
    },
    {
      id: "com-cerveza-stella-artois",
      nombre: "Stella Artois",
      menu: "comidas",
      categoriaId: "destilados-cerveza",
      categoria: "Destilados y Cerveza",
      subdivision: "Cerveza",
      precio: 49,
      tipoImagen: "pendiente",
    },
    {
      id: "com-cerveza-pacifico",
      nombre: "Pacífico",
      menu: "comidas",
      categoriaId: "destilados-cerveza",
      categoria: "Destilados y Cerveza",
      subdivision: "Cerveza",
      precio: 49,
      tipoImagen: "pendiente",
    },
    {
      id: "com-cerveza-modelo-especial",
      nombre: "Modelo Especial",
      menu: "comidas",
      categoriaId: "destilados-cerveza",
      categoria: "Destilados y Cerveza",
      subdivision: "Cerveza",
      precio: 46,
      tipoImagen: "pendiente",
    },
    {
      id: "com-cerveza-negra-modelo",
      nombre: "Negra Modelo",
      menu: "comidas",
      categoriaId: "destilados-cerveza",
      categoria: "Destilados y Cerveza",
      subdivision: "Cerveza",
      precio: 46,
      tipoImagen: "pendiente",
    },
    {
      id: "com-cerveza-modelo-ambar",
      nombre: "Modelo Ámbar",
      menu: "comidas",
      categoriaId: "destilados-cerveza",
      categoria: "Destilados y Cerveza",
      subdivision: "Cerveza",
      precio: 53,
      tipoImagen: "pendiente",
    },
    {
      id: "com-cerveza-monumental",
      nombre: "Cerveza Artesanal Monumental 750ml",
      menu: "comidas",
      categoriaId: "destilados-cerveza",
      categoria: "Destilados y Cerveza",
      subdivision: "Cerveza",
      precio: 219,
      tipoImagen: "pendiente",
    },

    // VINOS — Botella Vino Tinto
    {
      id: "com-vino-altanza-rioja",
      nombre: "Altanza Rioja",
      menu: "comidas",
      categoriaId: "vinos",
      categoria: "Vinos",
      subdivision: "Botella Vino Tinto",
      precio: 2836,
      tipoImagen: "pendiente",
    },
    {
      id: "com-vino-cap-de-canons",
      nombre: "Cap de Canons",
      menu: "comidas",
      categoriaId: "vinos",
      categoria: "Vinos",
      subdivision: "Botella Vino Tinto",
      precio: 593,
      tipoImagen: "pendiente",
    },
    {
      id: "com-vino-cruor",
      nombre: "Cruor",
      menu: "comidas",
      categoriaId: "vinos",
      categoria: "Vinos",
      subdivision: "Botella Vino Tinto",
      precio: 627,
      tipoImagen: "pendiente",
    },
    {
      id: "com-vino-finca-las-moras",
      nombre: "Finca Las Moras",
      menu: "comidas",
      categoriaId: "vinos",
      categoria: "Vinos",
      subdivision: "Botella Vino Tinto",
      precio: 439,
      tipoImagen: "pendiente",
    },
    {
      id: "com-vino-la-cetto",
      nombre: "L. A. Cetto",
      menu: "comidas",
      categoriaId: "vinos",
      categoria: "Vinos",
      subdivision: "Botella Vino Tinto",
      precio: 463,
      tipoImagen: "pendiente",
    },
    {
      id: "com-vino-lealtanza-unico",
      nombre: "Lealtanza Único",
      menu: "comidas",
      categoriaId: "vinos",
      categoria: "Vinos",
      subdivision: "Botella Vino Tinto",
      precio: 629,
      tipoImagen: "pendiente",
    },
    {
      id: "com-vino-malaveina",
      nombre: "Malaveina",
      menu: "comidas",
      categoriaId: "vinos",
      categoria: "Vinos",
      subdivision: "Botella Vino Tinto",
      precio: 1236,
      tipoImagen: "pendiente",
    },
    {
      id: "com-vino-merlot-italia",
      nombre: "Merlot Italia",
      menu: "comidas",
      categoriaId: "vinos",
      categoria: "Vinos",
      subdivision: "Botella Vino Tinto",
      precio: 370,
      tipoImagen: "pendiente",
    },
    {
      id: "com-vino-miros-de-rivera",
      nombre: "Miros de Rivera",
      menu: "comidas",
      categoriaId: "vinos",
      categoria: "Vinos",
      subdivision: "Botella Vino Tinto",
      precio: 893,
      tipoImagen: "pendiente",
    },
    {
      id: "com-vino-paradoja-tinto",
      nombre: "Paradoja Tinto",
      menu: "comidas",
      categoriaId: "vinos",
      categoria: "Vinos",
      subdivision: "Botella Vino Tinto",
      precio: 1213,
      tipoImagen: "pendiente",
    },
    {
      id: "com-vino-piensos",
      nombre: "Piensos",
      menu: "comidas",
      categoriaId: "vinos",
      categoria: "Vinos",
      subdivision: "Botella Vino Tinto",
      precio: 749,
      tipoImagen: "pendiente",
    },
    {
      id: "com-vino-postos-toro",
      nombre: "Postos Toro",
      menu: "comidas",
      categoriaId: "vinos",
      categoria: "Vinos",
      subdivision: "Botella Vino Tinto",
      precio: 849,
      tipoImagen: "pendiente",
    },
    {
      id: "com-vino-seleccion-tinto",
      nombre: "Selección (Tinto)",
      menu: "comidas",
      categoriaId: "vinos",
      categoria: "Vinos",
      subdivision: "Botella Vino Tinto",
      precio: 439,
      tipoImagen: "pendiente",
    },
    {
      id: "com-vino-stars-reservas",
      nombre: "Stars Reservas 2020",
      menu: "comidas",
      categoriaId: "vinos",
      categoria: "Vinos",
      subdivision: "Botella Vino Tinto",
      precio: 639,
      tipoImagen: "pendiente",
    },
    {
      id: "com-vino-rivero",
      nombre: "Vino Rivero",
      menu: "comidas",
      categoriaId: "vinos",
      categoria: "Vinos",
      subdivision: "Botella Vino Tinto",
      precio: 439,
      tipoImagen: "pendiente",
    },
    {
      id: "com-vino-gosaarte",
      nombre: "Gosaarte",
      menu: "comidas",
      categoriaId: "vinos",
      categoria: "Vinos",
      subdivision: "Botella Vino Tinto",
      precio: 853,
      tipoImagen: "pendiente",
    },
    {
      id: "com-vino-reborujo-tinto",
      nombre: "Reborujo (Tinto)",
      menu: "comidas",
      categoriaId: "vinos",
      categoria: "Vinos",
      subdivision: "Botella Vino Tinto",
      precio: 869,
      tipoImagen: "pendiente",
    },
    {
      id: "com-vino-frambuesa",
      nombre: "Frambuesa",
      menu: "comidas",
      categoriaId: "vinos",
      categoria: "Vinos",
      subdivision: "Botella Vino Tinto",
      precio: 449,
      tipoImagen: "pendiente",
    },

    // Botella Vino Blanco + Baileys de la casa
    {
      id: "com-vino-paradoja-blanco",
      nombre: "Paradoja Blanco",
      menu: "comidas",
      categoriaId: "vinos",
      categoria: "Vinos",
      subdivision: "Botella Vino Blanco",
      precio: 749,
      tipoImagen: "pendiente",
    },
    {
      id: "com-vino-reborujo-blanco",
      nombre: "Reborujo (Blanco)",
      menu: "comidas",
      categoriaId: "vinos",
      categoria: "Vinos",
      subdivision: "Botella Vino Blanco",
      precio: 596,
      tipoImagen: "pendiente",
    },
    {
      id: "com-vino-seleccion-blanco",
      nombre: "Selección (Blanco)",
      menu: "comidas",
      categoriaId: "vinos",
      categoria: "Vinos",
      subdivision: "Botella Vino Blanco",
      precio: 423,
      tipoImagen: "pendiente",
    },
    {
      id: "com-baileys-de-la-casa",
      nombre: "Baileys de la Casa",
      menu: "comidas",
      categoriaId: "vinos",
      categoria: "Vinos",
      subdivision: "Especial de la Casa",
      precio: 380,
      tipoImagen: "pendiente",
    },

    // PAQUETENAMORES
    {
      id: "com-paquetenamores",
      nombre: "Paquetenamores · Experiencia en Cueva",
      menu: "comidas",
      categoriaId: "paquetenamores",
      categoria: "Paquetenamores",
      descripcion:
        "Paquete en cueva para 2 personas. Incluye: Entrada, Plato Fuerte, Postre y Botella de vino tinto.",
      nota: "Sujeto a reservación previa en nuestra cueva subterránea del siglo XVIII.",
      precio: 2600,
      imagen: "/optimized/apapacho-subterraneo.webp",
      imagenAlt:
        "Velada romántica en las cuevas subterráneas de Restaurante Apapacho con vino tinto",
      tipoImagen: "real",
      destacado: true,
    },
  ],
};

/* ============================================================================
 * 3. MENÚ LEGADO HIDROCÁLIDO
 * ========================================================================== */

export const autorasLegado: AutoraLegado[] = [
  {
    id: "autora-martha",
    nombre: "Martha Esparza",
    platillo: "Chile a la Antigua Aguascalientes",
    biografia:
      "Originaria del Barrio del Encino, Martha es guardiana de un sabor que no se aprende en escuelas, sino en la cocina de la abuela. Sus manos son enciclopedia viva de chiles, conservas, frutas cocidas y secretos heredados. Lo suyo no es sólo cocinar, es preservar el alma del barrio más emblemático de esta tierra.",
    imagen: "/menus/legado-hidrocalido/autora-martha-esparza.webp",
    imagenAlt:
      "Retrato de Martha Esparza, cocinera tradicional creadora del Chile a la Antigua Aguascalientes",
  },
  {
    id: "autora-liz",
    nombre: "Liz Macías",
    platillo: "Tacos de cabeza de toro en adobo",
    biografia:
      'Hija del legendario "Súper Gallo", Liz lleva más de 15 años cocinando con el corazón en las manos. Creció entre mesas, aromas y las enseñanzas de su padre, quien vendía pozole, enchiladas y tacos en el corazón de Aguascalientes. Su sazón no solo es tradición: es identidad hidrocálida.',
    imagen: "/menus/legado-hidrocalido/autora-liz-macias.webp",
    imagenAlt:
      "Retrato de Liz Macías, cocinera tradicional creadora de los Tacos de Cabeza de Toro",
  },
  {
    id: "autora-mayte",
    nombre: "Mayté Esparza Díaz",
    platillo: "Tamales Romance",
    biografia:
      "Chef, socióloga y maestra en arte e innovación, Mayté ha dedicado su vida a rescatar y celebrar la cocina tradicional de Aguascalientes. Sus Tamales Romance fusionan técnicas ancestrales con un toque poético y floral.",
    imagen: "/menus/legado-hidrocalido/autora-mayte-esparza.webp",
    imagenAlt:
      "Retrato de Mayté Esparza Díaz, chef y coordinadora de Legado Hidrocálido",
  },
  {
    id: "autora-irma",
    nombre: "Irma Leticia Medina Ramírez",
    platillo: "Plato Trianero",
    biografia:
      "Desde el histórico barrio de Triana, Irma Leticia cocina con el alma de sus ancestras latiendo en sus manos. Hoy, Irma honra ese legado con orgullo, llevando la voz de sus raíces a concursos nacionales y mesas donde aún se aprecia la cocina que cuenta historias.",
    imagen: "/menus/legado-hidrocalido/autora-irma-medina.webp",
    imagenAlt:
      "Retrato de Irma Leticia Medina Ramírez, cocinera tradicional del Barrio de Triana",
  },
  {
    id: "autora-noemi",
    nombre: "Noemí Quiroz",
    platillo: "Mole de verdolagas acompañado de condoches",
    biografia:
      "Desde San José de Gracia, Noemí representa la cuarta generación de mujeres que cocinan con memoria. Aprendió mirando a su madre, cocinando con el corazón abierto, y ganando premios con platillos que cuentan historias de amor. Su mole verde de verdolagas es un tributo vivo al recuerdo, la familia y la tierra.",
    imagen: "/menus/legado-hidrocalido/autora-noemi-quiroz.webp",
    imagenAlt:
      "Retrato de Noemí Quiroz, cocinera tradicional de San José de Gracia",
  },
  {
    id: "autora-paula",
    nombre: "Paula Reyes y Colectivo Malacate",
    platillo: "Mole de verdolagas acompañado de condoches",
    biografia:
      "Cinco mujeres, tres generaciones y un mismo fuego: la leña que enciende la cocina del Malacate. Paula y el Colectivo Malacate cocinan como se hacía antes: con tiempo, con maíz nixtamalizado, con sazón de raíz. Cada condoche es una celebración de la comunidad, una ofrenda al pasado y un abrazo cálido que viaja desde su comal hasta tu mesa.",
    imagen: "/menus/legado-hidrocalido/autora-paula-reyes.webp",
    imagenAlt: "Retrato de Paula Reyes, integrante del Colectivo Malacate",
  },
];

export const menuLegadoHidrocalido: ConfiguracionMenu = {
  slug: "legado-hidrocalido",
  ruta: "/legado-hidrocalido",
  nombre: "Legado Hidrocálido",
  tituloPagina: "Menú Legado Hidrocálido | APAPACHO",
  subtitulo:
    "Menú Insignia de Autor · Patrimonio Gastronómico de Aguascalientes",
  lema: "“Sabor que acaricia el Alma”",
  horario: "Especialidades de temporada y tradición",
  descripcionSeo:
    "Descubre el Menú Legado Hidrocálido de Restaurante APAPACHO: 5 recetas patrimoniales de cocineras tradicionales de Aguascalientes servidas en el Barrio del Encino.",
  introduccion:
    "Cada receta que aquí encuentras tiene alma, tierra y un legado transmitido con manos sabias. Cada platillo honra el fuego familiar, la memoria colectiva y la dignidad de nuestras cocinas. Gracias por apapacharte con nosotros y permitir que el amor a nuestra tierra se sirva en tu mesa. ¡Porque la Gente Buena merece un Apapacho!",
  acento: "oro",
  portadaWebp: "/optimized/portada-hidrocalido.webp",
  portadaFallback: "/optimized/portada-hidrocalido.png",
  categorias: [
    {
      id: "patrimonio-hidrocalido",
      nombre: "Platillos Patrimoniales",
      subtitulo:
        "Recetas de herencia familiar cocinadas en colaboración con Mujeres Cocineras Tradicionales de Aguascalientes",
      presentacion: "tarjetas",
      orden: 1,
    },
  ],
  platillos: [
    {
      id: "leg-chile-a-la-antigua",
      nombre: "Chile a la Antigua Aguascalientes",
      menu: "legado-hidrocalido",
      categoriaId: "patrimonio-hidrocalido",
      categoria: "Platillos Patrimoniales",
      nota: "Apapáchate con este exquisito:",
      descripcion:
        "Chile ancho local escalfado en hierbas y piloncillo, relleno de carne molida, frutos secos, frescos y semillas, bañado en crema de guayaba, que representa los ingredientes del Antiguo Aguascalientes.",
      precio: 363,
      imagen: "/menus/legado-hidrocalido/chile-a-la-antigua.webp",
      imagenAlt:
        "Chile a la Antigua Aguascalientes bañado en crema de guayaba sobre cama de arroz blanco",
      tipoImagen: "real",
      autoras: [{ id: "autora-martha", nombre: "Martha Esparza" }],
    },
    {
      id: "leg-tacos-de-cabeza-de-toro",
      nombre: "Tacos de Cabeza de Toro",
      menu: "legado-hidrocalido",
      categoriaId: "patrimonio-hidrocalido",
      categoria: "Platillos Patrimoniales",
      nota: "Apapáchate con este exquisito:",
      descripcion:
        "Platillo original del auge de las Haciendas y la crianza de ganado bravo, esta receta reúne los mejores ingredientes hidrocálidos para el sazón del adobo que es usado en la cocción tersa de la cabeza de toro. Servida en tacos con una salsa especial, es ideal como entrada o con bebidas espirituosas.",
      precio: 219,
      imagen: "/menus/legado-hidrocalido/tacos-de-cabeza-de-toro.webp",
      imagenAlt:
        "Tacos de Cabeza de Toro en adobo servidos sobre tabla de madera con salsa especial y limones",
      tipoImagen: "real",
      autoras: [{ id: "autora-liz", nombre: "Liz Macías" }],
    },
    {
      id: "leg-tamales-romance",
      nombre: "Tamales Romance",
      menu: "legado-hidrocalido",
      categoriaId: "patrimonio-hidrocalido",
      categoria: "Platillos Patrimoniales",
      nota: "Apapáchate con este exquisito:",
      descripcion:
        "Platillo que muestra la experiencia de la cocina hidrocálida en la elaboración de tamales basados en técnicas tradicionales, con sabores y toques espectaculares que dan al plato la sensación de una larga historia de sabores exquisitos. Se sirve un tamal con una salsa especial y toques florales, ideales para la hora del atardecer en Aguascalientes.",
      precio: 119,
      imagen: "/menus/legado-hidrocalido/tamales-romance.webp",
      imagenAlt:
        "Tamales Romance servido sobre espejo de salsa tradicional y decorado con flores comestibles",
      tipoImagen: "real",
      autoras: [{ id: "autora-mayte", nombre: "Mayté Esparza" }],
    },
    {
      id: "leg-plato-trianero",
      nombre: "Plato Trianero",
      menu: "legado-hidrocalido",
      categoriaId: "patrimonio-hidrocalido",
      categoria: "Platillos Patrimoniales",
      nota: "Apapáchate con esta exquisita:",
      descripcion:
        "Carne de cerdo cocida en una salsa suave de frutas, jitomate y rajas de chile poblano, plato representativo del Barrio del Encino o Barrio de Triana, por sus huertos y solares en casas, pórticos y patios, que fueron los principales insumos para la elaboración de recetas tradicionales. Es ideal para paladares delicados con gusto por la comida de tonos dulces.",
      precio: 249,
      imagen: "/menus/legado-hidrocalido/plato-trianero.webp",
      imagenAlt:
        "Plato Trianero: carne de cerdo en salsa suave de frutas y jitomate con canastilla de arroz blanco",
      tipoImagen: "real",
      autoras: [{ id: "autora-irma", nombre: "Irma Medina" }],
    },
    {
      id: "leg-mole-de-verdolagas",
      nombre: "Mole de Verdolagas y Condoches",
      menu: "legado-hidrocalido",
      categoriaId: "patrimonio-hidrocalido",
      categoria: "Platillos Patrimoniales",
      nota: "Apapáchate con este exquisito:",
      descripcion:
        "Platillo originario del municipio de San José de Gracia, inspirado en los ingredientes en torno a la milpa, con un equilibrio y textura inigualables; está compuesto por chile poblano, hierbas verdes, verdolagas, semillas tostadas y tres horas de integración a fuego lento, servido con condoches de sal al horno de leña.",
      precio: 286,
      imagen: "/menus/legado-hidrocalido/mole-de-verdolagas.webp",
      imagenAlt:
        "Mole de Verdolagas y Condoches de sal al horno de leña acompañado de arroz blanco",
      tipoImagen: "real",
      destacado: true,
      autoras: [
        { id: "autora-noemi", nombre: "Noemí Quiroz" },
        { id: "autora-paula", nombre: "Paula y Cltv. Malacate" },
      ],
    },
  ],
};

/* ============================================================================
 * REGISTRO CENTRALIZADO DE TODOS LOS MENÚS
 * ========================================================================== */

export const todosLosMenus: Record<MenuSlug, ConfiguracionMenu> = {
  desayunos: menuDesayunos,
  comidas: menuComidas,
  "legado-hidrocalido": menuLegadoHidrocalido,
};

export const listaMenusNavegacion: {
  slug: MenuSlug;
  nombre: string;
  ruta: string;
  horario: string;
}[] = [
  {
    slug: "desayunos",
    nombre: "Desayunos",
    ruta: "/desayunos",
    horario: "Desde las 8:00 a.m.",
  },
  {
    slug: "legado-hidrocalido",
    nombre: "Legado Hidrocálido",
    ruta: "/legado-hidrocalido",
    horario: "Cocina Patrimonial",
  },
  {
    slug: "comidas",
    nombre: "Comidas",
    ruta: "/comidas",
    horario: "Tardes y Veladas",
  },
];

export function obtenerPlatillosActivos(menu: ConfiguracionMenu): Platillo[] {
  return menu.platillos.filter((platillo) => platillo.activo !== false);
}

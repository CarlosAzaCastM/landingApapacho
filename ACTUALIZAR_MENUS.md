# Guía para Actualizar los Menús Digitales de APAPACHO

Todos los menús digitales del sitio (**Desayunos**, **Comidas** y **Legado Hidrocálido**) están centralizados en un único archivo de datos:

- **Archivo principal de datos:** `src/data/menus.ts`
- **Carpeta de fotografías optimizadas (`.webp`):**
  - `public/menus/desayunos/`
  - `public/menus/comidas/`
  - `public/menus/legado-hidrocalido/`

No es necesario modificar componentes visuales ni páginas `.astro` para cambiar precios, descripciones, fotografías o agregar platillos.

---

## 1. Estructura de un platillo

Cada platillo en `src/data/menus.ts` sigue la interfaz `Platillo`:

```ts
{
  id: 'des-nuevo-platillo',            // Identificador único (sin espacios ni acentos)
  nombre: 'Nombre del Platillo',       // Nombre visible en la carta
  menu: 'desayunos',                   // 'desayunos' | 'comidas' | 'legado-hidrocalido'
  categoriaId: 'desayunos',            // Debe coincidir con el id de una categoría del menú
  categoria: 'Desayunos',              // Nombre visible de la categoría
  subdivision: 'Bebidas Calientes',    // Opcional (útil para bebidas, vinos, destilados)
  descripcion: 'Descripción oficial.', // Opcional
  nota: 'Nota adicional opcional.',    // Opcional
  precio: 145,                         // Precio exacto en MXN (número)
  imagen: '/menus/desayunos/mi-foto.webp', // Opcional: ruta desde /public
  imagenAlt: 'Descripción accesible de la foto', // Recomendado si tiene imagen
  tipoImagen: 'real',                  // 'real' | 'ia' | 'pendiente'
  destacado: false,                    // Opcional: resalta el platillo como insignia
  activo: true,                        // Opcional: cámbialo a false para ocultarlo sin borrarlo
}
```

### Valores de `tipoImagen`
- `'real'`: Fotografía original tomada en Restaurante APAPACHO. Se muestra sin etiqueta de IA.
- `'ia'`: Imagen ilustrativa generada por IA. La tarjeta muestra automáticamente la etiqueta discreta **"Imagen ilustrativa"**.
- `'pendiente'`: Platillo sin fotografía asignada. Se muestra con el diseño editorial tipográfico en *EB Garamond* sin imágenes rotas ni cuadros vacíos.

---

## 2. Operaciones frecuentes

### Modificar un precio o descripción
1. Abre `src/data/menus.ts`.
2. Busca el platillo por su `nombre` o `id`.
3. Cambia el número en `precio` (por ejemplo, `precio: 169`) o el texto en `descripcion`.
4. Guarda el archivo.

> **Nota:** Los platillos compartidos entre **Desayunos** y **Comidas** (*Pa' los Peques*, *Postres*, *Jugos*, *Bebidas Calientes* y *Apapacha-Té*) están definidos en las funciones `crearPeques`, `crearPostres` y `crearBebidasBase` al inicio de `src/data/menus.ts`. Al actualizar un precio ahí, se actualiza automáticamente en ambos menús.

### Cambiar o agregar una fotografía real a un platillo
1. Optimiza la foto a formato `.webp` (recomendado `900×675 px`, relación 4:3, peso menor a 120 KB).
2. Guárdala en la subcarpeta correspondiente dentro de `public/menus/` (por ejemplo `public/menus/comidas/muletazo-al-alma.webp`).
3. En `src/data/menus.ts`, actualiza el platillo agregando o editando:
   ```ts
   imagen: '/menus/comidas/muletazo-al-alma.webp',
   imagenAlt: 'Muletazo al Alma: ribeye sobre cama de chasca en mole Aguascalientes',
   tipoImagen: 'real',
   ```
4. La tarjeta cambiará automáticamente del diseño tipográfico (o imagen ilustrativa) a tarjeta fotográfica real.

### Agregar un nuevo platillo
1. Ubica el menú correspondiente (`menuDesayunos`, `menuComidas` o `menuLegadoHidrocalido`) dentro de `src/data/menus.ts`.
2. Dentro de su arreglo `platillos`, agrega un nuevo objeto respetando el `categoriaId` existente.
3. El nuevo platillo aparecerá automáticamente en la cuadrícula, el contador y el buscador en tiempo real.

### Ocultar o eliminar un platillo
- **Para ocultar temporalmente (recomendado):** agrega `activo: false` al platillo.
- **Para eliminar definitivamente:** borra el objeto del arreglo `platillos`.

### Crear una nueva categoría
1. Dentro de `categorias` del menú elegido en `src/data/menus.ts`, agrega un nuevo objeto:
   ```ts
   {
     id: 'temporada',
     nombre: 'Platillos de Temporada',
     subtitulo: 'Especiales disponibles por tiempo limitado',
     presentacion: 'tarjetas', // 'tarjetas' | 'lista' | 'destacado'
     orden: 4,
   }
   ```
2. Asigna `categoriaId: 'temporada'` y `categoria: 'Platillos de Temporada'` a los platillos de esa sección.
3. El filtro superior y la sección se generarán automáticamente.

---

## 3. Verificar cambios antes de publicar

Ejecuta los siguientes comandos desde la raíz del proyecto:

```bash
npm run dev    # Vista previa local interactiva
npm run build  # Verifica tipos, rutas e imágenes para producción
```

### Rutas públicas de los menús
- `/desayunos` — Menú de Desayunos
- `/comidas` — Menú de Comidas
- `/legado-hidrocalido` — Menú Legado Hidrocálido (también disponible en `/menu-hidrocalido`)

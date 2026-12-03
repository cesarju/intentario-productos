# Guía de estilos

Reglas para crear o modificar estilos en este proyecto (React + Vite, CSS plano).
Sirve para cualquier persona o asistente de IA.

**Diseño de referencia:** inspirado en [Expense Tracker Mobile App (Dribbble)](https://dribbble.com/shots/27712728-Expense-Tracker-Mobile-App).
Se toman principios visuales de alto contraste, tarjetas suaves y jerarquía clara,
adaptados al JSX actual del proyecto y a la paleta azul/violeta de la sección 3.

## 1. Alcance (obligatorio)

- Solo modificar archivos `.css`, atributos `className` y líneas `import './X.css'`.
- Se permite reemplazar estilos inline (`style={{...}}`) por clases CSS.
- Se permite agregar un `<div>`, `<section>` o `<span>` contenedor **solo** si es
  necesario para el diseño, sin mover ni cambiar la lógica.
- **NO** modificar: `useState`, `useEffect`, `useReducer`, `useContext`, `useRef`,
  `useMemo`, props, handlers (`onClick`, `onChange`, `onSubmit`), textos, ni la carpeta `src/context/`.
- Si un cambio de estilo requiere cambiar lógica, **detenerse y preguntar**.

## 2. Dónde va cada cosa

| Archivo                               | Contenido                                                                                                                      |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `src/index.css`                       | Tokens (`:root`), reset y estilos base de etiquetas (`body`, `h1`, `h2`, `button`, `input`, `select`).                         |
| `src/App.css`                         | Solo clases **reutilizables** por 2 o más componentes (`.btn`, `.input`, `.card`, ver sección 5) y el layout general de `App`. |
| `src/components/<funcionalidad>/NombreComponente.css` | Estilos propios de ese componente, junto a su `.jsx` (ej: `src/components/products/ProductItem.css`). Se importa así: `import './ProductItem.css'`. |

### Carpetas de componentes

Cada componente vive en la carpeta de su funcionalidad, con su `.css` al lado:

```
src/components/
├── products/   ProductForms, ProductItem, ProductList, ProductSummary
├── users/      UserForm, UserItem, UserList
└── examples/   Ejercicios de clase (ClaseUseEffect)
```

Un componente nuevo va en la carpeta de su funcionalidad; si es de una funcionalidad
nueva, se crea su carpeta (ej: `src/components/orders/`).

### ¿Dónde pongo una clase nueva?

1. ¿Ya existe una clase en `App.css` que sirve? → **Reutilizarla.**
2. ¿La usará solo este componente? → `NombreComponente.css`.
3. ¿La usarán varios componentes? → `App.css`.
4. Si una clase de componente empieza a repetirse en otro → **moverla a `App.css`**.

> Importante: en Vite, importar un `.css` en un componente **no lo aísla**; todas las
> clases son globales. Por eso usamos nombres BEM con el nombre del componente.

## 3. Tokens de diseño (en capas)

Organizamos los valores en capas. Aquí usamos dos:

1. **Primitivos**: la paleta cruda (`--azul`, `--violeta`...). Dicen _qué color es_.
2. **Semánticos**: el uso (`--color-fondo`, `--color-acento`...). Dicen _para qué sirve_.

**Regla:** los componentes **solo usan tokens semánticos**, nunca primitivos.
Así, para cambiar el tema basta con reasignar los semánticos en `:root`.

### Paleta

| Primitivo    | Hex       | Rol principal                                                |
| ------------ | --------- | ------------------------------------------------------------ |
| `--turquesa` | `#2FEDEC` | Badges de éxito y detalles decorativos (nunca texto)         |
| `--celeste`  | `#2FAEED` | Información, etiquetas secundarias y degradados de fondo     |
| `--azul`     | `#2F6FED` | Acción principal (botón acento) y enlaces                    |
| `--violeta`  | `#6E2FED` | Foco, énfasis y acentos de marca                             |
| `--blanco`   | `#FFFFFF` | Superficies (tarjetas, inputs) y texto sobre fondos oscuros  |
| `--gris-*`   | ver abajo | Fondo de la app, texto, texto suave y bordes                 |

Escala de grises:

| Primitivo        | Hex       | Uso                                           |
| ---------------- | --------- | --------------------------------------------- |
| `--gris-claro`   | `#F3F4F6` | Fondo general de la app                       |
| `--gris-borde`   | `#D1D5DB` | Bordes suaves y separadores (no texto)        |
| `--gris`         | `#4B5563` | Texto secundario, placeholders, etiquetas     |
| `--gris-oscuro`  | `#1F2937` | Texto principal, títulos, bordes de controles |

Colores derivados (necesarios para contraste o estados, fuera de la paleta base):

| Primitivo         | Hex       | Por qué existe                                                   |
| ----------------- | --------- | ---------------------------------------------------------------- |
| `--azul-oscuro`   | `#1F55C4` | Hover del botón acento con más contraste sobre texto blanco      |
| `--rojo`          | `#C62828` | La paleta no tiene rojo; las acciones destructivas lo necesitan  |
| `--rojo-oscuro`   | `#A11E1E` | Hover del botón de peligro                                       |

### Contraste (WCAG AA: 4.5:1 texto normal, 3:1 texto grande y bordes)

| Combinación                         | Contraste  | Uso                                       |
| ----------------------------------- | ---------- | ----------------------------------------- |
| `--gris-oscuro` sobre `--gris-claro` | 13.3:1 ✅ | Texto principal sobre el fondo            |
| `--gris-oscuro` sobre `--blanco`    | 14.7:1 ✅  | Texto dentro de tarjetas                  |
| `--gris` sobre `--blanco`           | 7.6:1 ✅   | Texto secundario en tarjetas              |
| `--gris` sobre `--gris-claro`       | 6.9:1 ✅   | Texto secundario sobre el fondo           |
| `--blanco` sobre `--azul`           | 4.6:1 ✅   | Botón acento (justo en el límite)         |
| `--blanco` sobre `--azul-oscuro`    | 6.7:1 ✅   | Hover del botón acento                    |
| `--blanco` sobre `--violeta`        | 6.4:1 ✅   | Botones o etiquetas violeta               |
| `--violeta` sobre `--gris-claro`    | 5.8:1 ✅   | Subtítulos o texto destacado              |
| `--gris-oscuro` sobre `--turquesa`  | 10.1:1 ✅  | Badge de éxito                            |
| `--gris-oscuro` sobre `--celeste`   | 5.9:1 ✅   | Badge de información                      |
| `--blanco` sobre `--rojo`           | 5.6:1 ✅   | Botón eliminar                            |
| `--blanco` sobre `--celeste`        | 2.5:1 ❌   | **No usar para texto**                    |
| `--blanco` sobre `--turquesa`       | 1.5:1 ❌   | **No usar para texto**                    |
| `--turquesa` sobre `--blanco`       | 1.5:1 ❌   | **Nunca como color de texto**             |
| `--gris-borde` sobre `--blanco`     | 1.5:1 ❌   | Solo decorativo; los inputs usan gris oscuro |

### Código de los tokens (`src/index.css`)

```css
:root {
  /* ===== 1. Primitivos (paleta) ===== */
  --turquesa: #2fedec;
  --celeste: #2faeed;
  --azul: #2f6fed;
  --azul-oscuro: #1f55c4;
  --violeta: #6e2fed;
  --blanco: #ffffff;
  --gris-claro: #f3f4f6;
  --gris-borde: #d1d5db;
  --gris: #4b5563;
  --gris-oscuro: #1f2937;
  --rojo: #c62828;
  --rojo-oscuro: #a11e1e;

  /* ===== 2. Semánticos (usar estos en los componentes) ===== */
  --color-fondo: var(--gris-claro);
  --color-superficie: var(--blanco);
  --color-texto: var(--gris-oscuro);
  --color-texto-suave: var(--gris);
  --color-destacado: var(--violeta);
  --color-acento: var(--azul);
  --color-acento-hover: var(--azul-oscuro);
  --color-texto-sobre-acento: var(--blanco);
  --color-exito: var(--turquesa);
  --color-exito-texto: var(--gris-oscuro);
  --color-info: var(--celeste);
  --color-info-texto: var(--gris-oscuro);
  --color-peligro: var(--rojo);
  --color-peligro-hover: var(--rojo-oscuro);
  --color-texto-sobre-peligro: var(--blanco);
  --color-borde: var(--gris-borde); /* tarjetas, separadores */
  --color-borde-fuerte: var(--gris-oscuro); /* inputs y botón secundario */
  --color-hover-suave: rgb(47 111 237 / 0.08); /* azul al 8% */
  --color-foco: var(--violeta);

  /* ===== Tipografía ===== */
  --fuente:
    "Source Sans 3", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --texto-sm: 0.875rem; /* 14px */
  --texto-md: 1rem; /* 16px */
  --texto-lg: 1.25rem; /* 20px */
  --texto-xl: 1.75rem; /* 28px */
  --texto-2xl: 2.25rem; /* 36px */
  --peso-normal: 400;
  --peso-negrita: 700;
  --peso-titulo: 800;
  --interlineado: 1.5;
  --interlineado-titulo: 1.3;

  /* ===== Espaciado: múltiplos de 4px ===== */
  --espacio-xs: 0.25rem; /* 4px  */
  --espacio-sm: 0.5rem; /* 8px  */
  --espacio-md: 1rem; /* 16px */
  --espacio-lg: 1.5rem; /* 24px */
  --espacio-xl: 2rem; /* 32px */
  --espacio-2xl: 3rem; /* 48px */

  /* ===== Layout ===== */
  --ancho-contenedor: 72rem; /* 1152px: ancho máximo de .app */
  --ancho-formulario: 32rem; /* 512px: formularios de una columna */
  --ancho-tarjeta-min: 16rem; /* 256px: mínimo de cada tarjeta en grillas */

  /* ===== Capas (z-index) ===== */
  --z-base: 1;
  --z-sticky: 10; /* encabezados pegajosos */
  --z-dropdown: 100; /* menús desplegables */
  --z-modal: 1000; /* modales y overlays */

  /* ===== Tamaño de controles (botones, inputs) ===== */
  --alto-control: 2.5rem; /* 40px */

  /* ===== Bordes, radios y sombras ===== */
  --borde: 1px;
  --borde-control: 2px;
  --radio-sm: 4px;
  --radio: 8px;
  --radio-lg: 16px;
  --radio-pill: 999px; /* botones redondeados */
  --sombra: 0 1px 4px rgb(31 41 55 / 0.08);
  --sombra-hover: 0 6px 16px rgb(47 111 237 / 0.18);
  --transicion: 130ms ease-in-out;
}
```

Si se necesita un valor nuevo, **primero agregarlo como token** y luego usarlo.

**Fuente (opcional):** para usar Source Sans 3 hay que cargarla en `index.html`
desde Google Fonts. Si no se carga, se usa la fuente del sistema automáticamente.

## 4. Nombres de clases (BEM)

- **Bloque** = nombre del componente en kebab-case: `.product-item`
- **Elemento** = parte del bloque: `.product-item__title`, `.product-item__price`
- **Modificador** = variante: `.product-item--destacado`, `.btn--peligro`

| Componente           | Bloque             |
| -------------------- | ------------------ |
| `ProductForms.jsx`   | `.product-form`    |
| `ProductList.jsx`    | `.product-list`    |
| `ProductItem.jsx`    | `.product-item`    |
| `ProductSummary.jsx` | `.product-summary` |
| `UserForm.jsx`       | `.user-form`       |
| `UserList.jsx`       | `.user-list`       |
| `UserItem.jsx`       | `.user-item`       |

## 5. Componentes reutilizables (`src/App.css`)

Inspirados en el estilo visual de la referencia. Se crean una vez y se reutilizan.

| Clase              | Aspecto                                                                           | Uso en el proyecto                 |
| ------------------ | --------------------------------------------------------------------------------- | ---------------------------------- |
| `.btn`             | Base: alto `--alto-control`, radio pill, negrita, transición                      | Todos los botones                  |
| `.btn--acento`     | Fondo azul, texto blanco; hover azul oscuro                                       | "Agregar", "Enviar Datos"          |
| `.btn--secundario` | Fondo transparente, borde gris oscuro, texto gris oscuro                          | "Increment", "+", "-"              |
| `.btn--peligro`    | Fondo rojo, texto blanco; hover rojo oscuro                                       | "Eliminar"                         |
| `.input`           | Alto `--alto-control`, borde gris oscuro 2px, radio `--radio`, fondo blanco       | Inputs y `select` de formularios   |
| `.card`            | Fondo blanco, borde gris suave, radio `--radio-lg`, sombra, padding `--espacio-lg` | Resumen, formularios, cada ítem   |
| `.badge--exito`    | Fondo turquesa, texto gris oscuro en negrita, radio pill                          | Etiquetas como "En stock"          |
| `.badge--info`     | Fondo celeste, texto gris oscuro en negrita, radio pill                           | Etiquetas como el rol del usuario  |

Reglas de estado (obligatorias en todo elemento interactivo):

- `:hover` → cambia a la variante "hover" del color o usa `--sombra-hover`.
- `:focus-visible` → `outline: 2px solid var(--color-foco); outline-offset: 2px;`
- `:disabled` → `opacity: 0.5; cursor: not-allowed;`

Ejemplo de base:

```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--espacio-sm);
  min-height: var(--alto-control);
  padding: 0 var(--espacio-lg);
  border: var(--borde-control) solid transparent;
  border-radius: var(--radio-pill);
  font: inherit;
  font-weight: var(--peso-negrita);
  cursor: pointer;
  transition:
    background-color var(--transicion),
    box-shadow var(--transicion);
}

.btn:focus-visible {
  outline: 2px solid var(--color-foco);
  outline-offset: 2px;
}

.btn--acento {
  background-color: var(--color-acento);
  color: var(--color-texto-sobre-acento);
}

.btn--acento:hover {
  background-color: var(--color-acento-hover);
}
```

## 6. Reglas generales

- Sin estilos inline (`style={{...}}`).
- Mobile-first: estilos base para móvil y luego `@media (min-width: 768px)`.
- Layout con `flexbox` o `grid` y `gap`; no usar `float` (ver sección 7).
- Espacios siempre en múltiplos de 4px (usar los tokens `--espacio-*`).
- Unidades: `rem` para texto y espacios; `px` solo para bordes y radios.
- Respetar la tabla de contraste de la sección 3.
- Mucho espacio en blanco y jerarquía clara: un solo botón acento por bloque (ver sección 8).
- No usar `!important`.

## 7. Posicionamiento y layout

### 7.1 ¿Flexbox o Grid?

| Necesito…                                            | Usar                                                      |
| ---------------------------------------------------- | --------------------------------------------------------- |
| Alinear cosas en **una dirección** (fila o columna)  | `display: flex`                                           |
| Una barra con elementos a los extremos               | `flex` + `justify-content: space-between`                 |
| Apilar elementos con el mismo espacio entre ellos    | `display: grid; gap: var(--espacio-md);`                  |
| Una **grilla** de tarjetas que se adapta al ancho    | `grid` + `repeat(auto-fill, minmax(...))`                 |
| Centrar un elemento vertical y horizontalmente       | `display: grid; place-items: center;`                     |

Recetas listas para usar:

```css
/* Pila vertical (formularios, secciones) */
.user-form {
  display: grid;
  gap: var(--espacio-md);
}

/* Fila que se adapta: si no cabe, baja a la siguiente línea */
.user-item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--espacio-md);
}

/* Grilla responsiva de tarjetas, sin media queries */
.user-list {
  display: grid;
  grid-template-columns: repeat(
    auto-fill,
    minmax(var(--ancho-tarjeta-min), 1fr)
  );
  gap: var(--espacio-md);
}

/* Contenedor centrado con ancho máximo */
.app {
  width: min(100% - (var(--espacio-md) * 2), var(--ancho-contenedor));
  margin-inline: auto;
}
```

Reglas:

- Separar elementos con `gap` en el contenedor, **no** con `margin` en cada hijo.
- Usar `margin-inline: auto` para centrar bloques con ancho máximo.
- Un formulario no debe ocupar todo el ancho en escritorio: `max-width: var(--ancho-formulario)`.
- Evitar anchos y altos fijos en `px`; preferir `min()`, `max()`, `clamp()` y `min-height`.

### 7.2 La propiedad `position`

| Valor      | Qué hace                                                          | Cuándo usarlo                                    |
| ---------- | ----------------------------------------------------------------- | ------------------------------------------------ |
| `static`   | Valor por defecto, sigue el flujo normal                          | Casi siempre                                     |
| `relative` | Sigue en el flujo; sirve de **referencia** para hijos `absolute`  | Padre de un badge o ícono superpuesto            |
| `absolute` | Sale del flujo y se ubica respecto al ancestro `relative` más cercano | Badges en una esquina, botón de cerrar       |
| `sticky`   | Se queda pegado al hacer scroll dentro de su contenedor           | Encabezados o barras de resumen                  |
| `fixed`    | Se queda fijo respecto a la ventana                               | Solo modales o avisos flotantes                  |

```css
/* Badge en la esquina de una tarjeta */
.user-item {
  position: relative;
}

.user-item__badge {
  position: absolute;
  top: var(--espacio-sm);
  right: var(--espacio-sm);
}

/* Encabezado que se queda arriba al hacer scroll */
.app__header {
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
}
```

Reglas:

- **No** usar `position` para armar el layout de la página; para eso están flex y grid.
- Todo `absolute` necesita un padre con `position: relative`.
- `z-index` solo con los tokens `--z-*`, nunca números sueltos como `9999`.
- Si se usa `absolute` o `fixed`, comprobar que no tape texto en pantallas pequeñas.

### 7.3 Responsive

- Diseñar primero para móvil (una columna) y ampliar en `@media (min-width: 768px)`.
- Puntos de quiebre: `768px` (tablet) y `1024px` (escritorio). No inventar otros.
- Las grillas con `auto-fill` + `minmax()` muchas veces evitan escribir media queries.
- Probar el diseño a 360px de ancho: no debe aparecer scroll horizontal.

## 8. Principios de diseño de UI

1. **Jerarquía:** cada bloque tiene un título claro (tamaño y peso mayores) y un solo
   botón acento. Las acciones secundarias usan `.btn--secundario`; las destructivas, `.btn--peligro`.
2. **Proximidad:** lo relacionado va junto. Espacio pequeño (`--espacio-sm`) dentro de un
   grupo y espacio mayor (`--espacio-lg` o más) entre grupos.
3. **Alineación:** todo alineado a una misma línea izquierda. Evitar centrar párrafos o
   formularios largos; centrar solo títulos cortos o estados vacíos.
4. **Repetición:** los mismos patrones (`.card`, `.btn`, `.input`) en todas partes, para
   que la app se sienta como un solo sistema.
5. **Contraste:** el color guía la atención. Azul para la acción principal, violeta para
   el foco y el énfasis, turquesa y celeste para estados. El gris es para lo secundario.
6. **Espacio en blanco:** dejar respirar el contenido. Si algo se ve apretado, aumentar el
   `gap` antes de reducir la fuente.

### Formularios

- La etiqueta va **arriba** del campo (`label` como pila vertical con `gap: var(--espacio-xs)`).
- Mensajes de error justo **debajo** del campo, en `--color-peligro` y `--texto-sm`.
- Un campo por fila en móvil; en escritorio se pueden poner dos campos cortos por fila.
- El botón de enviar va al final, alineado a la izquierda o a todo el ancho en móvil.

### Listas

- Cada ítem es una `.card`. El dato principal (nombre) va en negrita y arriba; los
  datos secundarios (correo, precio) en `--color-texto-suave`.
- Los estados o categorías (rol, stock) van como badge, no como texto suelto.
- Las acciones de cada ítem van al final y alineadas a la derecha en escritorio.
- Si la lista está vacía, mostrar el mensaje centrado y en `--color-texto-suave`.

## 9. Usar un diseño de referencia

Referencia vigente: [Expense Tracker Mobile App (Dribbble)](https://dribbble.com/shots/27712728-Expense-Tracker-Mobile-App).

Cuando se entregue una nueva referencia (captura, Figma, una web, etc.):

1. **Guardar la referencia** en `docs/referencias/` (ej: `docs/referencias/tienda.png`).
2. **Extraer los tokens** de la referencia: colores, fuente, tamaños, espaciados,
   radios y sombras. Actualizar **solo** los tokens de `:root` en `src/index.css`
   (primero los primitivos y luego, si hace falta, cómo se asignan los semánticos).
3. **Verificar el contraste** de las nuevas combinaciones y actualizar la tabla de la sección 3.
4. **Identificar patrones repetidos** (tarjetas, botones, inputs) y crearlos en `App.css`.
5. **Revisar el layout** con las secciones 7 y 8: qué va en grilla, qué en fila y qué jerarquía tiene cada bloque.
6. **Estilar cada componente** en su propio `.css` siguiendo la sección 2.
7. **No copiar** la estructura HTML de la referencia si implica cambiar lógica;
   adaptar el diseño al JSX existente (ver sección 1).
8. Al terminar, listar: tokens cambiados, archivos creados/modificados y clases nuevas.

## 10. Ejemplo

✅ Correcto

```jsx
// ProductItem.jsx
import "./ProductItem.css";
<div className="product-item card">
  <h2 className="product-item__title">{product.nombre}</h2>
  <button className="btn btn--peligro" onClick={() => handleDeleteItem(product.id)}>
    Eliminar
  </button>
```

```css
/* ProductItem.css */
.product-item {
  display: flex;
  align-items: center;
  gap: var(--espacio-md);
}
.product-item__title {
  font-size: var(--texto-lg);
  color: var(--color-texto);
}
```

❌ Incorrecto

```jsx
<div style={{ display: "flex", gap: "1rem" }}>
  <h2 style={{ color: "#2F6FED", fontSize: 20 }}>{product.nombre}</h2>
```

```css
/* ❌ usa un primitivo, un hex suelto y position para armar el layout */
.product-item__title {
  color: var(--azul);
  background: #2fedec;
  position: absolute;
  left: 120px;
}
```

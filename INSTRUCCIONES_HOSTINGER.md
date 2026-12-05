# Asesor de Cuchillos Nihon — Instrucciones de compilación e integración en Hostinger

## 1. Requisitos

- [Node.js](https://nodejs.org) 18 o superior (recomendado 20/22 LTS).

## 2. Editar el catálogo

Todo el contenido (cuchillos, precios, enlaces, textos del test, anatomía y cuidado) está en **un único archivo**:

```
src/data/knivesCatalog.js
```

- Cada cuchillo tiene `name`, `price`, `url`, `steel`, `hrc`, `lengthMm`, `highlights`…
- Los marcados con `placeholder: true` son **datos provisionales**: sustitúyelos por los reales y cambia a `false`.
- `image`: opcional. Si pegas la URL de la foto del producto, se muestra en la tarjeta de resultado en lugar de la silueta.
- `match.use` / `match.feel`: indican qué respuestas del test favorecen a cada cuchillo. `steelType` (`inox` / `carbon`) responde al paso 3.
- `scoring`: pesos del algoritmo (uso 4, sensación 2, mantenimiento 3).
- `store.linkTarget`: `'_top'` abre la ficha en la ventana principal (recomendado en iframe) · `'_blank'` en pestaña nueva.
- `store.utm`: parámetros añadidos a cada enlace para medir ventas desde el asesor en Analytics. Déjalo en `''` para desactivarlo.

## 3. Compilar

```bash
npm install
```

```bash
npm run dev
```
(vista previa en `http://localhost:5173` mientras editas)

```bash
npm run build
```

Se genera la carpeta **`dist/`** con archivos estáticos (`index.html`, `assets/`, `favicon.svg`). Gracias a `base: './'` en `vite.config.js`, todas las rutas son relativas: funciona en cualquier carpeta y dentro de un `<iframe>`.

## 4. Dónde alojar el asesor

Tu tienda está hecha con el **Creador de sitios web de Hostinger**. Ese tipo de web no permite subir archivos sueltos, así que el asesor se aloja aparte y luego se **incrusta** en la tienda (punto 5).

### Opción 1 — Subdominio en un plan de Hosting web de Hostinger (recomendada)
Si tienes (o contratas) un plan de **Hosting web** (Premium, Business…):

1. hPanel → **Sitios web** → **Añadir sitio web** → «Sitio vacío» y elige el subdominio **`asesor.nihonyastore.com`**
   (o hPanel → **Dominios** → **Subdominios** si el dominio ya está en el plan de hosting).
2. Abre el **Administrador de archivos** de ese sitio y entra en `public_html/`.
3. Sube el archivo **`asesor-nihonyastore.zip`**, haz clic derecho → **Extraer** (debe quedar `index.html` directamente dentro de `public_html/`).
4. Abre `https://asesor.nihonyastore.com/` para comprobarlo.

### Opción 2 — Sin plan de hosting
Cualquier alojamiento de webs estáticas sirve (por ejemplo, Netlify Drop o Cloudflare Pages: arrastras la carpeta descomprimida y te dan una dirección). Usa esa dirección en lugar de `https://asesor.nihonyastore.com/` en el punto 5.

Cada vez que edites el catálogo: `npm run build` y vuelve a subir el contenido de `dist/` (sobrescribiendo).

## 5. Integrar en la tienda (Creador de sitios web)

### Opción A — Página propia con el asesor incrustado (recomendada)
1. En el editor: **Páginas** → **Añadir página** → en blanco, por ejemplo «Asesor de cuchillos».
2. **Añadir elemento** (+) → **Insertar código** (*Embed code*).
3. Pega este código y pulsa **Aplicar**:

```html
<iframe id="nihon-asesor"
        src="https://asesor.nihonyastore.com/?embed=1"
        title="Asesor de Cuchillos Nihon"
        style="width:100%;height:4800px;border:0;display:block;background:#0F0F11"
        loading="lazy"></iframe>
<script>
  window.addEventListener('message', function (e) {
    if (e.data && e.data.type === 'nihon-advisor-height') {
      document.getElementById('nihon-asesor').style.height = e.data.height + 'px';
    }
  });
</script>
```

4. Estira el bloque de código para que ocupe todo el ancho y **arrastra su altura** hasta que el asesor se vea entero: ≈ **4 800 px en ordenador** y ≈ **8 600 px en la vista móvil** del editor.
5. Añade la página al menú y, si quieres, un botón «¿Qué cuchillo elijo?» en las fichas de producto que lleve a ella.
6. **Publicar**.

### Opción B — Enlace directo
Pon en el menú un enlace a `https://asesor.nihonyastore.com/` (sin `?embed=1`: se ve completo, con portada).

- `?embed=1` oculta la cabecera y la portada (hero) para que encaje dentro de tu página. Quítalo si quieres mostrarlo completo.
- El script ajusta la altura del iframe automáticamente. Dentro del Creador de sitios web el bloque de código tiene su propia altura: ajústala a mano (paso 4).
- Los botones «Ver en la tienda» abren la ficha en la ventana principal (`linkTarget: '_top'`).

## 6. Estructura del proyecto

```
src/
  data/knivesCatalog.js   ← ÚNICO archivo a editar
  components/
    Quiz.jsx              Test «Encuentra tu hoja ideal» + tarjeta de resultado
    Anatomy.jsx           Comparador de geometría (siluetas SVG animadas)
    Care.jsx              Guía de cuidado en 4 gestos
    Blade.jsx             Siluetas técnicas SVG de cada tipo de hoja
    Hero.jsx, Nav.jsx, Icons.jsx, SectionTitle.jsx
  utils.js                Algoritmo de recomendación, formato de precio, UTM
```

## 7. Solución de problemas

| Problema | Causa / solución |
|---|---|
| Página en blanco | Subiste la carpeta `dist` en vez de su contenido, o falta `assets/`. |
| Los botones «Ver en la tienda» no hacen nada dentro de la tienda | El bloque «Insertar código» puede bloquear la navegación de la ventana principal: en `knivesCatalog.js` cambia `linkTarget: '_top'` por `'_blank'` (abrirá la ficha en pestaña nueva), recompila y vuelve a subir. |
| El iframe no ajusta la altura | Ajusta a mano la altura del bloque «Insertar código» en el editor (punto 5A, paso 4). |
| Cambié precios y no se ven | Ejecuta `npm run build` de nuevo y vuelve a subir; limpia la caché (hPanel → Caché). |

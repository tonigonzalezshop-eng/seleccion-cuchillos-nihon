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

## 4. Subir a Hostinger

1. hPanel → **Sitios web** → tu dominio → **Administrador de archivos**.
2. Dentro de `public_html/` crea una carpeta, por ejemplo **`asesor`**.
3. Sube **el contenido** de `dist/` (no la carpeta en sí) a `public_html/asesor/`.
   - Truco: comprime el contenido de `dist/` en un `.zip`, súbelo y usa «Extraer».
4. Abre `https://nihonyastore.com/asesor/` para comprobarlo.

> Si tu tienda NO está alojada en Hostinger (p. ej. Shopify), sube la carpeta a un subdominio de Hostinger (p. ej. `asesor.tudominio.com`) y usa la opción iframe del punto 5.

Cada vez que edites el catálogo: `npm run build` y vuelve a subir el contenido de `dist/` (sobrescribiendo).

## 5. Integrar en la tienda

### Opción A — Página completa
Enlaza directamente a `https://nihonyastore.com/asesor/` desde el menú o desde las fichas de producto.

### Opción B — Incrustar con `<iframe>` (altura automática)
Pega este bloque en un bloque HTML personalizado de la página donde quieras mostrarlo:

```html
<iframe id="nihon-asesor"
        src="https://nihonyastore.com/asesor/?embed=1"
        title="Asesor de Cuchillos Nihon"
        style="width:100%;border:0;display:block;min-height:900px;background:#0F0F11"
        loading="lazy"></iframe>
<script>
  window.addEventListener('message', function (e) {
    if (e.data && e.data.type === 'nihon-advisor-height') {
      document.getElementById('nihon-asesor').style.height = e.data.height + 'px';
    }
  });
</script>
```

- `?embed=1` oculta la cabecera y la portada (hero) para que encaje dentro de tu página. Quítalo si quieres mostrarlo completo.
- El script ajusta la altura del iframe automáticamente (sin barras de scroll dobles).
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
| Los botones no abren la tienda dentro del iframe | Usa `linkTarget: '_top'` y no añadas `sandbox` al iframe (o incluye `allow-top-navigation-by-user-activation`). |
| El iframe no ajusta la altura | Comprueba que pegaste también el `<script>` del punto 5B. |
| Cambié precios y no se ven | Ejecuta `npm run build` de nuevo y vuelve a subir; limpia la caché (hPanel → Caché). |

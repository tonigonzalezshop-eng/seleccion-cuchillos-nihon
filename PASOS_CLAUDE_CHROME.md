# Instalar el asesor con Claude en Chrome

## Antes de empezar (lo haces tú)

1. **Descarga estos 2 archivos** y déjalos en tu carpeta **Descargas**:
   - `asesor-nihonyastore.zip`: la web del asesor ya compilada.
   - `INSTRUCCIONES_HOSTINGER.md`: las instrucciones técnicas.
2. Abre **Google Chrome** y entra tú en **hpanel.hostinger.com** con tu usuario y contraseña.
   **No le des la contraseña a Claude**: él trabaja con tu sesión ya abierta.
3. Abre **Claude en Chrome** (el icono de Claude en la barra de extensiones) y empieza una conversación nueva.
4. Copia **todo** el mensaje del recuadro de abajo y pégalo en Claude en Chrome.
5. Quédate delante mientras trabaja:
   - Te pedirá confirmación antes de publicar o de cambiar algo importante.
   - **Te pedirá que selecciones tú el archivo zip**: la ventana para elegir archivos de tu ordenador no la puede manejar él. Cuando te lo pida, elige `asesor-nihonyastore.zip` en Descargas.
6. Al terminar, revisa la tienda en el ordenador y en el móvil.

---

## Mensaje para pegar en Claude en Chrome

```text
Hola. Necesito que instales en mi tienda online un asesor de cuchillos (una web estática ya hecha) y que crees un código de descuento. Estoy conectado a Hostinger en este navegador. Trabaja paso a paso y explícame qué haces.

REGLAS (obligatorias)
- Pídeme confirmación antes de: cualquier pago o contratación, borrar cualquier archivo, publicar la web, o cambiar algo que ya exista en la tienda.
- No me pidas contraseñas. Si algo pide iniciar sesión, avísame y lo hago yo.
- Si no tengo lo necesario (por ejemplo, un plan de Hosting web), detente y dímelo antes de contratar nada.
- Cuando haya que subir un archivo desde mi ordenador, avísame: yo selecciono el archivo en la ventana de Windows/Mac.
- No toques productos, precios, pedidos ni ajustes de la tienda que no estén en esta lista.

DATOS
- Tienda: nihonyastore.com (hecha con el Creador de sitios web de Hostinger).
- Archivo a subir: asesor-nihonyastore.zip (en mi carpeta Descargas). Dentro ya están index.html, la carpeta assets, la carpeta images y favicon.svg.
- Dirección donde debe quedar el asesor: https://asesor.nihonyastore.com/

PASO 1 · Comprobar el alojamiento
En hPanel, mira si tengo un plan de Hosting web (Premium, Business…) aparte del Creador de sitios web. Dime qué planes tengo.
- Si tengo Hosting web: sigue al paso 2.
- Si NO lo tengo: detente y explícame las opciones (contratar un plan, o un alojamiento estático gratuito como Netlify Drop). No contrates nada.

PASO 2 · Crear el subdominio asesor.nihonyastore.com
En hPanel, crea el sitio o subdominio «asesor.nihonyastore.com» como sitio vacío en el plan de Hosting web (Sitios web → Añadir sitio web → Sitio vacío, o Dominios → Subdominios). Si el dominio está en otra cuenta o pide cambiar DNS, explícamelo antes de tocar nada.

PASO 3 · Subir y extraer el zip
1. Abre el Administrador de archivos de ese subdominio y entra en public_html.
2. Si public_html tiene archivos de ejemplo (por ejemplo, default.php), dime cuáles son y pídeme permiso antes de borrarlos.
3. Pulsa «Subir» y avísame para que yo seleccione asesor-nihonyastore.zip.
4. Clic derecho sobre el zip → «Extraer» dentro de public_html. Comprueba que index.html queda directamente en public_html (no dentro de otra carpeta). Después puedes borrar el zip.
5. Abre https://asesor.nihonyastore.com/ y comprueba que se ve el asesor (fondo negro, letras doradas). Puede tardar unos minutos si el subdominio es nuevo.

PASO 4 · Página «Asesor de cuchillos» en la tienda
1. Abre el editor del Creador de sitios web de nihonyastore.com.
2. Páginas → Añadir página → página en blanco llamada «Asesor de cuchillos».
3. Añadir elemento (+) → «Insertar código» (Embed code). Pega este código y aplícalo:

<iframe id="nihon-asesor"
        src="https://asesor.nihonyastore.com/?embed=1"
        title="Asesor de Cuchillos Nihon"
        allow="clipboard-write"
        style="width:100%;height:6800px;border:0;display:block;background:#0F0F11"
        loading="lazy"></iframe>
<script>
  window.addEventListener('message', function (e) {
    if (e.data && e.data.type === 'nihon-advisor-height') {
      document.getElementById('nihon-asesor').style.height = e.data.height + 'px';
    }
  });
</script>

4. Estira el bloque a todo el ancho y ajusta su altura: unos 6.800 px en la vista de ordenador y unos 12.100 px en la vista de móvil del editor.
5. Pon la sección con fondo negro (#0F0F11) si el editor lo permite.

PASO 5 · Página «Regalos» (Crea tu set)
Igual que el paso 4, en otra página en blanco llamada «Regalos», con estas diferencias:
- En el código, cambia la dirección por: https://asesor.nihonyastore.com/?embed=1&modo=set
- Y cambia height:6800px por height:3000px
- Altura del bloque: unos 2.400 px en ordenador y unos 3.000 px en móvil.

PASO 6 · Menú
Añade las dos páginas al menú principal («Asesor de cuchillos» y «Regalos»). Enséñame cómo queda antes de guardar.

PASO 7 · Código de descuento PACKNIHON
En el editor de la tienda, busca la sección de descuentos (Tienda → Descuentos, o Store → Discounts) y crea un código:
- Código: PACKNIHON (exactamente así, en mayúsculas; es el que aparece en la web).
- Tipo: porcentaje · Valor: 5 %.
- Aplicable a todos los productos.
- Sin fecha de caducidad y sin límite de usos.
- Si existe la opción «mínimo de productos en el carrito», pon 2. Si solo existe «importe mínimo», no pongas nada y dímelo.
- Si el tipo de descuento no deja combinarlo con otros descuentos o pide algo distinto, pregúntame.
Enséñame la configuración antes de guardarla.

PASO 8 · Publicar y comprobar
1. Pídeme confirmación y publica la web.
2. En la tienda publicada, abre la página «Asesor de cuchillos»: haz el test y pulsa «Ver en la tienda». Debe abrir la ficha del cuchillo.
3. Abre «Regalos»: elige 2 productos, llega al resumen y comprueba que aparece el código PACKNIHON con −5 %.
4. Añade un producto al carrito, prueba el código PACKNIHON en el pago (sin pagar) y comprueba que descuenta el 5 %. Luego vacía el carrito.
5. Si los botones «Ver en la tienda» no abren nada, dímelo: hay que cambiar un ajuste en el archivo de datos (linkTarget a '_blank') y recompilar, eso lo hago con mi otro asistente.

Al terminar, dame un resumen de lo que has hecho, las direcciones de las dos páginas y cualquier cosa que haya quedado pendiente.
```

---

## Si algo sale mal

| Lo que pasa | Qué hacer |
|---|---|
| No tienes plan de Hosting web | Claude se detendrá. Dime qué prefieres (contratar el plan o la opción gratuita) y te preparo los pasos. |
| La página sale en blanco | El zip se extrajo dentro de una carpeta: `index.html` tiene que estar directamente en `public_html`. |
| Los botones «Ver en la tienda» no abren la ficha | Dímelo y cambio el ajuste para que abran en pestaña nueva. Te paso un zip nuevo. |
| No encuentra dónde crear el código | Pídele que te diga qué ve en el menú de la tienda y pásamelo. |

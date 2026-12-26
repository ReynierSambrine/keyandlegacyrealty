# Key & Legacy Realty

Landing page estática, adaptable a móvil, para Key & Legacy Realty.

## Imagen de portada

La portada usa `assets/port1.jpg` como fondo principal. Coloca ahí la foto de la
propiedad para mostrarla en el hero.

## Ver el sitio

Abre `index.html` en un navegador o sirve la carpeta con cualquier servidor
estático.

El selector de la esquina superior derecha permite cambiar entre español
(predeterminado), inglés e italiano. Las traducciones están en `translations.js`;
el texto original en español se mantiene en `index.html`.

## Contacto

Edita los datos en `contact.js`: teléfono, correo, dirección y las URL completas
de Instagram, TikTok y Facebook. Los campos vacíos aparecen como pendientes.
El correo también aparece en los enlaces de `index.html`; actualízalos si cambia.
La dirección muestra una vista de Google Maps que abre la ubicación en otra
pestaña; no se carga ningún mapa mientras la dirección esté vacía.

## Calculadora de hipoteca

La sección Herramientas calcula una estimación mensual de capital e intereses
para una tasa fija, más impuestos y seguros anuales divididos entre 12, la cuota
mensual de HOA y el PMI mensual indicado por el usuario. No calcula el PMI
automáticamente ni incluye otros gastos de cierre o costos no especificados.
El botón Restablecer pone todos los campos numéricos en cero, vuelve al plazo de
30 años y limpia el desglose del pago.
Las pruebas de la calculadora se ejecutan con `node --test tests/mortgage.test.js`.

## Agentes

Agrega las fotos a `assets/` y los perfiles al arreglo `agentProfiles` en
`agents.js`. Por ejemplo:

```js
{
  name: "Nombre del agente",
  role: "Cargo",
  photo: "assets/foto-del-agente.jpg",
  phone: "+1 555 555 0100",
  email: "agente@example.com",
  website: "https://example.com"
}
```

Separa los perfiles con comas. `photo` es opcional; si se omite, se muestra un
recuadro vacío hasta agregar una foto. `website` también es opcional; si se omite,
no se muestra el botón. Mientras no haya perfiles se muestra el aviso de
próximamente. El cargo se muestra tal como se escriba en los tres idiomas.

Opcionalmente, `photoSrcset` permite indicar versiones de la misma foto para
distintas resoluciones, por ejemplo `"assets/foto-200.jpg 200w, assets/foto-400.jpg 400w"`.
Las tarjetas muestran las imágenes con un ancho máximo de 200 píxeles.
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
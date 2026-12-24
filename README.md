# YEI HUB — réplica Figma

Node 22.12+; ejecutar `npm ci`, `npm run dev`, `npm run build`. Vercel: framework Vite, salida dist.

Seis rutas hash: /, /nosotros, /sumate, /voluntariado, /contacto, /donar. El formulario abre WhatsApp con los cinco campos; el visitante confirma el envío. Los botones de donación copian los números solicitados mediante Clipboard API (HTTPS o localhost).

Pendientes antes de producción: revisar imágenes en el objeto images de src/App.tsx; incorporar testimonios definitivos, enlaces de publicaciones y LinkedIn oficial, confirmar correo, CCI y titularidad de cuentas. La fuente Exo 2 (incluida localmente) y los colores son aproximaciones visuales. Las opciones de interés se han propuesto provisionalmente. No se incluye pasarela ni base de datos.

## Actualización del 19/12/2026

- Hero: bloque de texto alineado arriba, degradado más ligero sobre la fotografía existente.
- Impacto: contador de 0 a +80, +15 y 75% al entrar en pantalla (1.5 segundos).
- Carruseles de testimonios y alianzas: avance horizontal cada 2 segundos, continuo, con indicadores y pausa; se inicia cuando el carrusel está visible. Se respeta la preferencia de movimiento reducido.
- Alianzas: siete imágenes en `images.partners`, en orden 1–7.
- Equipo: doce imágenes en `images.team`, en orden 1–12, con nombres confirmados y superposición morada al pasar el mouse o tocar.
- Los testimonios pendientes conservan su contenido provisional hasta recibir los definitivos.

- Donaciones: se incorporan los PNG originales de BCP y Yape, con tamaños y alineación adaptados a la referencia. Se conservan los números de cuenta y las acciones de copiado.
- Nuestra historia: tarjetas 3D reversibles con el contenido definitivo de 2023 a 2026. Al seleccionar otra tarjeta se restaura la anterior; no se añade texto fuera de la tarjeta.

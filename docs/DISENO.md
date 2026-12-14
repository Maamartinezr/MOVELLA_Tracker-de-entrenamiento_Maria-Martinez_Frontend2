# Diseño y recursos de MOVELLA

## Identidad aplicada

Nombre: MOVELLA. Mensajes: «Muévete por ti», «Tu fuerza. Tu ritmo. Tu evolución» y «Tu cuerpo. Tu movimiento. Tus reglas». Público: mujeres adultas; especialización: pilates y calistenia en casa. La constancia y el bienestar orientan las métricas.

| Token            | Claro   | Oscuro  |
| ---------------- | ------- | ------- |
| Fondo            | #FBF7FC | #211528 |
| Superficie       | #FFFFFF | #382342 |
| Texto principal  | #251D2B | #FFFFFF |
| Texto secundario | #766578 | #D3BFD9 |
| Bordes           | #E6DFEA | #654674 |
| Acción principal | #F52C70 | #F52C70 |
| Progreso         | #F6C43E | #F6C43E |
| Acento           | #843B83 | #C58AC5 |

Movella Plum #361B46 se utiliza en la barra lateral, superficies de calistenia y botones secundarios; Soft Motion #EDE0F2 en etiquetas y superficies de pilates. Los colores auxiliares distinguen tarjetas sin modificar los tokens principales.

Tipografía: Sora para títulos y marca; Inter para lectura y controles. Fuentes instaladas localmente mediante Fontsource, sin solicitudes a Google Fonts. Iconografía: lucide-react. El isotipo SVG se recreó a partir de las referencias de la estudiante, con una M curva y acento dorado.

## Adaptación de interfaz

La barra lateral de escritorio mide 244 px y permite contraerse a 88 px. En tamaños intermedios se simplifica la navegación. A 760 px o menos se utiliza una barra inferior fija y el perfil permanece disponible arriba. Las tarjetas pasan de tres a dos columnas y los paneles de progreso se apilan.

El modo claro es predeterminado. El perfil permite elegir oscuro o seguir la preferencia del sistema. El reproductor por pasos utiliza una superficie oscura en todos los modos.

Los formularios cuentan con etiquetas; los controles de icono tienen nombres accesibles; la navegación expone aria-current y los filtros aria-pressed. El diálogo nativo mantiene la interacción modal y restaura el foco al cerrarse. Se incluye enlace para saltar al contenido, foco visible, estados de carga/error/vacío y preferencia de movimiento reducido.

## Recursos y derechos

- Referencias visuales: imágenes aportadas por la estudiante, preservadas en docs/referencias.
- Isotipo y seis avatares: SVG de implementación propia basados en la identidad proporcionada. Ilustraciones de entrenamientos: imágenes originales generadas con la herramienta integrada, en estilo plano y colores MOVELLA, optimizadas como WebP locales. Los movimientos se toman como referencia de los materiales aportados. Son decorativas, no demostraciones técnicas validadas de los ejercicios.
- Iconos: Lucide, a través de la dependencia lucide-react, licencia ISC.
- Fuentes: Sora e Inter mediante Fontsource; se mantienen sus licencias dentro de las dependencias correspondientes.
- No se incorporan fotografías, videos externos ni material descargado de terceros. La guía fotográfica recibida queda como referencia para una futura ampliación con material instructivo validado.

La documentación aportada comunica preferencias de producto y marca. Los requisitos evaluables y tecnológicos provienen del encargo de la estudiante y su rúbrica consolidada.

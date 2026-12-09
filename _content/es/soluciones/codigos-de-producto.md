---
type: solution
kind: capability
ref: solutions/sku-matching
title: Asociación automática de códigos en pedidos por WhatsApp: texto, audio y foto | OrdexAI
description: El cliente escribe abreviado, manda un audio o saca una foto de una lista. OrdexAI asocia cada línea a un código de tu catálogo, y pregunta en vez de adivinar.
nav_title: Asociación automática de códigos
summary: Cada línea del pedido, en texto, audio o foto, se asocia a un código de tu catálogo. Si hay dudas, se le pregunta al cliente.
kicker: Funcionalidad: asociación de códigos
h1: Asociación automática de códigos en pedidos por WhatsApp: en texto, audio y foto
lead: El cliente escribe “cj.” en vez de caja, le dice a un producto con un nombre propio o manda la foto de una lista escrita a mano. OrdexAI asocia cada línea a un código de tu catálogo, y cuando no está segura le pregunta al cliente en vez de adivinar.
service_type: Asociación automática de los productos de pedidos por WhatsApp a códigos del catálogo
audience: Distribuidoras, importadores y mayoristas
updated: 2026-12-09
whatsapp_text: ¡Hola! Leí sobre la asociación automática de códigos y quiero verla con nuestro catálogo
cta: Probalo con tu catálogo
complement: /es/soluciones/importadores-distribuidores/
contact_title: ¿Querés verlo con tu catálogo?
contact_text: Mandanos por WhatsApp algunos pedidos reales y te mostramos cómo cada línea llega a su código.
---

## Por qué asociar códigos a mano lleva tanto tiempo {#problem}

Un pedido por WhatsApp está escrito en el idioma del cliente, no en el de tu catálogo. Quien lo tipea tiene que traducir cada línea:

- **Apodos y abreviaturas.** “La bandeja plateada grande”, “cj.”, “bolsas camiseta”. Cada cliente tiene su forma de decirlo.
- **Variantes.** El mismo producto en varios tamaños, colores y presentaciones, cada una con su código.
- **Unidades.** “2 vasos” pueden ser dos unidades, dos tiras o dos cajas.
- **Audios y fotos.** Un audio grabado manejando o la foto de una lista escrita a mano primero hay que descifrarlos.

Y cada error de código se paga después: una entrega equivocada, una devolución, una nota de crédito y un cliente disconforme.

## Ejemplo: un café que le pide a su proveedor de descartables y envases {#example}

```example
customer: Café de la Avenida
time: 07:48
in: Hola, para mañana necesito 2 cj. vasos de 240 con tapas, 5 paq. bolsas camiseta grandes y 3 de la bandeja plateada grande
ask: Tapas para vaso de 240 cc: ¿cuántas cajas? | 2 cajas | 1 caja
answer: 2 cajas
line: 2 cj. vasos de 240 | Vaso de papel 240 cc blanco, caja x 1.000 | HP-0810 | 2 cajas
line: con tapas | Tapa para vaso de 240 cc, caja x 1.000 | HP-0815 | 2 cajas | Confirmado con un botón
line: 5 paq. bolsas camiseta grandes | Bolsa camiseta 50 x 60, paquete x 100 | HP-2260 | 5 paquetes
line: 3 de la bandeja plateada grande | Bandeja de aluminio n.º 3, tira x 100 | HP-3103 | 3 tiras | Nombre guardado para este cliente
result: El cliente recibió un resumen de cuatro líneas y lo confirmó. El pedido está listo para seguir, con un código en cada línea.
note: Los nombres del cliente, los productos y los códigos del ejemplo son ficticios.
```

## Cómo funciona {#how}

1. **Lectura del mensaje.** El texto se lee tal cual, el audio se transcribe y la foto de una lista se descifra. Un pedido repartido en varios mensajes se une en un solo pedido.
2. **Separación en líneas.** Para cada línea: qué producto, cuánto y en qué unidad.
3. **Asociación con tu catálogo.** Cada línea se asocia a un código del catálogo que definiste, incluidos los nombres que el cliente ya usó antes.
4. **Confirmación del cliente.** Si hay dudas, el cliente recibe botones de respuesta rápida. Al final recibe un resumen, y solo un pedido confirmado sigue adelante.

## Qué necesitamos de tu parte {#requirements}

- Un catálogo con código, nombre y unidad de venta de cada producto, desde tu sistema de gestión o en un Excel.
- Si tenés una lista de nombres habituales o de códigos propios de tus clientes, acorta el período de aprendizaje. No es obligatoria.

## Cuando algo no encaja {#exceptions}

- **Un producto que no está en el catálogo.** OrdexAI no inventa códigos. La línea queda marcada, se le pregunta al cliente qué quiso decir, y si sigue sin coincidencia, queda abierta para que la resuelva tu equipo.
- **Dos productos parecidos.** Cuando hay más de una opción razonable, el cliente elige con un botón. Las opciones que ve salen solo de tu catálogo.
- **Cantidad o unidad poco clara.** “2 vasos” no se convierte en dos cajas sin preguntar.
- **Una consulta en vez de un pedido.** Si el cliente pregunta por stock, precio o fecha de entrega, no recibe una respuesta inventada. El precio siempre lo define tu sistema.

## Preguntas frecuentes {#faq}

### ¿Cómo aprende los nombres que usa cada cliente?

Cuando un cliente usa un nombre propio y confirma la asociación, ese nombre queda guardado para ese cliente. La próxima vez que escriba “la bandeja plateada grande”, la asociación ya es conocida.

### ¿Qué pasa si en el catálogo hay productos con nombres casi iguales?

El sistema no elige solo entre ellos. Le muestra al cliente las opciones que corresponden como botones de respuesta rápida, y su respuesta decide.

### El cliente manda un audio largo o varios mensajes seguidos. ¿Funciona?

Sí. Los mensajes se unen en un solo pedido, y el audio se transcribe y se separa en líneas como un texto común. El cliente recibe un único resumen para confirmar.

### ¿Qué pasa cuando sumamos un producto nuevo al catálogo?

La asociación se hace contra el catálogo que definiste, así que un producto que se suma puede aparecer en los próximos pedidos. Si el catálogo viene de tu sistema de gestión, ese sistema sigue siendo la fuente.

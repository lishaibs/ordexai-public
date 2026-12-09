---
type: article
ref: guides/whatsapp-order-sku-errors
title: Errores de código en pedidos por WhatsApp: 5 causas y cómo evitarlos | OrdexAI
description: Por qué los pedidos de WhatsApp llegan con el código equivocado: apodos, unidades, variantes, reemplazos y letra a mano. Y cómo frenarlos antes del envío.
nav_title: Errores de código en pedidos por WhatsApp: 5 causas y cómo evitarlos
summary: Apodos, unidades, variantes, productos reemplazados y letra a mano, y qué hacer con cada uno.
kicker: Artículo: códigos de producto
h1: Errores de código en pedidos por WhatsApp: 5 causas y cómo evitarlos
lead: La mayoría de los errores de entrega no nacen en el depósito. Nacen en el momento en que alguien traduce un mensaje de WhatsApp a una línea en el sistema. Estas son las cinco causas más comunes, y qué se puede hacer con cada una.
published: 2026-12-09
updated: 2026-12-09
whatsapp_text: ¡Hola! Leí el artículo sobre errores de código y quiero hacer una consulta
solution: /es/soluciones/codigos-de-producto/
related:
  - /es/guias/datos-maestros-sap-pedidos-whatsapp/
  - /es/guias/dejar-de-tipear-pedidos-de-whatsapp/
---

## Dónde nace el error {#where}

El cliente no piensa en códigos. Piensa en lo que tiene en la góndola y en lo que se le terminó. Su mensaje es claro para él, pero para convertirlo en un pedido alguien tiene que decidir a qué producto del catálogo corresponde cada línea. Cuanto más rápido se toma esa decisión, a fin del día y entre llamados, más chances hay de equivocarse.

## 1. Apodos propios {#aliases}

“La amarilla en fetas”, “la plateada grande”, “la misma que la del hotel”. Cada cliente tiene su forma de hablar, y quien lo conoce la traduce sin pensar. El problema empieza cuando la persona que siempre toma los pedidos se va de vacaciones.

**Qué hacer:** registrar los apodos por cliente, no como un saber que está en la cabeza de un empleado. La mayoría de los sistemas de gestión tiene un lugar para eso: el código de artículo del cliente o una tabla de equivalencias por cliente. (Por qué el tipeo manual nunca se termina, y qué opciones hay para dejarlo, lo contamos en la [guía para dejar de tipear pedidos de WhatsApp](/es/guias/dejar-de-tipear-pedidos-de-whatsapp/).)

## 2. Unidades y presentaciones {#units}

¿“2 lavandinas” son dos unidades o dos cajas? Este es probablemente el error más caro, porque multiplica o achica el pedido por 4, por 12 o por 100.

**Qué hacer:** definir para cada producto la unidad de venta y los factores de conversión (unidad, tira, caja, pallet), y no adivinar cuando falta la unidad: preguntar.

## 3. Variantes del mismo producto {#variants}

Tamaño, color, porcentaje de grasa, aroma, espesor. Un mismo nombre de producto se puede abrir en diez códigos, y el cliente escribe solo el nombre.

**Qué hacer:** cuando el mensaje coincide con más de un producto, mostrarle al cliente las opciones y dejar que elija. Una elección de un segundo te ahorra una devolución.

## 4. Productos reemplazados o discontinuados {#replaced}

El cliente pide lo que pidió hace seis meses, pero el producto se cambió por otro proveedor o por una presentación nueva. Quien toma el pedido elige algo “parecido”, y el cliente se entera en la descarga.

**Qué hacer:** marcar en el catálogo los productos inactivos y el producto que los reemplaza, y mostrarle el reemplazo al cliente antes de cerrar el pedido.

## 5. Audios y letra a mano {#voice-photo}

Un audio desde el auto o la foto de una lista en una hoja de cuaderno. Acá el error aparece ya al leer, antes de asociar nada al catálogo.

**Qué hacer:** no renunciar a estos canales, porque tus clientes no van a renunciar a ellos. (Por qué los clientes no se pasan a un portal B2B o a una app de pedidos aunque existan lo contamos en [Cuando tus clientes no usan tu portal B2B o tu app](/es/soluciones/portal-b2b/).) Pero cada pedido así termina con un resumen escrito que el cliente confirma.

## La regla que une todo {#rule}

> No se adivina. Si hay dudas, se le pregunta al cliente, y al final de cada pedido el cliente confirma un resumen escrito.

Estos dos pasos le pasan la decisión a quien de verdad sabe qué quería, y dejan un registro. Cuando el pedido llega al sistema, ya no es “lo que entendimos del mensaje” sino lo que el cliente confirmó.

## Cómo medir si funciona {#measure}

- **Devoluciones y notas de crédito por producto equivocado.** Cuántas notas de crédito se hicieron en el mes por un código o una unidad incorrectos.
- **Tiempo de carga.** Cuántos minutos pasan desde el mensaje hasta que el pedido existe en el sistema.
- **Consultas repetidas.** Cuántas veces volviste a preguntarle al cliente qué quiso decir, cuando el pedido ya estaba cargado.

Si querés ver cómo se ve cuando la asociación es automática, con una pregunta al cliente en vez de una suposición, hay un ejemplo completo en [Asociación automática de códigos](/es/soluciones/codigos-de-producto/). En una empresa que trabaja con varios distribuidores o vendedores, esta regla pesa todavía más: mirá [Automatización de pedidos para distribuidoras e importadores](/es/soluciones/importadores-distribuidores/). Y si trabajás con SAP, reunimos los [datos maestros que conviene revisar antes de conectar un canal de pedidos](/es/guias/datos-maestros-sap-pedidos-whatsapp/).

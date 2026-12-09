---
type: solution
kind: audience
ref: solutions/importers-distributors
title: Automatización de pedidos por WhatsApp para distribuidoras e importadores | OrdexAI
description: ¿Importás y trabajás con distribuidores o vendedores? Tus clientes piden a un solo WhatsApp, cada pedido va a su vendedor y el cliente lo confirma.
nav_title: Automatización de pedidos para distribuidoras e importadores
summary: Un solo número de WhatsApp para todos tus clientes. Cada pedido va al vendedor que corresponde y el cliente lo confirma.
kicker: Para distribuidoras e importadores
h1: Automatización de pedidos para distribuidoras e importadores: un solo WhatsApp para todos tus clientes
lead: Tus clientes mandan el pedido a un único número de WhatsApp de la empresa. OrdexAI reconoce al cliente, asigna el pedido al distribuidor o vendedor que lo atiende, y el cliente lo confirma antes de que pase a preparación.
audience: Importadores, proveedores y empresas de distribución que trabajan con distribuidores o vendedores
service_type: Toma de pedidos por WhatsApp con asignación a distribuidores y vendedores
updated: 2026-12-09
whatsapp_text: ¡Hola! Leí en la web sobre la solución para distribuidoras e importadores y quiero saber más
complement: /es/soluciones/codigos-de-producto/
authority_title: Lo armó alguien que conoce la distribución por dentro
authority: OrdexAI la creó Lishai Ben Shoshan, que viene de la logística, la distribución y los sistemas SAP en grandes empresas. Si estás armando o reordenando el proceso de pedidos con tus distribuidores, podés pedir una consulta corta por WhatsApp.
authority_whatsapp: ¡Hola! Quiero una consulta sobre nuestro proceso de pedidos con los distribuidores
---

## Cuando cada vendedor recibe pedidos en su propio celular {#problem}

En la mayoría de las empresas de distribución, los pedidos no llegan a un solo lugar. Cada cliente le escribe al vendedor o al distribuidor que conoce, a su celular personal, y después alguien tiene que copiar y tipear.

- Los pedidos quedan repartidos en decenas de chats, y cuando un vendedor está de vacaciones o en la calle, un pedido se puede perder.
- El cliente escribe “2 lavandinas grandes” y no aclara si son unidades o cajas.
- En la oficina se vuelven a tipear pedidos que ya se escribieron una vez, y a la mañana el depósito espera una lista que todavía no está completa.

## Ejemplo: un importador de artículos de limpieza {#example}

```example
customer: Jardín Los Aromos
time: 08:12
in: Buen día, mandanos esta semana 4 cajas de limpiador de pisos limón, 2 lavandinas grandes y 10 paquetes de bolsas de residuos 60 x 90. Gracias, Vero
ask: Lavandina 5 l: ¿2 unidades o 2 cajas? | 2 unidades | 2 cajas (8 u.)
answer: 2 cajas (8 u.)
line: 4 cajas de limpiador de pisos limón | Limpiador de pisos limón 5 l, caja x 4 | NK-1042 | 4 cajas
line: 2 lavandinas grandes | Lavandina 5 l, caja x 4 | NK-2210 | 2 cajas | Confirmado con un botón
line: 10 paquetes de bolsas de residuos 60 x 90 | Bolsa de residuos 60 x 90, paquete x 20 | NK-3305 | 10 paquetes
result: La clienta confirmó el resumen. El pedido quedó asignado al vendedor que atiende a Jardín Los Aromos y entró en la lista de pedidos del día.
note: Los nombres de clientes, productos y códigos del ejemplo son ficticios.
```

## Cómo funciona {#how}

1. **El cliente pide al número central.** En texto, audio o foto, como está acostumbrado. Sin apps ni contraseñas.
2. **OrdexAI reconoce al cliente y asigna el pedido.** Cada línea se asocia a un código de tu catálogo, y el pedido se asigna al distribuidor o vendedor que atiende a ese cliente.
3. **El cliente confirma.** Si algo no está claro, recibe botones de respuesta rápida, y después un resumen para confirmar.
4. **Una sola lista para preparar.** A la hora de cierre que definas, te llega por mail una lista ordenada de pedidos para el depósito.

> **Cada vendedor ve solo a sus clientes.** Los pedidos de un cliente no quedan a la vista de otros vendedores o distribuidores de la misma empresa.

## Qué necesitamos de tu parte {#requirements}

- Un catálogo de productos con códigos y unidades de venta, desde tu sistema de gestión o en un Excel.
- La lista de clientes, con el distribuidor o vendedor que atiende a cada uno.
- El horario de cierre diario y los días de entrega.
- Una persona de contacto que conozca el catálogo y a los clientes.

## Preguntas frecuentes {#faq}

### ¿Los clientes tienen que agendar un número de WhatsApp nuevo?

Sí, un número de la empresa en lugar de los celulares de los vendedores. Para el cliente sigue siendo WhatsApp de siempre: escribe, manda un audio o saca una foto como hoy.

### ¿Sirve para una empresa que trabaja con vendedores en la calle?

Sí. Para OrdexAI un vendedor y un distribuidor son lo mismo: la persona responsable de un grupo de clientes. Cada pedido se asigna al responsable de ese cliente.

### ¿Cuándo llega la lista de pedidos?

A la hora de cierre que vos definas, por ejemplo las 14:00 para entregar al día siguiente. Los pedidos que los clientes confirmaron hasta ese momento entran en la lista.

### Trabajamos sin ERP, o con más de un sistema. ¿Sirve igual?

Sí. Sin sistema podés trabajar con la lista diaria, una lista de preparación en PDF y un archivo Excel o CSV. Si tenés varios sistemas, en la primera charla vemos la mejor forma de conectar cada uno.

---
type: article
ref: guides/sap-master-data-whatsapp-orders
title: Pedidos por WhatsApp y SAP: 7 controles de datos maestros antes de conectar un canal de pedidos
description: Antes de conectar un canal de pedidos nuevo a SAP: interlocutores y destinatarios, unidades de venta, códigos del cliente, precios, entregas, bloqueos y origen.
nav_title: Pedidos por WhatsApp y SAP: qué revisar en los datos maestros
summary: Siete controles de datos maestros en SAP que conviene hacer antes de conectar un canal de pedidos nuevo.
kicker: Artículo: SAP y logística
h1: Pedidos por WhatsApp y SAP: 7 controles de datos maestros antes de conectar un canal de pedidos
lead: Un canal de pedidos nuevo no rompe SAP. Deja a la vista lo que ya faltaba en los datos maestros. Estos son los siete controles que conviene hacer antes de que el primer pedido de WhatsApp llegue al sistema.
published: 2026-12-09
updated: 2026-12-09
whatsapp_text: ¡Hola! Leí el artículo sobre SAP y datos maestros y quiero consultar por la conexión con nuestro sistema
solution: /es/integraciones/
trademarks: true
related:
  - /es/guias/errores-de-codigo-en-pedidos/
---

## Por qué los datos maestros {#why}

Cuando alguien tipea un pedido a mano, completa de memoria lo que le falta al sistema: sabe que el cliente se refiere a la sucursal del centro, que el producto se vende por caja y que cierto cliente está bloqueado hasta que regularice un pago. Un canal de pedidos automático no puede completar nada de memoria. Trabaja solo con lo que está definido en el sistema.

Por eso estos controles sirven para cualquier canal de pedidos nuevo, no solo WhatsApp: un portal B2B, EDI o una página de pedido. Los términos son los de SAP ERP y S/4HANA, y al final hay una nota para quien trabaja con SAP Business One.

## 1. Quién es el cliente y a dónde se entrega {#partners}

El número de teléfono que manda el pedido tiene que llevar a un solo solicitante (Sold-to) y al destinatario de mercancías (Ship-to) correcto. En una cadena con varias sucursales, eso no es obvio.

**Revisá:** que cada sucursal que pide por separado tenga su propio destinatario en las funciones de interlocutor, y que esté claro qué contacto puede pedir para qué sucursal.

## 2. Unidades de venta y conversiones {#uom}

En el maestro de materiales se definen la unidad base, la unidad de venta y las unidades alternativas con sus factores de conversión. Si el cliente pide por caja y el material está definido solo en unidades, la cantidad va a entrar mal o se va a frenar.

**Revisá:** que cada producto que se vende por el canal tenga todas las unidades en las que los clientes piden de verdad (unidad, tira, caja, pallet), con la conversión correcta.

## 3. Los códigos del cliente {#cmir}

SAP tiene un lugar pensado para el idioma del cliente: el registro info cliente-material (Customer-Material Info Record, transacción VD51). Vincula el código o la descripción del cliente con tu material.

**Revisá:** si tenés clientes grandes que piden con sus propios códigos, que esos registros estén mantenidos. Son la mejor fuente para la asociación automática, y es una pena empezar de cero.

## 4. El precio lo define SAP {#pricing}

El canal de pedidos no tiene que mandar precios. El precio se tiene que determinar en el propio pedido, según los registros de condiciones y el esquema de cálculo que ya tenés definidos.

**Revisá:** que cada combinación de cliente y producto del canal tenga un precio vigente en la fecha del pedido. Un pedido sin precio se frena, y eso es mucho mejor que un pedido con el precio equivocado.

## 5. Fechas de entrega y horario de cierre {#delivery}

El cliente escribe “para mañana”. SAP tiene que saber qué es “mañana” para ese cliente: recorrido, días de reparto, calendario del centro y tiempos de preparación.

**Revisá:** que el horario de cierre del canal coincida con las olas de preparación del depósito, y que la fecha de entrega solicitada se calcule según los días de reparto de ese cliente.

## 6. Bloqueos y productos inactivos {#blocks}

Un bloqueo de crédito, un cliente bloqueado para pedidos, un material marcado como inactivo para la distribución. Cuando se tipea a mano, el empleado sabe frenar. En un canal automático hay que decidir de antemano qué pasa.

**Revisá:** que los bloqueos estén definidos en el sistema y no solo “se sepan”, y que haya un responsable de los pedidos que quedan frenados. La decisión sigue en SAP, no en el canal de pedidos.

## 7. Marcar de dónde vino el pedido {#source}

Para medir el canal nuevo hay que saber qué pedidos llegaron por ahí. Se puede usar el campo de clase de pedido de compra del cliente (Purchase Order Type) en la cabecera, o una clase de documento de ventas propia.

**Revisá:** que haya un valor único y fijo para el canal, y que aparezca en los reportes. Así, al mes podés ver cuántos pedidos entraron por el canal, cuántos se frenaron y por qué.

## Si trabajás con SAP Business One {#b1}

Los mismos controles, con otros nombres: las direcciones de entrega se definen en el socio de negocios, las unidades de venta en los grupos de unidades de medida, los códigos del cliente en los números de catálogo de socio de negocios (BP Catalog Numbers), y el precio en las listas de precios y los precios especiales.

## Cómo empezar sin frenar el trabajo {#start}

No hace falta ordenar todos los datos maestros antes de empezar. Se elige un grupo chico de clientes y productos, se revisan los siete puntos con ellos, y se arranca. Cada pedido que se frena te enseña qué más falta.

El proceso completo, con las pruebas de correspondencia antes de la puesta en marcha, está en [La conexión con tus sistemas](/es/integraciones/). Cómo se asocia lo que escribe el cliente a un código lo explicamos en [Asociación automática de códigos](/es/soluciones/codigos-de-producto/), y sobre los errores más comunes en el camino escribimos en [Errores de código en pedidos por WhatsApp](/es/guias/errores-de-codigo-en-pedidos/).

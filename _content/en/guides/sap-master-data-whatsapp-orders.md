---
type: article
ref: guides/sap-master-data-whatsapp-orders
title: WhatsApp orders and SAP: 7 master data checks before you connect an order channel
description: Before connecting a new order channel to SAP: partners and ship-tos, sales units, customer item numbers, pricing, delivery dates, blocks and order source.
nav_title: WhatsApp orders and SAP: what to check in your master data
summary: Seven SAP master data checks worth doing before you connect a new order channel.
kicker: Article: SAP and logistics
h1: WhatsApp orders and SAP: 7 master data checks before you connect an order channel
lead: A new order channel doesn’t break SAP. It exposes what was already missing from your master data. These are the seven checks worth doing before the first WhatsApp order reaches the system.
published: 2026-12-09
updated: 2026-12-09
whatsapp_text: Hi, I read your article on SAP master data and would like advice on connecting our system
solution: /en/integrations/
trademarks: true
related:
  - /en/guides/whatsapp-order-sku-errors/
---

## Why master data {#why}

When someone types an order by hand, they fill in what’s missing from the system in their head: they know the customer means the downtown branch, that the product is sold by the case, and that a certain customer is blocked until they settle their balance. An automated order channel can’t fill anything in. It works only with what is defined in the system.

That’s why these checks apply to any new order channel, not only WhatsApp: a B2B portal, EDI or an order page. The terms are from SAP ERP and S/4HANA, with a note at the end for SAP Business One users.

## 1. Who the customer is and where it ships {#partners}

The phone number that sends the order needs to lead to exactly one sold-to party, and to the right ship-to party. For a chain with several locations, that isn’t a given.

**Check:** that every location that orders separately has its own ship-to in the partner functions, and that it’s clear which contact person may order for which location.

## 2. Sales units and conversions {#uom}

The material master defines the base unit, the sales unit and alternative units with conversion factors. If the customer orders in cases and the material is set up only in units, the quantity will go in wrong or get stuck.

**Check:** that every item sold through the channel has all the units customers actually order in (each, sleeve, case, pallet), with the right conversion.

## 3. Customer item numbers {#cmir}

SAP has a built-in place for the customer’s language: the customer-material info record (transaction VD51). It links the customer’s item number or description to your material.

**Check:** if you have large customers who order by their own numbers, whether these records are maintained. They are the best source for automatic matching, and it would be a shame to start from scratch.

## 4. Prices are set in SAP {#pricing}

The order channel shouldn’t send prices. Price should be determined in the order itself, by the condition records and pricing procedure you already have.

**Check:** that every customer and item combination in the channel has a valid price on the order date. An order without a price will stop, and that is far better than an order with the wrong price.

## 5. Delivery dates and the cutoff {#delivery}

The customer writes “for tomorrow.” SAP needs to know what “tomorrow” means for that customer: route, delivery days, plant calendar and picking times.

**Check:** that the order channel’s cutoff matches the warehouse picking waves, and that the requested delivery date on the order is calculated from that customer’s delivery days.

## 6. Blocks and inactive items {#blocks}

A credit block, a customer blocked for orders, a material flagged as inactive for distribution. When typing by hand, the employee knows to stop. In an automated channel you need to decide up front what happens.

**Check:** that blocks are defined in the system and not just “known,” and that someone owns orders that get stuck. The decision stays in SAP, not in the order channel.

## 7. Mark where the order came from {#source}

To measure the new channel, you need to know which orders came through it. You can use the purchase order type field in the order header, or a dedicated sales document type.

**Check:** that there is one fixed value for the channel and that it shows up in your reports. That way, after a month you can see how many orders came through the channel, how many got stuck and why.

## If you run SAP Business One {#b1}

Same checks, different terms: ship-to addresses are set on the business partner master data, sales units in unit of measure groups, customer item numbers in BP catalog numbers, and prices in price lists and special prices.

## How to start without stopping work {#start}

You don’t need to clean up all your master data before you start. Pick a small group of customers and items, run the seven checks on them, and start with them. Every order that gets stuck teaches you what else is missing.

The full process, including the matching checks before go-live, is described on [Connecting your systems](/en/integrations/). Matching what the customer writes to a SKU is explained on [Automatic SKU matching](/en/solutions/sku-matching/), and we wrote about the common errors along the way in [SKU errors in WhatsApp orders](/en/guides/whatsapp-order-sku-errors/).

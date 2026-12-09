---
type: article
ref: guides/whatsapp-order-sku-errors
title: SKU errors in WhatsApp orders: 5 root causes and how to prevent them | OrdexAI
description: Why WhatsApp orders arrive with the wrong SKU: nicknames, units, variants, replaced items and handwriting. And how to stop the errors before shipping.
nav_title: SKU errors in WhatsApp orders: 5 root causes and how to prevent them
summary: Nicknames, units, variants, replaced products and handwriting, and what to do about each.
kicker: Article: SKUs
h1: SKU errors in WhatsApp orders: 5 root causes and how to prevent them
lead: Most shipping errors aren’t born in the warehouse. They’re born the moment someone translates a WhatsApp message into a line in the system. These are the five most common causes, and what you can do about each one.
published: 2026-12-09
updated: 2026-12-09
whatsapp_text: Hi, I read your article on SKU errors and would like some advice
solution: /en/solutions/sku-matching/
related:
  - /en/guides/sap-master-data-whatsapp-orders/
  - /en/guides/stop-typing-whatsapp-orders/
---

## Where the error starts {#where}

Customers don’t think in SKUs. They think about what’s on their shelf and what ran out. Their message makes perfect sense to them, but to turn it into an order someone has to decide which catalog item each line belongs to. The faster that decision is made, at the end of the day and between calls, the more likely it is to be wrong.

## 1. Private nicknames {#aliases}

“The yellow sliced one,” “the big silver one,” “same as the hotel’s.” Every customer has their own language, and whoever knows them translates it without thinking. The trouble starts when the usual order taker is on vacation.

**What to do:** Record nicknames per customer, not as knowledge in one employee’s head. Most ERP systems have a place for this: a customer item number, or a per-customer alias table. (Why manual typing never ends, and the options for stopping it, are covered in our [guide to stop typing WhatsApp orders](/en/guides/stop-typing-whatsapp-orders/).)

## 2. Units and pack sizes {#units}

Is “2 bleach” two units or two cases? This is probably the most expensive error, because it multiplies or shrinks the order by 4, 12 or 100.

**What to do:** Define the selling unit and conversion factors for every item (each, sleeve, case, pallet), and don’t guess when the unit is missing: ask.

## 3. Variants of the same product {#variants}

Size, color, fat content, scent, thickness. One product name can split into ten SKUs, and the customer only writes the name.

**What to do:** When a message fits more than one item, show the customer the options and let them choose. A one-second choice saves a return.

## 4. Replaced or discontinued products {#replaced}

The customer orders what they ordered six months ago, but the product was replaced by another vendor or a new pack size. The order taker picks something “similar,” and the customer finds out at unloading.

**What to do:** Mark inactive items in the catalog along with the item that replaces them, and show the customer the replacement before the order is closed.

## 5. Voice notes and handwriting {#voice-photo}

A voice note from the car, or a photo of a list on a notebook page. Here the error happens at the reading stage, before any catalog matching.

**What to do:** Don’t give up on these channels, because your customers won’t. (Why customers don’t move to a B2B ordering portal or app even when you have one is covered on [When customers won’t use your B2B portal or app](/en/solutions/b2b-portal-adoption/).) But every order like this should end with a written summary the customer confirms.

## The rule that ties them together {#rule}

> Don’t guess. When in doubt, ask the customer, and at the end of every order the customer confirms a written summary.

These two steps hand the decision to the person who actually knows what they wanted, and leave a record. When the order reaches your system, it is no longer “what we understood from the message” but what the customer confirmed.

## How to measure whether it works {#measure}

- **Returns and credits for wrong items.** How many credit memos a month were opened because of a wrong SKU or unit.
- **Entry time.** How many minutes pass from the message until the order exists in the system.
- **Follow-up questions.** How often you went back to a customer to ask what they meant after the order was already entered.

To see what this looks like when matching is automatic, with a question to the customer instead of a guess, there is a full example on [Automatic SKU matching](/en/solutions/sku-matching/). In a company that works with several distributors or reps, this rule matters even more: see [Order automation for distributors and importers](/en/solutions/importers-distributors/). And if you run SAP, we put together the [master data to check before connecting an order channel](/en/guides/sap-master-data-whatsapp-orders/).

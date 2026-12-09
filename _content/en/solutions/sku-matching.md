---
type: solution
kind: capability
ref: solutions/sku-matching
title: Automatic SKU matching for WhatsApp orders: text, voice and photo | OrdexAI
description: Customers write in shorthand, send voice notes or snap a list. OrdexAI matches every line to a SKU in your catalog, and asks instead of guessing.
nav_title: Automatic SKU matching
summary: Every line in an order, by text, voice note or photo, is matched to a SKU in your catalog. When in doubt, the customer is asked.
kicker: Capability: SKU matching
h1: Automatic SKU matching for WhatsApp orders: text, voice and photo
lead: The customer writes “cs” instead of case, calls a product by their own nickname, or snaps a handwritten list. OrdexAI matches every line to a SKU in your catalog, and when it isn’t sure, it asks the customer instead of guessing.
service_type: Automatic matching of WhatsApp order items to catalog SKUs
audience: Distributors, importers and wholesale suppliers
updated: 2026-12-09
whatsapp_text: Hi, I read about automatic SKU matching and would like to see it on our catalog
cta: Try it on your catalog
complement: /en/solutions/importers-distributors/
contact_title: Want to see it on your catalog?
contact_text: Send us a few real orders on WhatsApp, and we’ll show you how each line lands on a SKU.
---

## Why manual matching takes so long {#problem}

A WhatsApp order is written in the customer’s language, not your catalog’s. Whoever types it in has to translate every line:

- **Nicknames and shorthand.** “The big silver tray,” “cs,” “t-shirt bags.” Every customer has their own way of saying it.
- **Variants.** The same product in several sizes, colors and pack sizes, each with its own SKU.
- **Units.** “2 cups” could mean two units, two sleeves or two cases.
- **Voice notes and photos.** A voice note recorded while driving, or a photo of a handwritten list, has to be deciphered first.

And every SKU error costs you later: a wrong delivery, a return, a credit memo and an unhappy customer.

## Example: a café ordering from a disposables and packaging supplier {#example}

```example
customer: Avenue Café
time: 7:48 AM
in: Hi, for tomorrow I need 2 cs 8oz cups with lids, 5 pk large t-shirt bags and 3 of the big silver tray
ask: Lids for 8 oz cups: how many cases? | 2 cases | 1 case
answer: 2 cases
line: 2 cs 8oz cups | Paper cup 8 oz white, case of 1,000 | HP-0810 | 2 cases
line: with lids | Lid for 8 oz cup, case of 1,000 | HP-0815 | 2 cases | Confirmed with a tap
line: 5 pk large t-shirt bags | T-shirt bag 1/6 BBL, pack of 100 | HP-2260 | 5 packs
line: 3 of the big silver tray | Aluminum tray no. 3, sleeve of 100 | HP-3103 | 3 sleeves | Nickname saved for this customer
result: The customer got a four-line summary and confirmed it. The order is ready to process, with a SKU on every line.
note: Customer names, products and SKUs in this example are fictitious.
```

## How it works {#how}

1. **Reading the message.** Text is read as is, voice notes are transcribed and photos of lists are deciphered. An order spread across several messages is joined into one.
2. **Splitting it into lines.** For each line: which product, how many, and in what unit.
3. **Matching to your catalog.** Each line is matched to a SKU from the catalog you set up, including nicknames the customer has used before.
4. **Customer confirmation.** When in doubt, the customer gets quick-reply buttons. At the end they get a summary, and only a confirmed order moves on.

## What we need from you {#requirements}

- A catalog with a SKU, product name and selling unit for every item, from your ERP or an Excel file.
- If you have a list of common nicknames or customer item numbers, it shortens the learning period. Not required.

## When something doesn’t fit {#exceptions}

- **An item that isn’t in the catalog.** OrdexAI never invents a SKU. The line is flagged, the customer is asked what they meant, and if there is still no match, the line stays open for your team.
- **Two similar products.** When there is more than one reasonable match, the customer picks with a button. The options shown come only from your catalog.
- **An unclear quantity or unit.** “2 cups” never turns into two cases without a question.
- **A question instead of an order.** When a customer asks about stock, price or delivery dates, they never get a made-up answer. Prices are always set in your system.

## Frequently asked questions {#faq}

### How does it learn each customer’s nicknames?

When a customer uses a nickname and confirms the match, the nickname is saved for that customer. Next time they write “the big silver tray,” the match is already known.

### What happens when the catalog has products with almost identical names?

It doesn’t choose between them on its own. It shows the customer the relevant options as quick-reply buttons, and the customer’s answer decides.

### The customer sends a long voice note or several messages in a row. Does that work?

Yes. The messages are joined into one order, and the voice note is transcribed and split into lines like regular text. The customer gets a single summary to confirm.

### What happens when we add a new product to the catalog?

Matching runs against the catalog you set up, so a product added to it can appear in the next orders. If the catalog comes from your ERP, the ERP stays the source.

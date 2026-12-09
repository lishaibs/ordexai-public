---
type: solution
kind: audience
ref: solutions/importers-distributors
title: WhatsApp order automation for distributors and importers | OrdexAI
description: Importer working with distributors or sales reps? Customers order on one WhatsApp number, each order goes to the right rep, and the customer confirms it.
nav_title: Order automation for distributors and importers
summary: One central WhatsApp number for all your customers. Every order is routed to the right rep and confirmed by the customer.
kicker: For distributors and importers
h1: Order automation for distributors and importers: one WhatsApp number for every customer
lead: Customers send orders to one central WhatsApp number for your company. OrdexAI identifies the customer, routes the order to the distributor or rep who handles that account, and the customer confirms it before it moves on.
audience: Importers, suppliers and distribution companies that work with distributors or sales reps
service_type: WhatsApp order intake with routing to distributors and reps
updated: 2026-12-09
whatsapp_text: Hi, I read about your solution for distributors and importers and would like to hear more
complement: /en/solutions/sku-matching/
authority_title: Built by someone who knows distribution from the inside
authority: OrdexAI was built by Lishai Ben Shoshan, who comes from logistics, distribution and SAP systems at large companies. If you are building or reworking the order process with your distributors, you can book a short consultation on WhatsApp.
authority_whatsapp: Hi, I’d like a consultation about our order process with our distributors
---

## When every rep takes orders on their own phone {#problem}

In most distribution companies, orders don’t arrive in one place. Each customer texts the rep or distributor they know, on that person’s own phone, and someone has to copy everything over and type it in.

- Orders are scattered across dozens of WhatsApp chats, and when a rep is on vacation or out on the road, an order can simply slip through.
- The customer writes “2 large bleach” without saying whether that means units or cases.
- The office retypes orders that were already written once, and in the morning the warehouse waits for a list that isn’t finished yet.

## Example: a cleaning and janitorial supplies importer {#example}

```example
customer: Greenway Daycare
time: 8:12 AM
in: Morning! Please send us this week 4 cases of lemon floor cleaner, 2 large bleach and 10 packs of 33 gallon trash bags. Thanks, Megan
ask: Bleach 1 gal: 2 units or 2 cases? | 2 units | 2 cases (12 units)
answer: 2 cases (12 units)
line: 4 cases of lemon floor cleaner | Lemon floor cleaner 1 gal, case of 4 | NK-1042 | 4 cases
line: 2 large bleach | Bleach 1 gal, case of 6 | NK-2210 | 2 cases | Confirmed with a tap
line: 10 packs of 33 gallon trash bags | Trash bag 33 gal, pack of 20 | NK-3305 | 10 packs
result: The customer confirmed the summary. The order was routed to the rep who handles Greenway Daycare and added to today’s order list.
note: Customer names, products and SKUs in this example are fictitious.
```

## How it works {#how}

1. **The customer orders on the central number.** By text, voice note or photo, as usual. No app and no password.
2. **OrdexAI identifies the customer and routes the order.** Each line is matched to a SKU in your catalog, and the order is assigned to the rep or distributor who handles that customer.
3. **The customer confirms.** When something is unclear, they get quick-reply buttons, then a summary to confirm.
4. **One list to fulfill.** At the cutoff time you set, a consolidated order list is emailed to you for the warehouse.

> **Each rep sees only their own customers.** One customer’s orders are never visible to other reps or distributors in the same company.

## What we need from you {#requirements}

- A product catalog with SKUs and selling units, from your ERP or an Excel file.
- A customer list, with the distributor or rep who handles each customer.
- Your daily cutoff time and delivery days.
- One contact person on your side who knows the catalog and the customers.

## Frequently asked questions {#faq}

### Do customers have to save a new WhatsApp number?

Yes, one company number instead of your reps’ personal numbers. For the customer it is still regular WhatsApp: they text, record or snap a photo just like today.

### Does this work for a company with field sales reps?

Yes. To OrdexAI a sales rep and a distributor are the same thing: the person responsible for a group of customers. Each order is assigned to the person responsible for that customer.

### When is the order list sent?

At the cutoff time you set, for example 2:00 PM for next-day delivery. Orders confirmed by customers before then go into the list.

### We have no ERP, or more than one system. Does it still fit?

Yes. Without a system you can work from the daily list, a PDF picking list and an Excel or CSV file. If you run several systems, we’ll look on the intro call at the right way to connect each one.

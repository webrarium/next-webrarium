---
slug: "shopify-migration-without-losing-seo"
title: "Migrating to Shopify without losing SEO: a step-by-step checklist"
metaTitle: "Shopify migration without losing SEO: a checklist | Webrarium"
description: "Move your store from WooCommerce, OpenCart or Horoshop to Shopify without losing rankings: URL map, 301 redirects, metadata, data and post-launch checks."
coverTitle: "Migrating to Shopify without losing SEO"
category: ecommerce
date: 2026-11-28
keywords: ["shopify migration", "migrate website to shopify", "woocommerce to shopify migration", "shopify seo", "shopify 301 redirects", "online store migration", "shopify store"]
related: ["shopify-chy-woocommerce", "shopify-nova-poshta-monobank-avtomatyzatsiia", "dyzain-internet-mahazynu-konversiia"]
faq:
  - q: "Will rankings drop after moving to Shopify?"
    a: "Fluctuations in the first weeks are normal while Google recrawls the site. A sustained drop almost always means missed redirects, lost metadata or deleted content. With a proper URL map and 301 redirects, traffic usually returns to its previous level."
  - q: "Can we keep our old URLs on Shopify?"
    a: "Partly. Shopify has fixed prefixes: /products/, /collections/, /pages/, /blogs/. You can keep the end of the address (the handle) the same, but the prefix will change, so 301 redirects for the old addresses are mandatory."
  - q: "What about reviews and order history?"
    a: "Reviews are moved through review apps that import CSV. Customers and order history can be moved by import or specialised migration services. It's important to keep them so customers can log in and see their purchases."
  - q: "How long does a Shopify migration take?"
    a: "For a store with a few hundred products, a few weeks: audit and URL map, theme, data migration, integrations, testing and launch. Most of the time goes not into the technical transfer but into checking the catalog and redirects."
  - q: "When is the best time to launch the new store?"
    a: "During your quietest sales period, early in the week, when the team is around and can react quickly. Don't launch right before sales or holidays."
---

Moving a store to Shopify isn't just a new theme and a convenient admin. It replaces every page address, and that's where SEO traffic built up over years most often gets lost. Below is the checklist we use to move stores from WooCommerce and other platforms to Shopify.

## Why SEO traffic drops during a migration

Google rankings are tied to specific URLs. When addresses change without redirects, Google sees hundreds of 404 pages in place of products that used to rank. Typical reasons for a drop:

- **No 301 redirects** from old addresses to new ones.
- **Lost metadata**  
  Titles and descriptions replaced by auto-generated ones.
- **Deleted content**  
  Category descriptions, blog articles, page copy.
- **A changed structure**  
  Categories merged or split, and internal links lead nowhere.
- **A slow new theme** weighed down by apps.

## Step 1. Audit and URL map before any work starts

1. Export **every URL of the old site** from the sitemap, a crawler (Screaming Frog or similar) and Google Search Console.
2. Collect **pages with traffic and backlinks**: Search Console (clicks over a year), analytics, external links. These are the pages you can't afford to lose.
3. Build a **mapping table**: old URL → new Shopify URL. Every page with traffic needs a pair.

This table is the core document of the migration. Without it, nothing else makes sense.

## Step 2. URL structure on Shopify

Shopify uses fixed prefixes:

| Type | Format on Shopify |
|---|---|
| Product | /products/product-name |
| Category | /collections/collection-name |
| Page | /pages/name |
| Article | /blogs/blog-name/article-name |

Keep handles as close to the old ones as possible; that makes redirects and analytics easier. Plan categories as collections with the same hierarchy as before or a well-thought-out new one, but with a redirect for every old category.

## Step 3. 301 redirects on Shopify

- Redirects are imported into Shopify with a **CSV file** (Navigation → URL Redirects) or through the API for large volumes.
- **Each old URL goes to the closest new page by content**, not to the home page. Google treats redirecting everything to the home page as a soft 404.
- **Deleted products** go to their category or a similar product.
- **Old parameters and filters** (for example ?page=2, ?filter=): check which of them had traffic and redirect only those.
- **No chains**  
  Old URL straight to the final one, not through intermediate addresses.

## Step 4. Metadata and content

- Move **titles and descriptions** for products, categories and pages. Shopify has SEO fields for them.
- Move **category descriptions**. They're often forgotten, yet they held the rankings for broad queries.
- Move **image alt texts** and, where possible, file names.
- Move the **blog**, keeping texts and dates.
- Add product **structured data** (Product, Offer, rating) if the theme doesn't do it correctly.

## Step 5. Data migration

- **Products and variants**  
  Names, descriptions, prices, SKUs, stock, weight (weight matters for calculating shipping and creating shipments).
- **Customers**, so they can regain access and see their history.
- **Orders**, for reporting and customer history.
- **Reviews**, imported into a review app.
- **Multiple languages**  
  If the store is bilingual, check that translations and hreflang carried over.

## Step 6. Testing before launch

- Go through the **full purchase path**: search, cart, payment, customer email, shipment creation.
- Check a **sample of old URLs** from the table: each should return a 301 to the right page.
- Check the **speed** of key templates: home, category, product.
- Make sure the **store is open for indexing** (no password, no robots.txt blocks).

## Step 7. Launch and monitoring

- Switch the domain during a **low-sales period**, early in the week.
- Submit the **new sitemap** in Search Console.
- For the first 2–4 weeks, check Search Console daily: **404 errors, indexing, impressions and clicks** for key pages.
- Add redirects immediately for any new 404s from old addresses.

## The mistakes we see most often

1. Redirecting all old addresses to the home page.
2. Forgotten category descriptions and blog articles.
3. Launching with the theme's default titles.
4. Launching the store behind a password, so Google sees a closed site for a week.
5. Installing 20 apps, so the new theme is slower than the old site.

## In short

Stores lose SEO in a Shopify migration not because of the platform but because of skipped steps. A URL map, a 301 redirect for every page with traffic, migrated metadata and content, pre-launch testing and daily monitoring in the first month, and rankings come back while the store gets a more stable platform and faster pages.

We move your store with redirects and SEO intact: [Shopify migration](/en/services/shopify-migration).

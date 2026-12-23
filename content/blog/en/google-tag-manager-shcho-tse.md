---
slug: "what-is-google-tag-manager"
title: "What is Google Tag Manager and how to set it up"
metaTitle: "What Is Google Tag Manager and How to Set It Up | Webrarium"
description: "What Google Tag Manager (GTM) is in plain words, how it differs from GA4, how to install it and set up tracking for leads, calls and purchases."
coverTitle: "Google Tag Manager in plain words"
category: ads
date: 2026-12-23
keywords: ["google tag manager", "what is google tag manager", "gtm vs ga4", "google tag", "how to set up google tag manager", "conversion tracking"]
related: ["vidstezhennia-zaiavok-ga4", "google-ads-dlia-osvitnikh-prohram", "kalkuliator-vartosti-saitu"]
faq:
  - q: "What is Google Tag Manager in simple terms?"
    a: "A free Google tool for adding and configuring analytics and ad codes (GA4, Google Ads, Meta Pixel, Hotjar) on a site without changing the site's code. You install the GTM container once and manage every tag from its interface."
  - q: "How is GTM different from GA4?"
    a: "GA4 collects and shows statistics. GTM shows nothing; it delivers codes to the site and decides when they fire. GA4 is usually installed through GTM."
  - q: "Is Google Tag Manager free?"
    a: "Yes, for ordinary websites. A paid version exists only within Google Marketing Platform for large companies."
  - q: "Does GTM slow down a site?"
    a: "The container itself is light; the tags it runs are what slow pages down, so remove unused scripts and load heavy widgets after the page."
---

Google Tag Manager (GTM) is **a free control panel for every analytics and ad code on your site**. Instead of asking a developer to add each new pixel, you install the GTM container once and then add GA4, Google Ads, Meta Pixel, Hotjar and tracking events from its interface. We set it up on nearly every site we build.

## How it works

GTM has three concepts. A **tag** is code to run, such as the GA4 base tag or a Google Ads conversion. A **trigger** is when it runs: on every page, after a form submit, on a phone-number click. A **variable** is data the tag passes along, such as order value or form name. You combine them like building blocks, test everything in Preview mode before publishing, and every container version is saved so mistakes are easy to roll back.

## GTM vs GA4 vs Google Tag

GA4 is the analytics system where you see visitors, sources and conversions. Google Tag (gtag.js) is the base code GA4 and Google Ads can use directly. GTM is the manager that installs and configures that code and everything else without touching the site.

## Why businesses need it

Mainly for **lead and sales tracking**: without it, ads optimise for clicks instead of customers and you can't tell which channel pays off. It also gives marketers **independence from developers** and keeps every script **in one place** with a change history.

## Installing GTM

Create an account and a Web container at tagmanager.google.com. GTM gives you two snippets: one as high as possible in the head, one right after the opening body tag. WordPress usually uses a plugin or the theme, Webflow and Shopify have code fields, and Next.js loads the container in the root layout. Then check Preview mode to see which tags fire on each page.

## What to set up first

For a service site: the GA4 base tag, an event for each form, clicks on phone, email and messengers, and those events passed as conversions to Google Ads and Meta. For a store, add ecommerce events from product view to purchase with value. Configure Consent Mode and exclude internal traffic. Our guide to [tracking leads in GA4](/en/blog/ga4-lead-tracking) covers events step by step.

## Common mistakes

GA4 installed twice (directly and via GTM), double-counting every visit; form events firing on button click instead of successful submit; publishing without testing; and years of leftover tags from old contractors.

If you'd rather not do it yourself, we'll [set up GA4, GTM and conversion tracking](/en/services/ga4-conversion-tracking) before your ads go live.

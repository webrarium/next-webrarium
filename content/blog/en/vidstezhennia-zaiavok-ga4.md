---
slug: "ga4-lead-tracking"
title: "How to set up lead tracking in GA4: forms, calls, messengers"
metaTitle: "Lead tracking in GA4: forms, calls, Telegram | Webrarium"
description: "Set up GA4 lead tracking for a services website: key events for forms, calls, Telegram and WhatsApp, sending conversions to Google Ads, avoiding duplicates."
coverTitle: "Lead tracking in GA4"
category: ads
date: 2026-11-28
keywords: ["ga4 setup", "ga4 lead tracking", "lead tracking", "ga4 key events", "ga4 conversions", "google tag manager form tracking", "google ads conversion tracking"]
related: ["google-ads-dlia-osvitnikh-prohram", "skilky-koshtuie-sait-dlia-biznesu", "ux-audyt-saitu"]
faq:
  - q: "How are key events in GA4 different from conversions?"
    a: "GA4 renamed \"conversions\" to \"key events\": events you've marked as important to the business. \"Conversions\" now refers to what's imported into Google Ads to optimise advertising."
  - q: "How do we track a lead if there's no \"Thank you\" page after the form?"
    a: "With an event the site sends after a successful submission (a dataLayer.push with the event name) and a Google Tag Manager trigger on that event. Tracking clicks on the \"Send\" button won't do, because it also counts failed submissions."
  - q: "Should clicks on the phone number and Telegram count as leads?"
    a: "Yes, but as separate key events with a lower value than a form submission: a click shows intent, not a guaranteed contact. For more accurate call tracking, use a call-tracking service."
  - q: "Why do GA4 and the CRM show different numbers of leads?"
    a: "The usual reasons: ad blockers and declined cookies (GA4 doesn't see everyone), duplicate events, test leads, and leads from other channels in the CRM. A small gap is normal; a big one is a signal to check the setup."
  - q: "How do we pass leads from GA4 to Google Ads?"
    a: "Link your GA4 and Google Ads accounts, mark the relevant key events and import them as conversions in Google Ads. The alternative is a separate Google Ads conversion tag through Tag Manager. Just don't use both methods for the same action, or conversions will be counted twice."
---

A website without lead tracking is like a shop without a till: there are sales, but you don't know where they come from. For advertising it's critical: Google Ads optimises bids for the conversions you send it. Below is how we set up lead tracking in GA4 on services websites.

## What counts as a lead

List every way a customer can contact you:

| Action | GA4 event | Value |
|---|---|---|
| Lead form submission | generate_lead | high |
| Phone click | click_phone | medium |
| Telegram / WhatsApp / Viber click | click_messenger | medium |
| Email click | click_email | low |
| Calendar booking (Cal.com, Calendly) | book_meeting | high |
| Price list or presentation download | file_download | low |

Event names can be your own, but use the recommended `generate_lead` for forms, because GA4 and Google Ads understand it better.

## Step 1. Google Tag Manager instead of code on the site

Install GA4 through Google Tag Manager so new events can be added without a developer. Only the GTM container should be on the site.

## Step 2. Form tracking: successful submissions only

The most common mistake is counting clicks on the "Send" button. That lets empty forms and validation errors into the statistics.

The right way:

- **If there's a "Thank you" page**, fire the event on that page view.
- **If the form doesn't reload the page**, the site does `dataLayer.push({ event: "generate_lead", form: "contact" })` after a successful submission, and GTM has a trigger on that event.

Add a form parameter (contact, footer, popup) so you can see which form performs better.

## Step 3. Phone, messengers, email

In GTM, create a "Link click" trigger with a condition:

- the link starts with `tel:` → click_phone;
- the link contains `t.me`, `wa.me` or `viber:` → click_messenger with a channel parameter;
- the link starts with `mailto:` → click_email.

## Step 4. Key events in GA4

In GA4 → Admin → Events, mark generate_lead, book_meeting, click_phone and click_messenger as key events. Give them different values so reports and ads can tell "filled in a form" from "clicked the phone number".

## Step 5. Passing data to Google Ads

- Link GA4 and Google Ads.
- Import the key events as conversions.
- Keep one or two of the most valuable (form, meeting booking) as **primary** for bid optimisation and the rest as **secondary**, so they don't distort learning.
- Turn on **enhanced conversions**: they improve accuracy when some users block cookies.

## Step 6. Check that nothing is duplicated

- Use GTM **Preview mode**: submit a test form and make sure the event fired exactly once.
- Check **DebugView** in GA4: the event arrives with the right parameters.
- After a day or two, compare the event count with the CRM or inbox.

## Step 7. A report people actually use

Build one simple report (in GA4 or Looker Studio): leads by channel and campaign, cost per lead, site conversion rate. Not twenty charts, but an answer to "which ads bring leads and how much do they cost".

## The mistakes we see most often

1. Tracking the button click rather than a successful submission.
2. GA4 installed both in code and through GTM, so everything is counted twice.
3. Importing both the GA4 event and a separate tag for the same action into Google Ads.
4. All events marked as equally valuable, so ads optimise for email clicks.
5. Nobody checked that the form sends the event on mobile.

## In short

Lead tracking in GA4 means listing every way to get in touch, firing events only on successful actions, key events with different values, careful handoff to Google Ads and regular reconciliation with the CRM. A one-time setup of a few hours pays for itself with the first ad optimisation.

If you'd rather not deal with tags yourself, we'll [set up GA4 lead tracking](/en/services/ga4-conversion-tracking) for you.

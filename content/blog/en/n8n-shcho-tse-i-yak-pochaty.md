---
title: "n8n: what it is, what it costs and how to get started"
metaTitle: "n8n Guide: What It Is, Pricing, Install and First Workflow | Webrarium"
description: "A practical n8n guide: how it works, Community Edition vs n8n Cloud, installing with Docker, building a first workflow, connecting any API with HTTP Request and adding an AI agent."
coverTitle: "n8n: what it is and how to start"
category: automation
date: 2026-12-07
keywords: ["n8n", "what is n8n", "n8n guide", "n8n free", "n8n self hosted", "n8n docker", "n8n pricing", "n8n ai agent", "n8n telegram"]
related: ["make-zapier-n8n-shcho-obraty", "avtomatyzatsiia-biznes-protsesiv-za-dopomohoiu-shi", "shopify-nova-poshta-monobank-avtomatyzatsiia"]
tools: ["n8n", "telegram", "googlesheets", "novaposhta", "claude"]
faq:
  - q: "Is n8n free?"
    a: "Yes, if you host it yourself. The Community Edition is free with no limit on workflows or executions; you only pay for the server. n8n Cloud is paid, and its plans are priced by the number of workflow executions per month."
  - q: "How is n8n different from Make and Zapier?"
    a: "Mainly pricing and freedom. n8n counts a whole workflow run rather than each step, it can run on your own server, and you can write JavaScript or Python anywhere in a workflow. The learning curve is steeper than Zapier's."
  - q: "Can I connect services that have no n8n node?"
    a: "Yes, as long as they have an API. The HTTP Request node calls any API: you build the request from the service's documentation and process the response further in the workflow."
  - q: "Can I build a Telegram bot in n8n?"
    a: "Yes. The Telegram Trigger node receives messages, the workflow decides what to answer and the Telegram node sends the reply. A self-hosted n8n needs an HTTPS address, because Telegram only delivers updates to a secure webhook."
  - q: "Can an agency use n8n for clients?"
    a: "The Community Edition is distributed under the Sustainable Use License: you can use it for your company's internal processes and build workflows for clients, but you can't resell n8n itself as a service. If you're unsure about your model, check the license text or ask n8n."
  - q: "How big a server does n8n need?"
    a: "For a small company with a dozen workflows, the simplest VPS with 1–2 GB of RAM is usually enough. With many workflows or large files you'll need more, and it's better to move the database from SQLite to PostgreSQL."
---

**n8n** is an automation tool where workflows are built from blocks on a canvas: "a lead comes in → add it to a sheet → ping the manager in Telegram". It differs from Make and Zapier in three ways: you can **self-host it for free**, cloud pricing counts **workflow runs rather than each step**, and you can drop **your own code** anywhere in the flow.

At Webrarium we build integrations for online stores, CRMs and AI agents on n8n. Below is what's worth knowing before you start, without the marketing promises and with the spots where we once tripped ourselves.

## What is n8n: how a workflow is built

A scenario in n8n is called a **workflow**, and each block in it is a **node**. Every workflow starts with a trigger and then passes data from node to node.

- **Triggers** start the workflow: a schedule (Schedule Trigger), a webhook from your site (Webhook), a new Telegram message or a new Shopify order.
- **Action nodes** do something with the data: add a row to Google Sheets, create a CRM deal, send an email.
- **Logic nodes** steer the route: IF and Switch branch the flow, Merge joins branches, Loop Over Items processes lists in batches.
- **Code** lets you write a piece of JavaScript or Python when ready-made nodes aren't enough.

Data travels between nodes as a list of items in JSON. That sounds technical, but in practice it means one thing: **every node sees everything that came from earlier ones**, and you can drag the field you need into the next step with the mouse.

## n8n free or n8n Cloud: which to choose

There are two paths, and the choice affects both the price and how much upkeep you take on.

| | Community Edition (self-hosted) | n8n Cloud |
|---|---|---|
| Price | free, you pay for the server | subscription, from €20 a month billed annually |
| Execution limit | none | depends on the plan (Starter: 2,500 executions a month) |
| Updates and backups | you | n8n |
| Where data lives | your server | n8n's cloud |
| Team features (SSO, environments, Git) | some only on paid plans | depends on the plan |

Prices as of December 2026; current plans are always on [n8n's pricing page](https://n8n.io/pricing). The key point: **in the cloud you pay for runs, not steps**. A 40-node workflow costs the same as a two-node one.

Our advice is simple. Want to try it in an evening? Take the n8n Cloud trial. Workflows handle customers' personal data or run thousands of times a day? Put **self-hosted n8n** on your own server.

## How to install n8n: Docker in 10 minutes

The easiest way to run n8n locally or on a server is **Docker**. Two commands:

```bash
docker volume create n8n_data

docker run -it --rm --name n8n -p 5678:5678 \
  -v n8n_data:/home/node/.n8n \
  docker.n8n.io/n8nio/n8n
```

Then open `http://localhost:5678`, create the owner account and the editor is ready. The `n8n_data` volume keeps workflows and credentials across restarts, so don't skip the first command.

For a production server that's not enough. Here's what we always add:

1. **A domain and HTTPS** through a reverse proxy (Caddy or Nginx). Without HTTPS, webhooks from Telegram and most services won't work.
2. The **WEBHOOK_URL** variable with your domain, otherwise n8n hands services its internal address.
3. **PostgreSQL** instead of the built-in SQLite once workflows and runs pile up.
4. **Backups** of the database and the encryption key. Without the key, saved credentials (service passwords and tokens) can't be decrypted even from a backup. We learned that one first-hand and don't recommend repeating it.

## Your first n8n workflow: website lead to a sheet and Telegram

A classic task to start with: website form → row in Google Sheets → message to the manager.

1. Add a **Webhook** node and copy its test URL. Set up the form on your site to POST its data to that URL.
2. Add a **Google Sheets** node with the "Append Row" action and map the sheet columns to the lead fields: name, phone, source.
3. Add a **Telegram** node with "Send Message". Build the text from the lead fields, for example: `New lead: {{ $json.name }}, {{ $json.phone }}`.
4. Send a test lead, check everything arrived and **activate** the workflow. Test and production webhook URLs differ: after activation your site must use the production one.

This takes about twenty minutes and removes manual lead copying for good. From there it's easy to add a CRM deal, an auto-reply to the customer or AI classification of the request.

## Connecting any API with HTTP Request

Many services, especially local ones, have no ready-made n8n node. If they have an API, the **HTTP Request** node does the job.

Take Nova Poshta, Ukraine's largest carrier. Its API accepts POST requests at a single address, `https://api.novaposhta.ua/v2.0/json/`, and the request body says what to do. For example, getting a parcel's status by tracking number:

```json
{
  "apiKey": "your_api_key",
  "modelName": "TrackingDocument",
  "calledMethod": "getStatusDocuments",
  "methodProperties": {
    "Documents": [{ "DocumentNumber": "{{ $json.ttn }}" }]
  }
}
```

Keep the API key in **Credentials** rather than in the request body, so it doesn't end up in screenshots or workflow exports. The JSON response gives you the status, which you can use, for example, to answer "Where's my parcel?" in a Telegram bot.

We connect Shopify with shipping and payments the same way. More on that setup in our article on [Shopify, Nova Poshta and Monobank automation](/en/blog/shopify-nova-poshta-monobank-avtomatyzatsiia).

## n8n AI agent: adding AI to a workflow

The strongest side of modern n8n is its **AI nodes**. The **AI Agent** node works with three kinds of sub-nodes.

- **The model** (Chat Model) does the "thinking": Claude, ChatGPT, Gemini or another LLM.
- **Memory** lets the agent remember earlier messages in a conversation.
- **Tools** are actions the agent calls on its own when it decides it needs them: a Google Sheets lookup, an API request, another workflow.

A real example: an agent in Telegram receives a customer question, decides by itself whether to check the order status in Shopify or the parcel in the carrier's system, and answers in plain language. Tricky cases go to a manager with the full conversation context.

Two things to know up front. **AI usage** is billed separately by the model provider, so estimate it before launch. And **an agent needs boundaries**: a clear system prompt, a limited set of tools and a rule for when to call a human. We covered the difference between a simple chatbot and an agent in [AI agent vs chatbot](/en/blog/ai-agent-vs-chatbot).

## Beginner mistakes in n8n that are easy to avoid

- **Without an Error Workflow** a workflow fails at night and you hear about it from a customer. Create a separate workflow with an **Error Trigger** node that messages you in Telegram, and assign it to every production workflow.
- **The test webhook URL** only works while the editor is open, so production needs the production URL after activation.
- **One giant workflow** with 80 nodes is impossible to maintain. Move repeated parts into separate workflows and call them with Execute Workflow.
- **API keys** shouldn't sit in request bodies; keep them in Credentials.
- **Self-hosted backups** are needed from day one: servers aren't forever, and a lost encryption key means re-entering every credential.

## When n8n isn't the best choice

n8n is flexible but not universal. If you need a couple of simple connections managed by a marketer without a technical background, **Zapier** is a faster start. If an integration is business-critical, handles hundreds of thousands of events and has to live for years, a **dedicated service in code** is sometimes better. A detailed comparison is in [Make vs Zapier vs n8n](/en/blog/make-zapier-n8n-shcho-obraty).

## The bottom line

n8n gives you what most no-code tools lack: **a free self-hosted option, per-run pricing and full freedom with code and AI**. The price is a steeper learning curve and responsibility for the server.

Start with the one process that eats the most manual work every day, build it in n8n and look at the result after a week. And if you'd rather have us build and maintain the workflows, see our [n8n automation service](/en/services/n8n-automation).

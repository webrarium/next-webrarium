---
slug: "chatbot-cost-calculator"
title: "Chatbot cost calculator: what AI costs per month and when a bot pays off"
metaTitle: "AI chatbot cost calculator: Claude, GPT, Gemini | Webrarium"
description: "Enter your monthly conversations and see the AI bill for Claude, GPT and Gemini at list prices, the manager hours saved and when the chatbot pays for itself."
coverTitle: "Chatbot cost calculator"
category: ai
service: "/services/chatbots-developing"
date: 2026-11-29
keywords: ["chatbot cost calculator", "how much does a chatbot cost calculator", "ai chatbot monthly cost", "chatbot price estimate", "chatbot roi calculator", "gpt api cost for a bot", "claude api cost"]
related: ["skilky-koshtuie-chat-bot", "claude-chatgpt-gemini-dlia-biznesu", "ai-agent-vs-chatbot"]
tools: ["claude", "chatgpt", "googlegemini", "telegram"]
faq:
  - q: "How accurate is this calculator?"
    a: "The model prices are exact: they are the official Anthropic, OpenAI and Google list prices as of the date shown under the calculator. The token count is an estimate for a typical support conversation. The real bill depends on how much your customers write and how large your knowledge base is, so expect a spread of about ±30%."
  - q: "What is a token and how many tokens are in one message?"
    a: "A token is a piece of a word that providers bill by. A short customer message in English takes about 40 tokens; Ukrainian takes noticeably more because Cyrillic is split into smaller pieces. That's why the calculator has a language switch."
  - q: "Why doesn't the cost grow in proportion to the number of messages?"
    a: "The model doesn't remember the conversation by itself. With every new reply the bot sends it the whole history so far, so the tenth message costs more than the first. That's why long conversations should be summarised or handed over to a human."
  - q: "Does the estimate include hosting and development?"
    a: "Hosting, no: for most bots it's $0–20 a month. Development can't be guessed by a calculator, because it depends on the number of scenarios and integrations. Enter the amount from your quote in the third block and it will show when the bot pays off."
  - q: "Which model should a chatbot use?"
    a: "For typical support (order status, stock, delivery, FAQ) light models are enough: they cost pennies and reply fast. Mid-tier models are for bots that consult and need to reason. Flagships are rarely needed: complex documents or long agent action chains."
---

We wrote an article on [how much a business chatbot costs](/en/blog/chatbot-cost) and broke the price down honestly. But the most common question after it is **"so how much would it be for us?"**. So we built a calculator: it works out the monthly AI bill at **official Claude, GPT and Gemini list prices**, shows how many manager hours the bot frees up, and how many months development takes to pay off.

> How to use it: enter how many conversations a month you get in Direct, Telegram or on your website, and how many messages a customer writes on average. You can leave the rest at the defaults — they're typical values from our projects.

<div data-widget="chatbot-calculator"></div>

## How the calculator works out the AI cost

Providers charge for **tokens**: separately for what the bot sends to the model (input) and for what the model replies (output). Output costs 4–6 times more. For every reply the bot sends the model three things:

1. **Instructions and the knowledge base**: who the bot is, how to answer, your prices, delivery and return terms. It's the same chunk in every request, so it pays to **cache** it. The repeated part costs 10–20 times less.
2. **The conversation history**  
   The model doesn't remember the conversation by itself, so with every reply it receives everything said before. That's why **the fifth message costs more than the first**, and the cost grows faster than the conversation length.
3. **The customer's new message.**

The formula for one conversation of *n* customer messages:

> **input tokens** = n × (instructions + knowledge base) + the growing history
> **output tokens** = n × reply length
> **cost** = input × input price + output × output price

Ukrainian costs more than English: the same text in Cyrillic splits into more tokens. The calculator accounts for this with a coefficient.

What the calculator deliberately leaves out: **cache writes** (the first request after a pause costs a bit more, which barely moves the total), batch processing with a 50% discount (it doesn't suit live chat) and hosting.

## What the numbers show

Look at the table with the defaults: 1,000 conversations of 4 messages each. On **light models** that's one or two dollars a month, on **flagships** tens of dollars. The gap between models is tens of times, while the quality difference for typical questions ("where's my order", "do you have size M") is barely noticeable.

That's why we usually build a **cascade**: a light model answers most questions and hands complex ones to a stronger model. For how to pick a model for the job, see our comparison of [Claude, ChatGPT and Gemini for business](/en/blog/claude-vs-chatgpt-vs-gemini-for-business).

The main takeaway: **the AI bill is almost never the biggest cost**. Development, CRM and store integrations and knowledge-base upkeep weigh much more. And the savings on manager time usually outweigh the model bill hundreds of times over.

## How to work out the payback

In the second block the calculator multiplies the number of requests the bot closes on its own by the time a manager spends on one such request and by the cost of their hour. The AI bill is subtracted from that.

A few tips to avoid fooling yourself:

- **Be careful with the share of requests the bot closes**  
  For an online store with typical questions 50–70% is realistic; for complex services, 20–40%.
- **Count the time per request** including searching the CRM or the delivery service account. It's usually 2–5 minutes, not 30 seconds.
- **The cost of an hour** is salary with taxes divided by working hours, not just the rate.

What the calculator doesn't count: replies at night and at weekends when no manager is around, and customers who didn't go to a competitor because they got an answer in 5 seconds.

## From the calculator to an exact price

The calculator gives you the exact AI bill and realistic savings. Development cost depends on **how many scenarios and integrations** you need: a bot that answers from a knowledge base and an agent that creates shipments and CRM deals itself are different projects. What makes up that price is covered in [how much a business chatbot costs](/en/blog/chatbot-cost).

## In short

Work out your numbers: if the monthly savings are measured in tens of hours, the bot will pay off quickly, and you can use the cheapest model that handles your questions. Want an exact development price for your processes? [Get in touch](/en/services/chatbots-developing): in 30 minutes we'll go through your requests, pick a model and give you a price along with a forecast of the monthly bill.

---
slug: "ai-assistant-knowledge-base"
title: "An AI assistant for your team: building a knowledge base that gives real answers"
metaTitle: "AI assistant and knowledge base for teams (RAG) | Webrarium"
description: "How to build an AI assistant that answers from your own policies and price lists: what RAG is, which documents to collect, and how to test its accuracy."
coverTitle: "An AI assistant that knows your policies"
category: ai
service: "/services/ai-team-assistant"
date: 2026-12-24
keywords: ["ai assistant for teams", "ai knowledge base", "what is rag", "internal ai assistant", "chatgpt on your own documents", "company knowledge base ai", "ai assistant for business"]
related: ["mcp-shcho-tse", "bezpeka-ai-ahentiv", "claude-chatgpt-gemini-dlia-biznesu", "avtomatyzatsiia-biznes-protsesiv-za-dopomohoiu-shi"]
tools: ["claude", "chatgpt", "googlegemini", "telegram", "googlesheets"]
faq:
  - q: "What is RAG in simple terms?"
    a: "It makes AI look at your documents before answering. The system finds a few passages that match the question, hands them to the model, and the model words its answer from them, with a link to the source."
  - q: "Do we need to train a model on our documents?"
    a: "Mostly no. Training is expensive and would have to be repeated after every price change. It's simpler to keep documents separately and supply the right passages at the moment of answering."
  - q: "How many documents do we need to start?"
    a: "Ten to twenty current ones are enough: policies, a price list, delivery terms and frequent answers. Twenty fresh documents beat a thousand files from an unknown year."
  - q: "Will the assistant make answers up?"
    a: "The risk remains, but three things reduce it noticeably: requiring answers from documents only, a source link in every answer, and permission to say \"I don't know, ask this person\"."
  - q: "Where does the team talk to the assistant?"
    a: "Wherever they already work: Telegram, Slack or an internal page. A separate app people have to open on purpose is usually forgotten within a week."
---

**An AI assistant for a team is a chat that answers internal questions from your own documents**: how to process a return, what discount a regular customer gets, who approves holidays. Its main value is that your most experienced colleague stops being interrupted twenty times a day.

Every company has that person. They know everything, answer fast and dream of a holiday without a phone. The assistant is a present for them first of all.

## Why plain ChatGPT doesn't know your company

The model was trained on publicly available text. Your price list isn't in there, and **that's a good thing**. Ask about your store's return policy and it will confidently describe the policy of some average store. It will sound convincing, which is the problem.

So the model needs access to your documents. There are three ways, starting with the simplest.

| Approach | When it fits | Limits |
|---|---|---|
| A Claude or ChatGPT project with files | up to a few dozen documents, a small team | files are updated by hand, everyone shares the same access |
| An assistant that searches a knowledge base (RAG) | many documents, several departments | needs setup and tidy files |
| A connection to live systems through MCP | answers depend on CRM or store data | permissions must be limited |

**Start with the first.** Seriously. Upload ten documents to a project, give it to the team for a week and see what they ask. Sometimes that's where it ends, and it's a good ending. We cover the third way in [What is MCP](/en/blog/what-is-mcp).

## What RAG is and how an AI knowledge base works

RAG stands for retrieval-augmented generation: answers written with the help of a search. This is what happens:

1. Documents are split into **small passages**.
2. An employee asks: "Do we accept returns without a receipt?"
3. The system looks for passages **close in meaning**, not just in wording, so it also finds "refunds without proof of purchase".
4. The model gets the question together with what was found and **answers from those passages**, linking to the document.

It's like an exam where you may use your notes. The grade now depends on the notes, and you wrote them.

## Which documents to put in the knowledge base

Don't collect everything. Start with the questions people really ask. Scroll through a month of your work chat and write down **thirty real questions**. Then find the document that answers each one. For some there won't be any, and that's your first useful discovery.

This set is usually enough:

- the price list and discount rules;
- payment, delivery and return terms;
- step-by-step procedures: placing an order, handling a complaint;
- answers to customers' frequent questions;
- everyday HR matters: holidays, sick leave, who is responsible for what.

## How to prepare documents so AI doesn't get confused

- **One truth**  
  If the folder holds "Prices", "Prices new" and "Prices new 2 final", the assistant will honestly quote any of them. Keep one and archive the rest.
- **A date and an owner**  
  Put them at the top of every document, so it's clear what is out of date and whom to ask.
- **One topic under one heading**  
  Documents get cut into passages, and a heading like "Returns" helps find the right one.
- **Full sentences instead of hints**  
  "Same as last time but without Oliver" makes sense only to Oliver.
- **Tables with labels**  
  A column called "P2" says nothing to a model or to a new manager.

A side effect: even if you never launch the assistant, the tidy documents stay.

## Access rights: who can ask what

The assistant shouldn't tell an intern about salaries. The most common mistake is to build **one base for everyone** and ask the model "not to show secrets". A request is not a lock.

The right way is to filter documents **before** they reach the model. It can't repeat what it never received. The simplest version is two separate bases, one general and one for managers. There's more on limits in the article on [AI agent security](/en/blog/ai-agent-security).

## How to test an AI assistant's accuracy

Remember those thirty questions? That's your test, ready made.

1. Write down **the right answer** to each.
2. Put all thirty to the assistant.
3. Mark them: correct, incomplete, wrong, "don't know".
4. Look at the errors. Usually **the document is to blame, not the model**: it's outdated, contradictory or missing.
5. Fix and repeat. Run the test again after every update.

> Tip: add five questions your documents don't answer. A good assistant says "I don't know". A bad one invents something, and it's better to learn that from a test than from a customer.

## How to launch it and not abandon it in a month

Knowledge bases die quietly. The price changed, the file didn't, the assistant got it wrong twice, and everyone went back to interrupting their colleague.

Three habits help. **Appoint an owner**, for whom half an hour a week is enough. **Collect unanswered questions** automatically: that's a ready list of what to write next. And **put the assistant where the team already is**, often a work chat in [Telegram](/en/services/telegram-bots) or Slack.

## The result

A useful assistant is one quarter AI and three quarters tidy documents. Take thirty questions, ten documents and one week. That's enough to see whether to go further.

When there are too many files, or departments need different access, we can help build an [AI assistant for your team](/en/services/ai-team-assistant).

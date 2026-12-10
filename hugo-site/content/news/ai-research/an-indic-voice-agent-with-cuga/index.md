---
ai_commentary: []
ai_commentary_meta:
  content_digest: ''
  generated_at: ''
  model: ''
  prompt_version: ''
  provider: ''
category: ai-research
date: '2026-12-10T21:24:16.771850+00:00'
exported_at: '2026-12-10T21:24:19.575801+00:00'
feed: https://huggingface.co/blog/feed.xml
language: en
source_url: https://huggingface.co/blog/ibm-research/an-indic-voice-agent-with-cuga
structured_data:
  about: []
  author: ''
  description: A Blog post by IBM Research on Hugging Face
  headline: An Indic Voice Agent with CUGA
  inLanguage: en
  keywords: []
  main_image: ''
  original_source: https://huggingface.co/blog/ibm-research/an-indic-voice-agent-with-cuga
  publisher:
    logo: /favicon.ico
    name: GTCode
title: An Indic Voice Agent with CUGA
updated_at: '2026-12-10T21:24:16.771850+00:00'
url_hash: d0a3a7f662b58965bac4af6309f496652b034a9c
---

Most useful knowledge is written and digitized in English. Most of the people who need it speak, and think, in their own regional languages like Hindi, Tamil, Telugu, Gujarati, Marathi and many others. Many would rather talk than type.

We built a small voice agent to close that gap, using
[CUGA](https://cuga.dev)
as the agent harness. This post explains the use case and what we learned. You can try it yourself in
[CUGA Apps](https://huggingface.co/spaces/ibm-research/cuga-apps)
.

## The use case: a Farm Assistant

A farmer asks a question aloud, in their own language:
*how do I tell good seed from bad?*
The agent:

1. **Listens**
   and turns the speech into text.
2. **Searches**
   a 154-page agricultural handbook, which is written in English.
3. **Answers**
   in two to four spoken sentences, in the language the question was asked in, using only what the handbook says.
4. **Speaks**
   the answer back and shows the source pages, so the answer can be checked.

If someone asks about cricket or coding, it politely steers them back to farming instead of making something up.

## Where CUGA fits

[CUGA](https://cuga.dev)
(ConfigUrable Generalist Agent) is IBM Research's open-source agent harness. It handles the model wiring, tool management, state and guardrails, so you write tools and a prompt instead of the agent loop. Here we use it as an embedded SDK inside a small web app, for three things:

* **One agent, any model.**
  Switch between watsonx and OpenAI with one setting.
* **The knowledge engine.**
  Parse a PDF, chunk it, embed it, and search it locally with
  `agent.knowledge.search()`
  .
* **Conversation threads.**
  Each question gets a fresh thread, so one person's language or context never leaks into another's.

The key design idea is simple:
**CUGA is a text-in, text-out brain.**
Voice is two thin layers around it.

```
audio ──▶ speech-to-text ──▶ knowledge.search ──▶ CUGA (grounded answer) ──▶ text-to-speech ──▶ audio
```

Because the agent only ever sees text, you can build and test it with plain text first, then add the ears and the mouth. You can also swap speech providers without touching the agent. We support two: Sarvam AI's cloud speech APIs, called directly from the user's browser, and open-source models (SraVaani for speech-to-text, Svara for text-to-speech) running on your own server.

### The hard part is not the voice

Adding speech is the easy part. The hard part is
**cross-lingual retrieval**
: a Hindi question has to find an English paragraph.

Search works by turning text into vectors and finding the nearest ones. CUGA's default embedding model is English-only, so it turns Hindi into vectors that carry almost no meaning. With it, a Hindi or Tamil question still retrieves five passages, but they are the wrong ones. The model, correctly told to answer only from what it was given, quietly says "the handbook doesn't cover that". Every layer behaves correctly, so there is no error and no warning.

The fix is to use a multilingual embedding model (we use
`intfloat/multilingual-e5-large`
), so the same meaning lands in the same place whatever the language. Conceptually simple, though wiring it into CUGA took a small workaround (shown in the tutorial). After that, one English document serves every language, and you do not need translated copies of anything.

Our advice: before you tune a single prompt, ask your agent one question in a non-English language and check that it finds the right pages.

### Making it sound right and keeping it safe

A few small decisions mattered more than we expected:

* **Write for the ear.**
  Markdown, bullet points, citation tags and bracketed translations such as "millet (बाजरा)" all sound wrong when read aloud. The prompt asks the model not to produce them, and a light formatter strips any that slip through before speech.
* **Keep guardrails cheap.**
  Simple input checks catch obvious off-topic questions. If one gets through, the model starts its reply with
  `OFF_TOPIC`
  , and the app swaps in a polite redirect. No second LLM call, so the voice path stays fast.
* **Ground every answer.**
  The model sees only the retrieved passages, is told not to use outside knowledge, and the page sources are shown to the user.
* **Keep keys out of the server.**
  With the Sarvam option, the browser talks to Sarvam directly. The server receives only text and never sees the user's key.

## Try it

You do not need to set anything up to see it work. Open the voice agent in
**CUGA Apps**
on Hugging Face Spaces, ask a farming question in your language, and listen to the answer:

**[CUGA Apps on Hugging Face →](https://huggingface.co/spaces/ibm-research/cuga-apps)**

## Beyond farming: Scaling for Bharat

Nothing here is specific to agriculture. Swap the handbook for scheme documents, health advisories, or legal guides, and you have a different assistant. Swap the speech provider and you change the deployment model, such as cloud for speed or on-premises for data sovereignty, without rewriting the agent.

Voice-first, multilingual assistants are how digital services can reach people who were never served well by English-only text screens. Building them on an open, auditable harness, with answers tied to sources people can check, is how they earn trust.

This approach sits precisely at the intersection of what we are building with IBM Bharat Core. Bharat Core is an optimized AI stack built on top of IBM Sovereign Core, designed specifically for the Indian ecosystem to run Indic AI workloads securely on local infrastructure. When scaling a voice agent from a prototype to a secure enterprise application (like a vernacular KYC system or multilingual government bot), you need greater control over data sovereignty. By pairing CUGA’s flexible agent harness with Bharat Core’s ready-to-deploy Indic connectors and fine-tuned models, developers can build fully compliant, sovereign AI solutions tailored to India's unique linguistic diversity.

If you are building for India at scale, see the work happening at
**[IBM Bharat Core](https://ibmbharatcore.info/)**
.

## Learn more about CUGA

New to CUGA? Here are some places to start:

Spaces you can try in your browser:

* **[CUGA Agent](https://huggingface.co/spaces/ibm-research/cuga-agent)**
  : the general-purpose agent, running on a demo CRM scenario.
* **[CUGA Apps](https://huggingface.co/spaces/ibm-research/cuga-apps)**
  : launch working CUGA apps from one dashboard.
* **[CUGA Policy Playground](https://huggingface.co/spaces/ibm-research/cuga-policy-playground)**
  : two live agents side by side, one with policies and one without.

More CUGA posts on the Hugging Face blog:

---
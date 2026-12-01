---
ai_commentary: []
ai_commentary_meta:
  content_digest: ''
  generated_at: ''
  model: ''
  prompt_version: ''
  provider: ''
category: ai-security
date: '2026-12-01T21:39:50.006530+00:00'
exported_at: '2026-12-01T21:39:51.113789+00:00'
feed: https://feeds.feedburner.com/TheHackersNews
language: en
source_url: https://thehackernews.com/2026/11/a-single-malicious-webpage-let.html
structured_data:
  about: []
  author: ''
  description: Researchers demonstrated Meta Muse flaws enabling conversation theft
    and cloud machine takeover; NebuSec says the issues are fixed.
  headline: A Single Malicious Webpage Let Researchers Hijack Meta Muse and Access
    Private Chats
  inLanguage: en
  keywords: []
  main_image: ''
  original_source: https://thehackernews.com/2026/11/a-single-malicious-webpage-let.html
  publisher:
    logo: /favicon.ico
    name: GTCode
title: A Single Malicious Webpage Let Researchers Hijack Meta Muse and Access Private
  Chats
updated_at: '2026-12-01T21:39:50.006530+00:00'
url_hash: 0ad755f2681c37300b1d468669917e8ab4a81c43
---

**

Swati Khandelwal
**

Nov 21, 2026

Vulnerability / Artificial Intelligence

A malicious webpage could extract a
**Meta Muse**
user's private conversations and stored memories from the assistant without triggering any approval prompt, researchers have shown.

The same attack could be extended to reach the credentials Muse stores for the user's connected accounts.

The work was a laboratory demonstration, not an attack on real users, and it stayed inside the individual user's cloud machine.
**NebuSec**
, the security firm that published it yesterday, says Muse's team has since fixed every weakness it describes.

Muse is Meta's personal AI agent, launched on September 8, that works through the online accounts a user connects to it and can make purchases on their behalf. Each person's agent runs on its own cloud computer.

There, a monitoring layer called
**Sentinel**
is meant to be the single gate for anything the agent sends out, and the passwords and tokens for connected accounts are supposed to stay beyond the agent's reach.

Muse's team described the aim at launch: "So we designed the system to assume the agent may be under attack and limit the potential damage."

In the demonstration, a malicious page the agent opened could pull a user's conversation history and stored memories to an external server and alter them, with no prompt shown to the user, according to the firm's
[research write-up](https://nebusec.ai/research/meta-muse-credential-exposure/)
.

From there, the researchers chained a flaw in Muse's built-in browser, which the assistant uses for tasks such as creating PDFs, to a Linux kernel flaw, thereby taking full control of the user's cloud machine. They set out that chain in a
[technical breakdown](https://nebusec.ai/research/inside-meta-muse/)
.

That full control reached the credential store, the saved files, and Sentinel itself, the parts Muse's
[security design](https://muse.ai/blog/security-and-safety-for-ai-agents-our-approach-with-muse)
keeps walled off from the agent.

The compromise went no further than that one machine. The researchers did not break out to the shared server beneath it or into other users' machines.

Muse was built to assume its own agent could be turned against the user and to box in any break-in. Each of those controls worked as designed, the firm said, yet the attack still ran the whole way through.

The firm says it reported the findings to Muse's team and that the exploits were all fixed before publication. Meta has not publicly confirmed the fixes or commented on the work, and the write-up does not say whether any user data was accessed before the patches went in.

The firm's Muse research broke into the cloud system behind the assistant, unlike an
[earlier Muse flaw](https://thehackernews.com/2026/09/one-hidden-meta-muse-setting-could-let.html)
found in September, which only let malware already on a user's Mac hijack the assistant on the device.

Found this article interesting? Follow us on
[Google News](https://news.google.com/publications/CAAqLQgKIidDQklTRndnTWFoTUtFWFJvWldoaFkydGxjbTVsZDNNdVkyOXRLQUFQAQ)
,
[Twitter](https://twitter.com/thehackersnews)
and
[LinkedIn](https://www.linkedin.com/company/thehackernews/)
to read more exclusive content we post.
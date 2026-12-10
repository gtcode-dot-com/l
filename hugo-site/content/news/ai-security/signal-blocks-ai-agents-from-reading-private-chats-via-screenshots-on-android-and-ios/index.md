---
ai_commentary: []
ai_commentary_meta:
  content_digest: ''
  generated_at: ''
  model: ''
  prompt_version: ''
  provider: ''
category: ai-security
date: '2026-12-10T21:24:00.462361+00:00'
exported_at: '2026-12-10T21:24:02.397049+00:00'
feed: https://feeds.feedburner.com/TheHackersNews
language: en
source_url: https://thehackernews.com/2026/11/signal-blocks-ai-agents-from-reading.html
structured_data:
  about: []
  author: ''
  description: Signal is blocking screenshots by default on Android and iOS to limit
    AI access to private chats, but warns the protection is incomplete.
  headline: Signal Blocks AI Agents From Reading Private Chats via Screenshots on
    Android and iOS
  inLanguage: en
  keywords: []
  main_image: ''
  original_source: https://thehackernews.com/2026/11/signal-blocks-ai-agents-from-reading.html
  publisher:
    logo: /favicon.ico
    name: GTCode
title: Signal Blocks AI Agents From Reading Private Chats via Screenshots on Android
  and iOS
updated_at: '2026-12-10T21:24:00.462361+00:00'
url_hash: 9da47b8efcbbfaa0c204aa599ea9e3c315daa1bc
---

Signal has announced that it will restrict screenshots by default to stop artificial intelligence (AI) agents from reading private chats on Android and iOS devices, but conceded that the protection is "incomplete."

The feature applies to agentic systems built into iOS 27 and on Android versions where the encrypted messaging platform can detect an AI assistant attempting to read the Signal screen.

It also builds upon a similar setting that Signal
[introduced](https://thehackernews.com/2025/05/weekly-recap-apt-campaigns-browser.html#:~:text=Signal%20Says%20No%20to%20Recall)
in Windows 11 last May following Microsoft's release of the controversial Recall feature.

Calling the agentic integrations into Android, iOS, and Windows an "existential threat to Signal," Meredith Whittaker, president of the Signal Foundation, said the move is designed to uphold its privacy guarantees in the AI era.

"In order to gain access to information about you, these OS AI agents 'scan' the information that's on your screen," Whittaker
[said](https://signal.org/blog/protecting-your-privacy/)
. "In doing so, your Signal data is captured, then made available to these agentic systems in order to allow them to answer your questions and do your bidding."

"The net result is that these AI capabilities in the operating system are undermining Signal's ability to independently guarantee privacy."

The risk here is that AI agents can capture and store the information accessed from Signal either locally or on remote servers, with the activity occurring outside of the platform's control and potentially putting the privacy of all the participants in a conversation at risk.

Users who want to disable the option can do so by navigating to Settings &gt; Privacy &gt; App Security &gt; toggle "Block Siri AI" (on iOS) or "Screen security" (on Android).

"However, doing so will potentially expose your (and your contacts') Signal content to these AI agents, and break our privacy guarantees," Signal said.

"Our remedy is also incomplete – while we are doing everything we can, restricting screenshots does not address other more sneaky ways AI agents could potentially access application data, such as retrieving content already present on a user's device via the file system."

Signal also pointed out that application developers lack robust tools to prevent AI agents from eroding application-level privacy. It also called out the companies for failing to provide adequate documentation about how these systems work to help design necessary controls to prevent the agents from accessing sensitive application data.

Specifically, it's urging the tech giants to provide "two common-sense remedies" to help protect the privacy of its users -

* Access to easy and well-documented way to opt their app out of AI data access and processing entirely, including screen reading, filesystem access, notifications, APIs, and other OS frameworks, without making drastic compromises to the core user experience
* Create better documentation and technical specifications around how AI agents function, specifically with regards to data access and processing

The concerns are not theoretical. Reuters recently
[reported](https://www.reuters.com/investigations/meta-bets-big-muse-ai-agent-early-safety-mishaps-surface-2026-11-18/)
that Muse, Meta's AI agent, was able to bypass its own official "Connector" tool to obtain access to Signal messages on both an Apple computer and an Android device by taking advantage of the broad operating system permissions granted to it during initial setup.

On macOS, for example, the agent leveraged macOS's accessibility and screenshot tools to navigate to the Signal app, take screenshots, extract text from those images, and regenerate the textual content within the Muse app. On Android, it read messages by abusing its access to the device's push notifications.

In one case highlighted by the news agency, the AI agent alerted a Meta staffer using Muse on her personal phone with a reminder to respond to a message from her sister on Signal. "This seems like an extreme privacy violation. I definitely did not grant it access to other apps, or recall being asked about this," the employee said in an internal post.

"We also see a growing need for tools that can prevent third-party agents, like Meta's Muse, from accessing application data using the deep permissions that users are encouraged to grant them during setup," Whittaker said.

"In many cases these agents are leveraging accessibility settings that were meant to empower actual people to get the most out of their apps and services, not to act as a skeleton key that provides access to AI agents."

Late last month, Apple
[released](https://support.apple.com/149076)
iOS 27.2 with an "Excluded Apps" option that
[lets users](https://www.eff.org/deeplinks/2026/10/victory-you-can-now-exclude-apps-siri-ai)
choose which apps Siri, Search, and suggestions can access. With Google Gemini, users have the
[ability to disconnect apps](https://support.google.com/gemini/answer/13695044)
via the Connected Apps settings.

Earlier this week, the iPhone maker also
[previewed](https://thehackernews.com/2026/11/apple-tightens-macos-app-permissions-to.html)
new controls that allow Mac users to give more granular access to data they give to apps, including those that use artificial intelligence (AI) agents.

Found this article interesting? Follow us on
[Google News](https://news.google.com/publications/CAAqLQgKIidDQklTRndnTWFoTUtFWFJvWldoaFkydGxjbTVsZDNNdVkyOXRLQUFQAQ)
,
[Twitter](https://twitter.com/thehackersnews)
and
[LinkedIn](https://www.linkedin.com/company/thehackernews/)
to read more exclusive content we post.
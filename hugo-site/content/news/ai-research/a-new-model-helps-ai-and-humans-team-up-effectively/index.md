---
ai_commentary: []
ai_commentary_meta:
  content_digest: ''
  generated_at: ''
  model: ''
  prompt_version: ''
  provider: ''
category: ai-research
date: '2026-12-11T03:55:03.477477+00:00'
exported_at: '2026-12-11T03:55:07.794829+00:00'
feed: https://news.mit.edu/topic/mitartificial-intelligence2-rss.xml
language: en
source_url: https://news.mit.edu/2026/new-model-helps-ai-and-humans-team-up-effectively-1130
structured_data:
  about: []
  author: ''
  description: A new model identifies when an AI assistant is likely to improve the
    accuracy of a human-AI team, when the assistance will degrade performance, and
    how to intervene so the team achieves better results.
  headline: A new model helps AI and humans team up effectively
  inLanguage: en
  keywords: []
  main_image: ''
  original_source: https://news.mit.edu/2026/new-model-helps-ai-and-humans-team-up-effectively-1130
  publisher:
    logo: /favicon.ico
    name: GTCode
title: A new model helps AI and humans team up effectively
updated_at: '2026-12-11T03:55:03.477477+00:00'
url_hash: 02182dc8d46c5a89b4a8527384e5ccba57628236
---

MIT researchers developed a system that determines when AI assistance is likely to help or hurt human performance, and offers guidance to improve collaboration.

Even the most capable AI assistant won’t improve the accuracy of a human decision-maker if the human doesn’t realize the AI is telling them something they already know. In fact, this misunderstanding can hurt the team’s performance.

That’s a key finding from a new MIT study that explored how humans can effectively collaborate with AI assistants, like radiologists who consider AI recommendations when making diagnoses or real estate agents who use AI to evaluate housing prices.

The researchers built a modeling framework that captures how a human’s behavioral biases and an AI model’s underlying mechanisms jointly determine the outcome of their collaboration.

Their framework shows that human-AI teams can underperform if the human is unaware that the AI is reinforcing their beliefs — especially if those beliefs are incorrect. Performance can also be hindered if the human overreacts or underreacts to the AI’s information because they place the wrong level of trust in the model.

Taking their model a step further, the researchers applied this framework to identify when certain interventions will improve performance, such as designing the right human-AI interfaces to calibrate trust.

For instance, the framework could be used to pinpoint situations where a radiologist would be likely to assume their incorrect diagnosis is verified because the AI agrees with them. In this case, the interface could surface the model’s uncertainty to the radiologist and prompt them to seek other information sources.

The framework can also guide the development of AI models that are trained to compensate for the knowledge gaps of their human collaborators.

“We are interested in situations where humans and machines, together, can be better than either one alone, and that is inherently about effective collaboration. Our framework can be used to understand when your human-AI team is going to benefit from the assistance or when it is going to impair performance, but it can also be used to feed back into the way people design these systems,” says Dan Huttenlocher, dean of the MIT Schwarzman College of Computing, the Panasonic Professor of Electrical Engineering and Computer Science (EECS), and a co-author of this study.

He is joined on the paper by lead author Dingwen Kong, an EECS graduate student in the Laboratory of Information and Decision Systems (LIDS) at MIT; Liang Lyu, an EECS graduate student in LIDS; Saurabh Amin, professor of civil and environmental engineering, co-director of the MIT Operations Research Center, and a principal investigator in LIDS; Amine Bennouna PhD ’24, a former MIT postdoc who is now an assistant professor at Northwestern University; and Asu Ozdaglar, deputy dean of academics for the MIT Schwarzman College of Computing, department head of EECS, and a principal investigator in LIDS. The research will be presented at the Conference on Neural Information Processing Systems.

**A clean framework**

Whether AI assistance helps human decision-makers in practice remains an open question.

While exploring the scientific literature, the researchers found studies where AI assistance improves accuracy, others where it degrades performance, and many where it led to no improvements.

“There was no clean modeling framework that allows us to accurately understand and map the conditions under which AI might hurt the collaboration, or when it could increase the accuracy of the team,” Amin explains.

So, the researchers set out to develop one.

In AI collaboration, the human and model each hold some information only they know. A human radiologist possesses expertise diagnosing fractures from X-rays based on training and clinical experience.

On the other hand, the AI assistant has knowledge of edge cases or patients with rare characteristics the radiologist may have never encountered in practice.

“To collaborate effectively, the human needs to combine these two information sources to make a final decision,” Kong says.

The researchers zeroed in on two forms of human behavioral bias that interfere with that combination process.

The first, correlation neglect, occurs when the human is unaware of how much overlap exists between the information the AI is providing and their own knowledge. This can cause the human to double-count this shared evidence.

“If the AI is just repeating to you exactly what you are thinking, it will reinforce your belief without any true, new evidence. It is just an echo chamber, and you become more convinced it is telling you the right thing when it might not be,” says Bennouna.

The second form of bias is the human’s tendency of over-trust or under-trust in the model because they are not fully aware of its true capabilities.

**Effective AI deployment**

The researchers developed a framework to capture the ways in which these two forms of bias, along with the underlying mechanisms of the model, determine how well the team performs.

The framework shows that when correlation neglect is high and there is a lot of overlap between information the human and AI possess, the team will perform worse than either would on their own. Performance suffers more if the AI is more capable, since it provides stronger evidence to reinforce the human’s beliefs.

Interestingly, the researchers found that some undertrust in the AI can counteract correlation neglect and improve the team’s performance.

“We can calibrate the trust level in an optimal way to account for these misspecifications and make the system work more effectively,” Ozdaglar adds.

For instance, in a situation where the framework identifies a high level of correlation neglect, one could warn the human collaborator about the AI to reduce their trust level. In situations with a low level of correlation neglect, one could encourage the human to use AI to increase their trust in the system.

The framework could also inform the development of AI models specifically designed to boost team performance. It shows engineers when they should train a model using examples that differ from a human collaborator’s expertise in a particular application.

The researchers applied their framework to a real-world case study, in which participants answered multiple choice questions about physics, math, and moral quandaries, with and without the help of AI.

They found that the level of information overlap between the model and human varies widely, and that more capable models had less overlapping knowledge with humans. For instance, the participants tended to know less about physics equations than a powerful AI model did, but they had more knowledge about human morals.

“Conceptually, they both have low overlap values, but for very different reasons,” Lyu says.

While AI assistance improved the participants’ accuracy overall, the researchers found that study participants generally underutilized AI models in situations where they could improve team performance. Calibrating the humans’ level of trust boosted team performance by 2.6 percentage points, with higher gains when a model is more capable.

Moving forward, the researchers want to continue expanding their framework and evaluate it in more domains, including AI-assisted diagnosis by radiologists.

“This is a very first step in understanding how AI should be designed and deployed in a way that helps humans flourish and make better decisions,” says Ozdaglar. “We want AI to be a general-purpose technology, but there are some interventions that are needed based on the task at hand and the domain we are working in. Where you deploy matters and with AI, one size does not fit all.”
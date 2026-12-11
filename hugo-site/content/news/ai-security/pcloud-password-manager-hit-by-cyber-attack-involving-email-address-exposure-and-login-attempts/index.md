---
ai_commentary: []
ai_commentary_meta:
  content_digest: ''
  generated_at: ''
  model: ''
  prompt_version: ''
  provider: ''
category: ai-security
date: '2026-12-11T03:54:47.115990+00:00'
exported_at: '2026-12-11T03:54:49.521742+00:00'
feed: https://feeds.feedburner.com/TheHackersNews
language: en
source_url: https://thehackernews.com/2026/11/pcloud-password-manager-hit-by-cyber.html
structured_data:
  about: []
  author: ''
  description: pCloud Pass confirms a cyber attack exposed some user email addresses
    and involved login attempts, but says stored passwords remain secure.
  headline: pCloud Password Manager Hit by Cyber Attack Involving Email Address Exposure
    and Login Attempts
  inLanguage: en
  keywords: []
  main_image: ''
  original_source: https://thehackernews.com/2026/11/pcloud-password-manager-hit-by-cyber.html
  publisher:
    logo: /favicon.ico
    name: GTCode
title: pCloud Password Manager Hit by Cyber Attack Involving Email Address Exposure
  and Login Attempts
updated_at: '2026-12-11T03:54:47.115990+00:00'
url_hash: ed56aac972a34714f093e6cd4c0a20c0eb948898
---

Cross-platform password manager
**pCloud Pass**
has confirmed it was targeted by a cyber attack after
[users](https://www.reddit.com/r/pcloud/comments/1y6fu1g/has_pcloud_been_hacked/)
[reported](https://www.reddit.com/r/pcloud/comments/1y6emos/got_a_new_device_connected_to_pcloud_pass_email/)
[seeing](https://www.reddit.com/r/pcloud/comments/1y6mxbh/pcloud_pass_new_device_alert_linking_to/)
[unknown devices](https://www.reddit.com/r/pcloud/comments/1y6lkmo/did_pcloud_just_gain_access_to_my_pcloud_pass/)
being connected to their accounts.

"A cyber attack targeting pCloud Pass occurred, which was promptly contained by the pCloud team," the Swiss company said in response to a number of posts on Reddit. "Unfortunately, a small number of pCloud Pass user email addresses were exposed and login attempts were made. Our system sends a notification automatically to each of these addresses."

pCloud emphasized that user data was not compromised in the attack, adding passwords, notes, and other information stored in pCloud Pass are encrypted and can only be accessed after providing a Master Password.

It also said the incident was limited to pCloud Pass, and that pCloud Cloud Storage services are not affected.

"With the advancement of AI, vulnerabilities in the software that every online service relies upon (such as operating systems, programming languages, and libraries) are being discovered faster than ever - sometimes even before the developers themselves identify them and release a fix," the pCloud Team said.

pCloud has also urged users to stay alert for phishing attacks that may trick recipients into entering their Master Password or recovery words by email, phone, or chat.

The development comes after numerous Reddit users reported receiving email alerts about a new device signing in to their pCloud Pass, despite having two-factor authentication (2FA) enabled, along with an option to "Open Settings" and change their Master Password if the action was not from them.

In all observed cases, a device named "pd" has been found to connect from the following two IP addresses belonging to pCloud's own infrastructure in Luxembourg -

However, it's unclear if the sign-in "attempts" were successful and if the attackers managed to access or download the encrypted vaults. pCloud also has not disclosed how the attackers got in, when the intrusion occurred, and for how long they had access before it was detected.

One Reddit user by the name "antenore" has also reported that the "Open settings" button in the email message "goes through pass.pcloud.com/track, but the base64 redirect inside it decodes to https://passqa1.pcloud.com/?#/preferences. That looks like an internal QA environment, and it does not load (ERR\_CONNECTION\_ABORTED)."

The Hacker News has contacted pCloud for comment, and we will update the story if we hear back.

This is the third security incident targeting password management software this month alone. At the start of November 2026, mSeven Software
[urged](https://thehackernews.com/2026/11/msecure-warns-users-to-change-passwords.html)
customers to change their passwords, reset 2FA, and remove their passkeys after detecting suspicious activity associated with its mSecure password management application.

Although the company
[did not provide any details](https://thehackernews.com/2026/11/weekly-recap-sshole-exploited-apt-root.html)
as to what systems were compromised, whether customer data was accessed, and how many users were impacted, customers have
[since](https://support.msecure.com/en/support/discussions/topics/36000039003/page/8)
[shared](https://support.msecure.com/en/support/discussions/topics/36000039010)
[responses](https://support.msecure.com/en/support/discussions/topics/36000039016)
reportedly sent by mSeven that indicate an unknown threat actor "acquired an encrypted copy of a database containing information belonging to current and former users of the mSecure password management application."

The email, however, stated that there is "no evidence that the unauthorized actor has accessed the confidential information stored within the database in the mSecure Cloud. Please note, this issue only pertains to users that were synching with the mSecure Cloud."

Customers have also expressed dissatisfaction over the company's lack of transparency and explanations about how the breach took place. "Well it stinks that mSecure is completely silent here! Super unhelpful. I'm going on every website that has app reviews and giving mSecure the lowest rating. They're awful at handling this breach!," one user said.

"I feel like even if our data is still secure, I still do not like that [sic] lack of transparency and communication the company has provided," another user said. "Not a good way to run any business, especially one where trust is involved with passwords and documents."

On Wednesday, 1Password
[disclosed](https://thehackernews.com/2026/11/1password-hacked-customer-data-and.html)
a security incident involving its backend systems after a threat actor compromised an employee's GitHub account and deployed malicious code to the company's backend services to steal some customer information.

Although the access did not extend to customer password vaults or other secrets, 1Password has not revealed how the employee's account was compromised. It also provided no details on when the intruder gained access, was detected, and was subsequently locked out.

### Update

Users have also
[reported](https://www.reddit.com/r/pcloud/comments/1y9f2ov/hackers_could_see_your_entire_pcloud_pass_data/)
receiving a follow-up notification from pCloud in which it acknowledged that "the attackers could see your account's email address (readable) and a fully encrypted copy of your pCloud Pass data (unreadable)."

However, the company emphasized that the passwords can only be unlocked with their Master Password, which was not affected by the Incident and not disclosed to the attackers.

Out of an abundance of caution, pCloud has signed out all active sessions and notified relevant cybersecurity and data protection authorities. It's also urging users to turn on two-factor authentication for pCloud Pass and change the Master Password if it's used against other online services.

"Even though all affected data (except your email address) is fully encrypted, as an extra precaution, change the passwords for your most important accounts, such as email and banking," it advised. "Use strong passwords that are unique for each service."

It's unclear how many users are affected by the incident. In a reply to a Reddit user's post on November 29, 2026, the official pCloud technical support team
[said](https://www.reddit.com/r/pcloud/comments/1y7sbb2/i_was_suddenly_logged_out/)
"the attackers gained access to some pCloud Pass user accounts" and that "the only information they were able to see was the email address of registration of each affected account."

In a
[follow-up comment](https://www.reddit.com/r/pcloud/comments/1y9f2ov/comment/19tikmx0slgtf/)
posted by a pCloud user on Reddit, the company has reportedly communicated that the attackers successfully authenticated to an unspecified number of accounts and may have downloaded their encrypted password vaults.

The device "pd" has been confirmed to be a session created by the threat actors. pCloud has not disclosed any further details as to how these sessions originated from infrastructure associated with the company, citing an ongoing investigation.

It has confirmed that the vulnerability has been fixed and additional security protections have been implemented. pCloud has not responded to The Hacker News' request for comment.

Found this article interesting? Follow us on
[Google News](https://news.google.com/publications/CAAqLQgKIidDQklTRndnTWFoTUtFWFJvWldoaFkydGxjbTVsZDNNdVkyOXRLQUFQAQ)
,
[Twitter](https://twitter.com/thehackersnews)
and
[LinkedIn](https://www.linkedin.com/company/thehackernews/)
to read more exclusive content we post.
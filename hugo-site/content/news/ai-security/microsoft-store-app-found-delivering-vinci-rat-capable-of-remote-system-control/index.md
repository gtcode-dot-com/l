---
ai_commentary: []
ai_commentary_meta:
  content_digest: ''
  generated_at: ''
  model: ''
  prompt_version: ''
  provider: ''
category: ai-security
date: '2026-12-11T03:54:47.952332+00:00'
exported_at: '2026-12-11T03:54:49.516965+00:00'
feed: https://feeds.feedburner.com/TheHackersNews
language: en
source_url: https://thehackernews.com/2026/11/microsoft-store-app-found-delivering.html
structured_data:
  about: []
  author: ''
  description: Attackers abused a Microsoft Store app called Setup Assistant to deploy
    Vinci RAT, a previously undocumented PowerShell-based remote access trojan.
  headline: Microsoft Store App Found Delivering Vinci RAT Capable of Remote System
    Control
  inLanguage: en
  keywords: []
  main_image: ''
  original_source: https://thehackernews.com/2026/11/microsoft-store-app-found-delivering.html
  publisher:
    logo: /favicon.ico
    name: GTCode
title: Microsoft Store App Found Delivering Vinci RAT Capable of Remote System Control
updated_at: '2026-12-11T03:54:47.952332+00:00'
url_hash: 4895aa5a5bc0ae7469699a085f1a837d767096fe
---

**

Ravie Lakshmanan
**

Nov 27, 2026

Malware / Social Engineering

Cybersecurity researchers have disclosed details of a cyber attack in which a threat actor leveraged a Microsoft Store application to deliver a remote access trojan (RAT) called
**Vinci RAT**
.

The intrusion, according to eSentire, begins with a redirection to a bogus site for a sniping tool ("snipp.codes-team[.]com"), from where a Microsoft-signed installer called "Snipping-Tool.exe" is downloaded. Executing the binary leads to the installation of
[Setup Assistant](https://apps.microsoft.com/detail/9mvx5x2kgfzf?hl=en-US)
, an Electron-based application published on the Microsoft Store by ETPS Ltd.

"The application was heavily obfuscated, maintained communication with C2 [command-and-control] infrastructure, monitored the victim's Downloads folder, and supported execution of C2-supplied PowerShell and JavaScript," eSentire
[said](https://www.esentire.com/blog/vinci-rat-lives-in-the-microsoft-store)
.

"This access was used to launch a malicious PowerShell stager, establish persistence through a scheduled task, and retrieve a previously undocumented PowerShell-based RAT."

Once installed, Setup Assistant acts as a backdoor and is designed to run obfuscated JavaScript that allows it to contact the C2 server at "setup-assistant[.]com" and retrieve arbitrary PowerShell or JavaScript code, ultimately resulting in the deployment of the RAT by means of a stager.

Vinci RAT, as the malware is called, is equipped to fingerprint the host, enumerate installed security tools, facilitate remote and reverse shell access, deliver files, and execute shellcode, DLL, EXE, and PowerShell payloads.

Interestingly, the arbitrary PowerShell or JavaScript execution is triggered by means of two methods -

* Monitor for file names in the victim's Downloads directory by matching them against a predefined list specified in a C2-retrieved configuration ("MSTeamsSetup.exe" and "Reader\_install.exe"). If a match is found, it sends an HTTP POST request to the C2 server and executes the response.
* The C2 server initiates an update action via the URL setup-assistant[.]com/api/update-status?device=&lt;victim\_id&gt;"

The Vinci RAT stager is responsible for running a PowerShell command that disables the Windows Antimalware Scan Interface (
[AMSI](https://learn.microsoft.com/en-us/windows/win32/amsi/antimalware-scan-interface-portal)
), generates a unique victim identifier, establishes communication with a C2 server ("monkeysholder[.]info/api.php"), set up persistence via a scheduled task that runs every 10 minutes, and downloads the RAT payload.

Further analysis of the root domain "
[codes-team[.]com](https://www.virustotal.com/gui/domain/codes-team.com/detection)
" has identified additional sub-domains that suggest that the threat actors are spoofing software download pages for legitimate applications like Microsoft Teams and Roblox -

* roblx.codes-team[.]com
* teams.codes-team[.]com
* teamsmac.codes-team[.]com
* teams-bing.codes-team[.]com

As of writing, Setup Assistant is no longer accessible on Microsoft Software. It was first released on June 1, 2026, while the "codes-team[.]com" domain was registered in late March 2026.

It remains unclear whether the threat actors themselves took down the app in response to the public disclosure or whether Microsoft removed it, as eSentire noted that the tech giant had failed to take action despite reporting the app through its abuse form on November 10, 2026, responding that it was "not a violation of our terms."

"The campaign highlights how attackers are combining search-engine redirection, fake software download pages, obfuscated Electron applications, and trusted software distribution channels to gain persistent access to victim environments," the Canadian cybersecurity company said.

Found this article interesting? Follow us on
[Google News](https://news.google.com/publications/CAAqLQgKIidDQklTRndnTWFoTUtFWFJvWldoaFkydGxjbTVsZDNNdVkyOXRLQUFQAQ)
,
[Twitter](https://twitter.com/thehackersnews)
and
[LinkedIn](https://www.linkedin.com/company/thehackernews/)
to read more exclusive content we post.
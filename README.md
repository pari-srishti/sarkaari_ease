Sarkaari-Ease

A pre-visit educational guide that helps citizens prepare government paperwork correctly before leaving home.

Live site: https://pari-srishti.github.io/sarkaari_ease/

Disclaimer: This is an independent student project for educational purposes only. Information may be incomplete, outdated, or inaccurate and is not official guidance. Always verify fees, documents, and procedures with official government portals or offices before acting.

The Problem
Repeated trips to government offices often happen because applicants arrive with incomplete or incorrect paperwork. This hits senior citizens, first-time applicants, and rural residents hardest, where an extra visit can cost a full day's travel and wages.

The Idea
Sarkaari-Ease is not a government portal and not a document vault like DigiLocker or UMANG. It explains what to prepare in plain language before you go, and it never asks for, stores, or submits official documents.

Features

Smart Checklists: Interactive checklists with a progress bar saved locally for Passport, Aadhaar, Driving License, and Ration Card.

Online vs. Offline Guides: Step-by-step instructions for both routes, including notes on typical payment requirements.

Quick Facts: Indicative fees and timelines at the top of each service page.

Smart Pre-Check: Rule-based yes/no questionnaire (no ML) that flags common issues like address mismatches before you travel.

Rule-Based Chatbot: Answers procedural questions from a fixed knowledge base and states when a query is outside its scope.

Multilingual Homepage: Available in English, Hindi, Kannada, and Tamil.

Text-to-Speech: "Listen to this page" button powered by the browser's built-in speech engine.

Nearest Office Finder: Opens a Google Maps search near your current location.

Sample Filled Forms: Mock examples using strictly fictional data.

Tutorial Videos: Embedded third-party YouTube videos for each service, owned by their respective creators.

Design Decisions

Predictable over speculative: A rule-based chatbot that says "I don't know" is safer than one that might guess and send someone to an office with the wrong documents.

Privacy by architecture: No backend, no accounts, and no data collection by this project. Checklist progress and language selection stay in your browser's localStorage.

Accessibility first: Built with large tap targets, high contrast, minimal text, and icon-led navigation.

Tech Stack

Frontend: HTML5, CSS3, and vanilla JavaScript (no frameworks or build step)

Browser APIs: localStorage, Web Speech API, Geolocation API

Hosting: GitHub Pages

To run locally, open the project folder in VS Code and launch index.html using the Live Server extension.

How This Was Built
Concept, features, content, and structure were designed by the author and built iteratively using AI-assisted development (VS Code with Claude) alongside testing and debugging as a second-year B.Tech student learning web development.

Research Grounding
Design choices were informed by research on e-governance accessibility and voice interfaces:

Accessibility of e-governance in rural India, ICEGOV 2014 (ACM): https://dl.acm.org/doi/10.1145/2691195.2691218

Experiences designing a voice interface for rural India (Patel et al.): https://tap2k.org/papers/slt4d-patel.pdf

Understanding Technology as Situated Practice: Everyday Use of Voice User Interfaces Among Diverse Groups of Users in Urban India, Information Systems Frontiers (2020): https://link.springer.com/article/10.1007/s10796-020-10015-6

Known Limitations

Language switching applies to the homepage only; service pages are currently in English.

Keyword matching in the chatbot can miss unusual phrasing.

Text-to-speech quality and availability depend on voices installed on the user's device.

Rules, documents, and fees change over time and vary by state and office; listed figures reflect checks at the time of writing.

Smart Pre-Check is currently live on the Passport page only.

Roadmap

Translations for all service pages and additional regional languages

Smart Pre-Check for the other three services

"Life event" bundles (e.g., relocating to a new city)

State-specific notes

A small user study evaluating whether the guide reduces preparation errors

Disclaimers

Accuracy: Provided for general informational and educational purposes only, with no warranty of completeness or currency. Always verify details on official sources (such as Passport Seva, myAadhaar / UIDAI, Parivahan / Sarathi, or your state's Food & Civil Supplies Department) before paying fees, submitting applications, or traveling. The author accepts no liability for loss, delay, rejected applications, or other outcomes from using the site.

No Affiliation: Not affiliated with, endorsed by, or connected to the Government of India, MEA, UIDAI, any RTO, any state food department, or any other government entity. All names, logos, and trademarks belong to their respective owners.

Videos: Embedded via YouTube's official player without downloading, editing, or re-hosting. Creators retain all rights and do not necessarily endorse this project; videos may change or be removed at any time. Creators may open a repository issue to request removal.

Sample Forms: Mock-ups using entirely fictional names, numbers, and addresses.

Chatbot: Automated rule-based assistant, not an official or human adviser.

Privacy & Third Parties: No personal data is collected, stored, or transmitted by Sarkaari-Ease. Third-party services such as YouTube embeds and Google Maps links follow Google's terms and privacy policies.

Licence: Original source code and written text are governed by the repository's LICENSE file, excluding third-party videos, linked papers, and trademarks.

Author
Srishti Sharma - B.Tech Computer Science & Engineering (Data Science)

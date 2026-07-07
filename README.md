 Conceptify — Visual Learning Platform

> **Turn any technical topic into an interactive visual experience.**

Conceptify transforms dense, text-heavy technical concepts into animated, interactive visual lessons — making even the most complex topics easy to understand at a glance.

**Live Demo:** *(coming soon — GitHub Pages)*

---

##  The Problem

Learning platforms like TryHackMe, documentation sites, and tutorials rely heavily on walls of text. For technical topics like networking, algorithms, or cryptography — this makes learning slow and unintuitive.

**Conceptify solves this by replacing text with:**
-  Animated SVG diagrams that build step-by-step
-  Clickable, explorable nodes with detailed explanations
-  An AI tutor that answers questions in context
-  Progressive step cards that guide you through each concept

---

##  Features

| Feature | Description |
|---|---|
| **Visual Canvas** | Custom SVG diagram engine with animated nodes, bezier edges, and flowing particle effects |
| **Step-by-Step Lessons** | Each step progressively reveals new diagram elements with explanations |
| **AI Chat Tutor** | Context-aware assistant with keyword-based responses for each topic |
| **Topic Search** | Fuzzy search to find matching visual lessons instantly |
| **Node Interaction** | Click any diagram node to get a detailed description panel |
| **Progress Tracking** | Visual progress bar, step dots, and sidebar outline |
| **Dark Premium UI** | Glassmorphism design with smooth animations and micro-interactions |

---

##  Topics Available

| Topic | Category | Steps |
|---|---|---|
|  How DNS Works | Networking | 6 |
|  How HTTP Works | Web Dev | 6 |
|  What is Recursion? | Programming | 5 |
|  How Blockchain Works | Technology | 5 |
|  How Machine Learning Works | AI & ML | 5 |
|  How Git Works | DevOps | 5 |
|  What is an API? | Web Dev | 5 |
|  Public Key Cryptography | Security | 5 |

---

##  Tech Stack

- **HTML5** — Semantic structure
- **Vanilla CSS3** — Full design system (glassmorphism, animations, CSS variables)
- **Vanilla JavaScript** — Zero dependencies, zero frameworks
- **SVG** — Custom diagram engine (nodes, bezier paths, `animateMotion` particles)

> No build tools. No npm. No frameworks. Just open `index.html`.

---

##  Getting Started

```bash
# Clone the repo
git clone https://github.com/shahanansari/conceptify.git

# Open in browser — that's it!
open index.html
# or on Windows:
start index.html
```

No installation, no server, no dependencies. Works entirely offline.

---

##  App Structure

```
conceptify/
├── index.html      # App shell — Home + Learning screens
├── styles.css      # Complete design system (435 lines)
└── app.js          # All logic + 8 topic datasets (999 lines)
```

---

##  Roadmap

- [ ] Real AI integration (Gemini API) for truly any topic on demand
- [ ] User progress persistence via localStorage
- [ ] Quiz / assessment system per topic
- [ ] More topics: SQL, Docker, React, TCP/IP, Binary Search, etc.
- [ ] Browser extension to overlay on any learning website
- [ ] User-submitted topics

---

##  Screenshots

<img width="1916" height="933" alt="image" src="https://github.com/user-attachments/assets/1962ef1f-c6f8-4f02-a6aa-0baf4d60b207" />
<img width="1907" height="923" alt="image" src="https://github.com/user-attachments/assets/f76e6ac5-58b6-4cec-bcac-284046375b5e" />


---

##  Contributing

This project is actively in development. Feel free to:
- Open an issue to suggest a new topic
- Submit a PR to add a visual lesson
- Fork and build your own topic library

---

##  Author

**Shahan Ansari**
- GitHub: [@shahanansari](https://github.com/shahanansari)

---

## License

MIT License — free to use, modify, and distribute.

---

Built with a belief that learning should be visually interactive.

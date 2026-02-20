# Lab 1.2

> Foundational React + HTML structure project demonstrating separation of concerns and scalable file organization.

---

## 🧠 Project Overview

This lab focuses on structuring a web project using:

- HTML for foundational layout and frequently changing content
- CSS for styling and visual design
- React (`App.jsx`) for dynamic rendering and component logic

The goal was not just to “make it work,” but to organize the project in a way that supports maintainability and future growth.

---

## 🏗️ Architecture Decisions

### 1️⃣ HTML – For Frequently Changing Content

The `index.html` file was intentionally used to house structural elements and content that may change frequently.

Examples:
- Static headers and navigation
- Metadata
- Elements that do not require React state or dynamic logic

By keeping these in HTML:
- Simple content edits don’t require React rebuilds
- Structure remains clean and accessible
- SEO and document semantics are preserved

---

### 2️⃣ styling.css – For Visual Separation

All styling was moved into `styling.css` instead of embedding styles inline.

This decision:
- Keeps presentation separate from logic
- Makes styling easier to update without touching components
- Improves readability inside `App.jsx`
- Allows global styles to be reused

Example connection in HTML:

```html
<link rel="stylesheet" href="styling.css" />

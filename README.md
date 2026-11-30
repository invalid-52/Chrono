<div align="center">

# CHRONO

### Modern, Developer-Focused Timestamp & Timezone Converter

**Convert timestamps. Understand time.**

[![React 19](https://img.shields.io/badge/React-19.0-61dafb?style=flat-square&logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646cff?style=flat-square&logo=vite)](https://vitejs.dev/)
[![Zero External Date Libs](https://img.shields.io/badge/Dependencies-0%20Date%20Libs-10b981?style=flat-square)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl)
[![Privacy](https://img.shields.io/badge/Privacy-100%25%20Client--Side-6366f1?style=flat-square)](https://github.com/invalid-52/Chrono)
[![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE)

<br />

```
   ┌────────────────────────────────────────────────────────┐
   │  UNIX Timestamp  [ 1756895400 ]   [ Detected: Sec ]   │
   │                          ⇅                             │
   │  Date & Time     [ 2025-09-03 18:00:00 ] (Asia/Kolkata)│
   └────────────────────────────────────────────────────────┘
```

</div>

---

## ⚡ Overview

**CHRONO** is a fast, responsive, client-side web utility engineered for developers, backend engineers, DevOps specialists, and QA teams. 

Designed with a **Linear / Raycast** aesthetic, CHRONO eliminates the friction of working with epoch timestamps, precision scale conversions, daylight saving time transitions, and cross-timezone datetime math.

* **Zero external date libraries** — Powered purely by native JavaScript `Date` and `Intl` APIs.
* **100% Client-Side** — Zero telemetry, no database, no server processing, no third-party tracking.

---

## ✨ Features

### 🔄 Dual-Direction Conversion
- **UNIX → Date & Time**: Instant transformation across seconds, milliseconds, microseconds, and nanoseconds.
- **Date & Time → UNIX**: Pick any date and time under any timezone and get the exact UTC epoch.
- **Instant Direction Swap**: Flip conversion modes with one click while preserving the active timestamp.

### 🧠 Intelligent Precision Detection
- Automatically detects whether an input represents **seconds** (10 digits), **milliseconds** (13 digits), or fractional values.
- Includes manual override controls (`Auto`, `Seconds (s)`, `Milliseconds (ms)`).
- Full support for **negative historical timestamps** (e.g., `-1` $\to$ `1969-12-31T23:59:59.000Z`) and epoch `0`.

### 🌍 Global IANA Timezone Engine
- Comprehensive searchable selector covering standard **IANA timezones**.
- One-click presets: `Local`, `UTC`, `Asia/Kolkata`, `America/New_York`, `Europe/London`, `Asia/Tokyo`, `Europe/Paris`, `Asia/Singapore`, `America/Los_Angeles`, `Asia/Dubai`, `Australia/Sydney`.
- **Timezone-Aware Date Math**: Accurately parses nominal date/time in any selected zone using native iterative offset calculations.

### 🌐 World Clock Comparison Matrix
- Live multi-city matrix comparing the same instant across global regions simultaneously.
- Dynamically add, remove, search, or reset world timezones.

### 📋 1-Click Copy & Micro-Interactions
- Dedicated copy buttons for every output format with `Copied ✓` visual feedback and fallback clipboard support.

### 🔗 Shareable URLs & Quick Presets
- Load timestamps via URL parameters: `?t=1756895400&tz=Asia/Kolkata`.
- Developer presets: `Unix Epoch (0)`, `1 Billion`, `2 Billion`, `Y2K38 (32-bit limit)`.
- Real-time ticking live clock with instant **Use Now** integration.

---

## 📊 Supported Output Formats

| Format | Example | Description |
|---|---|---|
| **UNIX Seconds** | `1756895400` | Standard 10-digit UNIX epoch |
| **UNIX Milliseconds** | `1756895400000` | 13-digit JavaScript timestamp |
| **ISO 8601 (UTC)** | `2025-09-03T12:30:00.000Z` | Standard ISO string |
| **UTC / RFC 2822** | `Wed, 03 Sep 2025 12:30:00 GMT` | Greenwich Mean Time |
| **Selected Timezone** | `Wednesday, Sep 3, 2025, 6:00 PM GMT+5:30` | Formatted in target zone |
| **Local System Time** | `Sep 3, 2025, 6:00:00 PM` | Browser's resolved timezone |
| **Relative Time** | `in 2 years` / `3 hours ago` | Dynamic real-time distance |
| **Calendar Metadata** | `Day 246 of 365 · Week 36` | Day of year, week number & leap year |

---

## 🏗️ Project Architecture

```
Chrono/
├── index.html                  # Semantic HTML5, SEO tags & typography
├── package.json                # Project configuration (React 19, Vite 5)
├── vite.config.js              # Vite bundler configuration
└── src/
    ├── main.jsx                # React application entrypoint
    ├── App.jsx                 # Workspace state coordinator & URL router
    ├── styles.css              # Linear/Raycast design system & tokens
    ├── components/
    │   ├── Header.jsx          # Brand header, share & reset actions
    │   ├── LiveClock.jsx       # Real-time epoch ticker with 'Use Now'
    │   ├── Converter.jsx       # Dual-direction conversion workspace
    │   ├── TimestampInput.jsx  # UNIX input with auto unit detection
    │   ├── DateTimeInput.jsx   # Timezone-aware date & time picker
    │   ├── TimezoneSelector.jsx# Searchable IANA timezone dropdown
    │   ├── OutputGrid.jsx      # Prioritized conversion results
    │   ├── OutputItem.jsx      # Copyable output cards with micro-actions
    │   ├── WorldClock.jsx      # Multi-timezone instant comparison matrix
    │   ├── QuickPresets.jsx    # Developer milestone shortcut pills
    │   └── Footer.jsx          # Privacy guarantee & branding
    ├── hooks/
    │   ├── useLiveTime.js      # Synchronized 1-second interval timer
    │   └── useClipboard.js     # Resilient copy hook with fallback
    └── utils/
        ├── timestamp.js        # Parsing, unit heuristics & relative time
        ├── timezone.js         # IANA registry, search & timezone-aware math
        └── formatting.js       # Standardized English formatting & outputs
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.0.0 or higher)
- npm or yarn / pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/invalid-52/Chrono.git

# Navigate into the project folder
cd Chrono

# Install dependencies
npm install
```

### Local Development

```bash
npm run dev
```

Visit `http://localhost:5173/` in your browser.

### Production Build

```bash
# Build optimized static bundle
npm run build

# Preview production build locally
npm run preview
```

---

## ⌨️ Shortcuts & URL Parameters

| Action | Shortcut / Parameter | Description |
|---|---|---|
| **Clear Workspace** | <kbd>Esc</kbd> | Clears all input fields |
| **Direct Timestamp URL** | `?t=1756895400` | Automatically populates timestamp |
| **Timezone Param** | `?tz=Asia/Kolkata` | Automatically sets active timezone |
| **Share Link** | `Share` button | Copies shareable URL to clipboard |

---

## 🔒 Privacy & Security

* **100% Client-Side**: All conversions, date parsing, and timezone calculations happen locally in your browser.
* **No Telemetry**: No cookies, no trackers, no external API calls, and zero data collection.

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.

---

<div align="center">

Crafted with precision by **RHLIVERSE**

</div>

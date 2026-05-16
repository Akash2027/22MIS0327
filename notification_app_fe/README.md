# Campus Notifications App

This is a simple React-based web application built for a campus notification system. It shows different types of notifications like placements, events, and results in a clean and easy-to-use interface.

---

## What this project does

The app fetches notifications from a backend API and displays them in two views:

- **All Notifications** – shows everything received from the API
- **Priority Notifications** – shows the most important ones first (Top 10)

Users can also click on a notification to mark it as viewed, which changes its appearance.

---

## Features

- Displays real-time notifications from API
- Priority view based on type and recency
  - Placement notifications are given highest priority
  - Results are next
  - Events are lowest
- Separate pages for All and Priority notifications
- Click to mark notifications as viewed (saved in browser)
- Basic logging added for debugging and tracking API calls

---

## How priority is calculated

Notifications are sorted based on:

1. Type of notification  
   (Placement > Result > Event)

2. Timestamp  
   (Newer notifications are shown first)

Then the top 10 are displayed in the Priority section.

---

## Tech used

- React (Vite)
- JavaScript
- Fetch API
- LocalStorage (for viewed state)
- Simple custom logging utility

---

## How to run this project

```bash
npm install
npm run dev
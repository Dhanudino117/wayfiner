# 🌍 Wayfiner – Real-Time AI Trip Planner (Backend)

Wayfiner is a **real-time AI-powered trip planning backend** that generates **realistic, day-wise travel itineraries** using **live data from Google APIs and event platforms**, combined with **Gemini AI for intelligent planning and structuring**.

Unlike traditional AI trip planners that hallucinate locations, Wayfiner strictly uses **real-world data** and applies AI only to **organize and optimize** that data.

---

## 📌 Overview

Planning trips is time-consuming and often unreliable due to:
- Fake or outdated recommendations
- Lack of live event information
- Poorly structured itineraries
- Overuse of AI hallucinations

**Wayfiner solves this problem** by fetching **real attractions, restaurants, and live events**, then using AI to create a **practical and realistic itinerary** based on user preferences.

---

## 🎯 Problem Statement

> Travelers struggle to plan efficient trips because data about attractions, food, and events is scattered across platforms and often outdated. Existing AI planners generate unrealistic or fictional itineraries, reducing trust and usability.

---

## ✅ Solution Approach

Wayfiner follows a **data-first, AI-second** architecture:

1. User submits destination and travel dates
2. Backend fetches **real places and restaurants** using Google Places API
3. Backend fetches **live events** using Ticketmaster API
4. Gemini AI **organizes the real data** into a structured itinerary
5. A clean, frontend-ready JSON itinerary is returned

> 🚫 AI is **not allowed to invent data**  
> ✅ AI is used only for reasoning and structuring

---

## 🧠 System Architecture


---

## 🚀 Key Features

- ✅ Real tourist attractions and landmarks
- ✅ Real restaurants and food places
- ✅ Live events happening during travel dates
- ✅ AI-powered day-wise itinerary generation
- ✅ No mock data or hardcoded itineraries
- ✅ Scalable backend architecture
- ✅ Frontend-ready structured JSON output

---

## 🛠️ Tech Stack

### Backend
- **Node.js** – Runtime environment
- **Express.js** – REST API framework
- **MongoDB** – Database (future trip persistence)
- **Mongoose** – MongoDB ODM

### APIs & AI
- **Google Places API** – Attractions & restaurants
- **Ticketmaster API** – Live events
- **Google Gemini AI** – Intelligent itinerary planning

### Tools & Libraries
- dotenv – Environment variables
- cors – Cross-origin support
- node-fetch – API requests

---




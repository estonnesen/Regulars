# PRD: Regular — Restaurant Loyalty & Recognition App

## Overview

A lightweight app that helps restaurants recognize and reward their regulars, while giving patrons a shareable badge of loyalty.

## Target Users

- **Restaurant owners/managers** at independent restaurants who want to identify and retain repeat customers
- **Patrons** who frequent local restaurants and want recognition and a shareable profile of their regular spots

---

## User Roles

### Patron

- Check in via QR code or host confirmation
- Earn regular status based on visit frequency
- Share a public profile showcasing regular spots
- Control privacy settings (visibility to friends, hidden, etc.)

### Restaurant

- Define regular tiers with configurable thresholds (e.g. 2x / 4x / 10x visits per month)
- View metrics on their regulars
- Generate daily rotating QR codes (UUID-based) for check-ins

---

## Core Mechanics

### Check-In System

- Each restaurant receives a daily rotating QR code (UUID-based)
- Patrons check in by scanning the QR code or asking the host
- Check-ins increment visit counts toward regular status
- Regular status is earned when a patron hits a restaurant's defined threshold

### Patron Profiles

- Public, shareable page
- Displays restaurants where the patron is a regular
- Optional share copy (e.g. "Check out my regular spots!")
- Privacy controls for profile visibility

### Restaurant Profiles

- Public-facing page
- Displays total number of regulars
- Optional visibility rules: patron names visible only to friends (or hidden entirely)

---

## MVP User Flows

<!-- TODO: Define 3-5 step-by-step flows. Examples to consider:
- Patron signs up and checks in for the first time
- Patron hits a tier threshold and earns regular status
- Restaurant owner signs up and configures their tiers
- Restaurant owner generates/views their daily QR code
- Patron shares their profile
-->

## Out of Scope (MVP)

<!-- TODO: List everything you're NOT building yet. Examples to consider:
- Rewards / discounts / perks redemption
- Payment processing
- Push notifications
- Multi-location restaurant support
- Social features (following, feeds, comments)
- Analytics dashboards for restaurant owners
- Patron-to-patron interactions
- Native mobile app (PWA or web-only for MVP?)
-->

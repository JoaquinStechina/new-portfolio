---
name: Joaquín Stechina, portfolio
description: A hand of foil trading cards on a near-black table
colors:
  table: "oklch(0.142 0.018 8)"
  felt: "oklch(0.2 0.034 8)"
  felt-raised: "oklch(0.265 0.05 8)"
  cream: "oklch(0.935 0.036 75)"
  cream-muted: "oklch(0.77 0.036 60)"
  ink: "oklch(0.175 0.04 5)"
  ink-hover: "oklch(0.29 0.07 5)"
  amber: "oklch(0.82 0.155 76)"
  amber-hover: "oklch(0.88 0.14 80)"
  field: "oklch(0.955 0.04 82)"
  field-hint: "oklch(0.44 0.05 40)"
  error-on-card: "oklch(0.4 0.17 27)"
  felt-hover: "oklch(0.34 0.07 8)"
  suit-frontend: "oklch(0.76 0.12 258)"
  suit-backend: "oklch(0.73 0.165 32)"
  suit-design: "oklch(0.86 0.15 122)"
typography:
  display:
    fontFamily: "Lilita One, sans-serif"
    fontSize: "min(7.7vw, 13svh, 8rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.005em"
  headline:
    fontFamily: "Lilita One, sans-serif"
    fontSize: "clamp(2.25rem, 4.5vw, 3.75rem)"
    fontWeight: 400
    lineHeight: 1.05
  title:
    fontFamily: "Lilita One, sans-serif"
    fontSize: "clamp(1.4rem, 3.2vw, 2.5rem)"
    fontWeight: 400
    lineHeight: 1.05
  body:
    fontFamily: "Rubik, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Rubik, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  control: "0.75rem"
  card-button: "0.625rem"
  job-card: "1.25rem"
  contact-card: "1.5rem"
components:
  button-primary:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 1.25rem"
    height: "2.75rem"
  button-primary-hover:
    backgroundColor: "{colors.amber-hover}"
  button-on-card:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    rounded: "{rounded.card-button}"
    padding: "0 1.05rem 0 0.9rem"
    height: "2.75rem"
  button-on-card-hover:
    backgroundColor: "{colors.ink-hover}"
  chip:
    backgroundColor: "{colors.felt}"
    textColor: "{colors.cream}"
    rounded: "{rounded.control}"
    padding: "0.5rem 1rem 0.5rem 0.75rem"
  chip-hover:
    backgroundColor: "{colors.felt-raised}"
  input-on-card:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.75rem 1rem"
---

# Design System: Joaquín Stechina, portfolio

## Overview

**Creative North Star: "The hand you were dealt"**

The page is a dark card table. Projects are foil trading cards held in a fan: you flick through them, tilt the front one to catch the light, and turn it over to read the back. The rest of the page keeps playing the same game. Skills are the suits printed on the cards, the work history is a solitaire cascade, and the contact form is the last card.

The table stays quiet so the cards can be loud. Everything that is not a card is near-black, cream, or amber.

**Key Characteristics:**

- Near-black ground with a trace of wine, never pure black
- Flat, saturated card stock with dark ink printed on it
- One heavy, rounded display face for names and headings
- Real light: a WebGL foil that answers to the pointer
- Things are dealt, turned, and settled; nothing fades in on scroll

## Colors

A dark, warm, almost neutral table that lets eleven bright card stocks do the talking.

### Primary

- **Amber** (`oklch(0.82 0.155 76)`): the contact button, the rotating text under the name, focus rings, and the contact card.

### Secondary

- **Frontend blue** (`oklch(0.76 0.12 258)`), **Backend coral** (`oklch(0.73 0.165 32)`), **Design lime** (`oklch(0.86 0.15 122)`): the three suits. Used on the suit words and their marks.

### Neutral

- **Table** (`oklch(0.142 0.018 8)`): the page.
- **Felt** (`oklch(0.2 0.034 8)`) and **Raised felt** (`oklch(0.265 0.05 8)`): chips and quiet controls, and their hover. Arrows go one step lighter (`oklch(0.34 0.07 8)`).
- **Cream** (`oklch(0.935 0.036 75)`) and **Muted cream** (`oklch(0.77 0.036 60)`): text on the table.
- **Ink** (`oklch(0.175 0.04 5)`): text and buttons on card stock.
- **Hint** (`oklch(0.44 0.05 40)`) and **Error red** (`oklch(0.4 0.17 27)`): placeholders and failed fields on the contact card.

Card stocks live in `components/Projects/projects.json` (`color`), one per project. Work-history stocks are deep versions, lightness 0.35 to 0.36, that carry cream text (`STOCKS` in `Experiences.tsx`).

### Named Rules

**The Quiet Table Rule.** Colour belongs to cards. A new element that lies on the table is felt, cream, or amber.

**The Ink on Stock Rule.** Project card stock is light or mid-toned, and its text is always ink. If ink is hard to read on a colour, change the colour.

## Typography

**Display Font:** Lilita One, self-hosted, one weight.
**Body Font:** Rubik, self-hosted, variable from 300 to 900.

Lilita One is heavy and rounded, like the name on a game box. Rubik shares its soft corners and stays readable on bright stock.

### Hierarchy

- **Display** (400, `min(7.7vw, 13svh, 8rem)`, 1): the name. One line from 640px, two lines below.
- **Headline** (400, `clamp(2.25rem, 4.5vw, 3.75rem)`, 1.05): section headings.
- **Suit word** (400, `min(6.6vw, 6rem)` from 640px, 0.9): Backend, Frontend, Design. Never larger than the name.
- **Title** (400): card names at 9% of the card width, 7% for long names. Company names at `clamp(1.4rem, 3.2vw, 2.5rem)`.
- **Body** (400, 1.0625rem, 1.6): up to 68 characters per line.
- **Label** (500, 0.9375rem and up): buttons, links, chips.

Never set text under 0.875rem.

## Layout

Sections share a 84rem column with 1.25rem side padding on phones and 2.5rem from 640px. The hand is the exception: it runs off both edges.

Cards size themselves from the screen: `clamp(min(76vw, 264px), min(76vw, 41svh, (100svh - 20rem) / 1.45), 440px)` wide, 1.45 times as tall. Everything inside a card is a percentage of its width (`--u` is 1%), so a card keeps its proportions at any size.

Cards pivot on one point 3.9 card-widths below their top edge. The front card stands upright. The others sit at `4.4 + 7.8 × distance` degrees.

The section links collapse into a menu below 1024px.

## Elevation & Depth

Depth is physical: cards overlap, tilt in perspective, and drop a shadow on the table. Controls and chips are flat.

### Shadow Vocabulary

- **Under a project card** (a blurred, near-black shape, 5% of the card width): follows the tilt.
- **Between stacked job cards** (`0 -10px 22px -8px oklch(0.05 0.02 8 / 65%)`): each card shades the one it covers.

## Shapes

Rounded, like card stock. Project cards round at 5% of their width, job cards at 1.25rem, the contact card at 1.5rem, and controls at 0.75rem. No borders: edges come from colour.

## Components

### Buttons

- **Primary:** amber with ink text, 0.75rem corners, 2.75rem tall. Lightens on hover.
- **On a card:** ink with cream text. Lightens to `oklch(0.29 0.07 5)` on hover.
- **Quiet:** no fill or raised felt, for arrows, menu, and links in the bar.
- **Focus:** a 3px outline, 3px away. Amber on the table, ink on bright stock.

### Chips

Tool chips are felt with the tool's logo and name, and link to its site. They turn raised felt on hover.

### Inputs

The form is the last card: amber stock, a name strip, the three suits, and a still foil print. Pale cream fields, ink text, no visible border. Focus draws a 2px ink border; an invalid field draws a red one.

### Project card (signature)

Front: name, suits, picture, tools, one line, and a button to turn it over. A drawn picture is labelled "Illustration". Back: an ink panel inside a frame of the card's stock, with the full description and links. Resting cards on the right mirror their text, because only their right edge shows.

### Foil (signature)

Foil is cut into rays, bars, shards, waves, or confetti, and a seed changes the angle and scale so no two cards match. Every card carries a still print. The card in play gets the live WebGL sheet, where each piece lights up at its own tilt. Over the picture the foil drops to 22%, so the project stays readable. Without WebGL, a plain gradient sheen remains.

### Job cards

An accordion laid out as a solitaire cascade, each card overlapping the last by 1.5rem.

## Do's and Don'ts

### Do:

- **Do** give a new project its own stock colour, foil, and suits in `projects.json`.
- **Do** keep the contact button in the bar at every width.
- **Do** settle movement with `cubic-bezier(0.16, 1, 0.3, 1)` in roughly 600ms.
- **Do** give every movement a still version for `prefers-reduced-motion`.
- **Do** stop animation when it leaves the screen.

### Don't:

- **Don't** lighten the ground. The page stays near-black.
- **Don't** spread foil beyond the project cards and the contact card.
- **Don't** fade sections in on scroll. Content is there from the first frame.
- **Don't** put amber on something that is not an action, the rotating text, or the contact card.

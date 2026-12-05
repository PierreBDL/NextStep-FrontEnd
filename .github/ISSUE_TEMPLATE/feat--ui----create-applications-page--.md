---
name: 'Feat [UI] : Create applications Page  '
about: New feature
title: ''
labels: enhancement
assignees: PierreBDL
type: Feature

---

## Expected behaviour:
The goal of the website is to centralize job applications, so it needs a page to view all of the user's applications. The layout should be a Kanban board.

## Acceptance criteria:
- [ ] Create the Kanban board (À postuler, Envoyée, Relance, Entretien, Acceptée, Refusée)
- [ ] Apply Tailwind CSS styles
- [ ] Design the application card
- [ ] User can move cards

## Suggested Component Structure
```
src/
├── pages/
│   └── ApplicationsPage.tsx
├── hooks/
│   └── Candidate.tsx
├── components/
│   ├── ApplicationCard.tsx
│   └── SingleApplicationCard.tsx
├── App.jsx
└── index.css
```

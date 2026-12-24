# Taskflow

[![CI](https://github.com/dorofeevb1/taskflow/actions/workflows/ci.yml/badge.svg)](https://github.com/dorofeevb1/taskflow/actions/workflows/ci.yml)

Kanban board for managing tasks.

Built with React, TypeScript and Zustand.

## What it can do

- add, edit and delete tasks
- move tasks between columns with drag and drop
- add, rename and delete columns
- set task priority
- save board state in localStorage
- export the board to JSON

## Run

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Tests

`ash
npm test   # vitest: store and localStorage persistence
npm run lint
`

## Stack

React · TypeScript · Vite · Zustand · SCSS · dnd-kit · Tabler Icons

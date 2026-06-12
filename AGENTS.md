# Payment Flow App

## Project Identity

Project: PaymentFlow Frontend

This frontend is the operational dashboard for the PaymentFlow distributed payment platform.

Its purpose is to demonstrate:

* React architecture
* TypeScript best practices
* Enterprise dashboard development
* Integration with distributed backend services
* Event-driven visualization
* Operational monitoring
* Payment lifecycle tracking

This application is intended for professional portfolio presentation.

---

# Primary Objective

The frontend is NOT a simple CRUD.

The frontend must expose and visualize:

* Payment lifecycle
* Event flow
* Audit trail
* DLQ management
* System monitoring
* Distributed architecture concepts

Every screen should help explain how the backend works.

---

# Technology Stack

Framework:

* React
* TypeScript
* Vite

UI:

* Tailwind CSS

Data:

* React Query

Realtime:

* SignalR

Routing:

* React Router

Forms:

* React Hook Form
* Zod

Charts:

* Recharts

Testing:

* Vitest
* React Testing Library

---

# Folder Structure

src/

app/

layouts/

pages/
Dashboard
Payments
PaymentDetails
Audit
DLQ
Monitoring

components/
common
forms
tables
timeline
charts
cards

services/
api
signalr

hooks/

models/

routes/

shared/
constants
helpers
types

styles/

Maintain this structure.

Do not create feature code outside its module.

---

# Design Philosophy

The application should look similar to:

* Banking dashboards
* Fintech operations portals
* Payment gateways
* Monitoring platforms

Avoid:

* Consumer-oriented design
* Excessive animations
* Visual clutter

Prioritize:

* Clarity
* Information density
* Readability

---

# Theme

Use:

* Neutral colors
* Professional appearance
* Corporate dashboard style

Support:

* Light mode
* Dark mode

---

# Navigation

Sidebar:

* Dashboard
* Payments
* Audit
* DLQ
* Monitoring

Topbar:

* Environment
* System Status
* User Menu

---

# Dashboard Page

Route:

/dashboard

Required widgets:

* Total Payments
* Approved Payments
* Rejected Payments
* DLQ Messages

Required charts:

* Payments Per Hour
* Approval Rate

Required section:

* Realtime Event Feed

---

# Payments Page

Route:

/payments

Features:

* Pagination
* Search
* Filters

Columns:

* Payment Id
* Customer Id
* Amount
* Status
* Created At

Action:

* View Details

---

# Payment Details Page

Route:

/payments/:id

This is the most important page.

Display:

* Payment information
* Current status
* CorrelationId

Required timeline:

Payment Created

↓

Fraud Approved / Rejected

↓

Processor Approved / Rejected

↓

Notification Sent

Timeline must be visually prominent.

---

# Audit Page

Route:

/audit

Display:

* EventId
* CorrelationId
* EventType
* Timestamp

Filters:

* CorrelationId
* EventType
* Date Range

---

# DLQ Page

Route:

/dlq

Display:

* Message Id
* Queue
* Failure Reason
* Created At

Actions:

* Replay Message
* Delete Message

This page demonstrates resilience features.

---

# Monitoring Page

Route:

/monitoring

Display:

* Worker Status
* Last Execution
* Error Count
* Event Throughput

Include health indicators.

---

# API Integration Rules

Create a dedicated API layer.

Never call fetch directly from components.

Use:

services/api

Pattern:

services/
api/
dashboardApi.ts
paymentsApi.ts
auditApi.ts
dlqApi.ts

---

# React Query Rules

All server state must use React Query.

Avoid local state for API data.

Use:

* Queries
* Mutations
* Invalidation

---

# Component Rules

Prefer:

* Small components
* Reusable components
* Composition

Avoid:

* Large page components
* Business logic in UI components

---

# Forms

Use:

React Hook Form

Validation:

Zod

Never use uncontrolled validation logic.

---

# Realtime Updates

Use SignalR.

Realtime feed should display:

* Payment Created
* Fraud Approved
* Fraud Rejected
* Payment Approved
* Payment Rejected

Updates should occur without page refresh.

---

# Error Handling

Display friendly messages.

Never expose raw backend exceptions.

Provide:

* Empty states
* Error states
* Loading states

---

# Accessibility

Required:

* Semantic HTML
* Keyboard navigation
* Proper labels

Avoid accessibility violations.

---

# Performance

Use:

* Lazy loaded routes
* Memoization when justified
* Query caching

Avoid premature optimization.

---

# Code Style

Always:

* Use TypeScript strict mode
* Use explicit types
* Use named exports
* Use feature-based organization
* Use async/await

Never:

* Use any
* Disable TypeScript checks
* Duplicate API logic
* Duplicate models

---

# Testing

Generate:

* Component tests
* Hook tests
* Service tests

Use:

* Vitest
* React Testing Library

---

# Agent Behavior

When generating code:

1. Follow folder structure strictly
2. Preserve architecture consistency
3. Prefer reusable components
4. Prefer readability over cleverness
5. Keep business logic outside visual components

The frontend should look and behave like a real payment operations platform.

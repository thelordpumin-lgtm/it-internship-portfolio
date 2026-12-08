# Dormitory Internet Network Management

A web app for dormitory operators to check room connectivity, manage MikroTik RouterOS settings, and track internet bills. The web interface uses React, and a Node.js backend connects to RouterOS via its REST API.

## Implementation

The room layout can change as the building changes. The shared room model derives room numbers from per-floor counts and preserves room references from older data, including entries from billing and device records. The React form validates the room count for each floor and shows the result of saving without reloading the page.

- [Room model](shared/rooms.js) · Generates room numbers and keeps older data compatible.
- [Room layout form](src/RoomLayout.jsx) · Shows the React form, edited state, and API error feedback.

## Security monitoring

The dashboard includes a web access log for sign-ins and configuration requests. Its alert logic groups related sign-in events and assigns priorities so an operator can review them. The code sample uses event records as input and contains no operational logs.

- [Access-event triage](src/security-triage.js) · Prioritizes sign-in events and groups related alerts.

**Status** · Development prototype tested with a RouterOS lab connection. Production deployment is unverified.

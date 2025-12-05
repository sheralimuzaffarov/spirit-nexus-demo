# Spiritual Energy Monitoring Dashboard

A production-ready, real-time monitoring dashboard for a ghost-hunting organization in Tokyo. Operators can see spiritual energy anomalies in real-time and send capture squads to contain them.

## Tech Stack

- **React 18+** - UI library with hooks and memoization
- **Next.js 16** (App Router) - React framework with server components
- **TypeScript** (strict mode) - Type safety at compile and runtime
- **Feature Sliced Design (FSD)** - Scalable architecture methodology
- **TanStack Query** - Data fetching, caching, and state management
- **SCSS Modules** - Scoped styling with design tokens
- **Zod** - Runtime validation and type inference
- **Server-Sent Events (SSE)** - Real-time one-way updates
- **Docker + Docker Compose** - Production containerization

## Architecture Overview

### Feature Sliced Design (FSD) Structure

```
┌─────────────────────────────────────────────────────────────┐
│                         APP LAYER                            │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   /monitoring│  │  /api/...    │  │   layout.tsx │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                            ▲
                            │ imports only
┌─────────────────────────────────────────────────────────────┐
│                      WIDGETS LAYER                           │
│  ┌──────────────┐  ┌──────────────┐                        │
│  │ anomaly-list │  │monitoring-   │                        │
│  │              │  │dashboard     │                        │
│  └──────────────┘  └──────────────┘                        │
└─────────────────────────────────────────────────────────────┘
                            ▲
                            │ imports only
┌─────────────────────────────────────────────────────────────┐
│                      FEATURES LAYER                          │
│  ┌──────────────┐  ┌──────────────┐                        │
│  │capture-      │  │monitor-      │                        │
│  │anomaly       │  │anomalies     │                        │
│  └──────────────┘  └──────────────┘                        │
└─────────────────────────────────────────────────────────────┘
                            ▲
                            │ imports only
┌─────────────────────────────────────────────────────────────┐
│                      ENTITIES LAYER                          │
│  ┌──────────────┐                                           │
│  │   anomaly    │  (ui, model, api, lib)                    │
│  └──────────────┘                                           │
└─────────────────────────────────────────────────────────────┘
                            ▲
                            │ imports only
┌─────────────────────────────────────────────────────────────┐
│                       SHARED LAYER                           │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │    ui    │  │   lib    │  │   api    │  │  config  │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────────────────────────────────────────┘
```

### FSD Architecture Principles

**Layer Hierarchy** (strict import rules):
- `shared` → `entities` → `features` → `widgets` → `app`
- Each layer can ONLY import from lower layers
- No circular dependencies or cross-layer violations

**Slice Structure** (within each layer):
```
/anomaly
  /ui          # React components (presentation only)
  /model       # Business logic, hooks, state management
  /api         # API calls, data fetching
  /lib         # Utilities specific to this slice
  /index.ts    # Public API exports
```

**Key Benefits**:
- **Scalability**: Easy to add new features without affecting existing code
- **Maintainability**: Clear separation of concerns
- **Testability**: Isolated units with clear dependencies
- **Team Collaboration**: Multiple developers can work on different layers

## Detailed Architecture

### Data Flow

```
┌─────────────┐
│   Browser    │
└──────┬──────┘
       │
       ├─→ GET /api/anomalies ──→ TanStack Query Cache
       │
       ├─→ POST /api/capture ────→ Optimistic Update ──→ Rollback on Error
       │
       └─→ GET /api/sse ─────────→ Real-time Updates ──→ Cache Update
```

### Optimistic Updates Deep Dive

**Implementation Flow**:

1. **User Action**: Click "Capture" button
2. **onMutate** (TanStack Query):
   - Cancel any in-flight queries
   - Snapshot current cache state
   - **Immediately update UI** to "Captured" status
   - Return snapshot for potential rollback
3. **API Call**: POST request sent to `/api/capture`
4. **Success Path**:
   - Server responds with success
   - Cache invalidated
   - Fresh data fetched (confirms optimistic update)
5. **Error Path** (30% probability):
   - Server responds with error
   - **Rollback**: Restore previous cache state
   - Show error notification
   - UI returns to "Active" status

**Why Optimistic Updates?**
- **Perceived Performance**: Instant feedback improves UX
- **Network Resilience**: Works even with slow connections
- **Error Recovery**: Automatic rollback maintains data consistency

**Trade-offs**:
- ✅ Better UX (instant feedback)
- ✅ Works offline (until network request fails)
- ⚠️ Requires rollback logic
- ⚠️ Can show incorrect state briefly on error

### Real-Time SSE Logic Deep Dive

**Connection Lifecycle**:

```
Client                    Server
  │                         │
  ├─→ GET /api/sse ────────→│
  │                         │
  │←─── 200 OK ──────────────┤
  │←─── text/event-stream ──┤
  │                         │
  │                         │ [Every 5 seconds]
  │                         │ 1. Select random anomaly
  │                         │ 2. Update threat level
  │                         │ 3. Send SSE event
  │←─── data: {...} ────────┤
  │                         │
  │ [Client Processing]     │
  │ 1. Parse JSON           │
  │ 2. Update Query Cache   │
  │ 3. React re-renders      │
  │                         │
  │ [On Error]              │
  │←─── Connection Error ───┤
  │                         │
  │ [Auto Reconnect]        │
  │ (Exponential backoff)   │
  │                         │
```

**SSE vs WebSocket Decision**:

| Aspect | SSE (Chosen) | WebSocket |
|--------|--------------|-----------|
| Direction | One-way (server→client) | Bidirectional |
| Overhead | Lower | Higher |
| Reconnection | Automatic | Manual |
| Firewall | Works everywhere | May be blocked |
| Use Case | ✅ Real-time updates | ❌ Not needed |

**Why SSE?**
- Perfect for one-way server-to-client updates
- Automatic reconnection built into browser
- Lower overhead than WebSocket
- Works through all firewalls/proxies
- No need for bidirectional communication

**Performance Optimizations**:
- Only update cache if threat level actually changed
- Selective cache updates (single item, not full list)
- Memoized components prevent unnecessary re-renders
- StaleTime: 30s (balance freshness vs. network requests)

## Performance Optimizations

### React Optimizations

1. **React.memo**: AnomalyCard wrapped to prevent re-renders when props unchanged
2. **useMemo**: Sorted anomalies list memoized to avoid recalculation
3. **useCallback**: Event handlers memoized to prevent child re-renders
4. **Selective Updates**: Only changed cards re-render, not entire list

### TanStack Query Optimizations

1. **StaleTime**: 30 seconds (data considered fresh for 30s)
2. **GC Time**: 5 minutes (cache kept for 5min after unmount)
3. **Selective Invalidation**: Only invalidate specific queries
4. **Optimistic Updates**: Instant UI feedback without waiting for server

### Cache Update Strategy

```typescript
// Only update if threat level actually changed
queryClient.setQueryData<Anomaly[]>(["anomalies"], (old) => {
  if (!old) return old;
  return old.map((anomaly) => {
    if (anomaly.id === data.id && anomaly.threatLevel !== data.threatLevel) {
      return { ...anomaly, threatLevel: data.threatLevel };
    }
    return anomaly; // Return same reference if unchanged
  });
});
```

**Benefits**:
- React sees same object reference → no re-render
- Only changed items trigger updates
- Prevents unnecessary component re-renders

## Trade-offs & Decisions

### 1. FSD Architecture

**Decision**: Use Feature Sliced Design instead of traditional folder-by-type

**Trade-offs**:
- ✅ Better scalability for large teams
- ✅ Clear dependency rules
- ✅ Easy to locate code by feature
- ⚠️ More initial setup
- ⚠️ Requires discipline to maintain boundaries

**Why**: Interview demonstrates understanding of scalable architecture patterns

### 2. SCSS Modules vs Tailwind

**Decision**: SCSS Modules with design tokens

**Trade-offs**:
- ✅ Full control over styling
- ✅ Design tokens for consistency
- ✅ No runtime CSS-in-JS overhead
- ⚠️ More verbose than utility classes
- ⚠️ Requires manual token management

**Why**: Requirement specified SCSS Modules only

### 3. Optimistic Updates

**Decision**: Implement optimistic updates with rollback

**Trade-offs**:
- ✅ Instant user feedback
- ✅ Better perceived performance
- ⚠️ More complex error handling
- ⚠️ Potential for brief incorrect state

**Why**: Professional UX pattern, demonstrates error handling skills

### 4. SSE vs Polling

**Decision**: Server-Sent Events for real-time updates

**Trade-offs**:
- ✅ True real-time (no polling delay)
- ✅ Lower server load
- ✅ Automatic reconnection
- ⚠️ Requires persistent connection
- ⚠️ More complex than simple polling

**Why**: Demonstrates understanding of real-time communication patterns

### 5. TanStack Query vs Redux

**Decision**: TanStack Query for server state

**Trade-offs**:
- ✅ Built-in caching and invalidation
- ✅ Automatic refetching
- ✅ Optimistic updates support
- ⚠️ Learning curve
- ⚠️ Less control than Redux

**Why**: Modern best practice for server state management

## Project Structure

```
/app                    # Next.js App Router
  /api                  # API route handlers
    /anomalies         # GET anomalies list
    /capture           # POST capture anomaly
    /sse               # GET SSE stream
  /monitoring          # Monitoring page
  layout.tsx           # Root layout with providers
  globals.css          # Global styles and design tokens

/shared                 # Shared layer
  /ui                  # Shared UI components
    /providers         # React Query provider
    /notification      # Toast notifications
    /skeleton          # Loading skeletons
    /empty-state       # Empty state component
    /error-state       # Error state component
  /lib                 # Shared libraries
    /design-tokens.ts  # Design system tokens
    /constants.ts      # Application constants
    /react-query.ts    # QueryClient config
    /sse-client.ts     # SSE client utility
    /logger.ts         # Development logger
    /notification-store.tsx # Notification state

/entities               # Business entities
  /anomaly
    /ui                # AnomalyCard component
    /model             # useAnomalies hook
    /api               # API functions
    /lib               # Domain types
    /index.ts          # Public API

/features               # Business features
  /capture-anomaly
    /model             # useCaptureAnomaly hook
    /ui                # CaptureButton component
    /index.ts          # Public API
  /monitor-anomalies
    /model             # useAnomalyUpdates hook
    /index.ts          # Public API

/widgets                # Composite components
  /anomaly-list
    /ui                # AnomalyList component
    /index.ts          # Public API
  /monitoring-dashboard
    /ui                # MonitoringDashboard component
    /index.ts          # Public API
```

## Local Development

### Prerequisites

- Node.js 20+
- npm or yarn

### Setup

```bash
# Clone repository
git clone <repository-url>
cd monitoring-dashboard

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit [http://localhost:3000/monitoring](http://localhost:3000/monitoring)

### Available Scripts

- `npm run dev` - Development server with hot reload
- `npm run build` - Production build
- `npm run start` - Production server
- `npm run lint` - ESLint check

## Docker Deployment

### One-Command Launch

```bash
docker-compose up --build
```

Access at [http://localhost:3000/monitoring](http://localhost:3000/monitoring)

### Docker Features

- **Multi-stage build**: Optimized image size
- **Health checks**: Automatic container health monitoring
- **Resource limits**: CPU and memory constraints
- **Non-root user**: Security best practices

### Docker Commands

```bash
# Build and start
docker-compose up --build

# Start in background
docker-compose up -d

# View logs
docker-compose logs -f

# Stop containers
docker-compose down
```

## API Endpoints

### GET `/api/anomalies`

Returns list of all anomalies with Zod validation.

**Response**:
```json
{
  "anomalies": [
    {
      "id": "1",
      "name": "Kitsune",
      "threatLevel": "High",
      "location": "Shibuya",
      "status": "Active"
    }
  ]
}
```

### POST `/api/capture`

Captures an anomaly. 30% probability of error for demonstration.

**Request**:
```json
{ "id": "1" }
```

**Success Response**:
```json
{
  "success": true,
  "anomaly": { ... }
}
```

**Error Response** (30% chance):
```json
{
  "success": false,
  "error": "Capture squad failed to contain the anomaly"
}
```

### GET `/api/sse`

Server-Sent Events stream for real-time updates.

**Event Format**:
```
data: {"id":"1","threatLevel":"Critical"}

```

## Accessibility (A11Y)

- **ARIA Labels**: All interactive elements properly labeled
- **Keyboard Navigation**: Full keyboard support
- **Focus Management**: Visible focus indicators
- **Screen Readers**: Semantic HTML and ARIA attributes
- **Color Contrast**: WCAG AA compliant for all threat levels

## Code Quality

- **TypeScript Strict Mode**: Full type safety
- **Zod Validation**: Runtime type checking
- **ESLint + Prettier**: Code consistency
- **No Inline Styles**: All styles in SCSS Modules
- **JSDoc Comments**: Complex logic documented
- **No Magic Numbers**: All constants extracted
- **No TODOs**: Production-ready code

## Interview Talking Points

### Architecture Decisions

1. **FSD**: "I chose Feature Sliced Design to demonstrate understanding of scalable architecture. It enforces clear boundaries and makes the codebase maintainable as it grows."

2. **Optimistic Updates**: "I implemented optimistic updates to provide instant feedback. The rollback mechanism ensures data consistency even when the API call fails."

3. **SSE**: "I used Server-Sent Events instead of WebSockets because we only need one-way communication. SSE has automatic reconnection and works through all firewalls."

4. **Performance**: "I optimized with React.memo, useMemo, and selective cache updates to prevent unnecessary re-renders. Only changed items trigger updates."

5. **Type Safety**: "I used Zod for runtime validation in addition to TypeScript. This catches type errors at runtime that TypeScript might miss."

### Technical Highlights

- **Real-time Updates**: SSE with automatic reconnection
- **Error Handling**: Optimistic updates with rollback
- **Performance**: Memoization and selective updates
- **Accessibility**: WCAG AA compliant
- **Production Ready**: Docker, health checks, error boundaries

## License

This project is for interview preparation purposes.

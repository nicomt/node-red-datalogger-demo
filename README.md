# Node-RED Data Logger (Demo)

Simple self‑contained Node-RED example that logs latency to https://dns.google website in a local SQLite database.

## Getting Started
### Prerequisites
- [Docker](https://docs.docker.com/engine/install/)

### Install and Run
```bash
docker compose up -d --build
```

### Usage
Once running open the Node-RED editor: http://localhost:1880

#### Other Links
- Demo Dashboard: http://localhost:1880/api/dashboard/home
- Database Download: http://localhost:1880/api/telemetry.db


## Database Schema

```sql
CREATE TABLE IF NOT EXISTS latency_telemetry (
  timestamp INTEGER PRIMARY KEY, -- seconds since epoch 1970-01-01
  latency REAL NOT NULL
);
```

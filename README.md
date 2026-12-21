# sprint-prep

Status: Week 0

## Project goal

A TypeScript and Postgres service, built up one week at a time. Week 0 lays the foundation: a strict TypeScript setup, a containerised app and database, and a health check that proves they can talk to each other.

## Run it

You need [Podman](https://podman.io/docs/installation) and [podman-compose](https://github.com/containers/podman-compose). Docker is not needed. On macOS:

```bash
brew install podman podman-compose
podman machine init   # first time only
podman machine start  # skip if it is already running
```

Then, from a fresh clone:

```bash
podman-compose up --build
```

`podman compose up --build` (with a space) also works, but it hands over to `docker-compose` if that is installed. Set `PODMAN_COMPOSE_PROVIDER=podman-compose` to avoid that.

No `.env` file is needed. To change ports or credentials, copy `.env.example` to `.env` and edit it.

Check that the app is up:

```bash
curl http://localhost:3000/health
```

| Database    | Status | Body                                   |
| ----------- | ------ | -------------------------------------- |
| Reachable   | 200    | `{"status":"ok","database":"up"}`      |
| Unreachable | 503    | `{"status":"error","database":"down"}` |

Stop everything with `podman-compose down`. Add `--volumes` to delete the database data too.

## Develop without the app container

Use Node 26 LTS (`nvm use` reads `.nvmrc`) and run only the database in Podman:

```bash
cp .env.example .env
npm install
podman-compose up -d db
npm run dev
```

## Scripts

| Command             | What it does                        |
| ------------------- | ----------------------------------- |
| `npm run dev`       | Runs the app and reloads on changes |
| `npm run build`     | Compiles TypeScript to `dist`       |
| `npm run typecheck` | Checks types without writing files  |
| `npm run lint`      | Runs ESLint                         |
| `npm run format`    | Formats the code with Prettier      |

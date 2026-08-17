# MVP Template

Fresh project scaffold for the sinaabbasi.com droplet. Deploys to
`https://<repo-name>.sinaabbasi.com` on every push to `main`.

The deploy workflow reads the **repo name** automatically, so the only rule is:
**repo name == folder in `/opt/apps` == compose service name.** Keep those three
identical and you never edit the workflow.

## Ship a new project (checklist)

Replace `myapp` with your repo name.

**GitHub side**
- [ ] Add repo secrets (Settings → Secrets → Actions): `DROPLET_IP`, `SSH_KEY`

**Server side** (`ssh deploy@143.110.156.165`)
- [ ] (DB only) `cd /opt/apps && ./new-project-db.sh myapp`  → copy the DATABASE_URL
- [ ] `git clone https://github.com/YOU/myapp.git /opt/apps/myapp`
- [ ] (DB only) `cp /opt/apps/myapp/.env.example /opt/apps/myapp/.env` then paste DATABASE_URL
- [ ] Add a service block to `/opt/apps/docker-compose.yml`:
      ```yaml
        myapp:
          build: ./myapp
          restart: unless-stopped
          # env_file: ./myapp/.env      # uncomment if using a DB
          networks: [web]
      ```
- [ ] Add a block to `/opt/apps/Caddyfile`:
      ```
      myapp.sinaabbasi.com {
          reverse_proxy myapp:3000
      }
      ```
- [ ] `docker compose exec caddy caddy reload --config /etc/caddy/Caddyfile`

**Then**
- [ ] (DB only) uncomment the matching migrate line in `.github/workflows/deploy.yml`
- [ ] `git push` → live at `https://myapp.sinaabbasi.com`

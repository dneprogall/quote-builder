# Synthetic migration replay

Use only with explicit authorization for a new disposable VM, repeated resets and removal. No application records, linked projects, hosted connections or existing development databases are eligible. Recovery is by replay of the committed SQL.

Use the pinned Node and pnpm versions and a frozen install. The verified macOS arm64 environment uses Colima 0.10.3, Lima 2.3.1, Docker CLI 29.10.2 and Supabase CLI 3.7.0 on PATH. See [local validation](../../docs/evidence/M01-SPK-06-local.md). Allow space for the VM and image downloads. Leave loopback port 58482 free.

1. Run `pnpm test:db-guard`. Use the real OS home with no personal Supabase or PostgreSQL connection settings. The CLI can write its version cache and Docker lock files under ~/.supabase. Do not move credentials to satisfy the guard. Use a clean account if needed. Start without Docker, Supabase or database environment overrides.
2. In a fresh shell, choose a new, short, private configuration path. Keep it for teardown. Never reuse an existing profile.

```sh
export XDG_CONFIG_HOME="$(mktemp -d /tmp/qb18.XXXXXXXX)/.config"
mkdir -p "$XDG_CONFIG_HOME"
colima start qb18 --runtime docker --vm-type vz --cpus 2 --memory 4 --disk 24 --mount none --activate=false --ssh-config=false --ssh-agent=false --network-address=false --port-forwarder none
colima status qb18
socket="unix://$XDG_CONFIG_HOME/colima/qb18/docker.sock"
docker --host "$socket" info --format '{{.Name}} {{.ID}}'
docker --host "$socket" ps -a
docker --host "$socket" volume ls
```

3. Confirm the new colima-qb18 engine, empty container and volume lists, no host mounts or automatic forwarding, and permission to discard all synthetic data. Record that specific engine UUID. Replace the placeholder manually.

```sh
QB_DB_ENGINE='<verified UUID>' pnpm test:db --target=qb18
```

4. Expect three identical sets of hashes, two verified resets, a temporary database.ts path and verified teardown. Each reset must remove an inserted sentinel. The script checks roles in separate SQL transactions, verifies the generated row contract and compares raw generated types. Keep generated files outside the product. The VM remains available for inspection.
5. Recheck the same UUID, empty lists and released port. Only for that authorized, empty VM in the same shell, run `colima stop qb18` and `colima delete qb18 --data`. Confirm removal of the profile disk.

On failure, stop and inspect the reported project and any retained workspace. Check the engine, project labels, health, mount, port, migration and seed before any cleanup. Never prune Docker or reset an unknown target.

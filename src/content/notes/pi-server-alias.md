---
title: Swapping a historian server without touching every interface
summary: Point PI interface nodes at an alias instead of a hostname, so a server replacement becomes one name change.
date: 2026-10-08
updated: 2026-12-17
topic: industrial
---

Interface nodes are usually configured with the hostname of the historian server. Replace the server, and every node needs a change. A concept I drafted splits that into two smaller, safer steps.

## Step 1: introduce the alias, change nothing else

Create an alias that points to the **current** server and reconfigure the interface nodes to use it: one pilot node first, then in stages. If a node misbehaves, the cause is the alias, not a new server.

## Step 2: move the alias

Once every node uses the alias, the migration is a change of where the alias points. Decide beforehand what counts as success and what triggers the rollback.

## Check before believing it

- **Buffering.** The buffer subsystem has its own idea of the server's name; verify it, and that data is held and replayed during the switch.
- **Buffer capacity.** The buffers have to hold everything for the whole switch, with margin.
- **Security.** The new server needs the same trusts and mappings. Kerberos through an alias needs its own service principal names, and a duplicate one breaks authentication.
- **Server identity.** Clients remember the server's ID, not only its name. Keep the ID when restoring onto the new machine.
- **Static entries.** Old names in the known servers table or a `hosts` file quietly bypass the alias.
- **Hidden clients.** Interfaces are not the only things that know the old hostname: reports, scripts and displays do too.

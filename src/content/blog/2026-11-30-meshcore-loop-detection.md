---
title: How a MeshCore repeater spots a looping packet
description: MeshCore 1.18.0 turns on loop detection by default for new repeaters, a check that counts a repeater's own ID in a packet's recorded path, and the one-byte size of those IDs is why its thresholds are set the way they are.
pubDate: 2026-11-30
tag: Tech
author: Signal Desk
---

A MeshCore repeater is a small radio that passes short text messages along to other radios. Some messages are meant for every radio in range, and each repeater that hears one sends it on. If something goes wrong, a message can keep circling the network. MeshCore's October firmware, version 1.18.0, makes a check for that the default on newly installed repeaters.

## How a flooded packet records its route

MeshCore floods some traffic: adverts, group-channel messages, and the first message to a new contact are [broadcast and then repeated by every repeater that hears them](https://docs.meshcore.io/faq/). Each repeater that forwards a flood packet adds its own ID to a path field in the packet. When the packet reaches its destination, the path is sent back and the sender [stores it for direct routing](https://blog.meshcore.io/2026/03/06/path-diagnostics-improvements), so later messages to that contact follow the same repeaters instead of flooding.

The IDs in the path are short. Each one is a prefix of the repeater's public key, a single byte by default. The [packet format](https://github.com/meshcore-dev/MeshCore/blob/main/docs/packet_format.md) caps the path at 64 bytes, and the firmware has a matching [limit of 64 hops](https://docs.meshcore.io/faq/).

## How a packet ends up in a loop

The project's [March post on path diagnostics](https://blog.meshcore.io/2026/03/06/path-diagnostics-improvements) describes the failure. A single repeater running faulty or custom firmware can modify a packet's payload and forward it, and the result can be a packet storm, repeated up to the 64-hop maximum.

A loop leaves a trace in the path, because the same repeater's ID turns up in it more than once. Loop detection, added in version 1.14.0, looks for that trace. With the setting on, a repeater counts how many times its own ID already appears in a flood packet's path and drops the packet once the count reaches a threshold.

## Why one byte makes counting harder

A single byte has 256 possible values, so two unrelated repeaters can share an ID. The March post calls the duplicates found in real networks inevitable. On a 1-byte path, a repeater that finds its own ID once cannot tell whether the packet came back to it or passed through a different repeater with the same byte.

The thresholds in the [command reference](https://docs.meshcore.io/cli_commands/) are graded for that:

- **Minimal** drops a packet when the repeater's ID already appears 4 or more times on a 1-byte path, 2 or more on a 2-byte path, and once on a 3-byte path.
- **Moderate** drops at 2 appearances on a 1-byte path and once on the wider ones.
- **Strict** drops at the first repeat at any size.

On our reading, strict on a 1-byte path would also drop legitimate packets that happened to cross a repeater sharing its byte. Minimal waits for a count that a chance match is unlikely to produce.

## Wider IDs and their cost

Version 1.14.0 also let a sender choose 2-byte or 3-byte IDs for a flood packet. The command reference lists 65,536 possible IDs at 2 bytes and 16,777,216 at 3. The path keeps its 64-byte budget, so the hop limit falls to 32 hops at 2 bytes and 21 at 3. A repeater older than 1.14.0 that receives a packet with 2- or 3-byte IDs discards it. The March post says minimal loop detection can potentially reject 1-byte loops in the meantime, before wider IDs are widely supported.

## What 1.18.0 changed

The [1.18.0 release notes](https://blog.meshcore.io/2026/10/15/release-1-18-0) list minimal loop detection as the new repeater default. The [change itself](https://github.com/meshcore-dev/MeshCore/pull/3239) applies to new installs. The setting was previously off by default, so a repeater upgraded from an older version should keep the setting it already had; the release notes do not spell this out, so check it. An operator can read it from the repeater's command line with `get loop.detect` and change it with `set loop.detect minimal`.

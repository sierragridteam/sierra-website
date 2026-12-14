---
title: A Danish city tests MeshCore for emergencies
description: Aarhus, Denmark, is piloting MeshCore to reach its schools in an emergency, Denmark's preparedness agency has given three reasons it won't yet rely on the technology, and S.I.E.R.R.A has an approach to each.
pubDate: 2026-12-04
tag: Field Report
author: Signal Desk
---

A city in Denmark has started a trial of MeshCore, the mesh software this network is built on, to see whether it can carry messages to schools in an emergency. Denmark's national preparedness agency has said it will not rely on the technology yet, and gave three reasons. The same three questions apply to S.I.E.R.R.A's mesh, and the organization has an approach to each.

## The Aarhus pilot

MeshCore is firmware for small LoRa radios, low-power devices that pass short text messages from one radio to the next with no cell tower or internet in the path. In Denmark the network is built by private owners on battery- and solar-powered radios, and a unit that pairs with a phone costs about 500 kroner, [DR, the Danish public broadcaster, reported in November](https://www.dr.dk/nyheder/indland/danskere-tager-sagen-i-egen-haand-laver-et-netvaerk-til-beskeder-der-fungerer-uden-om-mobilnettet). Dennis Borup Jakobsen, who runs the Meshview.dk network map in his spare time, told DR he estimates about 400 users nationwide, a figure he called uncertain.

Aarhus has approved a pilot with an initial budget of 200,000 kroner. Its IT team leader, Kristian Risager Larsen, told DR the pilot will find out whether the city can reach local public schools in an emergency with messages such as how long a disruption is expected to last and where to get drinking water, if other means of communication fail. [NordiskPost describes it](https://www.nordiskpost.com/2026/11/25/aarhus-meshcore-emergency-messaging-pilot/) as a test, not a decision to adopt a new emergency system. No results have been published.

## The agency's three objections

The Danish Agency for Societal Safety and Preparedness told DR it welcomes citizen projects that strengthen local resilience, but that authorities cannot use mesh technology in a crisis for now. The radios use open, unlicensed frequencies. Nobody controls the network. And its encryption is not strong enough.

**Unlicensed spectrum.** LoRa mesh radios here run in the 902 to 928 MHz band under the FCC's Part 15 rules, as the [September post on the 500 kHz rule](/news/2026-09-20-lora-mesh-500khz-rule) set out. No license is needed, and [Part 15](https://www.law.cornell.edu/cfr/text/47/15.5) gives no protection in return. A device must not cause harmful interference, must accept interference from licensed stations and other equipment, and gains no right to a frequency by having used it first.

**Nobody in charge.** In Denmark each relay belongs to whoever installed it. A Danish volunteer building on the network told DR that nobody is in charge: the builders follow the law, and beyond that it is free rein. An agency planning around a network needs someone answerable for each relay, and a network of private owners has no single party in that role.

**Encryption.** The agency told DR that low bandwidth limits key sizes and that the encryption could be broken with relatively simple means. It did not name a specific flaw. A packet's payload is capped at 184 bytes in the [firmware source](https://github.com/meshcore-dev/MeshCore/blob/main/src/MeshCore.h). Each encrypted message carries a [two-byte message authentication code](https://github.com/meshcore-dev/MeshCore/blob/main/docs/packet_format.md), the short check a receiver uses to confirm a message arrived unaltered. [The project's FAQ](https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md) publishes the key for the default public channel, so anyone running the app can read that channel.

## How S.I.E.R.R.A approaches each

The first two objections hold in the U.S. as well, and the third holds for anything sent on a public channel.

**Interference.** S.I.E.R.R.A's mesh is a backup channel for natural disasters in rural California. The organization expects little competing traffic on the band in the foothills. That is an expectation, and Part 15 gives the network no protection if it proves wrong.

**Ownership.** S.I.E.R.R.A operates its own repeaters and works with local community groups to place them at sites its volunteers can get to. In November the Utica Water and Power Authority's board [voted to host S.I.E.R.R.A repeaters on Utica property](/news/2026-11-15-utica-repeater-partnership). Relays that other operators add to the mesh remain theirs.

**Encryption.** MeshCore [encrypts direct messages and channel messages](https://github.com/meshcore-dev/MeshCore/blob/main/docs/payloads.md), and a private channel's key is known only to the people it was shared with. Emergency radio also works without encryption. FCC rules [bar amateur operators from encoding messages to obscure their meaning](https://www.law.cornell.edu/cfr/text/47/97.113), on the 2-meter band as on any other, and [amateur teams carry message traffic for county agencies](/news/2026-08-21-ares-county-response) under those rules. Personal details such as an address or a medical need belong in a direct message to a known contact, or on a private channel.

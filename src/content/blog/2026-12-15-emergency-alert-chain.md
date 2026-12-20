---
title: How an emergency alert reaches a car radio
description: An alert on a foothill radio station can arrive by a chain of stations that listen to one another, coded in a burst of data tones, and FCC rules now require the equipment in that chain to be secured.
pubDate: 2026-12-15
tag: Explainer
author: Signal Desk
---

Leave a car radio on long enough and you hear it: a harsh burst of noise, a two-tone wail, a voice reading a test or a warning, then another short burst. The noise is data. It tells radio stations' equipment what the alert is, where it applies, and whether to pass it on.

## What the tones carry

The Emergency Alert System (EAS) is the federal framework that radio and TV stations, cable systems and satellite services use to carry alerts. Its message format is set out in [the FCC's EAS protocol rule](https://www.law.cornell.edu/cfr/text/47/11.31). The opening burst is a header sent at 520.83 bits per second by switching between two audio tones, 2083.3 Hz and 1562.5 Hz. The protocol sends it three times. It names who originated the alert, the type of event, the areas affected, how long the alert is valid, when it was issued, and the station sending it.

Each area is a six-digit code for a state, a county and, where needed, part of a county. Calaveras County is 006009, the same code [a weather radio is programmed with](/news/2026-08-20-weather-radio-foothills). After the header comes the attention signal, two tones at 853 and 960 Hz played together for 8 to 25 seconds, then the spoken message, then an end-of-message code made of four ASCII N characters.

## Station to station

Over the air, a station hears an alert from other stations. Under [the FCC's monitoring rule](https://www.law.cornell.edu/cfr/text/47/11.52), each one must monitor two other sources named in its state's EAS plan. In the FCC's description of the system in its [June 2026 order](https://docs.fcc.gov/public/attachments/FCC-26-38A1.txt), a station's decoder checks the codes in an incoming header, retransmits only alerts for the areas its owner has programmed in, and the process repeats down a "daisy chain" until every station serving the targeted area has aired it. At the top, [77 Primary Entry Point stations](https://www.nab.org/amtoolkit/amEas.asp), most of them AM, receive national alerts from the federal government.

There is a second path. The same equipment must also poll FEMA's Integrated Public Alert and Warning System (IPAWS) over the internet for alerts in a format called the Common Alerting Protocol. When a station hears a header over the air, [it waits at least 10 seconds](https://www.law.cornell.edu/cfr/text/47/11.55), checks IPAWS for the same alert, and airs the internet version if it has one, because that version can carry more detail.

## The chain in Calaveras

Cal OES's [Sacramento–Sierra local area plan](https://www.caloes.ca.gov/wp-content/uploads/Warning-Center/Documents/04-Sac-Sierra-Monitor-Plan.pdf), revised in January 2022, puts Calaveras with San Joaquin County in its South Zone. Its first local entry point is KFBK, 1530 kHz in Sacramento. That station's group monitors KCBS, 740 kHz in San Francisco, and a NOAA Weather Radio transmitter: Jackson Butte in Amador County on 162.550 MHz, or Wolf Mountain in Nevada County. The South Zone's second entry point is KSTN, 1420 kHz, and KOSO, 93.1 MHz. Every other station and cable system in the zone monitors one station from KFBK's group plus that second entry point.

Tuolumne County has its own plan. The [Stanislaus–Tuolumne plan](https://www.caloes.ca.gov/wp-content/uploads/Warning-Center/Documents/99-Stan-Tuol-Monitor-Plan.pdf) on Cal OES's site is dated 1999 and names KOSO, 860 kHz and 93.1 MHz, as its first entry point. The Sacramento–Sierra plan still lists KOSO in that role.

## The FCC's new security rules

Much of a station's alerting equipment can be managed remotely over a network, and it can put tones and audio on the air. In 2013, attackers used equipment [protected by default passwords](https://docs.fcc.gov/public/attachments/FCC-26-38A1.txt) to broadcast a fake alert about the dead rising from their graves. The FCC's order describes attacks in 2025 in which intruders took over remotely accessible station equipment and aired alert tones and offensive audio.

The rules that took effect [September 29, 2026](https://www.federalregister.gov/documents/2026/07/31/2026-15601/modernization-of-the-nations-alerting-systems-protecting-the-nations-communications-systems-from) require stations to change default passwords before use, with at least 15 characters and no dictionary words, to install security patches promptly, and to put the equipment behind a firewall or on a separate network segment. The FCC declined to phase out the over-the-air chain. It also proposed requiring every alert to be authenticated, and noted the cost on the old path: each station in the chain would have to sign the alert again before passing it on, so the delay would add up at every link.

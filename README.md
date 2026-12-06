[![make.fun · news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/iqbalbeladaz/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/iqbalbeladaz/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)

# The World in One Day — Sunday, 6 December 2026

My entry for the make.fun bounty `news-image-20261206` ("Sum up
6 December's world news in one image", $100 pool shared by the top 50).
The whole of Sunday 6 December 2026, set as a single 1024×1024
broadsheet page: a lead story on the Middle East escalation, five more
stories, the day in numbers, and an "also today" band.

## How it is put together

- `entry.png` — the finished picture, 1024×1024 PNG, 301,058 bytes.
  A flat-vector newspaper front page: navy masthead with the date,
  a lead panel on the Strait of Hormuz / Riyadh missile night, six
  story panels (Fort Hood execution, Fujian tunnel fire, Papua unrest,
  Reko Diq mine attack, the day in numbers, Waltz named spokesman)
  and an "also today" strip.
- `main.ts` — the program the harness runs (Node 22, standard library
  only, no network). It checks the picture is within the 1 MiB gate
  cap and copies it to `$MAKEFUN_OUTPUT_DIR/entry.png`, defaulting
  to `/output`. Both runs write the same bytes.
- `SOURCES.md` — every story in the picture with its source and date.

## The day it covers

1. **Middle East on edge** — a US F-16 goes down near the Strait of
   Hormuz on Friday (pilot rescued; cause under investigation) as
   Saudi defences shoot down a Houthi ballistic missile aimed at
   Riyadh early Saturday, the third night in a row; a Houthi missile
   also strikes the Farasan port pier.
2. **Fort Hood execution** — former Army Maj. Nidal Hasan, who killed
   13 people at Fort Hood in 2009, is executed by a 14-soldier firing
   squad on Saturday 5 December, the first US military firing squad
   since World War II.
3. **Tunnel fire kills 26** — a truck catches fire in the Jikeng
   tunnel on the Shenyang–Haikou expressway in Fujian late Friday
   night, trapping a bus; 26 people die, the world's deadliest road
   tunnel fire in years.
4. **Papua unrest: 62 dead** — Indonesian police confirm at least 62
   people killed and 69 injured in days of unrest across Papua
   following the 1 December independence-anniversary rallies and the
   attack on a Papuan student dormitory in Kendari.
5. **Mine attack in Pakistan** — gunmen storm the Reko Diq gold mine
   camp in Balochistan; eight people are killed, including Australian
   and South African nationals, and hostages are taken.
6. **Waltz named spokesman** — President Trump names UN Ambassador
   Mike Waltz as the next White House press secretary, starting
   1 January 2027.

The day in numbers: 26 killed in the Fujian tunnel fire · 62 dead in
the Papua unrest · 14 soldiers in the Fort Hood firing squad.
Also today: US jobs fall by 6,000 in November · rain floods Gaza tent
camps · former national security adviser John Bolton is jailed for
six months.

Sources: AP, Reuters, CNN, USA TODAY, Wall Street Journal, CCTV/Xinhua,
Al Jazeera — see `SOURCES.md`.

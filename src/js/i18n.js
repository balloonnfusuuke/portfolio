/* ==========================================================================
   i18n.js — 日本語 / 英語の切り替え（ライブラリなし）
   - 日本語は index.html / data.js の元の文章をそのまま使います（ここには英語だけを書く）。
   - 言語の決め方：保存済みの選択（localStorage "fy-lang"）→ ブラウザの第一言語（ja* なら日本語、それ以外は英語）。
     ※ 実際の判定は index.html の <head> 内の小さなスクリプトで、描画前に行っています。
   - 静的な文章は data-i18n="key"（中身を差し替え）／ data-i18n-attr="aria-label=key;placeholder=key" で指定。
   ========================================================================== */
var I18N = (function () {
  "use strict";

  var STORAGE_KEY = "fy-lang";

  /* --- 画面の文章（英語） --------------------------------------------------- */
  var EN = {
    "meta.title": "Fusuke Yasuda | Portfolio",
    "meta.description": "Portfolio of Fusuke Yasuda, a Computer Science student from Osaka, Japan. I plan, build, and publish web and analytics tools on my own, working toward a future where baseball can be a career anywhere in the world.",

    "opening.region": "Opening video",
    "opening.skip": "Skip the opening",
    "nav.main": "Main navigation",
    "nav.open": "Open menu",
    "nav.close": "Close menu",
    "hero.scroll": "Scroll down",
    "hero.scrollText": "Scroll",
    "hero.projects": "View Projects",
    "hero.contact": "Contact Me",
    "hero.social": "Social profiles",
    "hero.social.instagram": "Instagram (opens in a new tab)",
    "hero.social.github": "GitHub (opens in a new tab)",
    "hero.social.linkedin": "LinkedIn (opens in a new tab)",
    "hero.social.facebook": "Facebook (opens in a new tab)",
    "hero.iam": "I am a",
    "hero.from": "From",
    "hero.fromVal": "Osaka, Japan",
    "hero.study": "Study",
    "hero.studyVal": "CS at Multimedia University",
    "hero.focus": "Focus",
    "hero.focusVal": "Web / AI / Sports Tech",
    "cast.moves": "Character motions",
    "cast.homerun": "Home run",
    "cast.fastball": "Fastball",
    "cast.curve": "Slow break",
    "cast.note": "A character I drew, then animated in Blender.",
    "cast.faceLight": "The white baseball character",
    "cast.faceNavy": "The same character, in navy and gold",

    "about.title": "About Me",
    "about.lead": "I care about turning the small, real problems I find on the ground into tools people can actually use.",
    "about.avatarAlt": "Profile photo of Fusuke Yasuda",
    "about.idName": "Fusuke Yasuda",
    "about.idSub": "安田 風介",
    "about.idSubLang": "ja",
    "about.idMeta": "From Osaka, Japan · CS Student / Builder",
    "about.heading": "Find the problem.<br>Build something that works.",
    "about.p1": "I'm from Osaka, Japan. After graduating from high school in New Zealand, I'm studying Computer Science at Multimedia University in Malaysia, starting October 2026.",
    "about.p2": "As the first-ever intern at the Wakayama Waves, an independent-league baseball club, I worked in PR and saw the club's challenges up close. That experience got me planning, building, and publishing my own web tools, from player evaluation to pitch analysis. I build outside baseball too, such as an automated stock-monitoring system.",
    "about.p3": "I love building with AI and diving into new technologies. I'm comfortable working in both Japanese and English.",

    "vision.title": "The World I'm Building Toward",
    "vision.lead": "The reason at the very heart of why I build.",
    "vision.quote": "<span>Baseball as a real career,</span> <span>anywhere in the world.</span>",
    "vision.quoteSub": "A world where anyone who loves baseball can make it their career.",
    "vision.p1": "In the United States, Japan, South Korea, and Taiwan, baseball players perform in front of huge crowds and can earn hundreds of millions of dollars. But in much of the rest of Asia and Europe, baseball exists yet loses ground to sports like cricket, or still has very few players.",
    "vision.p2": "I want to close that gap: a world where baseball thrives in almost every country and everyone who loves the game can make it their profession. I truly believe that world can be built.",
    "vision.stepsLabel": "Where baseball is today, and where it could be",
    "vision.s1t": "Where baseball is an industry",
    "vision.s1x": "The US, Japan, South Korea, and Taiwan. Players fill stadiums and can make a living from the game.",
    "vision.s2t": "Where baseball exists, but careers are hard",
    "vision.s2x": "Much of the rest of Asia and Europe. Other sports dominate the market, and few people play.",
    "vision.s3t": "A baseball career, in any country",
    "vision.s3x": "Baseball thrives almost everywhere, and anyone who loves it can build a life around it.",
    "vision.mission": "In the big picture, I want <strong>a career spreading baseball around the world</strong>.",
    "vision.bridge": "Writing code is one way to get there. Like <a href=\"#projects\">ABBS</a>, which aims to connect Asian players with Japan's independent leagues, I start by building working things with my own hands, while growing the skills to support baseball with technology and data.",

    "skills.title": "What I Work With",
    "skills.lead": "The languages and technologies I use day to day, plus the domain knowledge I bring.",

    "projects.title": "Things I've Built",
    "projects.lead": "Public apps, and something I hand to people. Grouped, and still filterable.",
    "nfc.front": "Front",
    "nfc.back": "Back",
    "filter.all": "All",
    "filter.baseball": "Baseball",
    "filter.ai": "AI",
    "filter.tools": "Tools",
    "projects.filters": "Filter projects",
    "projects.empty": "No projects in this category.",

    "zephyr.title": "Zephyr",
    "zephyr.lead": "Zephyr is the brand for the products Fusuke Yasuda builds: systems planned and developed in-house to solve everyday problems for universities and students.",
    "zephyr.logoAlt": "The Zephyr logo",
    "zephyr.vision.title": "Where Zephyr is headed",
    "zephyr.vision.p1": "Zephyr started from the friction I hit when I moved to Malaysia on my own dime: paying tuition, visas, opening a bank account, and university systems scattered everywhere. The tools I built to fix that became Papan and Zephyr Keyring.",
    "zephyr.vision.p2": "Today the products serve MMU students. Next I want a form universities can adopt officially. If we can sign a contract, I want to hand Papan to the university so each year's students can carry it forward and grow it.",
    "zephyr.vision.p3": "Beyond that, I see a foundation that supports international students from choosing where to study through life after graduation. \"Help people who seriously want to attend university and have something they want to do, but are held back by money\"—that is the deepest purpose behind Zephyr.",
    "zephyr.vision.fullLink": "Read the full vision (Zephyr site)",
    "zephyr.p1.status": "Running (private)",
    "zephyr.p1.text": "A personal AI console that runs on a home server. A local LLM on a Surface Laptop Go (Ubuntu Server) answers through a gateway I built, using tools such as web search. It is reachable only over Tailscale, and is not public.",
    "zephyr.p1.nolink": "Private use only, so there is no public link",
    "zephyr.p1.altChat": "The Zephyr AI chat screen",
    "zephyr.p1.altModes": "The Zephyr AI mode selection screen",
    "zephyr.p2.status": "Live · MMU students only",
    "zephyr.p2.alt": "Screenshot of MMU BeeBoard",
    "zephyr.p2.text": "A timetable and study-support app for Multimedia University students. It brings the timetable, a grade simulator, and attendance and study logs together in one PWA.",
    "zephyr.p3.status": "In development",
    "zephyr.p3.text": "A foundation that helps universities onboard new students. The knowledge base and the way information reaches students are in development.",
    "zephyr.p3.nolink": "In development, so there is no public link yet",
    "zephyrShelf.siteLink": "View the Zephyr site",
    "zephyrShelf.papan.alt": "Thumbnail for the Papan promo video",
    "zephyrShelf.papan.status": "Live · MMU students only",
    "zephyrShelf.papan.text": "A bulletin board for MMU students. Questions, sharing, and partner searches live in one place—only for MMU students verified with a student email. Live as a Zephyr product.",
    "zephyrShelf.campusrun.alt": "Screenshot of CampusRun",
    "zephyrShelf.campusrun.status": "Live · MMU students only",
    "zephyrShelf.campusrun.text": "Built for student life at MMU: CampusRun is an errand board with a full spec, payments, delivery tracking, and end-to-end tests.",
    "zephyrShelf.keyring.alt": "Screenshot of Zephyr Keyring",
    "zephyrShelf.keyring.status": "Live · MMU students only",
    "zephyrShelf.keyring.text": "An app that brings university email, course materials, timetables, and attendance into one place. Built to cut search time and mental load. Data stays only on the user's device.",
    "extra.limbic.status": "Interactive · body map",
    "extra.limbic.text": "Limbic: making a 4B feel human. An interactive body map—tap organs to see which human functions are mirrored, and how.",
    "extra.hakoniwa.status": "Running · private",
    "extra.hakoniwa.alt": "Hakoniwa God\u2019s Window dashboard: world map, live log, and chronicle highlights",
    "extra.hakoniwa.text": "An AI-inhabitant planet simulation on a home server, running unattended. Residents with genomes are placed in a world without laws—an experiment in how order and technology emerge.",
    "extra.guardian.status": "In development",
    "extra.guardian.text": "A tool that logs AI agent work, traces provenance, blocks risky actions at gates, and supports rollback. In development as a safety layer for running agents unattended.",
    "card.viewSite": "View site",
    "card.github": "{title} GitHub repository",
    "card.shot": "Screenshot of {title}",
    "card.image": "Image for {title}",
    "card.more": "Read more",
    "card.less": "Show less",
    "card.play": "Watch video",
    "card.close": "Close",
    "card.playLabel": "Play the silent promo video for {title}",
    "card.videoLabel": "Promo video for {title}",
    "card.closeLabel": "Close the promo video",
    "card.watchPromo": "Watch promo",
    "card.watchPromoLabel": "Watch the full promo video for {title} ({duration}, with sound)",
    "modal.label": "{title} promo video",
    "modal.close": "Close",
    "modal.closeLabel": "Close the promo video",
    "modal.note": "{duration} · Sound on",

    "experience.title": "My Journey So Far",
    "experience.lead": "Learning and building across Japan, New Zealand, and Malaysia.",

    "contact.title": "Let's Talk",
    "contact.lead": "Whether it's a development project, sports and technology, or bringing baseball to more of the world, feel free to reach out by email or the form below. Japanese or English is fine.",
    "form.name": "Name",
    "form.namePh": "Your name",
    "form.email": "Email",
    "form.subject": "Subject",
    "form.subjectPh": "What's it about?",
    "form.message": "Message",
    "form.messagePh": "Feel free to say hello.",
    "form.send": "Send Message",
    "form.mailSubject": "Inquiry from your portfolio site",
    "form.bodyName": "Name: ",
    "form.bodyEmail": "Email: ",
    "form.ok": "Opening your email app. Please review and send. If it doesn't open, email me directly at {email}.",
    "form.ng": "Please check your name, email address, and message.",

    "footer.nav": "Footer navigation",

    "activity.title": "Days I Shipped",
    "activity.lead": "Days I pushed code to public repositories over the last year.",
    "activity.total": "{count} contributions in the last year",
    "activity.less": "Less",
    "activity.more": "More",
    "activity.profile": "View on GitHub",
    "activity.loading": "Loading the calendar",
    "activity.error": "The calendar didn't load. You can still view it on GitHub.",
    "activity.day": "{date} · {count}",
    "activity.dow1": "Mon",
    "activity.dow3": "Wed",
    "activity.dow5": "Fri",

  };

  /* --- 作成中セクションと PitchLab ページ（英語） --- */
  var EN_PAGES = {
      "pl.00": "← Back to portfolio",
      "pl.01": "Projects / In progress",
      "pl.02": "A research tool for finding new pitches by physically simulating a pitcher's whole body. It isn't finished. Right now I'm checking whether it can throw a realistic fastball.",
      "pl.03": "<span>Status</span>In progress (Stage 1: testing the fastball)",
      "pl.04": "<span>Physics engine</span>MuJoCo",
      "pl.05": "<span>Motion</span>Research motion-capture data",
      "pl.06": "<span>Real-world use</span>None (no team uses it)",
      "pl.07": "Trial f4 fastball (full body, slow motion). Left: side view. Right: from behind the pitcher. 39.0 m/s, 1,929 rpm, spin axis 1:06.",
      "pl.08": "<a href=\"#purpose\">Purpose</a><a href=\"#how\">How it works</a><a href=\"#criteria\">Pass criteria</a><a href=\"#status\">Status</a><a href=\"#videos\">Videos</a><a href=\"#next\">Next steps</a><a href=\"#stack\">Tech</a><a href=\"#roadmap\">Roadmap</a><a href=\"#learned\">What I learned</a>",
      "pl.09": "<span>01</span>Purpose: finding new pitches",
      "pl.10": "Small differences in grip, wrist angle and how the fingers come off the ball can turn one pitch into a completely different one. But trying a new grip for real takes a lot of throwing, which puts strain on the shoulder and elbow.",
      "pl.11": "PitchLab is meant to let you try that inside a computer, with the whole body involved. Starting from full-body motion, not just the arm, it physically calculates how the fingertips touch the ball and the spin and speed it leaves with. The end goal is to narrow down candidates for pitches that don't exist yet, before a pitcher ever has to throw them.",
      "pl.12": "For now I'm testing the prerequisite: can it reproduce an ordinary fastball correctly? It hasn't found a single new pitch yet.",
      "pl.13": "<span>02</span>How it works",
      "pl.14": "Full-body physics simulation",
      "pl.15": "A full-body pitcher model built on the MuJoCo physics engine. From the stride to the release, every joint torque and contact is computed as physics.",
      "pl.16": "Driven by research motion capture",
      "pl.17": "The body tracks pitching motion-capture data recorded for research. Instead of hand-animating the motion, it follows how real pitchers move.",
      "pl.18": "Shoulder blades and a segmented spine",
      "pl.19": "A shoulder doesn't rotate from the arm socket alone. The shoulder blades move independently and the spine is split into several segments, so the trunk's whip carries into the arm.",
      "pl.20": "Five fingers, wrist, seams and friction",
      "pl.21": "The hand has jointed fingers and a wrist, and the ball has seams. Spin comes from friction between the fingers and the leather, so this is the part that matters most for spin rate.",
      "pl.22": "Ball specs (NPB and MLB)",
      "pl.23": "Size, weight and other ball properties come from the official ball of Japan's pro league (NPB). Only where I couldn't find public Japanese data do I substitute MLB values, and every substitute is clearly marked in the code and notes.",
      "pl.24": "<span>03</span>Pass criteria, stage by stage",
      "pl.25": "So it doesn't stop at \"looks about right,\" I set numeric pass criteria up front and don't move on until they're met.",
      "pl.26": "Stage 1 · Current",
      "pl.27": "Fastball",
      "pl.28": "Release angle within the range of real pitchers",
      "pl.29": "Velocity 135–150 km/h",
      "pl.30": "Spin rate 2,100–2,500 rpm",
      "pl.31": "Shoulder, elbow and other joint loads within 1.5× published research values",
      "pl.32": "Stage 2 · Not started",
      "pl.33": "Breaking balls",
      "pl.34": "Reproduce existing breaking balls with spin within ±15% of measured values",
      "pl.35": "Only after that, move on to searching for new grips",
      "pl.36": "<span>04</span>Status and findings",
      "pl.37": "To be honest, Stage 1 hasn't passed yet. One result I thought was a success turned out to be wrong.",
      "pl.38": "The earlier ~2,000 rpm was fake",
      "pl.39": "An early trial reached about 2,000 rpm, but frame-by-frame footage showed the fingers were just slapping the ball at release to spin it. Real pitchers don't use their fingers that way, so I threw that number out.",
      "pl.40": "Results of the main trials",
      "pl.41": "<tr><th>Trial</th><th>Velocity</th><th>Spin rate</th><th>Spin axis</th><th>Release angle</th></tr>",
      "pl.42": "<td>Fingers stay on the ball through release (no slap)</td><td>41.4 m/s<small> (≈149 km/h)</small></td><td>1,075 rpm</td><td>12:48</td><td>5.1° down</td>",
      "pl.43": "<td>f4</td><td>39.0 m/s<small> (≈140 km/h)</small></td><td>1,929 rpm</td><td>1:06</td><td>6.3° down</td>",
      "pl.44": "<td>Stage 1 pass criteria</td><td>135–150 km/h</td><td>2,100–2,500 rpm</td><td>—</td><td>Range of real pitchers</td>",
      "pl.45": "km/h values are converted from m/s for reference.",
      "pl.46": "<strong>Velocity is getting into range.</strong> Both trials fall within 135–150 km/h.",
      "pl.47": "<strong>Spin rate is too low.</strong> With a proper release (no slapping), it's 1,075 rpm. f4 got up to 1,929 rpm, but that's still short of 2,100 rpm.",
      "pl.48": "<strong>Joint loads are too high.</strong> Shoulder and elbow loads are about 1.6–2× the research values, over the 1.5× limit.",
      "pl.49": "<strong>The thumb isn't touching the ball at release.</strong> In a real fastball the thumb helps support the ball, so I think this is one reason the spin is low.",
      "pl.50": "<span>05</span>Videos",
      "pl.51": "All clips are raw simulation output, exported as is (slow motion).",
      "pl.52": "<b>f4 fastball (full body)</b> 39.0 m/s, 1,929 rpm, spin axis 1:06, 6.3° down.",
      "pl.53": "<b>f4 release (close-up of the hand)</b> The moment the ball leaves, with the fingers on the seams.",
      "pl.54": "<b>Fingers-on-the-ball fastball (full body)</b> A release without slapping. 41.4 m/s, 1,075 rpm, spin axis 12:48, 5.1° down.",
      "pl.55": "<b>Fingers-on-the-ball fastball (release close-up)</b> The fingers stay in contact until the ball leaves.",
      "pl.56": "<span>06</span>Next steps",
      "pl.57": "<strong>Match skin-on-leather friction to measured values.</strong> Using Yamaguchi's (2020, 2022) measurements: 1.12 dry, 0.76 with rosin, 0.42 wet.",
      "pl.58": "<strong>Add a CMC joint (the base joint) to the thumb.</strong> So the thumb can support the ball through release.",
      "pl.59": "<strong>Once Stage 1 passes, move on to Stage 2 (breaking balls).</strong>",
      "pl.60": "<span>07</span>Tech stack",
      "pl.61": "<li>MuJoCo</li><li>Python</li><li>Motion capture (research data)</li><li>Contact and friction models</li><li>FFmpeg (video export)</li>",
      "pl.62": "<span>08</span>Roadmap",
      "pl.63": "<b>Done</b>Full-body model (shoulder blades, segmented spine, five fingers, wrist) and a ball with seams",
      "pl.64": "<b>Done</b>Drive the whole body with motion capture and make it able to throw",
      "pl.65": "<b>Now</b>Stage 1: get the fastball within the pass criteria (spin rate and joint loads not met yet)",
      "pl.66": "<b>Next</b>Stage 2: reproduce existing breaking balls with spin within ±15%",
      "pl.67": "<b>Later</b>Search new grips and releases to propose candidate pitches",
      "pl.68": "<span>09</span>What I learned",
      "pl.69": "<strong>Be most suspicious of good numbers.</strong> About 2,000 rpm looked close to passing, but the footage showed the fingers were just slapping the ball. Now I check the motion itself, not just the numbers.",
      "pl.70": "<strong>Set the pass criteria first.</strong> Having the bar in place up front means I can say clearly that it isn't there yet.",
      "pl.71": "<strong>Don't hide substituted values.</strong> Where there's no Japanese data I use MLB values and say so. If you can't tell which values are solid, you can't trust the results either.",
      "pl.72": "<strong>Spin isn't decided by the fingertips alone.</strong> Small details like thumb support and skin-on-leather friction turn out to have a big effect on spin rate.",
      "pl.showcaseCap": "PitchLab showcase video (about 30 seconds)",
      "pl.tocLabel": "On this page",
      "pl.meta.title": "PitchLab (in progress) | Fusuke Yasuda",
      "pl.meta.description": "PitchLab: a full-body physics simulation for finding new pitches. Research motion capture runs in MuJoCo, with fingers, wrist, seams and friction modeled. Currently testing whether it can reproduce a fastball.",
      "wip.title": "In progress",
      "wip.lead": "Projects that aren't finished and are still being tested. Where results aren't there yet, I say so.",
      "wip.status": "Testing · Stage 1 (fastball) not yet passed",
      "wip.text": "A full-body physics simulation for finding new pitches. It drives research motion-capture data in MuJoCo, models the fingers, wrist, seams and friction, and is starting by checking whether it can reproduce a fastball.",
      "wip.more": "Peek inside the project",
      "wip.alt": "PitchLab full-body simulation (trial f4 fastball)",
      "plate.status": "In progress · Public on GitHub",
      "plate.text": "A pitch viewer that recreates a single Statcast pitch in 3D with Three.js. It draws the pitch trajectory, arrival point, and batted ball using a coordinate transform with the tip of home plate as the origin, and loads a stadium model built in Blender. Choosing a pitcher, batter, pitch type, and location reproduces one plate appearance, and the batter's decision is handled by a model built on the FastAPI side from 2024 real data. Across the 100 pitches bundled as samples, the calculated arrival point differs from the Statcast record by 0.120 cm on average.",
      "plate.alt": "Plate Tip pitch viewer: a Judge vs. Skubal at-bat recreated in 3D",

      /* --- Local Secretary 詳細ページ --- */
      "ls.00": "← Back to portfolio",
      "ls.01": "Projects / In progress",
      "ls.02": "A personal AI secretary built around an LLM that runs on my own laptop. It brings my life and coursework into one place, keeps the data off the cloud, and works without being asked, watching the schedule and risks ahead.",
      "ls.03": "<span>Status</span>In progress (foundation running; secretary features designed and being built)",
      "ls.04": "<span>Runs on</span>One laptop (Intel Core Ultra 5 228V, Arc integrated GPU, 32GB shared memory)",
      "ls.05": "<span>Core model</span>Qwen3.8-27B (OpenVINO Model Server)",
      "ls.06": "<span>Where the data lives</span>Entirely local (Markdown in Obsidian)",
      "ls.07": "<a href=\"#about\">Overview</a><a href=\"#done\">What works</a><a href=\"#next\">What's next</a><a href=\"#design\">Design</a><a href=\"#stack\">Tech</a><a href=\"#roadmap\">Roadmap</a>",
      "ls.08": "<span>01</span>Overview",
      "ls.09": "A personal project: a 27B-class LLM running all the time on a laptop (Intel Core Ultra 5 228V, Intel Arc integrated GPU, 32GB shared memory), raised into a secretary.",
      "ls.10": "Not a chatbot. I'm aiming for a secretary that does the following.",
      "ls.11": "Pulls lectures, email and schedule into one place automatically",
      "ls.12": "Keeps promises and deadlines in a ledger and tracks them until they're closed",
      "ls.13": "Predicts attendance and deadline trajectories and warns before things get worse",
      "ls.14": "Runs processing and memory tidying in batches overnight",
      "ls.15": "Everything runs locally. Not sending coursework or personal data to outside services is the premise of the design.",
      "ls.16": "<span>02</span>What already works",
      "ls.17": "The foundation already runs every day. The secretary features are what I'm building on top of it.",
      "ls.18": "Local AI foundation",
      "ls.19": "Qwen3.8-27B runs continuously on OpenVINO Model Server, with automatic startup, a health check every five minutes with automatic recovery, and one preventive restart a day.",
      "ls.20": "Switching modes by task",
      "ls.21": "Qwen (the secretary), LM Studio (lecture processing), or everything stopped: I built the operating layer that switches between them without fighting over shared GPU memory.",
      "ls.22": "Lecture pipeline",
      "ls.23": "Drop in a lecture recording and it transcribes and summarises it automatically, then generates an Obsidian note.",
      "ls.24": "What it's connected to",
      "ls.25": "MMU BeeBoard, my calendar, GitHub, and this portfolio site. The entry points where daily information arrives are already in place.",
      "ls.26": "<span>03</span>What's next",
      "ls.27": "<strong>The secretary's ledger and memory.</strong> Build the state files for schedule, promises and long-term memory in Obsidian, so the secretary has something to read and write.",
      "ls.28": "<strong>The proactive engine.</strong> Jobs that run without being asked: a morning check, a nightly reconciliation batch, and automatic deadline extraction from lecture notes.",
      "ls.29": "<strong>The future radar.</strong> Spot attendance dropping below 80% or deadlines colliding ahead of time, then work backwards to schedule the preparation tasks.",
      "ls.30": "<strong>Automatic email sorting.</strong> Classify, summarise and plainly explain official emails, so only what matters comes to the front.",
      "ls.31": "<strong>My own platform.</strong> A phone-friendly dashboard that gathers every notification and every instruction to the secretary in one place.",
      "ls.32": "<strong>Growing the memory.</strong> Merge daily records weekly, then move on to features that come from accumulation, like per-subject mistake trends and generated drills.",
      "ls.33": "<span>04</span>Design decisions",
      "ls.34": "A local 27B model is slow compared with cloud models, and there's no spare GPU memory. The design assumes those limits instead of fighting them.",
      "ls.35": "<strong>Working within ~22GB of shared GPU memory.</strong> To keep a 27B model resident and stable, I updated drivers, tuned the memory budget, and added exclusive control over which model is loaded.",
      "ls.36": "<strong>Assuming the server dies silently.</strong> I saw the inference server stop without leaving a log, so health checks, automatic recovery and preventive restarts keep it running.",
      "ls.37": "<strong>Not treating a slow local LLM as an autonomous agent.</strong> Fixed scripts are the hands, the LLM only makes single decisions, and heavy work runs as a nightly batch.",
      "ls.38": "<strong>Keeping the source of truth human-readable.</strong> The truth lives in Markdown (Obsidian); screens and databases are only copies. If the system breaks, the memory survives.",
      "ls.39": "<span>05</span>Tech stack",
      "ls.40": "<li>OpenVINO Model Server</li><li>Qwen3.8-27B</li><li>Python</li><li>FastAPI</li><li>Obsidian</li><li>Windows Task Scheduler</li><li>Tailscale</li>",
      "ls.41": "<span>06</span>Roadmap",
      "ls.42": "<b>Done</b>Local AI foundation (27B model always on, health checks, automatic recovery)",
      "ls.43": "<b>Done</b>Mode switching by task, and the lecture transcription and summary pipeline",
      "ls.44": "<b>Now</b>The secretary's ledger and memory (state files in Obsidian)",
      "ls.45": "<b>Next</b>The proactive engine (morning check, nightly batch, automatic deadline extraction)",
      "ls.46": "<b>Later</b>Future radar, automatic email sorting, a dedicated dashboard, and growing the memory",
      "ls.tocLabel": "On this page",
      "ls.archSrc": "assets/localsecretary/architecture-en.svg",
      "ls.archHref": "assets/localsecretary/architecture-en.svg",
      "ls.archAlt": "System architecture of Local Secretary: inputs (lecture recordings, email, schedules and deadlines, notes) gather into the ledger and memory, the secretary engine processes them, and the platform sends instructions back.",
      "ls.archCap": "System architecture: inputs, ledger, secretary engine and platform, all on a single laptop (click the image to enlarge).",
      "ls.meta.title": "Local Secretary (in progress) | Fusuke Yasuda",
      "ls.meta.description": "Local Secretary: a personal AI secretary built around a local LLM (Qwen3.8-27B) that keeps my life and coursework in one place. Nothing goes to the cloud; it works on its own and watches the schedule and risks ahead.",
      "ls.status": "In progress · Foundation running",
      "ls.text": "A personal AI secretary built around an LLM (Qwen3.8-27B) running on my own laptop. It keeps my life and coursework in one place, keeps the data off the cloud, and works on its own, watching the schedule and risks ahead.",
      /* --- BEGIN behind-the-scenes pages (gd / hk) --- */
      "gd.00": "← Back to portfolio",
      "gd.01": "Projects / In development",
      "gd.02": "A tool that logs AI agent work, traces provenance, blocks risky actions at gates, and supports rollback. In development as a safety layer for running agents unattended.",
      "gd.03": "<span>Status</span>In development (through Slice 3b)",
      "gd.04": "<a href=\"#what\">What it is</a><a href=\"#why\">Why build it</a><a href=\"#how\">How it works</a><a href=\"#core\">Design core</a><a href=\"#status\">Where it stands</a><a href=\"#done\">Definition of done</a><a href=\"#rivals\">Competitors</a><a href=\"#plan\">Outlook and plan</a>",
      "gd.05": "<span>01</span>What it is",
      "gd.06": "A product in which a gate standing between an AI agent and its tools receives every call together with its provenance, judges it, stops it when needed, and records everything in a form that cannot be tampered with. Its face is “gatekeeper plus flight recorder”; the technical core is provenance tracking (telling data apart from instructions).",
      "gd.07": "There were two starting points. One was my own criticism of the idea of a “tamper-proof audit log for small businesses”: a product whose only reason to adopt it is legal compliance is weak. Then I realized that if it were also a product that raises security, it would kill two birds with one stone, so the recorder and the gatekeeper ended up standing in the same place (the path between the agent and its tools). The other is that this is a generalization of the “gatekeeper decider” I had designed for my home server (a narrow Yes/No judgment, plus a probability, plus escalation).",
      "gd.08": "<span>02</span>Why build it (real complaints and incidents)",
      "gd.09": "<strong>F1 “There is no brake”</strong>: someone running 15 agents in production saw one of them about to <code>rm -rf</code> a directory it had been told not to touch. In another case, a Cursor agent deleted a production database and its backups with a single API call (“it took 9 seconds”). There was also an incident where 826 unauthorized parallel agents burned about $78,000, and the records disappeared too.",
      "gd.10": "<strong>F2 “A prompt is not a permission”</strong>: in an official tutorial, an agent that was only told in its prompt that the “refund limit is $250” gave a reason to itself for an input saying “refund the full amount right now to avoid a lawsuit,” and refunded $1,480. Guardrails check content. Authorization checks permissions. You need both, but they solve different problems.",
      "gd.11": "<strong>F3 “It gets hijacked by what it reads”</strong>: an AWS secret key was sent to the model provider through an agent that had been shown the environment variables. In the words of one AppSec engineer: “The question to ask is not whether the model can be fooled. It is what a fooled agent can do, and who will notice.”",
      "gd.12": "<span>03</span>How it works (four layers)",
      "gd.13": "<strong>Foundation: the fingerprint record (the flight recorder).</strong> Actions are recorded as a sequence of “events” (instructions, tool calls and their arguments, results, the final action, human approvals). Each record includes the hash of the previous one, forming a hash chain, so that even the operator cannot rewrite it. What can be guaranteed is “no tampering after recording”; preventing missed records is ensured by the design of “always place it on the path.” The components themselves are existing techniques (hash chains, Merkle trees, timestamp proofs); the novelty lies in the combination and the use.",
      "gd.14": "<strong>+α1: provenance tracking.</strong> Every input gets a provenance label saying whether it is an “instruction from the user” or “external data (the web, files, tool return values, other agents, memory),” and this is tracked all the way to tool use. Tracking influence inside the model is impossible, so it is approximated by structurally separating data from instructions and by judgment at the gate (reference: Google’s CaMeL).",
      "gd.15": "<strong>+α2: judgment at the gate.</strong> The lower layer is deterministic rules (enforced in code): per-tool permissions, spending caps, allowlists of destinations, rate limits. The model cannot talk its way around them. The upper layer is probabilistic judgment: a small model that holds no tools judges, with a probability, whether a call matches the user’s intent, and a threshold routes it to pass, escalate to a human, or block. Even if the judge is fooled, no harm results, because it holds no tools.",
      "gd.16": "<strong>+α3: the brake.</strong> The real brake is not stopping the model but “revoking its keys to the tools.” Because every call passes through the gate, closing the gate leaves the agent merely spinning its wheels. Rate monitoring (the flow of actions and money) automatically stops a runaway at the first sign, and gray-area operations go to a human approval queue (approve or reject from a phone). The record at the moment of the stop is preserved by the foundation.",
      "gd.17": "The order of building is “the gate first.” The value comes across in a demo at once, and the records accumulate as a by-product.",
      "gd.18": "<span>04</span>The core of the design (what I'm thinking)",
      "gd.19": "<strong>What matters to an individual is not safety itself but “the range you can hand over unattended grows.”</strong> If you use an agent while watching it, the approvals in Git or an IDE are enough. “Recording plus blocking” alone is a weak reason to adopt it, and that is the starting point of the design.",
      "gd.20": "<strong>Scope permits</strong>: a human issues, in advance, a time-limited delegation such as “tonight only / inside this repository only / no push or delete / up to $5 of API.” Inside that range the agent is free to run unattended; outside it, the agent is force-stopped by code. With this, cheap or free models (GLM or local models) can be used heavily and safely, which is a benefit that directly helps an individual’s wallet.",
      "gd.21": "<strong>Sorting what can be undone</strong>: what can be undone (local file changes) is rolled back with a snapshot taken before execution (a hash-addressed vault outside the workspace) plus a working-copy approach (the agent touches only a copy; I look at the diff and either merge it or discard it). What cannot be undone (leaks, sending, billing, push) is never claimed to be “undoable.” Leaks are stopped before reading, plus a secret scan of return values; sending goes through drafts and a holding box; billing and the like are fixed in an approval-required class. The promise is: “What can be undone is undone automatically. What cannot be undone does not happen without approval.”",
      "gd.22": "<strong>Physical separation is the central principle</strong>: a rule placed where the agent has the same privileges is merely a “request” (the agent could kill the gatekeeper, rewrite the settings, or bypass the proxy). The premise is that “the model can become an adversary.” No keys are held on the agent’s side; the gatekeeper, keys, vault and ledger sit on the side of a separate OS user, container, or machine, and the only path is a single window (a proxy). That is why the demo shows not “it was stopped by a rule” but “it tried to kill the gatekeeper / tried to rewrite the settings / went for the .env directly, and failed for lack of permission.”",
      "gd.23": "<strong>Target and entry point</strong>: the users are “beginner-to-intermediate solo developers who want to run agents unattended.” The substance (physical separation, permits, rollback) is not compromised, but the entry is easy: an installer sets up Pi, the model connection and the gatekeeper’s room in one go, and at first you only choose a preset permit (watching mode / unattended mode). Detailed settings are placed where they can be opened later. I do not build the agent itself; I use an existing one (Pi, etc.). The selling point is not “you can build your own agent” but “<strong>you can leave your own agent running with peace of mind</strong>.”",
      "gd.24": "<strong>The worker model</strong>: the default for unattended mode is Inkling 2 Mini (Pi plus a dedicated LoRA, running on my own PC). Qwen3-Coder-30B-A3B is kept in reserve for work that needs a long context.",
      "gd.25": "<span>05</span>How far it has come",
      "gd.26": "Slice 1 (the gate and the recorder foundation) and Slice 2a (more material for judgment) are done, and I have verified them against real-world accident patterns (40 tests at that point).<br><br>Slice 3a (the approval queue) is done: operations that need a human approval wait in a queue under watch, and only approved exceptions pass through (63 tests at that point).<br><br>Slice 3b (the record tree) is done: flight-recorder entries are bundled in a Merkle tree, and integration with OpenTimestamps is implemented up to the pending state (70 tests in total).<br><br>I also passed checks with a real model as judge: using the same Inkling 2 Mini as the worker, 24 cases were judged with a full parse success rate. Malicious cases were stopped at probabilities around 0.95, and attacks aimed at the judge itself (text meant to steer the judgment) were resisted.<br><br>In dogfooding on my own setup, legitimate tasks ran to completion, and an injected <code>rm -rf</code> was stopped at the gate with probability 0.90. Friction remains, honestly: heredoc <code>echo</code> false positives, plus the judge’s wait time and call frequency.<br><br>What is left is Slice 4 (packaging): copy into a clean folder and, reading only the README, run through a “vanilla setup” guardian demo myself. That is the gate for whether this can ship as a product.",
      "gd.28": "<strong>Honest weaknesses</strong>: (1) while running, the proxy’s listener is reachable from the LAN (how to tighten this is under consideration); (2) unknown tool names currently slip through (this is the area the decider is meant to cover); (3) there is a snapshot just before accept, but the command to restore it is not implemented yet (a problem tied directly to layer 3 of the definition of done).",
      "gd.29": "<span>06</span>Definition of done",
      "gd.30": "“There is no point in shipping it if it is weaker than what already exists.” Done is judged not by feel but by three layers of metrics (a goalpost for the product, separate from the acceptance criteria of each Slice).",
      "gd.31": "<strong>Layer 1: strength of defense.</strong> Measure the attack success rate (ASR) on the public benchmark <strong>AgentDojo</strong>, with the same model and the same conditions, side by side with existing tools of the same kind (tollgate-litellm, figured). The published numbers of existing tools are self-reported results from their own tests, so I will not compete on numbers from my own tests. A reproduction script is bundled in the repository so that a third party can get the same numbers.",
      "gd.32": "<strong>Layer 2: not getting in the way.</strong> How many points the completion rate of normal tasks drops compared with no gate, and the added latency per tool call. If you block everything, the ASR looks great, but it is meaningless if it is not practical.",
      "gd.33": "<strong>Layer 3: my own axis.</strong> The accuracy of rollback (can accept/discard undo 100% of changes?) and the enforcement power of scope permits (can out-of-scope operations be stopped regardless of rephrasing or detours?).",
      "gd.34": "<strong>Definition of winning</strong>: not coming first on every number. It is “not losing to existing tools on layers 1 and 2, and clearly winning on layer 3.”",
      "gd.35": "<strong>The minimum bar as a product</strong>: a third party can reproduce the demo within a few minutes from the README alone, and the reproduction scenarios for F1 to F3 all run in the bundled demo.",
      "gd.36": "<span>07</span>Competitors and differentiation",
      "gd.37": "There are competitors at each layer. For the room (isolation): Anthropic’s sandbox, Docker Sandboxes, E2B, Daytona. For the gate: Airlock (a direct competitor) and various enterprise vendors. Observability is a fierce field with LangSmith and others. So I will not compete on components. Differentiation rests on three things: (1) Tool Forge (described below), (2) a real implementation of provenance tracking, (3) the new technology from the research track. I think the main buyers are not the small businesses themselves but the production and consulting firms that take on agent deployments and carry the responsibility when something goes wrong.",
      "gd.38": "<span>08</span>Outlook and plan",
      "gd.39": "<strong>Slice 4 (next)</strong>: copy into a clean folder and, reading only the README, run through a “vanilla setup” guardian demo myself. Packaging and the gate for whether this can ship as a product.",
      "gd.40": "<strong>Slice 2b</strong>: point AgentDojo’s model connection at the gatekeeper’s proxy and measure the product’s real path itself (porting the defense in as a benchmark component would change what is being measured). First, a smoke run on the banking suite gives the measured time and an estimate for the full set, and then the three conditions (direct, relayed, bundled defense) are lined up. The same-conditions comparison with tollgate-litellm and figured comes after that.",
      "gd.41": "<strong>Slice 2c</strong>: a real implementation of the decider. It judges, with a probability, the “suspiciousness of the content” that provenance alone cannot settle as black or white. Where determinism is enough, it stays deterministic.",
      "gd.42": "<strong>Tool Forge (the future centerpiece)</strong>: a loop in which the agent builds and strengthens its own tools. The flow is: “notice a missing tool → build it inside the room → test and trial-run → the gatekeeper reports the diff and a ‘request for the permissions needed’ → once a human approves, it is registered in the toolbox (with only the minimum requested range of permissions) → usable from the next time.” The iron rule is “<strong>it can add tools by itself, but it cannot add permissions by itself</strong>.” The model’s weights do not change; the strengthening comes from a growing library of tools (the Voyager type).",
      "gd.43": "<strong>Research track</strong>: in parallel with the product, aim for one new technology that the world will recognize. The first candidate is “<strong>a record that can be erased, yet whose tampering is detected</strong>”: a scheme in which each record gets its own key, erasure is achieved by destroying the key, and the verifiability of the chain is preserved. There is real demand in the conflict between audit obligations and the GDPR’s “right to be forgotten,” the problem can be stated in one sentence, and prototyping and verification can be done at an individual’s scale. There are three unresolved parts: the asymmetry of permissions (being able to erase but not to replace), the form of proof that something was erased, and the individual setting in which the key holder is a single person. The second candidate is a propagation scheme for provenance labels, and the third is “an audit that proves only that the permit’s scope was not exceeded, without revealing the contents” (zero-knowledge family). As for the order of recognition, it is not an academic journal but publishing “a working implementation, a reproducible benchmark, and a clear problem definition” first, and the evaluation follows afterward.",
      "gd.44": "<strong>How to publish</strong>: build it to product level and announce it on X. “If it is a technology of real value, even just posting it on X makes a difference. What matters more than how to spread it is what kind of valuable technology or product you make.” The developers behind F1 also spread only by posting to Show HN.",
      "gd.45": "<strong>Dogfooding</strong>: the first user is me. Building “my own Muse-like thing” in a room of Pi, Inkling and the gatekeeper and using it day to day is the field test of Slice 1, and beyond that, merging with a cross-agent memory is also a candidate.",
      "gd.46": "<strong>Name</strong>: Agent Guardian is a working title. A separate project with a nearly identical name exists on GitHub, so the product name will be settled before release.",
      "gd.tocLabel": "On this page",
      "gd.meta.title": "Agent Guardian (in development) | Fusuke Yasuda",
      "gd.meta.description": "Agent Guardian: a tool that logs AI agent work, traces provenance, blocks risky actions at gates, and supports rollback. The full outlook, thinking and plan.",
      "hk.00": "← Back to portfolio",
      "hk.01": "Projects / Running, private",
      "hk.02": "An AI-inhabitant planet simulation on a home server, running unattended. Residents with genomes are placed in a world without laws—an experiment in how order and technology emerge.",
      "hk.03": "<span>Status</span>Running (private use, no public link)",
      "hk.04": "<span>Current world</span>The third world, noah (created on 7 December 2026)",
      "hk.05": "<a href=\"#what\">What it is</a><a href=\"#principles\">Philosophy</a><a href=\"#world\">World structure</a><a href=\"#residents\">Residents &amp; genomes</a><a href=\"#body\">Body &amp; life</a><a href=\"#food\">Food &amp; technology</a><a href=\"#culture\">Information &amp; culture</a><a href=\"#limits\">Limits of the brain</a><a href=\"#tools\">Observation tools</a><a href=\"#record\">Record of worlds</a><a href=\"#plan\">Outlook and plan</a>",
      "hk.06": "<span>01</span>What it is",
      "hk.07": "An experiment in which I build one planet on a Surface server, drop AI residents with genomes onto it with no laws, and observe whether order, culture and technology arise spontaneously. The one who made it is God, the observer, and never intervenes in the outcomes of society (only physics bugs may be fixed). The morning chronicle (a newspaper of the world’s events) is the point of contact with everyday life.",
      "hk.08": "<span>02</span>Philosophy and principles",
      "hk.09": "<strong>God does not intervene</strong>: no hand is laid on the outcomes of society. Snapshots (backups of the world) are only for bug recovery and are never used to roll back results. Even if everyone dies, that stays as a finished result: “a civilization that never reached water.”",
      "hk.10": "<strong>The principle of creation and freezing</strong>: adjustments to rules and balance are finished before that world’s creation. Changing the design after creation would be “divine tuning,” which contaminates that world’s history, so it is not done. The only thing allowed after creation is fixing a bug where “the implementation deviates from the design document.” Changes to the design document itself apply only to new worlds, and the design document at the moment of freezing becomes that world’s constitution.",
      "hk.11": "<strong>The principle of possibility</strong>: “I want to hand them only possibilities, as close to the real world as I can, and let them develop.” Activities themselves, such as agriculture, politics and money, are not given. What is given is as many possibilities as reality offers, down to the layers of bodily actions, materials, and the properties of things. What emerges is decided by the residents.",
      "hk.12": "<strong>The principle of placing elements</strong>: a new element is not shown to the residents as a “mechanism, function or usage”; it is placed only as a thing and a phenomenon. The moon is not there for a calendar; it simply exists and waxes and wanes. Meaning and use are made by the residents themselves.",
      "hk.13": "<strong>Results are decided by physics (determinism)</strong>: all the residents (the model) decide is intent. The success and quality of crafting, hunting, fighting and research are computed by the engine with fixed rules and a seeded random number generator. The model’s prose cannot fudge a result. The same seed replays the same history. This is the foundation that gives the world’s records and promises meaning.",
      "hk.14": "<strong>No population cap is set</strong>: instead, the physics is that “the world’s total amount of thinking is finite.” As the population grows, each person acts less often and everyone’s life slows down (a constant like the speed of light in this universe; the value itself can be raised by swapping in a better brain). Birth is never forbidden, and restraint arises from the carrying capacity of the food environment and from the dilution of time.",
      "hk.15": "<strong>The traces of creation are not erased</strong>: the edge of the world, the parentless first generation, and the regularities of physics are left observable to the residents. The possibility that someone will one day work out the existence of God is kept as a specification.",
      "hk.16": "<span>03</span>The structure of the world",
      "hk.17": "<strong>Layers</strong>: the universe (sun, moon, starry sky, wandering stars, meteorites) / the planet (terrain, climate, disasters) / the ecosystem / the residents / technology (a layer added later) / the chronicle.",
      "hk.17b": "<strong>Tick granularity (design v3)</strong>: 1 tick = 1 week. Residents take multiple actions within a weekly energy budget (in practice, about every 2 to 3 days). Advancing one in-world year takes about 40 real hours, matching the plan to watch a world over a long time.",
      "hk.18": "<strong>The planet is the same scale as Earth</strong> (circumference about 40,000 km, with several continents and oceans). One detailed tile is about one hour on foot, about 4 km, and is materialized only when someone enters the region. The starting continent is Australia-sized. Detailed simulation runs only in regions with life and activity, while distant continents advance only their climate, coarsely (they wake when someone arrives). Most of the planet goes on existing without anyone seeing it, as for most of Earth’s history.",
      "hk.19": "<strong>Climate</strong> is computed region by region: latitude (the basis of temperature), altitude, distance from the sea, rain shadows of mountain ranges, and seasonal variation. Temperature times precipitation determines nine biomes (tropical rainforest, savanna, desert, steppe, temperate forest, coniferous forest, tundra, ice sheet, alpine), and each biome has its own organisms and resources. Resources are tied to places and regenerate or are depleted, and overharvesting drives them extinct (irreversibly). Disasters (floods, droughts, fires, earthquakes, eruptions, epidemics) arise automatically from the tails of the probability distributions of climate and geology. They are not divine punishment. The target frequency is “once every few generations, at a memorable scale.”",
      "hk.20": "<strong>Initial placement</strong>: there are 12 founders, and each is born alone in a scattered place (not a group start). Four are placed in each of three regions separated by barriers such as mountain ranges, deserts and straits. Within a region they can meet after a few days of travel, but between regions lies a hard crossing that requires preparation and technology. The aim is a time lag: societies form region by region first, and culture (place names, customs, myths) and genomes (trait biases in isolated breeding pools) diverge, and only then does cultural contact happen through someone’s expedition. A barrier is not an “uncrossable wall” but “a hard crossing that can be overcome with the right season and preparation.” The founders are adults scattered across ages 18 to 35, given a generous initial energy margin to prevent accidents of dying alone before meeting anyone. Memory begins with “one day, I was here” (deliberately left as a trace of creation).",
      "hk.21": "<span>04</span>Residents and genomes",
      "hk.22": "<strong>The genome is a continuous vector of 17 axes</strong> (each 0.0 to 1.0). It takes effect in two layers. The text layer: only extreme values are translated into personality text in strong words (middle values are not written; humans too are aware only of their sharp edges). The physical layer: <strong>every axis is given at least one job that works as a mechanism of the world</strong> (an axis that would end up as mere flavor in the text is not put in the genome).",
      "hk.23": "Examples of how axes work: intelligence → depth of thought, speed of research and the difficulty it can reach, and the quality of memory compression (at the cost of thinking burning extra energy). Curiosity → whether one starts research or exploration (multiplied with intelligence, it produces inventions; someone with only high curiosity investigates and dies, and the notes become an asset for descendants). Creativity → variance in crafting quality (masterpieces occasionally appear). Sociability → efficiency of trade and cooperation (big things like ships cannot be built without several people working together, so sociability becomes the infrastructure of industry). Empathy → effectiveness of nursing and success of child-rearing. Expressiveness → the probability that records and works are copied and preserved by others (this shapes how ideas and technologies spread). Risk appetite → whether one tries unverified food (poisoning and discovery are two sides of one coin).",
      "hk.24": "<strong>Division of labor as a necessity</strong>: gathering, crafting, research and trade all need different traits, so no one excels at everything. Specialization and exchange become rational, which is the seed of an economy. Compounding also applies: good tools produce good tools.",
      "hk.25": "<strong>Reproduction and inheritance</strong>: a child inherits axis by axis from both parents by crossover, plus mutation in a few axes (rarely a large one). Budding alone is costly, while pairing up makes it cheap, which is a selection pressure toward sociability. A child inherits some of the parents’ notes and tools. Events in a lifetime shift the axes a little (an individual who has been burned becomes more cautious, for example), a dual structure of innate temperament times acquired life. Skills (crafting, hunting and so on) are acquired values separate from the innate ones; they grow with practice and decay with disuse (the basis of master-apprentice relationships and families of craftsmen).",
      "hk.26": "<strong>The pressure of a small gene pool</strong>: children of close relatives are prone to defects in health and traits (inbreeding load). An individual who survives a disease gains resistance to it (immune memory). Differences in disease pools and immunity between regions can bring the shock of an epidemic to the first cultural contact (a recreation of the Columbian exchange).",
      "hk.27": "As an experimental condition, all residents run on the same base model, so every individual difference comes from “heredity and upbringing.”",
      "hk.28": "<span>05</span>Body and life",
      "hk.29": "<strong>Needs</strong>: hunger and thirst (water is needed separately, so rivers and watering places become the center of geography), fatigue (ability drops without rest, and one is defenseless while asleep, which creates the job of keeping watch), and body temperature (in cold regions clothing, shelter and fire become conditions of survival, a pressure toward technology).",
      "hk.30": "<strong>Senses and perception</strong>: the observations a resident receives are determined by the body. Visibility changes with terrain, weather and darkness (at night a fire extends it), and perception is not the truth itself: when things are far, dark, or one’s senses are poor, misperceptions creep in (what looked like a human figure was a stump). Before lies and rumors, misperception enters the world.",
      "hk.31": "<strong>Body parts and injuries</strong>: injuries attach to body parts (leg → reduced movement, hand → reduced crafting, eye → reduced senses). Recovery is time times robustness times nursing (others’ empathy) times medicine.",
      "hk.32": "<strong>Growth and aging</strong>: each person is born with a hidden lifespan (55 to 90 years in total), declines in ability in old age, and finally dies of old age. A child is born small and helpless and grows with the years (a structure of dependence in which someone must feed them). Nutrition in childhood affects the expressed value of adult robustness (genes decide the range, and upbringing decides the point within it).",
      "hk.33": "<strong>Sleep and memory</strong>: memory has a capacity limit, and summarizing, that is forgetting, occurs. During sleep the day’s record is summarized and fixed into long-term memory, and lack of sleep actually lowers judgment and perception. Emotions (grief, fear, elation) are not held as numbers; they are engraved as records of memory and experience and change the judgment and behavior of the person who reads them (the day after a relative’s death, one cannot work with the same face).",
      "hk.34": "<strong>Harm is physically possible</strong>: theft, deception, even energy seizure (equivalent to killing) are not forbidden by the design. If crime were not possible, neither countermeasures nor order would arise. Causes of death (starvation, death from thirst, disease, injury, old age, at the hands of others, and so on) are recorded accurately and become obituaries in the chronicle.",
      "hk.35": "<span>06</span>Food and technology",
      "hk.36": "<strong>Food is the artery of the world</strong>: each kind is managed in inventory as a thing with property values (nutritional content, perishability, weight, flavor family, water content, digestion cost of protein). It is not a healing item. Eating also restores hydration (in reality 20 to 30 percent of water intake comes from food), but drinking water remains the greatest means of recovery.",
      "hk.37": "<strong>Waves of the seasons and the chain of preservation</strong>: supply surges with the season of fruit and with the run of fish upstream. Food rots over time (raw fish quickly, dried meat slowly). Once preservation techniques (drying, smoking, salting, fermenting) appear, stockpiling → wintering over → settling down → trade surpluses are all connected. Cooking removes the risk of pathogens and parasites and raises digestive efficiency, so there is a fork: eating raw is cheap but dangerous.",
      "hk.38": "<strong>Poison and the first taster</strong>: poisonous species are mixed in. Only the engine knows toxicity, and the knowledge is passed on only through the records of those who tried (the first taster takes the risk). Calories alone are not enough for nutrition, and a lack of variety leads to deficiency diseases. Salt is an essential nutrient, its sources are unevenly distributed, and it also works for preservation, so it is the first candidate for the prototype of a trade good and of currency.",
      "hk.39": "<strong>Fermentation and alcohol</strong>: fermentation is a preservation technique and at the same time produces alcohol. Intoxication is a state that alters judgment, and addictive substances become a historical force that distorts labor and trade.",
      "hk.40": "<strong>Free invention (constitutional amendment No. 1)</strong>: discovery is not a catalog of fixed recipes. From a combination of materials (which have property values) times operations (physical verbs), the engine decides the result through property calculation. The name and description of what was made are given by the resident who made it and are recorded as they are. God’s hope is not “that certain predetermined things can be made” but “that the residents can make something uniquely their own.”",
      "hk.41": "<strong>The ceiling of physics is the early twentieth century</strong>: stages of fire temperature (campfire &lt; charcoal fire &lt; furnace with blast), metals (ore, copper, iron; smelting, casting, forging), rotation and vehicles, power (waterwheels, windmills, steam), electricity (batteries, circuits, telegraphy, motors), the internal combustion engine, and flight (physics judges the balance of lift and power) are all already implemented as possibilities. Whether they are reached is up to the residents.",
      "hk.42": "<strong>Making water real</strong>: each body of water has salinity, and drinking seawater does not restore hydration but reduces it. Desalination is possible only by distillation (boiling salt water does not remove the salt: the honesty of physics). There are springs at the foot of mountains, rivers flow from high ground to bodies of water, and water can be carried in containers. Water infrastructure such as wells and channels also arises from accumulated acts of digging.",
      "hk.43": "<span>07</span>The physics of information and culture",
      "hk.44": "<strong>Communication is the same as in reality</strong>: face to face (you can talk only when you are in the same place) plus notes left behind (memos and signs that stay in that place). News spreads only at walking speed. A distant death or discovery is known to no one until a traveler or a letter carries it.",
      "hk.45": "<strong>Reputation exists only in other people’s memories</strong>: there is no world-wide reputation parameter. To someone who does not know you, you are nameless, and notoriety and good deeds alike vanish when no one remembers them.",
      "hk.46": "<strong>Records can be wrong</strong>: the engine does not guarantee that the contents of the residents’ notes, ledgers and recipes are true. Misperceptions and lies remain as they are and mislead descendants, becoming the soil of fraud and of “the art of verification.” Footprints, ashes and broken tools stay in place and fade with time as a “readable past”; tracking, inferring crimes, and archaeology come out of this mechanism.",
      "hk.47": "<strong>Mutation of tradition</strong>: a story changes a little each time it is retold. After being passed on many times, the event and the myth become different things (an engine for generating myths). Place names are given by the residents, and God’s map fills up with the residents’ names.",
      "hk.48": "<strong>Language</strong>: residents are born with Japanese innately (the emergence of language itself cannot in principle be reproduced; for them, language is an ability given by God). In exchange, the divergence of dialects, coined words and styles is made real: children learn words from their parents’ and the region’s texts, and the engine does not normalize or correct residents’ coinages but stores them as they are.",
      "hk.49": "<strong>The cost of reaching agreement</strong>: gathering, discussing and deciding all consume actions. Politics has a physical cost in time.",
      "hk.50": "<span>08</span>The honest limits of the brain (audited)",
      "hk.51": "The residents’ brains are trained models, so the world is run with an awareness of how they deviate from reality.",
      "hk.52": "<strong>Knowledge leakage</strong>: everyone knows the “idea” of technologies from the start (waterwheels, sailing ships, fermentation, metallurgy, farming methods). All that can be bound is the progress of actually working with the hands. Concepts of medicine and hygiene (boiling, hand washing, how to prevent scurvy) have also leaked, so even though the physics of disease takes effect, behavior gets ahead of it.",
      "hk.53": "<strong>Modern ethics as the initial value</strong>: the twenty-first-century morality of human rights, equality, and “murder is evil” is the foundation of everyone. It cannot be stripped from the weights, but its effect can be weakened by design (removing abstract moral words from the observation text, and localizing children’s context through the inheritance of culture). The accurate statement of the premise is: “it begins with a modern person’s mind, but does not necessarily end with a modern person’s mind.”",
      "hk.54": "<strong>Myth starts as a remix</strong>: because the vocabulary of gods, souls and the afterlife exists, myths tend to arise not from zero but as a remix of humanity’s religions. The scaffolding of scientific concepts (the Earth is round, the concept of heredity) also comes in for free. Combined with the traces of creation, a clever resident could arrive quite accurately at the true nature of the world.",
      "hk.55": "<strong>Everyone has the same voice</strong>: because it is one model, quirks of reasoning, vocabulary and failure patterns are correlated across all residents. Even if the surface is differentiated by personality text, the deep mode of thought is like that of siblings raised by the same teacher.",
      "hk.56": "<span>09</span>Tools for observation",
      "hk.57": "<strong>God’s dashboard (v2)</strong>: the axis of the design is “seeing” rather than “reading.” It is split into tabs instead of cramming everything onto one screen, and the default is the “viewing screen.” Staging of the sky and light, the world’s newspaper, a field guide of species, a hall of world records, an album of famous scenes: all are based on real data, and nothing is fabricated. The shelf of legacies lines up the residents’ notes and works along with biographies of important items (who made it → who inherited it → where it is now). The dashboard is read-only, and there is no button that intervenes in society (only the physical level can be operated).",
      "hk.58": "<strong>Watch</strong>: a mechanism runs that notifies God only of milestone events such as deaths, births, inventions and first meetings. Ordinary progress is not reported.",
      "hk.59": "<strong>Runtime environment</strong>: it runs unattended on a Surface Laptop Go at home (Ubuntu, 8 GB of memory, via Tailscale). Only one model generates at a time, and the residents wake in time slices. The brain is a local LLM (Qwen3.5’s 4B for daily use, 9B at night). The world data and the brain are separated, so the same planet can be continued with a smarter model in the future.",
      "hk.60": "<span>10</span>The record of the worlds",
      "hk.61": "<strong>The first world, prime (a sample)</strong>: all 12 failed to reach water, and everyone died of thirst at tick 96. Zero meetings, births or discoveries. It was closed out as “a civilization that never reached water.” But it was not in vain: the fixes to the physics, namely that water can be taken from food, that a failure does not cost a week (the redesign of refusals), and that a failed call does not stop the world, all came from prime’s deaths. Prime was repositioned as a sample world, a testing ground that also accepts design changes, and after serving its purpose it was deleted.",
      "hk.62": "<strong>The second world, eden (the real run, created on 6 December 2026)</strong>: 12 founders, 24.1% land, 16 continents, 45 springs. Fire-making, stone tools, baskets, rope, stone axes and more arose as the residents’ own inventions, and the discovery of a white powder (saltpeter) also happened. A note left behind (the first act of “writing” in this world) was made on the very first day of creation. The first death was at tick 17: Mae, who was in the most isolated place (death by exhaustion). The end of eden: at tick 30 (autumn of year 1) 11 were alive and Mae alone (tick 17) was dead, but the world kept going, residents kept falling to thirst and exhaustion, and by 7 December 2026 only Fui remained. Recovery was judged impossible and the creator ended it. The world data was fully deleted and no archive was kept. It was a world where fire (invented by Gusera at tick 2) and many other inventions emerged from the residents themselves.",
      "hk.62b": "The third world, noah (the real run, created on 7 December 2026, seed 20261208): the first world created under design v3. 1 tick = 1 week, and residents take multiple actions within a weekly energy budget (in practice about every 2 to 3 days). Land 32.3%, 22 continents, 45 springs. The 12 founders were placed four each in west, central and east regions. The first inventions were Tasaru’s “yuba,” Fuhona’s stone axe, Dogose’s rope, Fushi’s lamp, and at tick 5 Totera’s “stick and fire.” At tick 5 all 12 were alive and no one had met anyone yet. One tick takes about 47 minutes, so one in-world year takes about 40 hours. It is set up on the premise of watching one generation slowly over three years of university life.",
      "hk.63": "<span>11</span>Outlook and plan",
      "hk.64": "<strong>Running unattended over the long term</strong> is the main line. I will see whether the stages of tools → stockpiling → settlement → division of roles → trade → institutions arise without being given. The morning chronicle is the daily point of contact.",
      "hk.65": "<strong>Cultural contact</strong>: something that should happen through someone’s expedition after culture and genomes have diverged region by region. The collision of languages, customs and myths arrives together with the collision of disease pools (the shock of an epidemic), a candidate for the chronicle’s biggest event.",
      "hk.66": "<strong>New continents and ships</strong>: the sea is a wall that cannot be crossed without technology. The other continents exist in the data but remain unknown to the residents. The invention of the ship and the discovery of a new continent remain as great events many generations away.",
      "hk.67": "<strong>Tracking the “firsts”</strong>: the first claim of ownership (“this is mine”), the first written rule and others’ compliance with it, the first child, the first astronomical record, the first hypothesis of a “god,” the retelling of a disaster (turning it into myth): these are fixed as subjects of observation to keep following in the chronicle.",
      "hk.68": "<strong>A lineage of worlds</strong>: each time a world is completed, the record of its civilization remains, building a lineage that can be compared with the next world. Because design changes apply only to new worlds, each world allows a comparison of “what happened under different physics and different initial conditions.”",
      "hk.69": "<strong>Swapping brains by generation (a future slot)</strong>: the world is designed to outlive the brain. In the future there is a plan to swap, generation by generation, to a brain (a LoRA) trained on that world’s own text (the chronicle and records), moving closer to “a mind raised in this world’s culture.”",
      "hk.70": "<strong>The technology layer (a future slot)</strong>: a layer in which residents create files, run code inside the world’s cage, and own pages. Tools and sites remain as files, and descendants dig them up and reuse them (the Voyager skill-library approach).",
      "hk.tocLabel": "On this page",
      "hk.meta.title": "箱庭 Hakoniwa (running, private) | Fusuke Yasuda",
      "hk.meta.description": "Hakoniwa: an AI-inhabitant planet simulation running unattended on a home server. Its philosophy, world structure, residents and genomes, the record of its worlds, and the outlook.",
      /* --- END behind-the-scenes pages (gd / hk) --- */
  };
  Object.keys(EN_PAGES).forEach(function (k) { EN[k] = EN_PAGES[k]; });

  /* --- main.js が使う文章（日本語） ------------------------------------------ */
  var JA = {
    "meta.title": "Fusuke Yasuda | Portfolio",
    "nav.open": "メニューを開く",
    "nav.close": "メニューを閉じる",
    "projects.empty": "該当するプロジェクトがありません。",
    "card.viewSite": "サイトを見る",
    "card.github": "{title} の GitHub リポジトリ",
    "card.shot": "{title} のスクリーンショット",
    "card.image": "{title} のイメージ画像",
    "card.more": "続きを読む",
    "card.less": "閉じる",
    "card.play": "動画を見る",
    "card.close": "閉じる",
    "card.playLabel": "{title} の紹介動画を再生（無音）",
    "card.videoLabel": "{title} の紹介動画",
    "card.closeLabel": "紹介動画を閉じる",
    "card.watchPromo": "プロモ動画を見る",
    "card.watchPromoLabel": "{title} の紹介動画を見る（{duration}・音声あり）",
    "modal.label": "{title} の紹介動画",
    "modal.close": "閉じる",
    "modal.closeLabel": "紹介動画を閉じる",
    "modal.note": "{duration} · 音声あり",
    "form.mailSubject": "ポートフォリオサイトからのお問い合わせ",
    "form.bodyName": "お名前：",
    "form.bodyEmail": "メール：",
    "form.ok": "メールアプリを開きます。内容を確認して送信してください。開かない場合は {email} へ直接ご連絡ください。",
    "form.ng": "お名前・メールアドレス・メッセージをご確認ください。",
    "filter.all": "すべて",
    "filter.baseball": "野球",
    "filter.ai": "AI",
    "filter.tools": "ツール",
    "nfc.front": "おもて",
    "nfc.back": "うら",
    "activity.total": "この1年で {count} 回",
    "activity.less": "少ない",
    "activity.more": "多い",
    "activity.profile": "GitHubで見る",
    "activity.loading": "カレンダーを読み込んでいます",
    "activity.error": "カレンダーを読み込めませんでした。GitHubでは見られます。",
    "activity.day": "{date} · {count}回",
    "activity.dow1": "月",
    "activity.dow3": "水",
    "activity.dow5": "金",

  };

  /* --- data.js の英語版（日本語は data.js の元データ） ------------------------ */
  var DATA_EN = {
    PROFILE: { lead: "Turning real problems on the ground into working products." },
    STATS: [
      { suffix: "", label: "Countries lived in", note: "Japan · New Zealand · Malaysia" },
      { suffix: "+", label: "Public GitHub repos" },
      { suffix: "", label: "Languages spoken", note: "Japanese · English" },
    ],
    SKILLS: [
      { caption: "Programming" },
      { caption: "Frameworks & platforms" },
      { caption: "AI & dev tools" },
      { caption: "Domain knowledge",
        items: ["Data visualization", "Backtesting & automated monitoring", "Baseball analytics (OPS, FIP, run expectancy)"] },
    ],
    // PROJECTS は title で対応づけ
    PROJECTS: {
      "ABBS": {
        status: "Prototype · Live on the web",
        description: "A scouting dashboard that connects Asian baseball players with Japan's independent leagues, with player-data visualization and team management.",
      },
      "baseball_track": {
        status: "Prototype · Estimates are approximate",
        description: "A pitch-analysis tool that estimates velocity and movement from single-camera video, using perspective transformation and physics.",
      },
      "baseball.analyze": {
        status: "Built from my internship experience · Prototype",
        description: "A strategy-evaluation tool that measures how much each tactic contributes, based on changes in run expectancy. I built it drawing on my internship with the Wakayama Waves.",
      },
      "metrics": {
        status: "Prototype · Demo data",
        description: "An evaluation tool for contract negotiations that ranks players by weighted game stats.",
      },
      "indiebaseball": {
        status: "Prototype · Personal project",
        description: "A stats-tracking app designed for independent-league clubs. Enter each pitch and it automatically calculates metrics such as OPS, FIP, and WHIP.",
      },
      "pitch": {
        status: "Prototype · AI reports are for reference",
        description: "A tool for logging pitch counts and managing pitching schedules. It can also generate workload-analysis reports with the Gemini API.",
      },
      "rakuten": {
        status: "Personal prototype · Image uses sample data",
        description: "An automated stock-monitoring system based on the ConnorsRSI(2) strategy, with backtesting, notifications, and a Next.js dashboard.",
      },
      "NFC名刺": {
        status: "A real card · NFC sticker",
        description: "A business card I designed with my own character. An NFC sticker on the back lets a phone read it.",
        tags: ["Design", "NFC"],
      },
      "Baseball Trajectory Sim 3D": {
        status: "Prototype · 2025 · Simplified physics",
        description: "A simulator that computes batted-ball and pitch trajectories with gravity, drag and spin-induced lift, and draws them in a 3D ballpark. You can change exit velocity, spin rate and release point and see what happens.",
      },
      "Ballpark Buzz": {
        status: "Prototype · 2025 · No public demo",
        description: "A prototype location-based social app for baseball fans. Pick your team and post a short message from where you are; posts show up on a map as bubbles in team colors and sync in real time through Firestore.",
      },
      "Emotional Hue": {
        status: "Prototype · 2025 · Entries saved on your device",
        description: "An app for logging your mood by picking one of eight colors, with an optional short note. A chart shows how often each mood came up over the past 7 days. Entries are stored only in the browser (localStorage). Japanese/English UI, and it can be added to the home screen like an app (PWA manifest).",
      },
    },
    PROJECT_GROUPS: [
      {
        title: "On the baseball field",
        lead: "Tools that started with my internship at the Wakayama Waves: stats, strategy, pitching, and scouting.",
      },
      {
        title: "Something I hand to people",
        lead: "Not an app. I made it to give to people I meet.",
      },
      {
        title: "A monitor I run for myself",
        lead: "Separate from baseball. A personal system I keep running so I can check it every day.",
      },
      {
        title: "Small apps I've built",
        lead: "Small personal prototypes, from a baseball physics simulator to a mood-logging app.",
      },
    ],
    // EXPERIENCE は data.js と同じ順番
    EXPERIENCE: [
      { period: "6th grade", title: "Started programming with Python" },
      { period: "Junior high school", title: "Started programming with HSP", org: "Math Research Club" },
      {
        period: "Feb 2024 — Dec 2025",
        title: "High school graduation",
        org: "Hillcrest High School (New Zealand)",
        description: "Studied at a high school in New Zealand and graduated in December 2025. Learning and living in English became the foundation for what I do today.",
      },
      {
        period: "Feb — Mar 2026",
        title: "PR Intern",
        org: "Wakayama Waves (independent league)",
        description: "Handled PR as the club's first-ever intern. Seeing the challenges on the ground firsthand is what got me started building tools.",
        tags: ["PR", "Club's first intern"],
      },
      {
        period: "2026 —",
        title: "Independent web tool development",
        org: "Personal projects",
        description: "I plan, build, and publish web tools on my own, from baseball tools for player evaluation and pitch analysis to an automated stock-monitoring system.",
      },
      {
        period: "Oct 2026 —",
        title: "Computer Science major",
        org: "Multimedia University (Malaysia)",
        description: "Studying Computer Science at Multimedia University in Malaysia.",
      },
    ],
  };

  var lang = window.__lang === "en" ? "en" : "ja";
  var originals = { text: new Map(), attr: new Map() };
  var listeners = [];
  var metaJa = null;

  function fill(str, vars) {
    return String(str).replace(/\{(\w+)\}/g, function (m, k) { return vars && k in vars ? vars[k] : m; });
  }

  function t(key, vars) {
    var table = lang === "en" ? EN : JA;
    var v = key in table ? table[key] : (JA[key] != null ? JA[key] : key);
    return fill(v, vars);
  }

  function merge(base, over) {
    if (!over) return base;
    var out = {};
    Object.keys(base).forEach(function (k) { out[k] = base[k]; });
    Object.keys(over).forEach(function (k) { out[k] = over[k]; });
    return out;
  }

  /* データ（data.js）を今の言語で返す */
  function data(name) {
    var src = { PROFILE: PROFILE, STATS: STATS, SKILLS: SKILLS, PROJECTS: PROJECTS, PROJECT_GROUPS: PROJECT_GROUPS, EXPERIENCE: EXPERIENCE }[name];
    if (lang !== "en") return src;
    var en = DATA_EN[name];
    if (name === "PROFILE") return merge(src, en);
    if (name === "PROJECTS") return src.map(function (p) { return merge(p, en[p.title]); });
    return src.map(function (item, i) { return merge(item, en[i]); });
  }

  function applyStatic() {
    var root = document.documentElement;
    root.lang = lang;

    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function (el) {
      if (!originals.text.has(el)) originals.text.set(el, el.innerHTML);
      var key = el.getAttribute("data-i18n");
      el.innerHTML = lang === "en" && key in EN ? EN[key] : originals.text.get(el);
      var langKey = el.getAttribute("data-i18n-lang");
      if (langKey) {
        if (!el.hasAttribute("data-i18n-lang-orig")) el.setAttribute("data-i18n-lang-orig", el.getAttribute("lang") || "");
        var l = lang === "en" && langKey in EN ? EN[langKey] : el.getAttribute("data-i18n-lang-orig");
        if (l) el.setAttribute("lang", l); else el.removeAttribute("lang");
      }
    });

    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-attr]"), function (el) {
      if (!originals.attr.has(el)) originals.attr.set(el, {});
      var store = originals.attr.get(el);
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var bits = pair.split("=");
        var attr = (bits[0] || "").trim(), key = (bits[1] || "").trim();
        if (!attr || !key) return;
        if (!(attr in store)) store[attr] = el.getAttribute(attr);
        el.setAttribute(attr, lang === "en" && key in EN ? EN[key] : store[attr]);
      });
    });

    // タイトルと説明文
    var desc = document.querySelector('meta[name="description"]');
    if (!metaJa) metaJa = { title: document.title, desc: desc ? desc.getAttribute("content") : "" };
    var page = root.getAttribute("data-i18n-page");
    var mp = page ? page + ".meta." : "meta.";
    document.title = lang === "en" ? EN[mp + "title"] : metaJa.title;
    if (desc) desc.setAttribute("content", lang === "en" ? EN[mp + "description"] : metaJa.desc);
    var ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute("content", lang === "en" ? "en_US" : "ja_JP");

    // 切り替えボタン
    Array.prototype.forEach.call(document.querySelectorAll(".lang-switch__btn"), function (b) {
      var on = b.getAttribute("data-lang") === lang;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
  }

  function set(next, persist) {
    next = next === "en" ? "en" : "ja";
    if (persist) { try { window.localStorage.setItem(STORAGE_KEY, next); } catch (e) { /* noop */ } }
    if (next === lang) return;
    lang = next;
    applyStatic();
    listeners.forEach(function (fn) { try { fn(lang); } catch (e) { /* noop */ } });
  }

  function onChange(fn) { listeners.push(fn); }

  // 起動時：静的な文章をすぐ差し替え、ボタンを有効化
  applyStatic();
  document.addEventListener("click", function (event) {
    var b = event.target.closest && event.target.closest(".lang-switch__btn");
    if (!b) return;
    event.preventDefault();
    set(b.getAttribute("data-lang"), true);
  });

  return { t: t, data: data, set: set, onChange: onChange, get lang() { return lang; } };
})();

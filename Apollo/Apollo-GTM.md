# Prompted GTM_Workflow 2 - Apollo

_Source: Google Doc "Apollo GTM" (exported 2026-12-12)._

# Executive Summary

| **Launch Date** | Mon 7 Dec 2026 |
|---|---|
| **Product** | Apollo, Workflow 02 by Arcangelo Caiazzo |
| **Primary Objective** | 10 sales at €9.99 (about €100 gross, €90 to Arcangelo) |
| **Secondary Objective** | About 1,000 page visits at 1% CR |
| **Beachhead** | Italians who train 3 or more times a week, wear a smartwatch and already pay for Claude. Their plan, meals and watch data sit in 3-4 apps that don't talk to each other |
| **Master Narrative** | A personal coach used to cost €50 an hour. Now it's a page you talk to, built on your body and your data |
| **Hero Message** | EN: Your personal coach, on one page you talk to. <br> IT: Il tuo coach personale, in una pagina a cui parli. |
| **Hero Subhead** | EN: Apollo knows your plan, your body and your watch data. Tell it what you ate and how you trained, and it answers out loud. You set it up once with Claude, in about an hour, without code. <br> IT: Apollo conosce la tua scheda, il tuo corpo e i dati del tuo orologio. Gli dici cosa hai mangiato e come ti sei allenato, e ti risponde a voce. Lo crei una volta con Claude, in circa un'ora, senza codice. |
| **CTA** | Get Apollo / Prendi Apollo |
| **Below CTA** | €9.99 once, premium voice included. Instant download. 14-day refund, no questions asked |
| **Why this workflow Can Win?** | [to do Arcangelo: his own results with Apollo, since when he uses it, his audience] <br> It runs on the Claude plan the buyer already pays for, so there's no new subscription <br> Plan, meals, workouts, watch data and calendar on one page, read together <br> The kit and the voice extra passed an external security review (2-3 Dec 2026) |
| **Pricing** | €9.99, one payment, for the kit and the premium voice extra. Lifetime updates |
| **Guarantee** | 14-day refund, no questions asked (Prompted standard) |
| **Product Links** | prompted.sh/workflows/[slug to confirm] |
| **Resources** | Apollo-kit.zip and Apollo-extra-voce.zip (on Lorenzo's Mac in Desktop/apollo/dist, to upload to Drive [to do]) |

### 1.1 What is launching?

Apollo is a personal coach that lives on a private page in your Claude account. The page holds your workout plan, a hologram of your body made from a photo, your health data and a voice assistant. You talk to it: it logs what you eat and how you train, runs the timer between sets and tells you how you're doing.

It's Arcangelo Caiazzo's workflow [to do Arcangelo: how he uses it and since when]. The kit turns a working Apollo page into a template that Claude fills with your answers. Everything in it is in Italian.

It costs €9.99 once, with the premium voice extra included.

#### How does the product work?

1. Unzip the kit and open the folder in the Claude desktop app, in the Code tab.
1. Paste the setup prompt. Claude asks about you on one screen: body, goals, equipment, injuries, routine, watch.
1. Take a photo with your phone. Claude turns it into the hologram of your body on your computer.
1. Claude writes your plan and publishes your page. It's private: only your Claude account opens it.
1. Optional: connect the Apple Watch with Apollo Sync, Google Calendar, the morning and evening checks, the premium voice.
1. Save the page to your phone's Home screen and use it like an app.

The first setup takes about an hour, hologram included. You answer and write "fatto", and Claude runs every step.

#### What Apollo does

| **Feature** | **How** |
|---|---|
| **Voice coach** | You talk, Apollo answers out loud. It knows your plan, your data and what you told it before, and it remembers new facts only when you say them |
| **Workout plan** | Claude writes it from your goal, equipment, level, injuries and the days you have. During the session Apollo starts the rest timer and ticks off your sets |
| **Meal log** | Say what you ate. Apollo estimates calories and macros and keeps the day's total against your target. Optional: exact values from the USDA database, built on your computer |
| **Workout log** | Say what you did. Apollo saves it and reads your history when you ask how you're doing |
| **Body hologram** | A photo of you, turned on your computer into an x-ray style hologram that sits on your page |
| **Health data** | Steps, active calories, heart rate, HRV and sleep. From Apple Watch every evening with the Apollo Sync shortcut, from Garmin or Oura with a screenshot sent to Claude, or typed in by hand |
| **Calendar** | Reads today's and tomorrow's events (times only, unless you allow titles) to judge your stress and suggest when to train |
| **Morning and evening check** | Two optional scheduled reports from Claude: how yesterday went and today's session in the morning, what's still missing in the evening |
| **Premium voice (extra, Mac)** | A human ElevenLabs voice on your Mac speakers, with a daily character cap you set |
#### What you need

| **Item** | **Required?** | **Cost, or the free option** |
|---|---|---|
| **Claude Pro or higher** | Yes | About $20 a month, the plan Apollo runs on |
| **Claude desktop app, Mac or Windows** | Recommended | Free. The setup also works from the browser, with fewer functions |
| **A phone** | Yes | For the hologram photo, and to use the page like an app from the Home screen |
| **A smartwatch or ring (Apple Watch, Garmin, Oura)** | No | Without one you type the numbers in the cards |
| **iPhone with the Apollo Sync shortcut** | No | Free. Watch data reaches the page by itself every evening |
| **Google Calendar** | No | Free. Without it Apollo says the calendar isn't connected |
| **Premium voice: Mac, Node.js, a paid ElevenLabs plan with the v4 model** | No | ElevenLabs plan [check the minimum]. The free voice is Claude's or the device's |
| **USDA nutrition database** | No | Free, public domain. Without it Apollo estimates calories itself |
#### How do our clients benefit from it?

- One page instead of four apps. Plan, meals, workouts, watch data and calendar sit together, and Apollo reads them together.
- They talk instead of typing. Logging a meal is one sentence said out loud.
- A plan built around their body. Injuries, equipment and time go into the plan from day one.
- No new subscription. Apollo runs on the Claude plan they already pay for, and costs €9.99 once.
- Their data stays theirs. The page is private to their Claude account, the kit has no tracking and no keys, and one button deletes the history.
- They can check every file. The kit ships with a security sheet that says what each file reads and writes, and a fingerprint for each file.

### 1.2 Competitive Landscape

| **Competitor** | **Type** | **Links** | **Description** | **Price** | **Limitations** |
|---|---|---|---|---|---|
| **Calorie trackers (MyFitnessPal, Yazio)** | Direct, nutrition | myfitnesspal.com/premium · yazio.com | Apps where you log meals by searching a food database or scanning barcodes, against calorie and macro targets | MyFitnessPal Premium about $79.99 a year or $19.99 a month [check]. Yazio Pro [check] | A monthly or yearly fee. You type or scan every meal. They don't know your plan, your injuries or your calendar |
| **Workout planners (Fitbod)** | Direct, training | fitbod.me | App that builds strength workouts from your equipment and recovery, and logs your sets | $15.99 a month or $95.99 a year for new subscribers (June 2026) | A monthly fee, and it covers training only: meals, sleep and stress stay in other apps. In English, with no voice coach |
| **Wearable coaches (WHOOP, Oura)** | Indirect, health data | whoop.com · ouraring.com | The wearable's own app reads sleep, recovery and strain, with an AI assistant inside | WHOOP $199-359 a year. Oura $69.99 a year plus the ring (from about $349) [check] | You need their device and their membership. They read your body, but they don't write your plan or log your meals by voice |
| **Personal trainer** | Indirect, human | coachway.io (Italian prices) | A coach in the gym or online who writes your plan and follows you | About €50-60 an hour on average in Italy, €20-40 an online session (2026 estimates) | The best option if you can afford it, and one session costs 5 times Apollo. Your trainer isn't there at 7 in the morning or after dinner, and doesn't see your watch every day |
| **ChatGPT or Claude used by hand** | Indirect, do it yourself |  | Asking a chatbot for a plan or a calorie count, in a new chat each time | Inside a plan they already pay for | It forgets between chats and has no page, no hologram and no watch data. Every day starts from zero |

### 1.3 Competitive Strategy

| **Strategic Move** | **Evidence** | **Execution** |
|---|---|---|
| **1. €9.99 once (against monthly apps and a trainer's hour)** | A calorie app is about $80 a year, a workout app about $96, a wearable membership from $199. A trainer's hour costs €50-60 on average in Italy | A price line on the page: "Un'ora di personal trainer: circa €50. Un anno di app per le calorie: circa €80. Apollo: €9,99, una volta." In every post the price comes with "una volta sola" |
| **2. One page for everything (against four separate apps)** | Today meals, workouts, sleep and calendar live in different apps that don't share data | A demo video of one day with Apollo, from the morning check to the evening log, all on one page. Caption: "Scheda, pasti, allenamenti, orologio. Una pagina." |
| **3. You talk, it logs (lower effort)** | Every tracker asks you to type or scan. Apollo takes one sentence said out loud | A 15-second short: Arcangelo says what he ate and the totals update on screen [to do Arcangelo] |
| **4. Private and checkable (for people wary of health apps)** | The page opens only with the buyer's Claude account. The kit has no telemetry and no keys, ships a security sheet and a fingerprint for every file, and passed an external review | A privacy block on the page with 4 lines from the security sheet. The same 4 lines answer comments and DMs about data |

### 1.4 Target Audience

| **Segment** | **Need or Tension** | **Where they are** | **What we lead with** | **Where to find them** |
|---|---|---|---|---|
| **1. Gym-goers with a smartwatch who already use AI (beachhead, 80% of the effort): Italians, 25-40, train 3 or more times a week, pay for Claude or ChatGPT** | Their data sits in four apps and none of them talks to the others. They log meals for a week, then stop because typing every meal takes too long | Solution Aware: they know AI can coach them, and haven't seen it built on their own data | The demo: one page, you talk, it already knows your watch | Arcangelo's Instagram and TikTok [to confirm], Lorenzo's channels, Italian Claude and AI communities |
| **2. People who start over every January** | They buy a plan or an app, follow it for 3 weeks, then drop it. They want someone who checks on them every day | Problem Aware: they know they quit, and blame themselves | The daily check: a coach that writes to you every morning and evening | Instagram, TikTok, Prompted paid in Italian |
| **3. People training around an injury or a tight schedule** | Generic plans ignore their knee or their 40 minutes at lunch. A trainer would adapt the plan but costs €50 an hour | Problem Aware: they know generic plans don't fit them | A plan built around your body and your day | Instagram, Facebook fitness groups [to confirm] |

### 1.5 Product Value Proposition

| **Value Proposition** | **Recommended Messaging** | **Proof** |
|---|---|---|
| **1. A coach that knows you (what they get)** | "Il coach che conosce la tua scheda, il tuo corpo e i tuoi dati." | Arcangelo's own page and results [to do Arcangelo] |
| **2. You talk instead of typing (effort)** | "Dici cosa hai mangiato. Apollo fa i conti." | 15-second screen recording of a meal logged by voice [to do] |
| **3. Everything on one page (time)** | "Scheda, pasti, allenamenti e orologio. Una pagina sola." | Demo video of one day with Apollo [to do] |
| **4. Built around your body (how sure they are)** | "La scheda parte dai tuoi infortuni, dai tuoi attrezzi e dal tuo tempo." | The setup questions next to the plan that came out of them [to do] |
| **5. Private and checkable (risk)** | "La pagina la apri solo tu. Ogni file del kit dice cosa fa." | The security sheet, the SHA-256 fingerprints, the external review |
| **6. €9.99 once (price)** | "Meno di un'ora di personal trainer. Una volta sola." | The price line from 1.3, and the 14-day refund under the CTA |

### 1.6 Objections we might encounter

| **Objection** | **Who says it** | **How we frame it** | **Proof on the page** |
|---|---|---|---|
| **"An app can't replace a real coach."** | 2, 3 | "Right, a good trainer watches your form in the gym. Apollo covers the rest of the day: meals, plan, recovery, every day, for €9.99." | What Apollo does table from 1.1 |
| **"Is this medical advice?"** | All | "No. Apollo gives general guidance on training and food. For pain that doesn't go away it tells you to see a professional, and in an emergency it gives you 112." | A disclaimer line under the CTA, and the licence |
| **"Where do my health data and photos go?"** | All | "To your own Claude account, on a page only you can open. The kit sends nothing to the author or to analytics, and the hologram is made on your computer. One button deletes your history." | Privacy block, security sheet |
| **"So I need Claude Pro."** | 2, 3 | "Yes, and we say it up front: Apollo runs on a paid Claude plan, about $20 a month. If you already pay for it, Apollo adds €9.99 once." | Requirements table from 1.1, next to the price |
| **"I'm not technical."** | 2, 3 | "You paste one text and answer some questions. Claude runs every step and waits for your 'fatto'." | Setup screen recording [to do] |
| **"An hour of setup is a lot."** | 1 | "It's once. In that hour Claude builds your plan, your hologram and your page. After that, logging a meal takes one sentence." | The setup steps from 1.1 |
| **"Does it work on iPhone?"** | All | "Yes. In Safari, Claude's dictation and voice aren't available, so the page uses the browser's speech recognition or the keyboard mic, and the phone's voice. Apple Watch data arrives every evening with Apollo Sync." | A compatibility line on the page |
| **"The premium voice is Mac only."** | 1 | "The free voice works everywhere. The premium voice needs a Mac and your own ElevenLabs plan, and it's included in the €9.99." | Requirements table |
| **"€9.99 is so cheap it must be basic."** | 1 | "Arcangelo uses this page every day [to do Arcangelo]. The price is low so you can try it without risk, and you have 14 days to get your money back." | Demo video, refund line |
| **"I already have a calorie app and my watch app."** | 1 | "Keep them if you like them. Apollo reads your watch data and puts your meals, plan and recovery together, so you stop switching between apps." | Demo of one day |

# Distribution Plan

| **Channel** | **Content** | **Distribution** | **Tactics** |
|---|---|---|---|
| **Arcangelo Instagram [handle to confirm]** | Reels in Italian with Apollo used for real, in the gym and at the table. 1-2 a day in launch week | Organic | Comment keyword with the link in DM (ManyChat), UTM on every link |
| **Arcangelo TikTok and YouTube Shorts [to confirm]** | The same reels, cross-posted | Organic | The best reel becomes the paid ad on Prompted |
| **Lorenzo Instagram and TikTok** | 1-2 reels in launch week presenting Workflow 02 and Arcangelo | Organic | Collab post with Arcangelo and Prompted |
| **Gabri Instagram** | 1 reel or story presenting Apollo | Organic | Collab post |
| **LinkedIn: Lorenzo, Gabri, Arcangelo** | "Workflow 02 is live": the creator's story and the page | Organic | The network engages in the first hour, CTA in the comments |
| **Prompted Instagram and TikTok** | Trial reels in Italian, then paid on the winner | Organic, then paid | Small budget [to confirm], Italian speakers interested in fitness and AI |
| **Prompted X and LinkedIn** | Launch post with the demo video | Organic | Crosspost from the personal channels |
| **Prompted Blog** | An article in Italian on building a personal AI coach with Claude, with the workflow embedded | Organic | SEO and GEO, links to the workflow page |

#### What we don't do

- No medical claims. Apollo gives general guidance on training and food. We never promise kilos lost or health results.
- No price cuts. €9.99 is already the entry price, and the refund covers the risk.
- No hiding the requirements. Every page and post says Apollo needs a paid Claude plan.

#### Still open

- Arcangelo's proof: his results, since when he uses Apollo, his audience and handles. Every [to do Arcangelo] cell waits for it.
- Product link and slug on prompted.sh, and the zips uploaded to Drive.
- The minimum ElevenLabs plan with the v4 model: check it before saying it in public.
- The kit was tested on a test profile, not yet by a real customer from start to finish. One real person should run the setup before Monday.
- Support in Italian: does Arcangelo answer on the board, or the Prompted team, or both?
- Competitor prices come from third-party sources and US list prices: check the official pages. Launch content never names the competitors in 1.2.

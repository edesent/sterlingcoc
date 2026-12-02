# Sterling City Church of Christ, Sterling City, Texas

Website concept for the Sterling City Church of Christ, 901 5th Street, Sterling City, TX 76951. Minister: Richard Beadle.
Requested through the Small Church Grant (December 2026). He asked for the “Centennial Celebration for 2027, sermon archives, online giving”, and for ways for the community to connect with him and his family as the new minister.

Live site: https://www.sterlingcitycoc.org

## Read this before editing (for people and AI assistants)

- **Next.js 16.2 (App Router) + React 19 + Tailwind CSS v4.** This is NOT Next 13/14:
  - Page `params` and `searchParams` are **Promises**. Write `({ params }: { params: Promise<{ slug: string }> })` and `await` it.
  - Never name a component prop `ref`; it is reserved in React 19.
  - Tailwind v4 has no `tailwind.config.js`. Colours and fonts live in `src/app/globals.css` under `:root` and `@theme inline`. Custom classes go inside `@layer components`.
- **Type curly quotes and apostrophes as the characters themselves (’ “ ”), not as `&rsquo;` / `&ldquo;`.**
- **Deploys:** every push to `main` auto-deploys on Vercel. Run `npm run build` first. If the type-check fails, the live site does not update.
- **Commit email** must be `Elimark1611@gmail.com`, or Vercel blocks the deploy.
- **Fonts are self-hosted** in `src/fonts/` (`bash scripts/get-font.sh "<Family>" <weight>`). Don’t switch to `next/font/google`.
- **Times are set in the sans** (`.time` class), never in a display serif.

## Where things live

| To change… | Edit |
| --- | --- |
| Service times | `services` in `src/lib/site.ts` |
| A special event (drops off by itself after `endsOn`) | `events` in `src/lib/site.ts` |
| Online giving | `giving.url` in `src/lib/site.ts` |
| Address, phone, Facebook | `church` in `src/lib/site.ts` |
| Minister (name, and whether the site says Minister, Preacher or Pastor) | `pastor` in `src/lib/site.ts` |
| What a centennial month holds (a pane of the window) | `months` in `src/lib/site.ts`: fill in `focus` and `detail` |
| Families served so far (the counter) | `centennial.familiesServed` in `src/lib/site.ts` |
| Centennial Sunday date | `centennial.serviceDate` in `src/lib/site.ts` |
| A new sermon | add it to the top of `sermons` in `src/lib/site.ts` (date, title, passage, and a `youtubeId` or `audioUrl`) |
| Navigation | `nav` in `src/lib/site.ts` |
| Photos | `public/photos/`. Alt text sits beside each image where it is used |

## How it works

- **The concept is the window.** The front of the church has a tall strip of green and blue glass under the steeple. The home page redraws it with ten panes, one for each month of the 2027 centennial year (January at the sill, October under the gable). A pane lights by itself on the first day of its month; before January 2027 all ten show as a preview, and after October all ten stay lit. Tapping a pane shows that month’s plans. Drawn by `src/components/FaithWindow.tsx`; the glass pieces come from `src/lib/window.ts`; the dates are worked out in `src/lib/centennial.ts`.
- **The “100”** on the home and centennial pages (`src/components/Hundred.tsx`) is cut from the same glass. Beside it is the “Know a family we could serve?” form for the hundred families he wants to serve.
- **The logo** (`src/components/Logo.tsx`) is their woven cross, redrawn from their own banner (replaced by the tree logo, see below). The colours are their navy wordmark, the tan brick and bronze roof, and the window glass.
- **The sermon archive** (`/sermons`) fills itself from `sermons` in `site.ts`. With none entered it lists the coming Sundays; with one or more it shows the latest lesson in a player and a searchable list.
- **Meet the minister** (`/minister`) has its own note form, which arrives labelled “A note for Richard”.
- **Events expire by themselves.** Each event has `endsOn`; the pages re-render hourly (`revalidate = 3600` in `layout.tsx`). Keep that line.
- **Forms** post to `/api/form`, which sends to the Slack/Teams webhook in `FORM_WEBHOOK_URL`. Until that env var is set, the form tells people to call the church. The “family to serve” form uses the same endpoint (kind `family`). Spam defences: signed load-time token, honeypot, rate limit, no links in free text.

## Confirm with the church

Facts from a single source, conflicts, and blanks. Ask before going live.

- **Service times** (Sunday Bible class 10:00, worship 11:00, Wednesday 6:30 pm) come from the marquee sign in a 2019 Street View image and a three-year-old Google review. No 2026 source.
- **Phone.** Two numbers are listed online: (325) 378-6591 (Google, used on the site) and (325) 378-2401 (the city’s church list). Which is right?
- **“On this corner since 1927.”** From Richard’s words on the form (“in 2027 we celebrate 100 years at this location”). The city’s history page says the congregation was organized in 1899 and built around 1905; the About page timeline uses those. Nothing online confirms 1927 or says where the church met before.
- **Centennial Sunday is shown as Sunday, October 31, 2027**, worked out from “the last Sunday in October”. Confirm the date and the service time.
- **The ten months.** Only January (“The year begins”) and October (“Centennial Sunday”) have text. The other eight say plans are still being made. The short paragraphs about the school, the nursing home and the senior citizens center on `/centennial` are our wording of his plan, not his.
- **“Minister.”** He wrote “Pastor” on the form; an older church flyer says “Preacher”. The site says “minister”. Change `pastor.title` to whatever the congregation uses.
- **His family.** No names, no photo and no background are on the site because none were given. The `/minister` page is written around “new here, would like to meet you”. Send a family photo and a few lines and it becomes a proper introduction.
- **What a Sunday is like** (`/visit`): a cappella singing, the Lord’s Supper every Sunday, classes for all ages, the offering being for members. These are usual for Churches of Christ and one directory lists the church as a cappella, but the church has not confirmed the wording.
- **Thanksgiving.** “120 people … four other denominations taking part” (November 2026) is from the grant form.
- **Giving.** No online giving yet. The page gives in-person and mail (PO Box 606, from the IRS record). Paste a Givelify / Tithe.ly / Cash App link into `giving.url` and the button appears. Confirm the PO Box and that checks may be marked “Centennial”.
- **Facebook.** The link on the form opens a page that is not public. The footer links to the public “Sterling City Church of Christ” page (246 followers). Confirm which one the church uses.
- **Photos.** One real photograph is used: the building from the corner, from the church’s Google Maps listing. No photos of people were found at a usable size. Photos of the congregation, the Thanksgiving service, the Beadles, and anything historic would lift every page.
- **Forms** need `FORM_WEBHOOK_URL` set in Vercel before they deliver; until then they tell people to call.

## Rules that keep the site honest

- Real church photos only. No stock photos and no AI images.
- No “Watch live” button unless they really stream.
- The phone number is stored base64 (`phoneB64`) and assembled in the browser by `src/components/Phone.tsx`. Never type the digits into a page.
- No raw email addresses on the site. Link to `/contact`.

## Going live

Set `NEXT_PUBLIC_SITE_URL` to the real domain in Vercel. That turns off the noindex robots rule and fixes canonicals and JSON-LD in one move. **Delete the two demo-tracking lines in `src/app/layout.tsx`** (the comment and the `demo.js` script) when the church pays or goes live.

## Added 2 December 2026

- **Live chat.** The bubble on every page is set up in `src/lib/site.ts` (`chat`). During the demo, messages reach Eli. When the church has its own Slack, the chat is pointed there.
- **Photo of Richard and his wife** (`public/photos/richard-beadle-and-wife.jpg`), texted by Richard. It is on the home page and on Our Minister. Her name is not on the site yet: confirm how she would like to be named.
- **Facebook.** Their current page is https://www.facebook.com/profile.php?id=61582798691010. It can only be seen when logged in, so no photos were taken from it.
- **Two more photos from Richard** (2 December): `richard-beadle-and-wife-portrait.jpg` (the two of them in front of a brick wall and stained glass; main photo on the home page and Our Minister) and `richard-beadle.jpg` (Richard alone, beside the note form). The earlier restaurant photo sits lower on Our Minister.
- **New logo and colour** (2 December): Richard sent the church's new tree logo. It replaced the woven cross in the header and footer (`public/logo/`, `src/components/Logo.tsx`), and the site's dark blue became the logo's green (`--navy` in `src/app/globals.css` keeps its old name but holds the green).
- **Family photos** (2 December): Richard sent ten photos and wrote that they are "wife approved". The family is now on Our Minister and the Sterling County Line photo is on the home page. The earlier restaurant photo was removed. Names of his wife and children are still not on the site.
- **Tag line and theme** (2 December, from Richard): tag line “We exist to Honor God, and Love Our Neighbors. You are welcome here!” and the 2027 theme “Faithful and Faith-Filled”. Both are in `src/lib/site.ts`.
- **Sermons** (2 December): Richard asked for the two latest from the church's YouTube channel (https://www.youtube.com/@SterlingCityChurchOfChristTX). They are in `sermons` in `src/lib/site.ts`; add each new one at the top with its date, title, passage and the YouTube id. Older lessons stay on the channel, linked from the page.
- **Our Minister** (2 December): the "About Richard", "Where he has served" and poem sections come from Richard's own ministry page (https://richardbeadle992218412.wordpress.com/about-us/), which he sent for this purpose. His wife's name, Hannah, is from the same page. He preached his first sermon as minister here on June 7, 2026.
- **Chat and forms** (2 December, live): the chat bubble and all four forms post to the private Slack channel `#sterlingcitycoc` (Website Church Chat workspace), and Richard is notified of each one. Replies typed in a chat thread show up in the visitor's chat window. Forms are answered by phone or email, using what the visitor left.

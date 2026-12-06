/**
 * Everything the church is likely to change lives in this file: service
 * times, the centennial year, sermons, giving, address and links.
 *
 * Sources: the grant and website request forms Richard Beadle filled in
 * (December 2026), the church's Google Maps listing and its marquee sign,
 * their own banner (logo and motto), their Facebook page, the IRS record
 * (EIN 75-1737005) and the city's history page at sterlingcitytexas.com.
 */

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.sterlingcitycoc.org";

/**
 * Preview hosts stay out of search. Once NEXT_PUBLIC_SITE_URL is set to the
 * church's real domain this turns off by itself.
 */
export const isDemo = /(\.dfd\.llc|\.vercel\.app|\.elijahdesent\.com)$/.test(new URL(siteUrl).hostname);

/** The church's own time zone. Every "today" and "next service" is worked out here. */
export const TZ = "America/Chicago";

export const church = {
  name: "Sterling City Church of Christ",
  short: "Sterling City Church of Christ",
  street: "5th Street",
  streetNumber: "901",
  city: "Sterling City",
  stateCode: "TX",
  state: "Texas",
  zip: "76951",
  poBox: "PO Box 606",
  /** Their tag line, in Richard's words and capitals (December 2026). It replaced the older banner line. */
  welcome: "We exist to Honor God, and Love Our Neighbors. You are welcome here!",
  /**
   * The church phone, base64'd so it never sits in the HTML for scrapers:
   * `printf 3255550100 | base64`. Rendered by components/Phone.tsx.
   * Never type the digits into a page.
   */
  phoneB64: "MzI1Mzc4NjU5MQ==",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Church+of+Christ+901+5th+St+Sterling+City+TX+76951",
  mapsEmbed: "https://www.google.com/maps?q=901+5th+St,+Sterling+City,+TX+76951&z=16&output=embed",
  /** Their current page (Richard, December 2026). The older page, id 100080045332960, is no longer used. */
  facebook: "https://www.facebook.com/profile.php?id=61582798691010",
  /** The church's own channel, where the Sunday sermons are posted. */
  youtube: "https://www.youtube.com/@SterlingCityChurchOfChristTX",
};

export const pastor = {
  name: "Richard Beadle",
  first: "Richard",
  /** His wife, as named on his own ministry page. */
  wife: "Hannah",
  /** His own blog and YouTube channel (articles, poetry, Mission Mornings). */
  blog: "https://richardbeadle992218412.wordpress.com/",
  channel: "https://www.youtube.com/@theBeadlesMinistry",
  missionMorningSpotify: "https://open.spotify.com/episode/2dC4VuztTfKPmF3Xdo97eQ?t=0",
  /** He signs himself Pastor; Churches of Christ often say minister or preacher. Change it here. */
  title: "Minister",
  styled: "",
};

/**
 * The regular week. `nth` limits a service to certain weeks of the month.
 */
export type Service = {
  id: string;
  name: string;
  /** 0 = Sunday … 6 = Saturday */
  dow: number;
  time24: string;
  nth?: number[];
  rule: string;
  note: string;
  /** Recurring gathering is suspended through this date (inclusive). */
  pausedThrough?: string;
};

export const services: Service[] = [
  {
    id: "bible-class",
    name: "Sunday Bible Class",
    dow: 0,
    time24: "10:00",
    rule: "Every Sunday",
    note: "Classes for every age, an hour before worship.",
  },
  {
    id: "worship",
    name: "Sunday Worship",
    dow: 0,
    time24: "11:00",
    rule: "Every Sunday",
    note: "Singing, prayer, the Lord’s Supper and a lesson from Scripture.",
  },
  {
    id: "wednesday",
    name: "Wednesday Adult Bible Study",
    dow: 3,
    time24: "18:00",
    rule: "Every Wednesday, resuming January 2027",
    note: "Our Wednesday Adult Bible Study will resume in January, 2027.",
    pausedThrough: "2026-12-31",
  },
];

/**
 * THE CENTENNIAL YEAR. Ten months of serving Sterling City, January to
 * October 2027, ending with the centennial service.
 *
 * The window on the home page has ten panes, one per month. A pane lights on
 * the first day of its month, by itself. To say what a month holds, fill in
 * `focus` (a few words) and `detail` (a sentence or two) below. A month left
 * blank simply says its plans are still being made.
 */
export const centennial = {
  since: 1927,
  year: 2027,
  theme: "Faithful and Faith-Filled",
  /** The last Sunday in October 2027. */
  serviceDate: "2027-10-31",
  familiesGoal: 100,
  /** Raise this as families are served. The home page counts up from it. */
  familiesServed: 0,
};

export type Month = {
  /** YYYY-MM */
  ym: string;
  name: string;
  focus?: string;
  detail?: string;
};

export const months: Month[] = [
  {
    ym: "2027-01",
    name: "January",
    focus: "The year begins",
    detail: "We open ten months of serving Sterling City, and start looking for the first of one hundred families.",
  },
  { ym: "2027-02", name: "February" },
  { ym: "2027-03", name: "March" },
  { ym: "2027-04", name: "April" },
  { ym: "2027-05", name: "May" },
  { ym: "2027-06", name: "June" },
  { ym: "2027-07", name: "July" },
  { ym: "2027-08", name: "August" },
  { ym: "2027-09", name: "September" },
  {
    ym: "2027-10",
    name: "October",
    focus: "Centennial Sunday",
    detail: "On the last Sunday of the month we gather to thank God for one hundred years on this corner.",
  },
];

/** Where the church plans to serve during the year, in the minister's own words. */
export const servingPlaces = ["the school", "the nursing home", "the senior citizens center"];

/**
 * SERMONS. Add the newest one at the top. `date` is YYYY-MM-DD. Give it
 * either `youtubeId` (the part after v= in a YouTube link) or `audioUrl`
 * (a link to an MP3), and the sermon page builds its player and listing.
 */
export type Sermon = {
  date: string;
  title: string;
  /** The passage, e.g. "Hebrews 11:1-6" */
  text?: string;
  speaker?: string;
  youtubeId?: string;
  audioUrl?: string;
};

export const sermons: Sermon[] = [
  {
    date: "2026-11-29",
    title: "The Wisdom of a Spirit-Led Family",
    text: "Ephesians 5:22 to 6:4",
    speaker: "Richard Beadle",
    youtubeId: "7pbw1cBadn8",
  },
  {
    date: "2026-11-22",
    title: "Community Thanksgiving Service",
    text: "Hosted by the Sterling City Church of Christ",
    youtubeId: "vxvruEO9Ygg",
  },
];

/**
 * Special events. Give each one a start date and an `endsOn` date; it drops
 * off the site by itself the day after it ends (the layout re-renders hourly).
 * Dates are YYYY-MM-DD.
 */
export type SpecialEvent = {
  id: string;
  title: string;
  start: string;
  endsOn: string;
  /** Shown instead of a time. Leave out when `time24` is set. */
  when?: string;
  time24?: string;
  summary: string;
  href?: string;
};

export const events: SpecialEvent[] = [
  {
    id: "centennial-sunday",
    title: "Centennial Sunday",
    start: centennial.serviceDate,
    endsOn: centennial.serviceDate,
    when: "The last Sunday in October",
    summary: "One hundred years on this corner. Everyone in Sterling City is invited.",
    href: "/centennial",
  },
];

/**
 * Online giving. Put the church's real Givelify / Tithe.ly / Cash App link
 * in `url` and the Give page shows a button. Leave `url` empty and the page
 * says how to give in person or by mail.
 */
export const giving = {
  provider: "",
  url: "",
  label: "Give online",
};

/** Keep labels short: long uppercase labels wrap and break the header on phones. */
export const nav: { href: string; label: string; short: string }[] = [
  { href: "/centennial", label: "100 Years", short: "100 Years" },
  { href: "/visit", label: "Visit", short: "Visit" },
  { href: "/about", label: "Our Story", short: "Story" },
  { href: "/sterling-city", label: "Sterling City", short: "Sterling City" },
  { href: "/minister", label: "Our Minister", short: "Minister" },
  { href: "/grow", label: "Grow", short: "Grow" },
  { href: "/sermons", label: "Sermons", short: "Sermons" },
  { href: "/give", label: "Give", short: "Give" },
  { href: "/contact", label: "Contact", short: "Contact" },
];

/**
 * LIVE CHAT. The bubble in the corner of every page. A visitor writes, the
 * message opens a thread in Slack, and a reply typed in Slack shows up in
 * their chat. The key can only post into this site's channel and cannot read
 * anything, so it is safe to keep here. Chat site id
 * 169fe7d9-6290-4d8d-9ddc-51f81f1110bd. Chats and every website form arrive
 * in the church's Slack channel, #sterlingcitycoc, and Richard is notified.
 */
export const chat = {
  origin: "https://slackwebsitechat.vercel.app",
  apiKey: "wbc_3b06846bdf7c8157ffa219ae7ada1e87cbc8a467ca946d94",
  /** The face shown in the chat window. */
  agentIcon: "/photos/richard-beadle-avatar.jpg",
  brandColor: "#114328",
  accentColor: "#b9692f",
  greeting:
    "Welcome to Sterling City Church of Christ. Ask us about Sunday, the centennial year, or anything else, and someone from the church will answer you here.",
};

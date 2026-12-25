import { LEGAL_ADDRESS, LEGAL_EMAIL, LEGAL_ENTITY, type LegalSection } from "@/lib/legal";

/** Checked against the app and backend code. Update it whenever either changes what it collects. */
export const PRIVACY: LegalSection[] = [
  {
    id: "who",
    heading: "Who we are",
    body: [
      `${LEGAL_ENTITY}, ${LEGAL_ADDRESS} (“we”, “us”) runs the Hidden Trails app and this website, and is responsible for the personal information described here. You can reach us at ${LEGAL_EMAIL}.`,
    ],
  },
  {
    id: "collect",
    heading: "What you give us",
    body: [
      [
        "Account: your first and last name, email address, username and password. We store the password only in hashed form, so we can’t read it.",
        "Profile: a photo, short bio and location, if you add them.",
        "About you: whether you are visiting or living in Bhutan, your country, and how you heard about us. These questions are optional.",
        "Emergency contacts: the name, phone number and relationship of anyone you add. Please ask them first.",
        "What you post: reviews, trail condition reports, wildlife sightings, community posts, comments, photos, and group hikes you host or join.",
        "Your activity: saved trails and places, people you follow, passport stamps and notes, badges and achievements.",
        "Feedback: your message and rating, with the screen you were on, the screens just before it, and details of your device and app version.",
      ],
    ],
  },
  {
    id: "location",
    heading: "Your location",
    body: [
      "The app asks your phone for permission before it uses your location. You can refuse, or change your mind in your phone’s settings, but live navigation and hike recording won’t work without it.",
      [
        "During a hike, we record your precise route: GPS position, altitude, accuracy and time. Recording continues in the background, with the app closed or the screen off, until you pause or finish the hike.",
        "We send the route to our servers and keep it with your account, to work out distance, climb, pace and whether you have left the trail, and to award your stamp.",
        "If you press Send SOS Alert, or the app detects that you have left the trail, we save the time and your last recorded position.",
        "A wildlife sighting includes the place you saw it. Other people can see that place.",
      ],
      "Other users can’t see your recorded route unless you share it yourself. Sharing a hike as a picture can include the shape of your route.",
    ],
  },
  {
    id: "automatic",
    heading: "What we collect automatically",
    body: [
      [
        "Use of the app while you are signed in: when you open it, for how long, which screens and trails you view, and which promotions you see or tap.",
        "Device details: phone system and version, app version, language, region, time zone, and a random ID created when you install the app.",
        "A notification token, if you allow notifications.",
        "Security records: IP address, sign-in attempts and the time of your last sign-in.",
      ],
      "This website doesn’t use cookies, advertising or analytics. Our host, Vercel, processes visitors’ IP addresses and basic request details to deliver the site and keep it secure.",
    ],
  },
  {
    id: "use",
    heading: "How we use it",
    body: [
      [
        "To provide the app: your account, navigation, hike records, passport, community and group hikes.",
        "To help keep hikers safe, with off-trail warnings and SOS records.",
        "To understand how the app is used, fix problems and improve it.",
        "To prevent abuse, moderate content and protect accounts.",
        "To send you messages about your account, your hikes and the app.",
        "To meet our legal obligations.",
      ],
      "Where the law asks for a legal basis, we rely on our agreement with you to provide the app, your consent for location, notifications and optional details, and our legitimate interest in keeping the app secure and improving it.",
      "We don’t sell your personal information, and we don’t track you across other companies’ apps or websites.",
    ],
  },
  {
    id: "visible",
    heading: "What other people can see",
    body: [
      "Your name, username, profile photo and anything you post can be seen by others. Your username may be the first part of your email address. Reviews, trail reports and wildlife sightings may be visible to people without an account. If you host or join a group hike, other users can see that you are going.",
      "Photos you upload can be opened by anyone who has their link. We remove hidden details from them, such as where they were taken.",
      "We don’t show other users your email address, emergency contacts, recorded routes or answers to the “About you” questions.",
    ],
  },
  {
    id: "sharing",
    heading: "Who we share it with",
    body: [
      "We use these companies to run the service. They receive only what their part of it needs:",
      [
        "Supabase: our database, hosted in Singapore.",
        "OVHcloud: the server that runs the app’s backend, in Singapore.",
        "Cloudflare: stores the photos you upload and delivers them to the app.",
        "Vercel: hosting for this website.",
        "Apple Maps on iPhone and Google Maps on Android: these draw the map, under Apple’s and Google’s own privacy policies.",
      ],
      "Weather forecasts come from Open-Meteo. We send it the trail’s position, not yours.",
      "The app may show promotions from advertisers. We choose and deliver these ourselves, and don’t give advertisers information that identifies you.",
      "We may also share information when the law requires it, or when we believe it is needed to protect someone’s life or safety, for example with rescue services. If the business changes hands, your information may pass to the new owner under this policy.",
      "Some features are still being built. Before any of them sends your information to another company, we will name that company here.",
    ],
  },
  {
    id: "where",
    heading: "Where it is kept, and how we protect it",
    body: [
      "Your information is stored in Singapore, and may be handled in other countries where our providers work. Connections to our servers are encrypted, passwords are hashed, and only administrators who need it can open user data. No system is completely secure, so please use a password you don’t use anywhere else.",
    ],
  },
  {
    id: "keep",
    heading: "How long we keep it",
    body: [
      "We keep your account, hikes and posts for as long as you have an account. You can delete your own posts, comments, reviews and sightings at any time.",
      "When you ask us to delete your account, we will delete it and the information linked to it within 30 days, including your routes, emergency contacts and uploaded photos. Feedback you sent may be kept without your name or account. We keep security records, such as sign-in attempts and IP addresses, and copies in backups for longer when we need them to protect the service.",
    ],
  },
  {
    id: "rights",
    heading: "Your choices and rights",
    body: [
      [
        "See, correct or get a copy of your information.",
        "Delete your account and information.",
        "Object to how we use it, or ask us to limit that.",
        "Withdraw permission for location, photos or notifications in your phone’s settings.",
      ],
      `To use any of these, write to ${LEGAL_EMAIL} from the email address on your account. We will reply within 30 days. You may also have the right to complain to the data protection authority where you live.`,
    ],
  },
  {
    id: "children",
    heading: "Children",
    body: [
      `Hidden Trails is not for children under 13, and we don’t knowingly collect their information. If you think a child under 13 has an account, write to ${LEGAL_EMAIL} and we will delete it.`,
    ],
  },
  {
    id: "changes",
    heading: "Changes to this policy",
    body: [
      "We will update this page when our practices change, and change the date at the top. If a change is significant, we will tell you in the app or by email before it takes effect.",
    ],
  },
];

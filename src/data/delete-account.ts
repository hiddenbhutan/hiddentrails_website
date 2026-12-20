import { LEGAL_EMAIL, type LegalSection } from "@/lib/legal";

/** Google Play asks for a web page that explains how to delete an account. */
export const DELETE_ACCOUNT: LegalSection[] = [
  {
    id: "app",
    heading: "In the app",
    body: [
      "Open Profile, choose Delete Account, and confirm with your password. Your account is deleted straight away, and this can’t be undone.",
    ],
  },
  {
    id: "email",
    heading: "By email",
    body: [
      `If you can’t use the app, write to ${LEGAL_EMAIL} from the email address on your account, with the subject “Delete my account”. We will delete it within 30 days and write back when it is done.`,
    ],
  },
  {
    id: "deleted",
    heading: "What is deleted",
    body: [
      [
        "Your name, email address, password and profile",
        "Your hikes, recorded routes and SOS records",
        "Your passport stamps, badges and achievements",
        "Your reviews, trail reports, sightings, posts, comments and uploaded photos",
        "Group hikes you host, including for the people who joined them",
        "Your emergency contacts, saved places and usage records",
      ],
    ],
  },
  {
    id: "kept",
    heading: "What we may keep",
    body: [
      "Feedback you sent, without your name or account. Security records, such as sign-in attempts and IP addresses, and copies in backups may be kept for longer when we need them to protect the service.",
    ],
  },
];

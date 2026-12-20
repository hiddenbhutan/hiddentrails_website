import { LEGAL_ADDRESS, LEGAL_EMAIL, LEGAL_ENTITY, type LegalSection } from "@/lib/legal";

export const TERMS: LegalSection[] = [
  {
    id: "agreement",
    heading: "About these terms",
    body: [
      `These terms are an agreement between you and ${LEGAL_ENTITY}, ${LEGAL_ADDRESS} (“we”, “us”). They apply when you use the Hidden Trails app or this website. If you don’t agree with them, please don’t use either.`,
    ],
  },
  {
    id: "safety",
    heading: "Your safety on the trail",
    body: [
      "Trekking in Bhutan can be dangerous. Altitude, weather, rivers, wildlife and rough ground can cause serious injury or death. Hidden Trails helps you plan and find your way, but it doesn’t replace a licensed guide, a paper map, proper equipment or your own judgment.",
      [
        "Trail routes, distances, times, difficulty, weather and condition reports may be wrong or out of date. Check them locally before you set out.",
        "GPS can be inaccurate, and your phone can lose signal or battery. Don’t rely on the app as your only way to navigate.",
        "Off-trail warnings may come late or not at all.",
        "You are responsible for your fitness, health, insurance, permits and decisions on the trail.",
      ],
    ],
  },
  {
    id: "sos",
    heading: "SOS is not a rescue service",
    body: [
      "Send SOS Alert saves your last known position to your account when you have a connection. It does not call the police, an ambulance or a rescue team, and it does not message your emergency contacts. Nobody monitors these alerts.",
      "In an emergency, call for help yourself: 112 for an ambulance, 113 for the police, 110 for fire and rescue. Many trails have no phone signal, so tell someone your route and return time before you go.",
    ],
  },
  {
    id: "account",
    heading: "Your account",
    body: [
      "You must be at least 13 to use Hidden Trails. If you are under 18, a parent or guardian must agree to these terms for you. Give accurate details, keep your password private, and tell us if you think someone else has used your account.",
    ],
  },
  {
    id: "hikes",
    heading: "Group hikes",
    body: [
      "Group hikes are organised by users, not by us. We don’t check hosts or participants, and hosts are not necessarily licensed guides. Decide for yourself whether a hike and its host are right for you. If you host, describe the hike honestly and follow Bhutan’s rules on guides, permits and protected areas.",
    ],
  },
  {
    id: "conduct",
    heading: "Using Hidden Trails responsibly",
    body: [
      "Please don’t:",
      [
        "post anything illegal, hateful, harassing, sexual, misleading or that belongs to someone else",
        "post false trail conditions or safety information",
        "pretend to be someone else, or share other people’s private details",
        "disturb wildlife, sacred sites or local communities, or share a location that could put a protected species at risk",
        "copy our data in bulk, break into the service, or get around its limits",
      ],
      "You can report a post or comment in the app. We may remove content, and suspend or close accounts that break these rules.",
    ],
  },
  {
    id: "content",
    heading: "What you post",
    body: [
      "You own what you post. You give us permission, worldwide and without payment, to store, display, resize and share it as needed to run Hidden Trails. This ends when you delete the content or your account, apart from copies in backups and anything others have already shared.",
      "Only post content you have the right to use.",
    ],
  },
  {
    id: "ours",
    heading: "What belongs to us",
    body: [
      "The app, this website, their design, and the Hidden Trails name and logo belong to us or to the people who license them to us. You may use them for your own personal trips. Photographers are named on our credits page.",
    ],
  },
  {
    id: "features",
    heading: "Changes to the service",
    body: [
      "Hidden Trails is still being developed. We may add, change or remove features, and it may sometimes be unavailable. If we ever offer something you pay for, we will show you its terms before you buy.",
      "The app uses services we don’t control, such as maps and weather, and may link to other websites. We aren’t responsible for them.",
    ],
  },
  {
    id: "liability",
    heading: "Our responsibility to you",
    body: [
      "We provide Hidden Trails as it is. As far as the law allows, we don’t promise that it will be accurate, uninterrupted or free of errors, and we aren’t liable for loss, injury or damage that results from using it or relying on it.",
      "Nothing in these terms removes rights or responsibilities that the law doesn’t allow us to limit.",
    ],
  },
  {
    id: "ending",
    heading: "Ending your account",
    body: [
      `You can stop using Hidden Trails at any time, and delete your account in the app or by writing to ${LEGAL_EMAIL}. We may suspend or close your account if you break these terms, or if we have to by law. Where we can, we will tell you why.`,
    ],
  },
  {
    id: "law",
    heading: "Law and disputes",
    body: [
      "These terms follow the laws of Bhutan, and its courts will settle any dispute. If you live elsewhere, you keep any consumer rights that your own country’s law guarantees. Please write to us first, so we can try to put things right.",
    ],
  },
  {
    id: "changes",
    heading: "Changes and contact",
    body: [
      "We may update these terms. If a change is significant, we will tell you in the app or by email before it takes effect. If you keep using Hidden Trails after that, the new terms apply.",
      `Questions about these terms: ${LEGAL_EMAIL}.`,
    ],
  },
];

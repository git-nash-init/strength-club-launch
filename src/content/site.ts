// Everything a non-developer may need to change lives in this file:
// contact details, opening hours, copy, trainers and reviews.

export const site = {
  name: "The Strength Club",
  tagline: "The biggest premium fitness destination at Sakinaka",
  url: "https://thestrengthclub.in",

  // Where "Join" and "Enquire" send people: the CRM's public enquiry form
  enquiryUrl: "https://crm.thestrengthclub.in/public-enquiry",

  phone: {
    display: "83699 48666",
    tel: "+918369948666",
    // The gym's business WhatsApp. Every WhatsApp button on the site uses it.
    whatsapp: "918369948566", // country code + number, digits only
  },
  email: "support@thestrengthclub.in",

  address: {
    line1: "5th Floor, Dilkap Center",
    line2: "Sakinaka, Andheri East",
    line3: "Mumbai 400072",
    short: "Dilkap Center, Sakinaka",
    mapsQuery: "The Strength Club, Dilkap Center, Sakinaka, Andheri East, Mumbai 400072",
  },

  hours: [
    { days: "Monday to Saturday", time: "6:00 AM – 11:00 PM" },
    { days: "Sunday", time: "8:00 AM – 8:00 PM" },
  ],
  hoursShort: "Mon–Sat 6 AM–11 PM · Sun 8 AM–8 PM",

  nav: [
    { label: "The gym", href: "#gym" },
    { label: "Facilities", href: "#facilities" },
    { label: "Training", href: "#training" },
    { label: "Visit", href: "#visit" },
  ],

  hero: {
    eyebrow: "Sakinaka · Andheri East",
    // The line painted on the studio wall
    headline: "Stronger than yesterday.",
    body:
      "A full strength floor, a functional studio and a recovery room, on the fifth floor of Dilkap Center.",
  },

  about: {
    heading: "Built for people who take training seriously.",
    paragraphs: [
      "The Strength Club is a full-size training floor in the middle of Sakinaka. Racks, plates and dumbbells where you can actually get to them, machines for every major movement, and open space to move.",
      "Come in for an hour before work or stay late. The floor is open seven days a week, and the team is there to help you get started.",
    ],
    facts: [
      { label: "Where", value: "5th Floor, Dilkap Center" },
      { label: "Open", value: "Seven days a week" },
      { label: "Training", value: "General and personal" },
      { label: "After", value: "Private recovery room" },
    ],
  },

  facilities: {
    heading: "The floor",
    intro: "Four spaces, one membership.",
    // Shown under the gallery
    amenities: [
      "Free-weight floor with a full dumbbell run",
      "Power racks and plate-loaded stations",
      "Cable and selectorised machines",
      "Cardio equipment",
      "Functional turf and open studio",
      "Heavy bag and wall bars",
      "Lockers",
      "Recovery room",
    ],
  },

  training: {
    heading: "Two ways to train",
    options: [
      {
        id: "general",
        title: "General training",
        body:
          "The whole floor, on your schedule. New to the gym? The floor team will walk you through the equipment and help you settle into a routine.",
        points: ["Full access to every training area", "Help getting started", "Train any time we are open"],
        slot: "training-general",
      },
      {
        id: "personal",
        title: "Personal training",
        body:
          "One-to-one sessions with a dedicated trainer. Your plan is built around your goal and adjusted as you progress.",
        points: ["A trainer assigned to you", "A plan built for your goal", "Sessions booked around your day"],
        slot: "training-personal",
      },
    ],
  },

  // Names are from the CRM trainer list. The photos in src/assets/generated/
  // (trainer-1, -2, -3) are generated portraits: replace each file with the
  // real person's photo, same file name, when you have one.
  // Trainers appear on the live site once a trainer has a real name or a photo
  // has been added for their slot. Leave `name` empty until you have the real one.
  trainers: {
    heading: "The coaching team",
    intro: "The people on the floor with you.",
    people: [
      { slot: "trainer-1", name: "Rishi Sharma", role: "" },
      { slot: "trainer-2", name: "Mahek Shaikh", role: "" },
      { slot: "trainer-3", name: "Zaid Shaikh", role: "" },
    ],
  },

  // Add real member reviews here (for example from Google) and the section
  // appears on the site. With an empty list the section is not shown.
  reviews: [] as { name: string; text: string; source?: string }[],

  join: {
    heading: "Come and see the floor.",
    body: "Leave your details and the front desk will call you back, or walk in any day we are open.",
  },
} as const;

export const whatsappLink = (message?: string) =>
  `https://wa.me/${site.phone.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address.mapsQuery)}`;
export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(site.address.mapsQuery)}&output=embed`;

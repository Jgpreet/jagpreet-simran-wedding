/* =====================================================================
   CONTENT FILE  -  THIS IS THE ONLY FILE YOU NEED TO EDIT
   ---------------------------------------------------------------------
   How to edit safely:
   - Only change the words BETWEEN the quote marks "like this".
   - Do not delete quote marks, commas, or brackets.
   - To use a quote mark inside text, write \" instead of ".
   ===================================================================== */

const CONTENT = {

  /* ---------- Shown in the browser tab and link previews ---------- */
  pageTitle: "Jagpreet & Simran",

  /* ---------- Top of the page ---------- */
  hero: {
    smallLine: "Together with their families",
    names: "Jagpreet & Simran",
    underNames: "invite you to celebrate their wedding",
    dateLine: "Saturday, 27 February 2027",
    tapPrompt: "Touch the screen to continue",
    scrollHint: "Scroll down"
  },

  /* ---------- Countdown ----------
     target is the Anand Karaj: 27 Feb 2027, 9:00 AM India time.
     The "+05:30" at the end means India time. Keep it. */
  countdown: {
    target: "2027-02-27T09:00:00+05:30",
    heading: "The celebrations begin in",
    labels: ["Days", "Hours", "Minutes", "Seconds"],
    afterMessage: "Today is the day!"
  },

  /* ---------- Family blessings ---------- */
  blessings: {
    heading: "With the blessings of",
    grandparents: [
      "Late Sadhu Singh & Late Maya Kaur",
      "S. Gurmukh Singh & Sdn. Mohinder Kaur"
    ],
    parentsLine: "S. Sukhwinder Singh & Sdn. Rani request the pleasure of your company at the wedding of their son",
    groom: "Jagpreet Singh",
    joiner: "with",
    bride: "Simran Khubbar",
    brideParents: "daughter of S. Kanwaljit Khubbar & Sdn. Charanjit Khubbar",
    closing: "Graciously invited by Kamboj Family"
  },

  /* ---------- Events ----------
     For each event:
       name, date, time, venue  = the words guests see
       mapSearch = what to search for in Google Maps.
                   Leave as "" to hide the Maps button.
       start / end = used for the "Add to Calendar" file.
                     Format: YYYY-MM-DDTHH:MM:SS+05:30 (India time).
                     Leave end as "" if there is no end time.
       extra (optional) = a second line with its own Maps button. */
  eventsHeading: "Wedding Celebrations",
  mapButton: "Open in Google Maps",
  calendarButton: "Add to Calendar",

  events: [
    {
      icon: "flower",
      name: "Haldi",
      date: "Friday, 26 February 2027",
      time: "11:00 AM – 4:00 PM",
      venue: "Hotel Radisson, Patiala Road, Zirakpur",
      mapSearch: "Hotel Radisson, Patiala Road, Zirakpur",
      start: "2027-02-26T11:00:00+05:30",
      end: "2027-02-26T16:00:00+05:30"
    },
    {
      icon: "lamp",
      name: "Jaggo",
      date: "Friday, 26 February 2027",
      time: "7:00 PM – 11:00 PM",
      venue: "Hotel Radisson, Patiala Road, Zirakpur",
      mapSearch: "Hotel Radisson, Patiala Road, Zirakpur",
      start: "2027-02-26T19:00:00+05:30",
      end: "2027-02-26T23:00:00+05:30"
    },
    {
      icon: "rings",
      name: "Anand Karaj",
      date: "Saturday, 27 February 2027",
      time: "9:00 AM",
      venue: "Gurudwara Sahib",
      mapSearch: "",
      start: "2027-02-27T09:00:00+05:30",
      end: "",
      extra: {
        text: "Followed by celebrations at Madhu Mahal, Ambala-Naraingarh Road, Ambala",
        schedule: ["Breakfast 11:00 AM", "Lunch 1:00 PM", "Doli 5:00 PM"],
        mapSearch: "Madhu Mahal, Ambala-Naraingarh Road, Ambala"
      }
    },
    {
      icon: "star",
      name: "Reception",
      date: "Sunday, 28 February 2027",
      time: "7:00 PM",
      venue: "The Grandeur, Ambala-Chandigarh Expy, Singhpura",
      mapSearch: "The Grandeur, Ambala-Chandigarh Expy, Singhpura",
      start: "2027-02-28T19:00:00+05:30",
      end: ""
    }
  ],

  /* ---------- Winter Advisory ----------
     Re-check the weather about a week before and update the
     three "value" numbers below if needed. */
  winter: {
    heading: "Winter Advisory",
    subheading: "Late February in Punjab and Haryana",
    stats: [
      { value: "23°C", label: "Days around" },
      { value: "10°C", label: "Nights around" },
      { value: "2 to 3 days", label: "Rain on", after: "of the month" }
    ],
    note: "Typical for late February, not a forecast.",
    highlight: ["Chance of fog: Mornings, possibly.", "Chance of dancing anyway: Certain."],
    tips: [
      { title: "Shawls and jackets:", text: "Bring them. They go with every outfit, we promise." },
      { title: "Warm dupattas:", text: "Pretty and practical. The best kind of accessory." },
      { title: "Morning fog:", text: "Leave a little early for the Anand Karaj. The fog does not check the schedule." },
      { title: "Running late?", text: "Blame the fog. We will pretend to believe you." },
      { title: "Chai:", text: "The fastest way to warm your hands. Have two." }
    ]
  },

  /* ---------- Stay with us ---------- */
  stay: {
    heading: "Stay with us",
    text: "Coming from out of station? Please tick \"Yes\" in the RSVP form so we can plan for you."
  },

  /* ---------- RSVP ----------
     formLink = the Google Form guests fill in.
     deadline = last day to reply (end of that day, India time). */
  rsvp: {
    heading: "RSVP",
    replyBy: "Kindly reply by 10 February 2027",
    deadline: "2027-02-10T23:59:59+05:30",
    daysLeftMany: "{number} days left to reply",
    daysLeftOne: "1 day left to reply",
    afterDeadline: "The RSVP date has passed. Please contact the family directly.",
    button: "RSVP Here",
    formLink: "https://docs.google.com/forms/d/e/1FAIpQLSdslGTIJQbQ3nB7MEdFWig62BC6UxYbU4BbEmWZ16CxeqcHsg/viewform"
  },

  /* ---------- Music ----------
     file = where the mp3 lives in this repository.
     The music starts the first time a guest taps the page.
     Until the mp3 is uploaded, the button stays hidden. */
  music: {
    file: "assets/gurbani.mp3",
    play: "Play",
    pause: "Pause"
  },

  /* ---------- Footer ---------- */
  footer: {
    line1: "With love, Kamboj Family",
    line2: "Jagpreet & Simran · 27.02.2027"
  }

  /* ---------- A place for later ----------
     A Gurmukhi verse / Four Laavan section can be added here later.
     Ask Muse to switch it on when you are ready. */
};

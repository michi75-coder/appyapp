import type { Dictionary } from "./fr";

export const en: Dictionary = {
  lang: "en",
  otherLanguageLabel: "Français",
  otherLanguageShort: "FR",
  nav: { home: "Home", sunory: "Sunory", aquashot: "AquaShot", zapproof: "ZapProof" },
  stores: { appStoreSmall: "Download on the", playSmall: "Get it on" },
  footer: {
    contact: "A question, an idea? Write to us:",
    supportQuestion: "A question that isn't answered here? Write to us:",
    support: "Support",
    madeIn: "Designed and built in France.",
  },
  home: {
    title: "Appyapp, useful apps that respect your privacy",
    description:
      "Appyapp makes carefully built apps for everyday life: Sunory to follow the sun, AquaShot to drink enough water, ZapProof to outsmart scams.",
    heroTitle: "Useful apps that respect your privacy.",
    heroText: "Appyapp makes carefully built apps for everyday life.",
    scrollCue: "Scroll to follow the sun",
    bridge: "And when the sun beats down, remember to drink.",
    discover: "Discover",
    closingTitle: "Your privacy isn't the price.",
    closingText:
      "No account, no ads, no data sold: our apps don't know who you are. They're here to be useful, every day.",
  },
  sunory: {
    title: "Sunory, the sun's path wherever you are",
    description:
      "Sunory shows you where and when the sun will shine, wherever you are: today's sun dial, a 3D view on your camera, a map with building shadows, a balcony's hours of sun over the whole year.",
    tagline: "Follow the sun",
    lead: "The sun wherever you are, hour by hour, every day of the year.",
    detail:
      "Sunory takes buildings and terrain into account to count your real hours of sun. Handy for choosing a flat, placing a vegetable patch, enjoying a terrace or planning a photo.",
    price:
      "Today's sun dial is free. The rest unlocks with a one-time purchase, no subscription. On iPhone, you can try everything free for 7 days.",
    steps: [
      {
        screen: "sun",
        title: "Today's sun dial",
        text: "The sun right now, and its whole day on one arc: slide your finger to follow it hour by hour.",
        points: [
          "Sunrise, sunset and solar noon",
          "Morning and evening golden hours",
          "Height and direction at any moment",
        ],
      },
      {
        screen: "coast",
        title: "The sun's path on your camera",
        text: "Raise your phone to the horizon: the sun's path is drawn over the camera picture, with the hours.",
        points: [
          "See ahead whether it will pass behind the mountain or the building across the street",
          "For today or any day of the year",
          "Handy for planning a sunset photo",
        ],
      },
      {
        screen: "apartment",
        title: "Your real hours of sun",
        text: "Sweep the horizon from your window or balcony: Sunory keeps the line of the roofs, trees and hills.",
        points: [
          "Hours of direct sun, day by day",
          "The whole year's report, to share as a picture",
          "Your places stay on your phone",
        ],
      },
      {
        screen: "compass",
        title: "The map and building shadows",
        text: "Tilt the map: the sun's arc rises in 3D above the city, and the shadows of buildings turn as the hours go by.",
        points: [
          "Slide the time to watch the shadows move",
          "Tap a spot: in the sun or in the shade, and for how long",
          "In relief or satellite view",
        ],
      },
    ],
    featuresTitle: "What Sunory does",
    features: [
      {
        title: "Today's sun dial",
        text: "The sun right now, its rise, its set, golden hour and solar noon. Slide your finger along the arc to follow it through the day. Free.",
      },
      {
        title: "The 3D view",
        text: "Raise your phone: the sun's path is drawn over the camera picture, with the hours. You see at once whether it will pass behind the mountain or the building across the street.",
      },
      {
        title: "The sun map",
        text: "Tilt the map: the sun's arc rises in 3D above the city. Slide the time and watch the shadows of buildings turn. Tap a spot to see how long it stays in the sun.",
      },
      {
        title: "Horizon scans",
        text: "Save the horizon of a balcony, a garden or a window. Sunory works out its hours of direct sun, day by day over the whole year, in a report you can share.",
      },
      {
        title: "Reminders",
        text: "A heads-up before golden hour, sunrise or sunset, on the day you choose.",
      },
      {
        title: "The compass",
        text: "The directions of sunrise, sunset and the sun at the chosen time, all around you.",
      },
    ],
    trustTitle: "Checked calculations",
    trustText:
      "The sun's position comes from the NOAA and Jean Meeus algorithms, checked against NREL's reference SPA algorithm. Everything is calculated on your phone.",
    privacyTitle: "Your privacy",
    privacyText:
      "No account, no ads. Your location is used for the calculation, never saved or sent. The only things that leave your phone are the map's image requests, to Mapbox, and error reports with no personal data.",
    galleryTitle: "In pictures",
    faqTitle: "Questions",
    faq: [
      {
        question: "Does it need an internet connection?",
        answer: "Not for the calculations: they run on your phone. Only the map needs internet to load its images.",
      },
      {
        question: "Is it a subscription?",
        answer: "No. Today's sun dial is free, and the rest unlocks with a one-time purchase, yours for good.",
      },
      {
        question: "Do building shadows work everywhere?",
        answer:
          "They rely on the building heights of Mapbox's maps, from OpenStreetMap: very complete in cities, patchier in the countryside.",
      },
      {
        question: "Which devices?",
        answer: "iPhone and Android phones.",
      },
      {
        question: "Which languages?",
        answer: "English, French, German, Spanish, Italian and Portuguese.",
      },
    ],
    legal: "Terms and privacy",
    legalUrl: "https://sunory.appyapp.app/en/",
    supportUrl: "https://sunory.appyapp.app/en/support.html",
  },
  aquashot: {
    title: "AquaShot, drink enough water, simply",
    description:
      "AquaShot works out your daily water goal and shows it in a glass that fills with every sip. Routine, reminders, trophies. Free, no ads.",
    tagline: "Drink enough water",
    lead: "Your daily water goal, in a glass that fills with every sip.",
    detail:
      "It follows your weight, your workouts and your nights out. Your usual drinks log themselves, and a reminder nudges you when needed.",
    price: "Free, no ads.",
    steps: [
      {
        screen: "home-addwater",
        title: "A living glass",
        text: "Every sip fills the glass, and the water ripples when you tilt your phone.",
        points: [
          "A glass of water added in one tap",
          "Coffee, tea, juice: every drink counts",
          "The widget on your iPhone home screen",
        ],
      },
      {
        screen: "myday",
        title: "A goal made for you",
        text: "Your goal is set from your weight, then adjusts to your day.",
        points: [
          "More water after workouts, with Apple Health on iPhone",
          "After a night out, the water to drink back, to the ml",
          "Your day, sip by sip",
        ],
      },
      {
        screen: "planification-dashboard",
        title: "Your routine logs itself",
        text: "The drinks you have every day log themselves, at the time you choose.",
        points: [
          "Morning coffee, afternoon tea",
          "A reminder for every planned glass",
          "The right amount to drink before bed",
        ],
      },
      {
        screen: "rewards",
        title: "Trophies to keep you going",
        text: "Reach your goal day after day, and earn trophies.",
        points: [
          "Streaks of days in a row",
          "Perfect week, evening made up for, workout done",
          "A card to share",
        ],
      },
    ],
    featuresTitle: "What AquaShot does",
    features: [
      {
        title: "A living glass",
        text: "Your water for the day in a glass that fills with every sip. Tilt your phone, the water follows along.",
      },
      {
        title: "A goal made to measure",
        text: "Set from your weight, adjusted after your workouts (with Apple Health on iPhone) and after nights out.",
      },
      {
        title: "My routine",
        text: "The drinks you have every day log themselves, at the time you choose.",
      },
      {
        title: "History and streaks",
        text: "Your last seven days at a glance, and how many days in a row you reached your goal.",
      },
      {
        title: "Trophies",
        text: "Perfect week, evening made up for, workout done: trophies to earn with water, then share.",
      },
      {
        title: "Before bed",
        text: "The right amount to drink before you sleep, and a timer to give you a nudge.",
      },
    ],
    privacyTitle: "Your privacy",
    privacyText: "No account, no ads. Your data is never collected or sold.",
    galleryTitle: "In pictures",
    faqTitle: "Questions",
    faq: [
      {
        question: "Is AquaShot really free?",
        answer: "Yes, and with no ads.",
      },
      {
        question: "Do I need Apple Health?",
        answer: "No, it's an option on iPhone to count your workouts in your goal.",
      },
      {
        question: "Which devices?",
        answer: "iPhone and Android phones. The home screen widget is on iPhone.",
      },
      {
        question: "Which languages?",
        answer: "English, French, German, Spanish, Italian and Portuguese.",
      },
    ],
    legal: "Terms and privacy",
    legalUrl: "https://aquashot.appyapp.app/en/",
  },
  zapproof: {
    title: "ZapProof, check before you click",
    description:
      "ZapProof tells you in seconds whether a text, an email or a QR code is a scam, and what to do. It also watches your email addresses and warns you of a breach.",
    tagline: "Outsmart scams",
    lead: "A suspicious message? In seconds, you know if it's a scam.",
    detail:
      "Share a screenshot, paste a message or scan a QR code: ZapProof reads it, checks its links and tells you what to do, in plain words. It also watches your email addresses and warns you when one of them turns up in a breach.",
    price:
      "3 free analyses to try it. The subscription, monthly or yearly, adds up to 5 analyses a day, monitoring of 5 email addresses and breach alerts.",
    steps: [
      {
        screen: "verdict",
        title: "A clear answer",
        text: "Scam, doubtful or trustworthy: the answer is in words, with what gave it away.",
        points: [
          "The signs spotted in the message",
          "What to do, step by step",
          "The official way to report it, where your country has one",
        ],
      },
      {
        screen: "checking",
        title: "Just share it",
        text: "From Messages, WhatsApp or your email app, share the screenshot with ZapProof: it reads it for you.",
        points: [
          "Up to 5 screenshots for a long email",
          "Links checked against lists of dangerous sites",
          "A site created a few days ago is flagged",
        ],
      },
      {
        screen: "email-camille",
        title: "Your addresses, watched",
        text: "Add your email addresses and your family's: ZapProof warns you when one of them turns up in a breach.",
        points: [
          "What leaked, and what it means",
          "An alert for every new breach",
          "Data from Have I Been Pwned",
        ],
      },
      {
        screen: "summary-dashboard",
        title: "Your summary",
        text: "The scams you avoided, month after month, worked out on your phone.",
        points: [
          "The details by type of scam",
          "Your latest checks",
          "An encrypted history, without the messages themselves",
        ],
      },
    ],
    featuresTitle: "What ZapProof does",
    features: [
      {
        title: "Screenshots, texts and emails",
        text: "Share a screenshot from any app, or paste a text message. For an email, ZapProof shows the sender's real address, the one hiding behind a well-known name.",
      },
      {
        title: "Links checked",
        text: "Every link is checked against Google's lists of dangerous sites, and a site registered less than a month ago is flagged.",
      },
      {
        title: "QR codes",
        text: "Scan a dodgy QR code: its content is checked without ever being opened.",
      },
      {
        title: "Breach monitoring",
        text: "Up to 5 email addresses, checked again as soon as a new breach is published, with an alert and what to do.",
      },
      {
        title: "Your passwords",
        text: "Check whether a password circulates in breaches, without it leaving your phone. Free.",
      },
      {
        title: "The scam guide",
        text: "Today's scams and good habits, explained simply, with your country's official services. Free.",
      },
    ],
    trustTitle: "Made for everyone",
    trustText:
      "Plain words, readable text, one obvious action per screen. And always a way out: call someone close, go through the official website.",
    privacyTitle: "Your privacy",
    privacyText:
      "No account, no ads. The message you have checked is analysed, then forgotten: neither it nor your screenshots are kept. Your history stays on your phone, encrypted.",
    galleryTitle: "In pictures",
    faqTitle: "Frequently asked questions",
    faq: [
      {
        question: "How does ZapProof judge a message?",
        answer:
          "An artificial intelligence reads the message and its signs of a scam, its links are checked against Google's lists of dangerous sites, and the sites' age is checked. An automatic analysis can be wrong: when in doubt, go through the official website or app.",
      },
      {
        question: "Are my messages kept?",
        answer:
          "No. The message and the screenshots are used for the analysis, then forgotten. Only the result (scam, doubtful or trustworthy) stays in your history, on your phone.",
      },
      {
        question: "Is it a subscription?",
        answer:
          "3 analyses are free to try it, as are the password check and the scam guide. The subscription, monthly or yearly, unlocks the rest; you can cancel it at any time from your store account.",
      },
      {
        question: "On which devices?",
        answer: "iPhone and Android phones.",
      },
      {
        question: "In which languages?",
        answer: "French, English, German, Spanish, Italian and Portuguese.",
      },
    ],
    legal: "Terms and privacy",
    legalUrl: "https://zapproof.appyapp.app/en/",
    supportUrl: "https://zapproof.appyapp.app/en/support.html",
  },
};

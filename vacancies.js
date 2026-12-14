/* Edit the sample jobs here. Keep each id unique and stable so existing links work. */
const vacancies = [
  {
    id: "it-support-trainee",
    title: "IT Support Trainee",
    employer: "Wattle Desk Tech",
    city: "Sydney, NSW",
    type: "Traineeship",
    featured: true,
    description: "Help a small support team set up laptops, record requests and solve everyday computer problems.",
    duties: [
      "Prepare laptops, headsets and accounts using the team’s setup checklist.",
      "Log help requests and try basic troubleshooting before escalating an issue."
    ],
    requirements: [
      "Comfort with email, web browsers and basic computer settings.",
      "Patience when explaining a step and willingness to ask for help."
    ],
    statementExample: "I’m interested in helping people solve everyday tech problems. During a class project, I helped a classmate connect their monitor and wrote down the steps for the group.",
    photo: {
      thumbnail: "assets/it-workstation-thumb.webp",
      full: "assets/it-workstation.webp",
      alt: "A trainee uses a laptop while a colleague points to the screen.",
      caption: "A trainee follows a setup checklist with a colleague, then checks that the laptop and equipment are ready for a new starter."
    }
  },
  {
    id: "retail-team-member",
    title: "Retail Team Member",
    employer: "Banksia Lane Outfitters",
    city: "Brisbane, QLD",
    type: "Casual",
    featured: true,
    description: "Greet shoppers, replenish clothing displays and help keep the shop floor tidy during busy shifts.",
    duties: [
      "Fold clothing, check sizes on the floor and bring stock out from the back room.",
      "Help customers find items and support the till once trained."
    ],
    requirements: [
      "A friendly approach and willingness to work as part of a team.",
      "Availability for at least one weekend shift."
    ],
    photo: {
      thumbnail: "assets/retail-display-thumb.webp",
      full: "assets/retail-display.webp",
      alt: "A retail worker arranges folded clothing on a shop display.",
      caption: "A retail team member folds garments and orders them by size so shoppers can quickly find what they need."
    }
  },
  {
    id: "cafe-all-rounder",
    title: "Café All-Rounder",
    employer: "Paperbark Corner Café",
    city: "Melbourne, VIC",
    type: "Casual",
    featured: true,
    description: "Take orders, run food and drinks to tables, and keep the counter ready for the next customer.",
    duties: [
      "Record orders and pass on dietary requests to the kitchen.",
      "Deliver orders, clear tables and learn basic drink preparation."
    ],
    requirements: [
      "Clear communication and care with food-handling instructions.",
      "Availability for some morning or weekend shifts."
    ],
    photo: {
      thumbnail: "assets/cafe-order-thumb.webp",
      full: "assets/cafe-order.webp",
      alt: "A café worker pours steamed milk into a cup next to an espresso machine.",
      caption: "A café worker prepares a coffee and checks the drink against the order before it goes to the customer."
    }
  },
  {
    id: "graduate-business-analyst",
    title: "Graduate Business Analyst",
    employer: "Summit Fig Consulting",
    city: "Canberra, ACT",
    type: "Full-time",
    description: "Work with a project team to document business processes and turn staff feedback into clear requirements.",
    duties: [
      "Take workshop notes and draft simple process maps.",
      "Check spreadsheet data and write short summaries for the team."
    ],
    requirements: [
      "Recent or near-completed study in business, IT or a related field.",
      "Confidence with spreadsheets and an interest in improving how teams work."
    ]
  },
  {
    id: "administration-assistant",
    title: "Administration Assistant",
    employer: "Grevillea Community Services",
    city: "Adelaide, SA",
    type: "Part-time",
    description: "Keep a community office organised by booking appointments, updating records and helping visitors.",
    duties: [
      "Answer general enquiries and direct visitors to the right staff member.",
      "Check appointment lists and file documents using the team’s procedures."
    ],
    requirements: [
      "Attention to detail and confidence using email and calendars.",
      "An understanding of why records should be handled confidentially."
    ]
  },
  {
    id: "customer-service-officer",
    title: "Customer Service Officer",
    employer: "Longboard Home Goods",
    city: "Perth, WA",
    type: "Full-time",
    description: "Answer questions about orders and deliveries, help customers with returns and keep case notes.",
    duties: [
      "Check order records and explain delivery or return options by phone and email.",
      "Record the outcome and refer unusual requests to a supervisor."
    ],
    requirements: [
      "Clear written English and a calm, respectful phone manner.",
      "Comfort looking up information while talking with customers."
    ]
  }
];


/*
==================================================
 TEAM UNITY - ARTIST DATABASE
==================================================
 EXPERIENCE LEVELS

 LV1 = Beginner      - Gray
 LV2 = Intermediate  - Green
 LV3 = Advanced      - Blue
 LV4 = Expert        - Red
 LV5 = Master        - Gold
==================================================
*/

window.EXPERIENCE_LEVELS = {

  lv1: {
    label: "LV1 - Beginner",
    color: "#9e9e9e"
  },

  lv2: {
    label: "LV2 - Intermediate",
    color: "#43a047"
  },

  lv3: {
    label: "LV3 - Advanced",
    color: "#2874e8"
  },

  lv4: {
    label: "LV4 - Expert",
    color: "#e53935"
  },

  lv5: {
    label: "LV5 - Master",
    color: "#e8c35f"
  }

};


/*
==================================================
 ARTIST DATA

 name  = Artist name
 role  = Artform
 photo = Image URL

 skills:
 name  = Skill name
 level = lv1 / lv2 / lv3 / lv4 / lv5
==================================================
*/

window.TEAM_DATA = [
 {
  name: "Ganesh. ",
  photo: "/api/drive-image/1pM9gbRs-pYBqaUEZys73O6hamTNVbCw7",
  role: "Trainer",

  skills: [
   { name:"parai", level:"lv4" },
   { name:"oyil", level:"lv4" },
   { name:"karagam", level:"lv4" },
   { name:"mime", level:"lv4" },
   { name:"theater play", level:"lv4" },
   { name:"adzap", level:"lv4" },
   { name:"channel surfing", level:"lv4" },
   { name:"editing", level:"lv4" },
   { name:"portrait art", level:"lv4" },
   { name:"singing", level:"lv4" },
   { name:"marakkal", level:"lv4" },
   { name:"event co-ordination", level:"lv4" },
   { name:"content creation", level:"lv4" },
  ],

  description: "A multidisciplinary artist skilled in traditional folk arts, performing arts, portrait drawing, singing, video editing, mime, and theater plays, with 3–8 years of experience across various art forms."
 },

 {
  name: "Mani Pandian",
  role:"Leader",
  photo: "/api/drive-image/1qVK0Z14S1tsfxV9FKdgfOlDSBOgD4iaM",

  skills: [
   {name:"event management", level:"lv4"},
   {name:"event cordination", level:"lv4"},
   {name:"parai", level:"lv4"},
   {name:"oyil", level:"lv4"},
   {name:"theater play", level:"lv4"},
   {name:"mime", level:"lv4"},
   {name:"karagam", level:"lv1"},
   {name:"sila", level:"lv1"},
   {name:"saataikuchi", level:"lv4"},
   {name:"western dance", level:"lv4"},
   {name:"silambam", level:"lv2"},
   {name:"marakkal", level:"lv2"},
   {name:"adzap", level:"lv2"},
   {name:"channel surfing", level:"lv2"},
  ],

  description:"Team Lead of Team Unity, Social Worker, and Community Development Expert with 8 years of experience in the arts and community engagement. Successfully coordinated over 300 events and trained more than 1,000 young people, demonstrating strong leadership, event management, youth empowerment, and community development skills."
 },

 {
  name:"Samar Sait. I",
  photo:"",
  role:"Artist",

  skills:
   [
    { name: "oyil", level:"lv1"},
    { name: "mime", level:"lv1"},
    { name: "parai", level:"lv1"},
    { name: "editing", level:"lv2"},
    { name: "photography", level:"lv1"},
    { name: "theater play", level:"lv1"},
   ],
  description: ""
 },

 {
  name: "Syful Irfan. A",
  role: "Trainer",
  photo: "/api/drive-image/1iJaiOBj5frS4otEuG3cr2hrBVjOzAUOf",

  skills: 
   [
    { name: "parai", level:"lv4"},
    { name: "oyil", level:"lv4"},
    { name: "mime", level:"lv4"},
    { name: "theater play", level:"lv4"},
    { name: "adzap", level:"lv4"},
    { name: "channel surfing", level:"lv4"},
    { name: "event co-ordination", level:"lv4"},
    { name: "event management", level:"lv4"},
   ],
 },

 {
  name:"Ragavi. S",
  role:"Trainer",
  photo:"/api/drive-image/1ewoKj2DltonEYamn28_9cf0RCD9QvWbR",

  skills:
   [
    { name:"theater play", level:"lv4" },
    { name:"mime", level:"lv2" },
    { name:"oyil", level:"lv4" },
    { name:"karagam", level:"lv4" },
    { name:"parai", level:"lv2" },
    { name:"marakkal", level:"lv2" },
    { name:"event co-ordination", level:"lv2" },
    { name:"event management", level: "lv2"}
   ],
 },

 {
  name:"Sanjay. S",
  role:"Trainer",
  photo:"/api/drive-image/1apxteM2jpilK6S4pPzS5BgtguA7_KV46",

  skills: 
   [
    { name:"theater play", level:"lv4" },
    { name:"mime", level:"lv4" },
    { name:"oyil", level:"lv4" },
    { name:"karagam", level:"lv4" },
    { name:"parai", level:"lv4" },
    { name:"marakkal", level:"lv4" },
    { name:"event co-ordination", level:"lv4" },
    { name:"editing", level:"lv4" },
    { name:"communication", level:"lv4" },
    { name:"adzap", level:"lv4" },
    { name:"channel surfing", level:"lv4" },
    { name:"content creation", level:"lv4" },
   ],

  description: ""
 },

 {
  name: "Madhan. N",
  role:"Artist",
  photo:"/api/drive-image/1cnWmrmD-xp1iOI36cZ2EhOBhyQdx3LPc",

  skills:
   [
    { name: "oyil", level: "lv2" },
    { name: "parai", level: "lv1" },
    { name: "marakkal", level: "lv2" },
    { name: "karagam", level: "lv1" },
    { name: "theater play", level: "lv2" },
    { name: "mime", level: "lv2" },
    { name: "sports", level: "lv2" },
    { name: "technical skills", level: "lv2" },
   ],

  description: ""
 },

 {
  name:"sanjay",
  photo:"",
  role:"Trainer",

  skills: 
   [
    { name: "leadership", level: "lv4" },
    { name: "theater play", level: "lv4" },
   ],

  description: ""
 },

 {
  name: "Ramya. G",
  role:"Trainer",
  photo: "/api/drive-image/1KNUAH9uvSRh3SK1sG69Mq1EgSTrFHHrY",

  skills: 
   [
    { name: "mime", level: "lv4" },
    { name: "mono act", level: "lv4" },
    { name: "theater play", level: "lv4" },
    { name: "observation", level: "lv1" },
    { name: "active listener", level: "lv1" },
    { name: "counselling skills", level: "lv1" },
    { name: "community skills", level: "lv1" },
   ],

  description: "A passionate performing artist with 5 years of experience in Mime, Mono Act, and Theatre Acting. Skilled in observation, active listening, counselling, and communication. Interested in creative expression, performing arts, and connecting with people through artistic performances."
 },

 {
  name: "Kumudha. M",
  photo: "",
  role:"Trainer",

  skills: [
   { name: "oyil", level: "lv4" },
   { name: "parai", level: "lv2" },
   { name: "karagam", level: "lv4" },
   { name: "marakkal", level: "lv1" },
   { name: "communication", level: "lv3" },
   { name: "leadership", level: "lv4" },
  ],

  description: ""
 },

 {
  name:"Kaviya. T",
  role: "Trainer",
  photo: "/api/drive-image/1d6gUlM4FBZ5JG-ifbORAyqEh84Q63_S5",

  skills: 
   [
    { name: "event management", level: "lv4" },
    { name: "event cordination", level: "lv4" },
    { name: "parai", level: "lv4" },
    { name: "oyil", level: "lv4" },
    { name: "karagam", level: "lv4" },
    { name: "theater play", level: "lv4" },
    { name: "mime", level: "lv4" },
    { name: "marakkal", level: "lv4" },
    { name: "paniya tribe dance", level: "lv4" },
    { name: "saataikuchi", level: "lv4" },
    { name: "western dance", level: "lv2" },
    { name: "silambam", level: "lv1" }
   ],
  description: "I am a passionate social worker, event management professional, folk artist, and theatre artist with 8 years of experience in the arts and cultural field. As the Co-Founder of Unity Organisation, I am committed to community development, youth empowerment, and creating social change through art and cultural activities. I have experience in coordinating events, engaging communities, and using folk arts and theatre as powerful tools to raise awareness and inspire positive change."
 },

 {
  name: "Saran. R",
  role: "Co-Lead",
  photo: "/api/drive-image/1EujmefX2z2qZs6KNdtefuZsVdiYjj6Cd",

  skills: 
   [
    { name: "parai", level: "lv4" },
    { name: "oyil", level: "lv4" },
    { name: "karagam", level: "lv4" },
    { name: "saataikuchi", level: "lv4" },
    { name: "theater play", level: "lv4" },
    { name: "mime", level: "lv4" },
    { name: "puppet", level: "lv4" },
    { name: "event management", level: "lv4"},
    { name: "event co-ordination", level: "lv4"}
   ],
 },

 {
  name: "John Joseph. I",
  role: "Trainer",
  photo: "",

  skills: 
   [
    { name: "parai", level: "Lv2" },
    { name: "Oyil", level: "Lv3" },
    { name: "karagam", level: "lv1" },
    { name: "mime", level: "lv4" },
    { name: "theater play", level: "lv2" },
    { name: "adzap", level: "lv1" },
    { name: "potrait art", level: "lv4" },
    { name: "crafts", level: "lv3" },
    { name: "coding", level: "lv4" },
    { name: "active listner", level: "lv1" },
    { name: "3D modelling & animaton", level: "lv2" },
    { name: "technical skills", level: "lv2" },
    { name: "photo editing", level: "lv1" }
   ],
  
  
 },
/*
  {
    name: "",
    role: "co-lead",
    photo: "",

    skills: [
      { name: "Parai", level: "lv5" },
      { name: "Lead", level: "lv4" },
      { name: "Dance", level: "lv4" },
      { name: "Oyil", level: "lv4" }
    ]
  },*/
];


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
    name: "Ganesh",
    role: "Trainer",
    photo: "src/artist_dashboard_pfl.png",

    skills: [
      { name: "Parai", level: "lv3" },
      { name: "Oyil", level: "lv3" },
      { name: "Karagam", level: "lv3" },
      { name: "Mime", level: "lv3" },
      { name: "Street Play", level: "lv3" },
      { name: "Adzap", level: "lv3"},
      { name: "Channel surfing", level: "lv3"},
      { name: "Editing", level: "lv4"},
      { name: "Portrait", level: "lv5"},
      { name: "singing", level: "lv5"},
      { name: "Marakkal", level: "lv3"}
    ],
    Discription: "A multidisciplinary artist skiled in trlk arts, performing arts, portrait drawing, singing, video editing, mime, and street plays, with 3-8 years of experience across various art forms."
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

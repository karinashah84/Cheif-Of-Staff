/* ------------------------------------------------------------------
   ZARA · data.js  — SAMPLE / TEMPLATE DATA (public repo).
   The real snapshot (actual weekly plan + family notes) lives only on
   the local machine and is NOT committed here. Replace the values
   below with your own, or regenerate this file from your own source.
------------------------------------------------------------------- */

window.ZARA = {

  meta: {
    syncedOn: "2026-12-20",
    source: "Sample data (replace with your own source)",
    owner: "You"
  },

  /* ---- A sample week (no real names / dates) ---------------------- */
  week: {
    label: "Sample week",
    start: "2026-12-14",
    days: [
      { dow: "Monday",    date: "2026-12-14", jain: false,
        breakfast: "Overnight Oats", lunch: "Tofu + Peas + Roti", dinner: "Veggie Pulao",
        snacks: "", prep: "Soak overnight oats", note: "" },
      { dow: "Tuesday",   date: "2026-12-15", jain: true,
        breakfast: "Idli", lunch: "Lemon rice / curd rice", dinner: "Mix Dal + Paratha",
        snacks: "", prep: "", note: "Jain day — no onion/garlic/root veg" },
      { dow: "Wednesday", date: "2026-12-16", jain: false,
        breakfast: "Methi Thepla", lunch: "Sagu + Roti", dinner: "Pesto Pasta",
        snacks: "", prep: "", note: "" },
      { dow: "Thursday",  date: "2026-12-17", jain: false,
        breakfast: "Poha", lunch: "Sambar + rice", dinner: "Thai Curry + Rice",
        snacks: "", prep: "", note: "" },
      { dow: "Friday",    date: "2026-12-18", jain: false,
        breakfast: "Khakra + Tea", lunch: "Tindora + Roti + Chaas/Dahi", dinner: "Doodhi Chilla",
        snacks: "", prep: "", note: "" },
      { dow: "Saturday",  date: "2026-12-19", jain: false,
        breakfast: "Besan Chilla", lunch: "Green Pulao / Other pulao", dinner: "Pizza",
        snacks: "", prep: "", note: "" },
      { dow: "Sunday",    date: "2026-12-20", jain: false,
        breakfast: "Moong Chilla", lunch: "Rasam + rice + veggie/sundal", dinner: "Veggie sandwich + soup",
        snacks: "", prep: "", note: "" }
    ],
    plannerNote: "This is sample data. Replace it with your own weekly plan."
  },

  /* ---- Jain tithi dates (public panchang) ------------------------- */
  /* sud 8 / sud 14 / vad 8 / vad 14 -> Jain food (no onion/garlic/root) */
  jainDates: [
    { date: "2026-12-22", tithi: "Sud 14 (Magshar)" },
    { date: "2026-12-31", tithi: "Vad 8 (Magshar)" },
    { date: "2027-01-06", tithi: "Vad 14 (Magshar)" },
    { date: "2027-01-16", tithi: "Sud 8 (Posh)" },
    { date: "2027-01-21", tithi: "Sud 14 (Posh)" },
    { date: "2027-01-29", tithi: "Vad 8 (Posh)" },
    { date: "2027-02-05", tithi: "Vad 14 (Posh)" }
  ],

  /* ---- A rotating menu (sample) ---------------------------------- */
  /* jain: "Y" = Jain-safe · "P" = possible (can be made Jain) · "N" = no */
  menu: [
    { cat: "breakfast", name: "Khakra + Tea",                   jain: "Y", prep: "" },
    { cat: "breakfast", name: "Khakra + moong",                jain: "Y", prep: "Soak" },
    { cat: "breakfast", name: "Methi Thepla",                  jain: "N", prep: "" },
    { cat: "breakfast", name: "Upma",                          jain: "P", prep: "" },
    { cat: "breakfast", name: "Poha",                          jain: "N", prep: "" },
    { cat: "breakfast", name: "Besan Chilla",                  jain: "N", prep: "" },
    { cat: "breakfast", name: "Moong Chilla",                  jain: "Y", prep: "" },
    { cat: "breakfast", name: "Overnight Oats",                jain: "Y", prep: "Set night before" },
    { cat: "breakfast", name: "Moringa / Regular Dosa",        jain: "Y", prep: "" },
    { cat: "breakfast", name: "Idli",                          jain: "P", prep: "" },

    { cat: "lunch", name: "Sambar + rice",                     jain: "N", prep: "" },
    { cat: "lunch", name: "Rasam + rice + veggie/sundal",      jain: "P", prep: "" },
    { cat: "lunch", name: "Lemon rice / curd rice",            jain: "Y", prep: "" },
    { cat: "lunch", name: "Tofu + Peas + Roti",               jain: "N", prep: "" },
    { cat: "lunch", name: "Choda + Kadhi + Roti",             jain: "Y", prep: "" },
    { cat: "lunch", name: "Sagu + Roti",                       jain: "N", prep: "" },
    { cat: "lunch", name: "Lobia + Roti",                      jain: "Y", prep: "Soak" },
    { cat: "lunch", name: "Black Chana + Roti",               jain: "Y", prep: "Soak" },
    { cat: "lunch", name: "Tindora + Roti + Chaas/Dahi",      jain: "N", prep: "" },
    { cat: "lunch", name: "Green Pulao / Other pulao",        jain: "N", prep: "" },

    { cat: "dinner", name: "Pesto Pasta",                      jain: "N", prep: "" },
    { cat: "dinner", name: "Chinese gravy + rice",            jain: "N", prep: "" },
    { cat: "dinner", name: "Sagu/Sambhar/Chutney + Dosa",     jain: "N", prep: "" },
    { cat: "dinner", name: "Pizza",                            jain: "N", prep: "" },
    { cat: "dinner", name: "Mix Dal + Paratha",               jain: "Y", prep: "Soak" },
    { cat: "dinner", name: "Thai Curry + Rice",               jain: "N", prep: "" },
    { cat: "dinner", name: "Veggie Pulao",                     jain: "N", prep: "" },
    { cat: "dinner", name: "Millet or Dalia Khichdi",         jain: "P", prep: "" },
    { cat: "dinner", name: "Doodhi Chilla",                    jain: "N", prep: "" },
    { cat: "dinner", name: "Tofu / Paneer Tikka (w/wo roti)", jain: "P", prep: "" }
  ],

  /* ---- Seed ingredient map for the grocery draft (sample) --------- */
  ingredientMap: {
    "overnight oats":                  { veg: [], dairy: ["Milk / yoghurt"], dry: ["Rolled oats"], misc: ["Chia seeds", "Honey"] },
    "tofu + peas + roti":              { veg: ["Green peas (250g)"], dairy: [], dry: ["Tofu (200g)", "Atta"], misc: [] },
    "veggie pulao":                    { veg: ["Carrot, beans, peas (mixed veg)"], dairy: [], dry: ["Basmati rice"], misc: [] },
    "idli":                            { veg: ["Coconut", "Curry leaves", "Green chilli"], dairy: [], dry: ["Idli batter"], misc: [] },
    "methi thepla":                    { veg: ["Methi leaves (1 bunch)"], dairy: ["Curd"], dry: ["Atta", "Besan"], misc: [] },
    "poha":                            { veg: ["Onion", "Curry leaves"], dairy: [], dry: ["Poha", "Peanuts"], misc: [] },
    "sambar + rice":                   { veg: ["Drumstick, pumpkin, tomato", "Curry leaves"], dairy: [], dry: ["Toor dal", "Sambar powder", "Rice"], misc: ["Tamarind"] },
    "mix dal + paratha":               { veg: [], dairy: [], dry: ["Mixed dal (soak)", "Atta"], misc: [] },
    "thai curry + rice":               { veg: ["Mixed veg", "Lemongrass / basil"], dairy: [], dry: ["Rice", "Thai curry paste", "Coconut milk"], misc: [] },
    "pizza":                           { veg: ["Capsicum, onion, tomato"], dairy: ["Mozzarella"], dry: ["Pizza base", "Pizza sauce"], misc: [] }
  }
};

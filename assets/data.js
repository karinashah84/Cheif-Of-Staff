/* ------------------------------------------------------------------
   ZARA · data.js  — the one file that holds Zara's data snapshot.
   To refresh the meal plan / menu / Jain days, ask Zara to update
   this file (she re-reads your "Rotating Menu" sheet + Panchang).
   Nothing else in the site needs to change.
------------------------------------------------------------------- */

window.ZARA = {

  meta: {
    syncedOn: "2026-12-20",            // date Zara last refreshed this file
    source: "Rotating Menu (Google Sheet) · Weekly Plan tab",
    owner: "Karina"
  },

  /* ---- This week's plan, as it stands in the sheet ---------------- */
  week: {
    label: "14 – 20 December 2026",
    start: "2026-12-14",
    days: [
      { dow: "Monday",    date: "2026-12-14", jain: false,
        breakfast: "Avo toast + overnight oats",
        lunch: "Tofu + peas + roti",
        dinner: "Veggie pulao + raita",
        snacks: "",
        prep: "Soak moong (Sun night)", note: "" },

      { dow: "Tuesday",   date: "2026-12-15", jain: true,
        breakfast: "Idli + chutney",
        lunch: "Sindhi curry + rice",
        dinner: "Rajma + rice",
        snacks: "",
        prep: "", note: "Jain day (Vad 8) — no onion/garlic/root veg" },

      { dow: "Wednesday", date: "2026-12-16", jain: false,
        breakfast: "Methi thepla",
        lunch: "Cabbage + roti",
        dinner: "No dinner for elders (Vardaan only)",
        snacks: "",
        prep: "", note: "" },

      { dow: "Thursday",  date: "2026-12-17", jain: true,
        breakfast: "Out all day — leftovers",
        lunch: "—",
        dinner: "—",
        snacks: "Jain day (Sud 8)",
        prep: "Soak chana dal & set oats (Wed night)", note: "Jain day (Sud 8)" },

      { dow: "Friday",    date: "2026-12-18", jain: false,
        breakfast: "Khakra / overnight oats",
        lunch: "Tindora + roti + salad",
        dinner: "Doodhi chilla + chutney",
        snacks: "",
        prep: "", note: "" },

      { dow: "Saturday",  date: "2026-12-19", jain: false,
        breakfast: "Random",
        lunch: "Out",
        dinner: "Out",
        snacks: "Gunjan's birthday",
        prep: "Soak white peas (safed vatana)", note: "" },

      { dow: "Sunday",    date: "2026-12-20", jain: false,
        breakfast: "Vaghareli rotli / light",
        lunch: "Out at Ruhi's party",
        dinner: "Veggie sandwich + soup",
        snacks: "Ruhi's 1st birthday (11–2)",
        prep: "", note: "" }
    ],
    // Zara's note when next week isn't planned yet (shown under This Week)
    plannerNote: "Next week (21–27 Dec) fills in after Sunday's 9:30pm plan. Use \u201cPlan a week\u201d below to draft it now."
  },

  /* ---- Jain tithi dates (sud 8 / sud 14 / vad 8 / vad 14) --------- */
  /* Pulled from the Gujarati Panchang (SRMD). On these days the family */
  /* eats Jain: no onion, garlic or root vegetables.                    */
  jainDates: [
    { date: "2026-12-22", tithi: "Sud 14 (Magshar)" },
    { date: "2026-12-31", tithi: "Vad 8 (Magshar)" },
    { date: "2027-01-06", tithi: "Vad 14 (Magshar)" },
    { date: "2027-01-16", tithi: "Sud 8 (Posh)" },
    { date: "2027-01-21", tithi: "Sud 14 (Posh)" },
    { date: "2027-01-29", tithi: "Vad 8 (Posh)" },
    { date: "2027-02-05", tithi: "Vad 14 (Posh)" },
    { date: "2027-02-14", tithi: "Sud 8 (Maha)" }
  ],

  /* ---- The Rotating Menu (Full Menu tab) ------------------------- */
  /* jain: "Y" = Jain-safe · "P" = possible (can be made Jain) · "N" = no */
  menu: [
    // Breakfast
    { cat: "breakfast", name: "Khakra + Tea",                        jain: "Y", prep: "" },
    { cat: "breakfast", name: "Khakra + moong",                     jain: "Y", prep: "Soak" },
    { cat: "breakfast", name: "Methi Thepla",                       jain: "N", prep: "" },
    { cat: "breakfast", name: "Rice Thepla",                        jain: "N", prep: "" },
    { cat: "breakfast", name: "Upma",                               jain: "P", prep: "" },
    { cat: "breakfast", name: "Poha",                               jain: "N", prep: "" },
    { cat: "breakfast", name: "Besan Chilla",                       jain: "N", prep: "" },
    { cat: "breakfast", name: "Moong Chilla",                       jain: "Y", prep: "" },
    { cat: "breakfast", name: "Vaghareli Rotli",                    jain: "Y", prep: "" },
    { cat: "breakfast", name: "Overnight Oats",                     jain: "Y", prep: "Set night before" },
    { cat: "breakfast", name: "Moringa / Regular Dosa",             jain: "Y", prep: "" },
    { cat: "breakfast", name: "Doodhi Chilla",                      jain: "N", prep: "" },
    { cat: "breakfast", name: "Idli",                               jain: "P", prep: "" },

    // Lunch
    { cat: "lunch", name: "Sambar + rice",                          jain: "N", prep: "" },
    { cat: "lunch", name: "Rasam + rice + veggie/sundal",           jain: "P", prep: "" },
    { cat: "lunch", name: "Lemon rice / puliogere / curd rice",     jain: "Y", prep: "" },
    { cat: "lunch", name: "Millet Bisibelebath",                    jain: "N", prep: "" },
    { cat: "lunch", name: "Aloo Methi + Khichdi + Curd",            jain: "N", prep: "" },
    { cat: "lunch", name: "Sai Bhaji + Rice",                       jain: "N", prep: "" },
    { cat: "lunch", name: "Tofu + Peas + Roti",                     jain: "N", prep: "" },
    { cat: "lunch", name: "Choda + Kadhi + Roti",                   jain: "Y", prep: "" },
    { cat: "lunch", name: "Doodhi + Chana Dal + Roti",              jain: "N", prep: "" },
    { cat: "lunch", name: "Palak Tofu + Roti",                      jain: "N", prep: "" },
    { cat: "lunch", name: "Sagu + Roti",                            jain: "N", prep: "" },
    { cat: "lunch", name: "Lobia + Roti",                           jain: "Y", prep: "Soak" },
    { cat: "lunch", name: "Tindora + Roti + Chaas/Dahi",            jain: "N", prep: "" },
    { cat: "lunch", name: "Black Chana + Roti",                     jain: "Y", prep: "Soak" },
    { cat: "lunch", name: "Sindhi Curry + Rice",                    jain: "N", prep: "" },
    { cat: "lunch", name: "Karela + Kaju + Kishmish",               jain: "N", prep: "" },
    { cat: "lunch", name: "Parwal + Yellow Dal",                    jain: "N", prep: "" },
    { cat: "lunch", name: "Raw Banana Sabzi + Roti",                jain: "N", prep: "" },
    { cat: "lunch", name: "Dry tofu/paneer sabzi + roti",           jain: "N", prep: "" },
    { cat: "lunch", name: "Green Pulao / Other pulao",              jain: "N", prep: "" },

    // Dinner
    { cat: "dinner", name: "Pesto Pasta",                           jain: "N", prep: "" },
    { cat: "dinner", name: "Pesto Sourdough + Veggies + Soup",      jain: "N", prep: "" },
    { cat: "dinner", name: "Hummus Sourdough + Veggies + Soup",     jain: "N", prep: "" },
    { cat: "dinner", name: "Chinese gravy + rice",                  jain: "N", prep: "" },
    { cat: "dinner", name: "Ragda Pattice / Masala Puri",           jain: "N", prep: "" },
    { cat: "dinner", name: "Pani Puri",                             jain: "N", prep: "Soak" },
    { cat: "dinner", name: "Sagu/Sambhar/Chutney + Dosa",           jain: "N", prep: "" },
    { cat: "dinner", name: "Pizza",                                 jain: "N", prep: "" },
    { cat: "dinner", name: "Mexican Fajita",                        jain: "N", prep: "" },
    { cat: "dinner", name: "Mix Dal + Paratha",                     jain: "Y", prep: "Soak" },
    { cat: "dinner", name: "Thai Curry + Rice",                     jain: "N", prep: "" },
    { cat: "dinner", name: "Green Pulao",                           jain: "N", prep: "" },
    { cat: "dinner", name: "Veggie Pulao",                          jain: "N", prep: "" },
    { cat: "dinner", name: "Soya Pulao",                            jain: "N", prep: "" },
    { cat: "dinner", name: "Cutlet and Soup",                       jain: "N", prep: "" },
    { cat: "dinner", name: "Burger",                                jain: "N", prep: "" },
    { cat: "dinner", name: "Millet or Dalia Khichdi",               jain: "P", prep: "" },
    { cat: "dinner", name: "Thepla",                                jain: "N", prep: "" },
    { cat: "dinner", name: "Black Dal + Roti/Rice",                 jain: "N", prep: "Soak" },
    { cat: "dinner", name: "Sattu Paratha",                         jain: "N", prep: "" },
    { cat: "dinner", name: "Tofu Paratha",                          jain: "N", prep: "" },
    { cat: "dinner", name: "Peas Paratha",                          jain: "N", prep: "" },
    { cat: "dinner", name: "Aloo Paratha",                          jain: "N", prep: "" },
    { cat: "dinner", name: "Raddish Paratha",                       jain: "N", prep: "" },
    { cat: "dinner", name: "Misal + Bread + Sprouts",               jain: "P", prep: "Soak 2 days prior" },
    { cat: "dinner", name: "Tofu / Paneer Tikka (w/wo roti)",       jain: "P", prep: "" },
    { cat: "dinner", name: "Subway Sandwich",                       jain: "N", prep: "" },
    { cat: "dinner", name: "Veggie Sandwich",                       jain: "N", prep: "" }
  ],

  /* ---- Seed ingredient map for the grocery draft ------------------ */
  /* Best-effort, grouped veg · dairy · dry/packaged · misc.           */
  /* This is a DRAFT engine: edit freely, and the map grows as you     */
  /* confirm dishes with Zara. Keys are lowercased dish names.         */
  ingredientMap: {
    "avo toast + overnight oats":      { veg: ["Avocado (2)"], dairy: ["Milk / yoghurt for oats"], dry: ["Sourdough / bread", "Rolled oats"], misc: ["Chia seeds", "Honey"] },
    "tofu + peas + roti":              { veg: ["Green peas (250g)"], dairy: [], dry: ["Tofu (200g)", "Atta"], misc: [] },
    "veggie pulao + raita":            { veg: ["Carrot, beans, peas (mixed veg)"], dairy: ["Curd (250g, raita)"], dry: ["Basmati rice"], misc: [] },
    "idli + chutney":                  { veg: ["Coconut", "Curry leaves", "Green chilli"], dairy: [], dry: ["Idli batter (or rice + urad dal)"], misc: [] },
    "sindhi curry + rice":             { veg: ["Drumstick, potato, bhindi", "Tomato"], dairy: [], dry: ["Besan", "Rice"], misc: ["Tamarind"] },
    "rajma + rice":                    { veg: ["Onion", "Tomato"], dairy: [], dry: ["Rajma (250g)", "Rice"], misc: ["Ginger-garlic"] },
    "methi thepla":                    { veg: ["Methi leaves (1 bunch)"], dairy: ["Curd"], dry: ["Atta", "Besan"], misc: [] },
    "cabbage + roti":                  { veg: ["Cabbage (1)"], dairy: [], dry: ["Atta"], misc: [] },
    "tindora + roti + salad":          { veg: ["Tindora (250g)", "Cucumber, tomato, carrot (salad)"], dairy: [], dry: ["Atta"], misc: [] },
    "doodhi chilla + chutney":         { veg: ["Doodhi (1)", "Coriander (chutney)"], dairy: [], dry: ["Besan"], misc: [] },
    "khakra / overnight oats":         { veg: [], dairy: ["Milk / yoghurt for oats"], dry: ["Khakra", "Rolled oats"], misc: [] },
    "vaghareli rotli / light":         { veg: [], dairy: [], dry: ["Leftover rotli"], misc: ["Mustard seeds", "Turmeric"] },
    "veggie sandwich + soup":          { veg: ["Cucumber, tomato, capsicum", "Soup veg"], dairy: ["Butter / cheese"], dry: ["Bread", "Soup base"], misc: [] },

    // common rotation extras (so generated weeks produce a useful draft)
    "poha":                            { veg: ["Onion", "Curry leaves"], dairy: [], dry: ["Poha", "Peanuts"], misc: [] },
    "upma":                            { veg: ["Carrot, peas", "Curry leaves"], dairy: [], dry: ["Rava / suji"], misc: [] },
    "besan chilla":                    { veg: ["Onion, tomato", "Coriander"], dairy: [], dry: ["Besan"], misc: [] },
    "moong chilla":                    { veg: ["Coriander", "Green chilli"], dairy: [], dry: ["Moong dal (soak)"], misc: [] },
    "sambar + rice":                   { veg: ["Drumstick, pumpkin, tomato", "Curry leaves"], dairy: [], dry: ["Toor dal", "Sambar powder", "Rice"], misc: ["Tamarind"] },
    "lemon rice / puliogere / curd rice": { veg: ["Lemon", "Curry leaves"], dairy: ["Curd (curd rice)"], dry: ["Rice", "Peanuts"], misc: [] },
    "mix dal + paratha":               { veg: [], dairy: [], dry: ["Mixed dal (soak)", "Atta"], misc: [] },
    "thai curry + rice":               { veg: ["Mixed veg", "Lemongrass / basil"], dairy: [], dry: ["Rice", "Thai curry paste", "Coconut milk"], misc: [] },
    "pizza":                           { veg: ["Capsicum, onion, tomato"], dairy: ["Mozzarella"], dry: ["Pizza base", "Pizza sauce"], misc: [] },
    "pesto pasta":                     { veg: ["Basil"], dairy: ["Parmesan"], dry: ["Pasta", "Pine nuts / walnuts"], misc: ["Olive oil"] }
  }
};

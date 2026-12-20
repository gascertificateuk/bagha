// Sample data so every page can be seen before the database is connected.
// Names, places and amounts are realistic examples, not real people.
import type { L } from "../i18n/config";
import type { ImageKey } from "../images";
import type { Location } from "./geo";

export type CategoryId =
  | "cow" | "goat" | "poultry" | "duck" | "dairy" | "fish"
  | "rice" | "vegetable" | "potato" | "maize" | "fruit" | "seasonal";

export type Category = { id: CategoryId; group: "livestock" | "crops"; name: L; image?: ImageKey; tint: string };

export const categories: Category[] = [
  { id: "cow", group: "livestock", name: { en: "Cow Farming", bn: "গরু পালন" }, image: "cow", tint: "bg-mint" },
  { id: "goat", group: "livestock", name: { en: "Goat Farming", bn: "ছাগল পালন" }, image: "goat", tint: "bg-mint" },
  { id: "poultry", group: "livestock", name: { en: "Poultry Farming", bn: "মুরগি পালন" }, tint: "bg-mint" },
  { id: "duck", group: "livestock", name: { en: "Duck Farming", bn: "হাঁস পালন" }, image: "ducks", tint: "bg-mint" },
  { id: "dairy", group: "livestock", name: { en: "Dairy Farming", bn: "দুগ্ধ খামার" }, tint: "bg-wheat" },
  { id: "fish", group: "livestock", name: { en: "Fish Farming", bn: "মাছ চাষ" }, tint: "bg-mint" },
  { id: "rice", group: "crops", name: { en: "Rice Cultivation", bn: "ধান চাষ" }, image: "rice", tint: "bg-mint" },
  { id: "vegetable", group: "crops", name: { en: "Vegetable Farming", bn: "সবজি চাষ" }, tint: "bg-mint" },
  { id: "potato", group: "crops", name: { en: "Potato Farming", bn: "আলু চাষ" }, image: "potato", tint: "bg-mint" },
  { id: "maize", group: "crops", name: { en: "Maize Farming", bn: "ভুট্টা চাষ" }, tint: "bg-wheat" },
  { id: "fruit", group: "crops", name: { en: "Fruit Cultivation", bn: "ফল চাষ" }, image: "mango", tint: "bg-mint" },
  { id: "seasonal", group: "crops", name: { en: "Seasonal Crops", bn: "মৌসুমি ফসল" }, image: "harvest", tint: "bg-mint" },
];

export const categoryById = (id: CategoryId) => categories.find((c) => c.id === id)!;

export type Farmer = {
  id: string; name: L; photo?: ImageKey; initials: string; location: Location;
  years: number; need: number; categories: CategoryId[]; facilities: number[]; intro: L;
};

export type Investor = {
  id: string; name: L; initials: string; location: Location; home: L;
  budgetMin: number; budgetMax: number; months: L; categories: CategoryId[]; partnerships: number; intro: L;
};

const loc = (division: string, district: string, upazila: string, union?: string): Location => ({ division, district, upazila, union });

// facilities index: 0 own land, 1 cattle shed, 2 pond, 3 irrigation pump
export const farmers: Farmer[] = [
  { id: "abdul-karim", name: { en: "Abdul Karim", bn: "আব্দুল করিম" }, photo: "abdul", initials: "AK", location: loc("rajshahi", "bogura", "shajahanpur", "amrul"), years: 18, need: 480000, categories: ["cow", "dairy"], facilities: [0, 1],
    intro: { en: "I fatten local bulls for Eid and keep 4 dairy cows. Looking for a partner to grow to 12 animals.", bn: "ঈদের জন্য দেশি ষাঁড় মোটাতাজা করি, ৪টি দুধের গাভীও আছে। ১২টি পশুতে বাড়াতে অংশীদার খুঁজছি।" } },
  { id: "shahidul-rahman", name: { en: "Shahidul Rahman", bn: "শহিদুল রহমান" }, initials: "SR", location: loc("rajshahi", "bogura", "shajahanpur", "kharna"), years: 9, need: 240000, categories: ["dairy"], facilities: [1],
    intro: { en: "Small dairy with 3 cross-breed cows. I sell milk to the local collection point every morning.", bn: "৩টি সংকর জাতের গাভীর ছোট খামার। প্রতিদিন সকালে স্থানীয় দুধ সংগ্রহ কেন্দ্রে দুধ বিক্রি করি।" } },
  { id: "mosammat-kulsum", name: { en: "Mosammat Kulsum", bn: "মোসাম্মত কুলসুম" }, initials: "MK", location: loc("rajshahi", "bogura", "sherpur", "khamarkandi"), years: 7, need: 120000, categories: ["cow"], facilities: [1],
    intro: { en: "I raise cows with my husband and two sons. We want to add two heifers this season.", bn: "স্বামী ও দুই ছেলেকে নিয়ে গরু পালি। এই মৌসুমে দুটি বকনা বাছুর বাড়াতে চাই।" } },
  { id: "nurul-islam", name: { en: "Md. Nurul Islam", bn: "মো. নুরুল ইসলাম" }, photo: "nurul", initials: "NI", location: loc("rajshahi", "rajshahi-d", "tanore", "kalma"), years: 22, need: 210000, categories: ["rice", "potato"], facilities: [0, 3],
    intro: { en: "Rice in boro season, potato in winter. I keep careful records and want a long-term partner.", bn: "বোরো মৌসুমে ধান, শীতে আলু। আমি সব হিসাব গুছিয়ে রাখি, দীর্ঘ সময়ের অংশীদার চাই।" } },
  { id: "rokeya-begum", name: { en: "Rokeya Begum", bn: "রোকেয়া বেগম" }, initials: "RB", location: loc("rajshahi", "joypurhat", "kalai", "udaipur"), years: 11, need: 150000, categories: ["goat"], facilities: [0],
    intro: { en: "Black Bengal goats are my speciality. I train other women in my village too.", bn: "ব্ল্যাক বেঙ্গল ছাগল আমার বিশেষ দক্ষতা। গ্রামের অন্য নারীদেরও প্রশিক্ষণ দিই।" } },
  { id: "jahangir-hossain", name: { en: "Jahangir Hossain", bn: "জাহাঙ্গীর হোসেন" }, initials: "JH", location: loc("rajshahi", "bogura", "gabtali", "nashipur"), years: 6, need: 300000, categories: ["cow", "fish"], facilities: [1, 2],
    intro: { en: "Mixed farm: 6 bulls and a 40-decimal fish pond. Ready to expand both.", bn: "মিশ্র খামার: ৬টি ষাঁড় আর ৪০ শতাংশের মাছের পুকুর। দুটোই বাড়াতে প্রস্তুত।" } },
  { id: "anwar-hossain", name: { en: "Anwar Hossain", bn: "আনোয়ার হোসেন" }, initials: "AH", location: loc("mymensingh", "netrokona", "mohanganj", "gaglajur"), years: 14, need: 95000, categories: ["duck", "fish"], facilities: [2],
    intro: { en: "Haor duck farmer with 400 ducks. Need capital for feed and a second shed before the rains.", bn: "হাওরে ৪০০ হাঁসের খামার। বর্ষার আগে খাবার ও দ্বিতীয় ঘরের জন্য পুঁজি দরকার।" } },
  { id: "liton-mia", name: { en: "Liton Mia", bn: "লিটন মিয়া" }, initials: "LM", location: loc("khulna", "jashore", "jhikargacha", "godkhali"), years: 10, need: 180000, categories: ["vegetable", "seasonal"], facilities: [0, 3],
    intro: { en: "Winter vegetables on 1.5 acres: cauliflower, tomato and beans for the Jashore market.", bn: "দেড় একরে শীতের সবজি: যশোরের বাজারের জন্য ফুলকপি, টমেটো আর শিম।" } },
];

export const investors: Investor[] = [
  { id: "farhana-ahmed", name: { en: "Farhana Ahmed", bn: "ফারহানা আহমেদ" }, initials: "FA", location: loc("rajshahi", "bogura", "shajahanpur"), home: { en: "Lives in Dhaka · from Bogura", bn: "ঢাকায় থাকেন · বগুড়ার মানুষ" }, budgetMin: 200000, budgetMax: 500000, months: { en: "6–12 months", bn: "৬–১২ মাস" }, categories: ["cow", "goat"], partnerships: 2,
    intro: { en: "I grew up in Bogura and want my savings to support farmers there. Livestock is my first choice.", bn: "বগুড়ায় বড় হয়েছি, আমার সঞ্চয় দিয়ে সেখানের কৃষকদের পাশে থাকতে চাই। পশুপালন আমার প্রথম পছন্দ।" } },
  { id: "mahmudur-rahman", name: { en: "Mahmudur Rahman", bn: "মাহমুদুর রহমান" }, initials: "MR", location: loc("rajshahi", "bogura", "shajahanpur"), home: { en: "Bogura town", bn: "বগুড়া শহর" }, budgetMin: 300000, budgetMax: 600000, months: { en: "4–6 months", bn: "৪–৬ মাস" }, categories: ["cow", "dairy"], partnerships: 5,
    intro: { en: "Owner of a feed shop. I understand cattle and like Eid fattening projects close to home.", bn: "পশুখাদ্যের দোকান আছে। গরু বুঝি, কাছাকাছি ঈদের গরু মোটাতাজাকরণ প্রকল্প পছন্দ করি।" } },
  { id: "nusrat-sultana", name: { en: "Nusrat Sultana", bn: "নুসরাত সুলতানা" }, initials: "NS", location: loc("rajshahi", "rajshahi-d", "tanore"), home: { en: "Rajshahi city", bn: "রাজশাহী শহর" }, budgetMin: 150000, budgetMax: 300000, months: { en: "8–12 months", bn: "৮–১২ মাস" }, categories: ["dairy", "rice"], partnerships: 0,
    intro: { en: "Teacher. I want a steady dairy partnership with clear monthly milk records.", bn: "শিক্ষক। প্রতি মাসের দুধের পরিষ্কার হিসাবসহ একটি স্থির দুগ্ধ অংশীদারিত্ব চাই।" } },
  { id: "tanvir-hasan", name: { en: "Tanvir Hasan", bn: "তানভীর হাসান" }, initials: "TH", location: loc("chattogram", "chattogram-d", "hathazari"), home: { en: "Chattogram", bn: "চট্টগ্রাম" }, budgetMin: 50000, budgetMax: 150000, months: { en: "4–6 months", bn: "৪–৬ মাস" }, categories: ["vegetable", "rice"], partnerships: 0,
    intro: { en: "First-time investor. I would like a short crop project with regular photo updates.", bn: "প্রথমবার বিনিয়োগ করছি। নিয়মিত ছবিসহ একটি ছোট ফসলের প্রকল্প চাই।" } },
  { id: "ashraful-kabir", name: { en: "Ashraful Kabir", bn: "আশরাফুল কবির" }, initials: "AK", location: loc("rajshahi", "bogura", "sherpur"), home: { en: "Works abroad · from Sherpur, Bogura", bn: "প্রবাসী · শেরপুর, বগুড়ার মানুষ" }, budgetMin: 500000, budgetMax: 800000, months: { en: "12+ months", bn: "১২+ মাস" }, categories: ["cow"], partnerships: 1,
    intro: { en: "I send money home every month. I want it to build a cow farm in my own area.", bn: "প্রতি মাসে দেশে টাকা পাঠাই। চাই সেই টাকায় নিজের এলাকায় একটি গরুর খামার গড়ে উঠুক।" } },
  { id: "sabina-yasmin", name: { en: "Sabina Yasmin", bn: "সাবিনা ইয়াসমিন" }, initials: "SY", location: loc("dhaka", "gazipur", "sreepur"), home: { en: "Gazipur", bn: "গাজীপুর" }, budgetMin: 100000, budgetMax: 200000, months: { en: "6–8 months", bn: "৬–৮ মাস" }, categories: ["goat", "poultry"], partnerships: 3,
    intro: { en: "I support women-led goat and poultry farms. Happy to visit the farm before deciding.", bn: "নারী-পরিচালিত ছাগল ও মুরগির খামারে সহায়তা করি। সিদ্ধান্তের আগে খামার দেখতে যেতে চাই।" } },
];

export type ProjectStatus = "open" | "inProgress" | "completed";

export type Project = {
  id: string; title: L; category: CategoryId; image: ImageKey; imagePosition?: string; farmerId: string;
  location: Location; need: number; raised: number; months: number; partners: number; status: ProjectStatus;
  progressNote: L; starts: L; about: L[]; budget: { item: L; amount: number }[];
  plan: { when: L; text: L }[]; risks: { title: L; text: L }[]; minShare: number; split: L; expectedSale: number;
};

export const projects: Project[] = [
  {
    id: "eid-cow-fattening-bogura", title: { en: "Eid cow fattening, 6 local bulls", bn: "ঈদের জন্য ৬টি দেশি ষাঁড় মোটাতাজাকরণ" }, category: "cow", image: "cow", farmerId: "abdul-karim",
    location: loc("rajshahi", "bogura", "shajahanpur"), need: 480000, raised: 326400, months: 5, partners: 2, status: "open",
    progressNote: { en: "68% found · 2 partners so far", bn: "৬৮% সংগ্রহ হয়েছে · ২ জন অংশীদার" }, starts: { en: "5 Jan 2027", bn: "৫ জানুয়ারি ২০২৭" },
    about: [
      { en: "Abdul Karim will buy 6 young local bulls (about 180 kg each) from the Mahasthan haat, raise them on green grass, rice straw and mixed feed for 5 months, and sell them at the Eid market. He has done this for 18 years and has a covered shed for 10 animals next to his home.", bn: "আব্দুল করিম মহাস্থান হাট থেকে ৬টি দেশি বাছুর ষাঁড় (প্রায় ১৮০ কেজি করে) কিনবেন, ৫ মাস কাঁচা ঘাস, খড় ও দানাদার খাবার খাইয়ে বড় করবেন এবং ঈদের হাটে বিক্রি করবেন। ১৮ বছর ধরে তিনি এই কাজ করছেন, বাড়ির পাশে ১০টি পশুর জন্য ছাউনিসহ গোয়ালঘর আছে।" },
      { en: "The money covers buying the bulls, feed, medicine and a helper. Abdul gives the shed, land, his time and his experience.", bn: "টাকা দিয়ে ষাঁড় কেনা, খাবার, ওষুধ ও একজন সহকারীর খরচ চলবে। আব্দুল দেবেন গোয়ালঘর, জমি, সময় আর অভিজ্ঞতা।" },
    ],
    budget: [
      { item: { en: "6 young bulls from the haat", bn: "হাট থেকে ৬টি বাছুর ষাঁড়" }, amount: 270000 },
      { item: { en: "Feed: straw, grass, bran, mixed feed", bn: "খাবার: খড়, ঘাস, ভুসি, দানাদার" }, amount: 145000 },
      { item: { en: "Vaccines, deworming, vet visits", bn: "টিকা, কৃমিনাশক, পশু ডাক্তার" }, amount: 20000 },
      { item: { en: "Helper, 5 months", bn: "সহকারী, ৫ মাস" }, amount: 35000 },
      { item: { en: "Transport to the Eid market", bn: "ঈদের হাটে নেওয়ার খরচ" }, amount: 10000 },
    ],
    plan: [
      { when: { en: "January · Buy and settle in", bn: "জানুয়ারি · কেনা ও মানিয়ে নেওয়া" }, text: { en: "Buy 6 bulls, vaccinate, deworm. Photos and receipts shared.", bn: "৬টি ষাঁড় কেনা, টিকা ও কৃমিনাশক। ছবি ও রসিদ দেওয়া হবে।" } },
      { when: { en: "February to April · Grow", bn: "ফেব্রুয়ারি থেকে এপ্রিল · বড় করা" }, text: { en: "Daily feeding. Weight checked every month and posted.", bn: "প্রতিদিন খাওয়ানো। প্রতি মাসে ওজন মেপে জানানো হবে।" } },
      { when: { en: "May · Sell and share", bn: "মে · বিক্রি ও ভাগ" }, text: { en: "Sell at the Eid market. Costs repaid first, then profit is shared.", bn: "ঈদের হাটে বিক্রি। আগে খরচ ফেরত, তারপর লাভ ভাগ।" } },
    ],
    risks: [
      { title: { en: "An animal gets sick", bn: "পশু অসুস্থ হলে" }, text: { en: "Vaccines on day one and a vet visit every month. Livestock insurance for each bull.", bn: "প্রথম দিনেই টিকা, প্রতি মাসে পশু ডাক্তার। প্রতিটি ষাঁড়ের প্রাণিসম্পদ বীমা।" } },
      { title: { en: "Eid prices fall", bn: "ঈদে দাম কমে গেলে" }, text: { en: "The plan still covers costs at 15% lower prices. Both partners agree before any sale.", bn: "দাম ১৫% কম হলেও খরচ উঠে আসবে। বিক্রির আগে দুই পক্ষ একমত হবেন।" } },
      { title: { en: "Feed costs rise", bn: "খাবারের দাম বাড়লে" }, text: { en: "Straw for 3 months is bought in January, at today's price.", bn: "৩ মাসের খড় জানুয়ারিতেই আজকের দামে কেনা হবে।" } },
    ],
    minShare: 50000, split: { en: "Farmer 60 · Investor 40", bn: "কৃষক ৬০ · বিনিয়োগকারী ৪০" }, expectedSale: 640000,
  },
  {
    id: "black-bengal-goats-kalai", title: { en: "Black Bengal goat rearing, 20 does", bn: "২০টি ব্ল্যাক বেঙ্গল ছাগী পালন" }, category: "goat", image: "goat", imagePosition: "60% 30%", farmerId: "rokeya-begum",
    location: loc("rajshahi", "joypurhat", "kalai"), need: 150000, raised: 52500, months: 8, partners: 1, status: "open",
    progressNote: { en: "35% found · 1 partner so far", bn: "৩৫% সংগ্রহ হয়েছে · ১ জন অংশীদার" }, starts: { en: "1 Feb 2027", bn: "১ ফেব্রুয়ারি ২০২৭" },
    about: [{ en: "Rokeya will buy 20 young does and a breeding buck, raise kids for sale at 6 to 8 months, and keep the best does for the next cycle.", bn: "রোকেয়া ২০টি ছাগী ও একটি পাঁঠা কিনবেন, বাচ্চা ৬ থেকে ৮ মাস বয়সে বিক্রি করবেন এবং ভালো ছাগীগুলো পরের চক্রের জন্য রাখবেন।" }],
    budget: [
      { item: { en: "20 does and 1 buck", bn: "২০টি ছাগী ও ১টি পাঁঠা" }, amount: 110000 },
      { item: { en: "Raised shed repair", bn: "মাচার ঘর মেরামত" }, amount: 15000 },
      { item: { en: "Feed and medicine", bn: "খাবার ও ওষুধ" }, amount: 25000 },
    ],
    plan: [{ when: { en: "Months 1–2", bn: "১–২ মাস" }, text: { en: "Buy animals, vaccinate.", bn: "পশু কেনা, টিকা।" } }, { when: { en: "Months 3–8", bn: "৩–৮ মাস" }, text: { en: "Kids born and raised, sold in batches.", bn: "বাচ্চা জন্ম ও বড় করা, ধাপে ধাপে বিক্রি।" } }],
    risks: [{ title: { en: "Disease (PPR)", bn: "রোগ (পিপিআর)" }, text: { en: "PPR vaccine for every animal on arrival.", bn: "আসার সাথে সাথে প্রতিটি পশুকে পিপিআর টিকা।" } }],
    minShare: 25000, split: { en: "Farmer 55 · Investor 45", bn: "কৃষক ৫৫ · বিনিয়োগকারী ৪৫" }, expectedSale: 210000,
  },
  {
    id: "boro-rice-tanore", title: { en: "Boro rice on 3 acres", bn: "৩ একরে বোরো ধান" }, category: "rice", image: "rice", imagePosition: "50% 70%", farmerId: "nurul-islam",
    location: loc("rajshahi", "rajshahi-d", "tanore"), need: 210000, raised: 210000, months: 4, partners: 2, status: "inProgress",
    progressNote: { en: "Fully funded · season 40% done", bn: "পুরো টাকা সংগ্রহ হয়েছে · মৌসুমের ৪০% শেষ" }, starts: { en: "Started 10 Dec 2026", bn: "শুরু ১০ ডিসেম্বর ২০২৬" },
    about: [{ en: "BRRI dhan 89 on 3 acres of Nurul's own land, with deep tube-well irrigation.", bn: "নুরুলের নিজের ৩ একর জমিতে ব্রি ধান ৮৯, গভীর নলকূপের সেচে।" }],
    budget: [
      { item: { en: "Seed, seedbed, transplanting", bn: "বীজ, বীজতলা, চারা রোপণ" }, amount: 48000 },
      { item: { en: "Fertiliser and pesticide", bn: "সার ও কীটনাশক" }, amount: 62000 },
      { item: { en: "Irrigation", bn: "সেচ" }, amount: 45000 },
      { item: { en: "Harvest labour", bn: "ফসল কাটার শ্রম" }, amount: 55000 },
    ],
    plan: [{ when: { en: "Dec–Jan", bn: "ডিসে–জানু" }, text: { en: "Seedbed and transplanting.", bn: "বীজতলা ও চারা রোপণ।" } }, { when: { en: "Feb–Apr", bn: "ফেব্রু–এপ্রিল" }, text: { en: "Care, irrigation and harvest.", bn: "পরিচর্যা, সেচ ও ফসল কাটা।" } }],
    risks: [{ title: { en: "Flash flood or hail", bn: "আগাম বন্যা বা শিলাবৃষ্টি" }, text: { en: "Early-maturing variety chosen; crop insurance applied for.", bn: "আগাম পাকা জাত বাছাই; শস্য বীমার আবেদন করা হয়েছে।" } }],
    minShare: 50000, split: { en: "Farmer 60 · Investor 40", bn: "কৃষক ৬০ · বিনিয়োগকারী ৪০" }, expectedSale: 295000,
  },
  {
    id: "haor-ducks-mohanganj", title: { en: "Haor duck farm, 400 ducks", bn: "হাওরে ৪০০ হাঁসের খামার" }, category: "duck", image: "ducks", farmerId: "anwar-hossain",
    location: loc("mymensingh", "netrokona", "mohanganj"), need: 95000, raised: 19000, months: 6, partners: 1, status: "open",
    progressNote: { en: "20% found · 1 partner so far", bn: "২০% সংগ্রহ হয়েছে · ১ জন অংশীদার" }, starts: { en: "15 Jan 2027", bn: "১৫ জানুয়ারি ২০২৭" },
    about: [{ en: "Egg-laying Khaki Campbell ducks on the haor. Eggs sold daily to the Mohanganj wholesaler.", bn: "হাওরে ডিম পাড়া খাকি ক্যাম্পবেল হাঁস। প্রতিদিন মোহনগঞ্জের পাইকারকে ডিম বিক্রি।" }],
    budget: [{ item: { en: "Feed for 6 months", bn: "৬ মাসের খাবার" }, amount: 60000 }, { item: { en: "Second night shed", bn: "দ্বিতীয় রাতের ঘর" }, amount: 25000 }, { item: { en: "Vaccines", bn: "টিকা" }, amount: 10000 }],
    plan: [{ when: { en: "Months 1–6", bn: "১–৬ মাস" }, text: { en: "Daily egg sales, monthly accounts shared.", bn: "প্রতিদিন ডিম বিক্রি, মাসিক হিসাব দেওয়া।" } }],
    risks: [{ title: { en: "Duck plague", bn: "ডাক প্লেগ" }, text: { en: "Vaccinated every 6 months.", bn: "প্রতি ৬ মাসে টিকা।" } }],
    minShare: 20000, split: { en: "Farmer 60 · Investor 40", bn: "কৃষক ৬০ · বিনিয়োগকারী ৪০" }, expectedSale: 132000,
  },
];

export const farmerById = (id: string) => farmers.find((f) => f.id === id);
export const projectById = (id: string) => projects.find((p) => p.id === id);

/** Finished projects, shown on a farmer's profile. Losses are listed too. */
export type PastProject = { farmerId: string; title: L; season: L; result: number; status: "completed" | "loss" };
export const pastProjects: PastProject[] = [
  { farmerId: "abdul-karim", title: { en: "Winter cow fattening, 4 bulls", bn: "শীতের গরু মোটাতাজাকরণ, ৪টি ষাঁড়" }, season: { en: "Sep 2026 – Jan 2027", bn: "সেপ্টে ২০২৬ – জানু ২০২৭" }, result: 0, status: "completed" },
  { farmerId: "abdul-karim", title: { en: "Eid cow fattening, 5 bulls", bn: "ঈদের গরু মোটাতাজাকরণ, ৫টি ষাঁড়" }, season: { en: "Jan – Jun 2026", bn: "জানু – জুন ২০২৬" }, result: 86000, status: "completed" },
  { farmerId: "abdul-karim", title: { en: "Dairy expansion, 2 cows", bn: "দুগ্ধ খামার বাড়ানো, ২টি গাভী" }, season: { en: "2025", bn: "২০২৫" }, result: 41000, status: "completed" },
  { farmerId: "abdul-karim", title: { en: "Eid fattening, 3 bulls", bn: "ঈদের মোটাতাজাকরণ, ৩টি ষাঁড়" }, season: { en: "Jan – Jun 2024", bn: "জানু – জুন ২০২৪" }, result: -12000, status: "loss" },
  { farmerId: "nurul-islam", title: { en: "Aman rice, 3 acres", bn: "আমন ধান, ৩ একর" }, season: { en: "Jul – Nov 2026", bn: "জুলাই – নভে ২০২৬" }, result: 58000, status: "completed" },
  { farmerId: "nurul-islam", title: { en: "Potato, 2 acres", bn: "আলু, ২ একর" }, season: { en: "Nov 2025 – Feb 2026", bn: "নভে ২০২৫ – ফেব্রু ২০২৬" }, result: 72000, status: "completed" },
];

export const testimonials: { farmerId: string; by: L; text: L }[] = [
  { farmerId: "abdul-karim", by: { en: "Mahmudur Rahman, investor", bn: "মাহমুদুর রহমান, বিনিয়োগকারী" }, text: { en: "Abdul bhai sent weight photos every month without being asked. The accounts matched to the taka.", bn: "আব্দুল ভাই না বলতেই প্রতি মাসে ওজনের ছবি পাঠিয়েছেন। হিসাব টাকায় টাকায় মিলেছে।" } },
  { farmerId: "abdul-karim", by: { en: "Farhana Ahmed, investor", bn: "ফারহানা আহমেদ, বিনিয়োগকারী" }, text: { en: "When one bull fell sick he called me the same day and told me what the vet said. That honesty is why I partnered again.", bn: "একটা ষাঁড় অসুস্থ হলে সেদিনই ফোন করে ডাক্তারের কথা জানিয়েছেন। এই সততার জন্যই আবার অংশীদার হয়েছি।" } },
];

// Sample dashboard content, in both languages, until real accounts exist.
import type { L } from "../i18n/config";

const l = (en: string, bn: string): L => ({ en, bn });

export const farmerDash = {
  project: l("Winter cow fattening, 6 bulls", "শীতকালীন গরু মোটাতাজাকরণ, ৬টি ষাঁড়"),
  month: l("Month 3 of 5", "৫ মাসের ৩য় মাস"),
  stage: 3,
  stages: [l("Bought", "কেনা"), l("Settled", "মানিয়ে নেওয়া"), l("Growing", "বড় হচ্ছে"), l("Weighing", "ওজন"), l("Sale", "বিক্রি")],
  received: 480000, spent: 192400,
  expenses: [
    { date: l("18 Dec", "১৮ ডিসে"), what: l("Straw and bran", "খড় ও ভুসি"), amount: 12600, receipt: true },
    { date: l("12 Dec", "১২ ডিসে"), what: l("Vet visit", "পশু ডাক্তার"), amount: 1500, receipt: true },
    { date: l("3 Dec", "৩ ডিসে"), what: l("40 bags of mixed feed", "দানাদার খাবার ৪০ বস্তা"), amount: 38000, receipt: true },
    { date: l("1 Dec", "১ ডিসে"), what: l("Helper's pay", "সহকারীর বেতন"), amount: 7000, receipt: false },
  ],
  tasks: [
    { date: l("5 Jan", "৫ জানু"), text: l("Weigh the bulls and post photos", "গরুর ওজন মেপে ছবি দিন") },
    { date: l("12 Jan", "১২ জানু"), text: l("Monthly vet visit", "পশু ডাক্তারের মাসিক পরিদর্শন") },
  ],
  agreementSub: l("Signed 28 September · 60/40 profit", "২৮ সেপ্টেম্বর স্বাক্ষরিত · ৬০/৪০ লাভ"),
  news: [
    { who: "Farhana A.", text: l("sent a message: “The photos look great!”", "বার্তা পাঠিয়েছেন: “ছবিগুলো খুব সুন্দর!”") },
    { who: "Bagha", text: l("2nd payment of ৳1,60,000 has been sent.", "২য় কিস্তি ৳১,৬০,০০০ পাঠানো হয়েছে।") },
  ],
};

export const investorDash = {
  invested: 240000, investedNote: l("in 2 active projects", "২টি চলমান প্রকল্পে"),
  expected: 286500, expectedNote: l("estimate, by June 2027", "আনুমানিক, জুন ২০২৭ এর মধ্যে"),
  profit: 49840, profitNote: l("from 1 completed project", "১টি শেষ হওয়া প্রকল্প থেকে"),
  attention: 1, attentionNote: l("approve 3rd payment", "৩য় কিস্তি অনুমোদন করুন"),
  partnerships: [
    { projectId: "", title: l("Winter cow fattening, 6 bulls", "শীতকালীন গরু মোটাতাজাকরণ, ৬টি ষাঁড়"), farmerId: "abdul-karim", image: "cow" as const, share: 160000, progress: 60,
      note: l("Month 3 of 5 · last update 2 days ago", "৫ মাসের ৩য় মাস · শেষ খবর ২ দিন আগে") },
    { projectId: "black-bengal-goats-kalai", title: l("Black Bengal goat rearing, 20 does", "২০টি ব্ল্যাক বেঙ্গল ছাগী পালন"), farmerId: "rokeya-begum", image: "goat" as const, share: 80000, progress: 25,
      note: l("Month 2 of 8 · 3 kids born this week", "৮ মাসের ২য় মাস · এই সপ্তাহে ৩টি বাচ্চা") },
  ],
  planned: 480000,
  spending: [
    { month: l("Oct", "অক্টো"), amount: 98500, planned: false },
    { month: l("Nov", "নভে"), amount: 51400, planned: false },
    { month: l("Dec", "ডিসে"), amount: 42500, planned: false },
    { month: l("Jan", "জানু"), amount: 150000, planned: true },
    { month: l("Feb", "ফেব্রু"), amount: 137600, planned: true },
  ],
  activity: [
    { when: l("Today", "আজ"), text: l("Abdul added straw and bran, ৳12,600, with receipt.", "আব্দুল খড় ও ভুসি যোগ করেছেন, ৳১২,৬০০, রসিদসহ।") },
    { when: l("16 Dec", "১৬ ডিসে"), text: l("Rokeya posted 5 photos: 3 kids born.", "রোকেয়া ৫টি ছবি দিয়েছেন: ৩টি বাচ্চা জন্মেছে।") },
    { when: l("12 Dec", "১২ ডিসে"), text: l("Vet visit: all 6 bulls healthy.", "পশু ডাক্তার: ৬টি ষাঁড়ই সুস্থ।") },
    { when: l("1 Dec", "১ ডিসে"), text: l("You sent the 2nd payment, ৳1,60,000.", "আপনি ২য় কিস্তি পাঠিয়েছেন, ৳১,৬০,০০০।") },
  ],
  completed: [{ title: l("Eid fattening 2026, Bogura", "ঈদের মোটাতাজাকরণ ২০২৬, বগুড়া"), putIn: 150000, sales: 474600, profit: 49840 }],
  documents: [
    l("Winter cow fattening · signed 28 Sep", "শীতকালীন গরু মোটাতাজাকরণ · ২৮ সেপ্টে স্বাক্ষরিত"),
    l("Goat rearing · signed 2 Nov", "ছাগল পালন · ২ নভে স্বাক্ষরিত"),
    l("Eid 2026 · final statement", "ঈদ ২০২৬ · চূড়ান্ত হিসাব"),
  ],
};

export const adminDash = {
  menu: [
    { label: l("Overview", "সারসংক্ষেপ") }, { label: l("Verifications", "যাচাই"), badge: 14 }, { label: l("Projects", "প্রকল্প") },
    { label: l("Partnerships", "অংশীদারিত্ব") }, { label: l("Payments", "পেমেন্ট") }, { label: l("Disputes", "অভিযোগ"), badge: 2 },
    { label: l("Agreement templates", "চুক্তির নমুনা") }, { label: l("Users", "ব্যবহারকারী") }, { label: l("Reports", "রিপোর্ট") },
  ],
  date: l("Sunday, 20 December · sample data", "রবিবার, ২০ ডিসেম্বর · নমুনা তথ্য"),
  stats: [
    { label: l("Waiting for verification", "যাচাইয়ের অপেক্ষায়"), value: l("14", "১৪"), note: l("oldest: 2 days", "সবচেয়ে পুরোনো: ২ দিন"), warn: false },
    { label: l("Active partnerships", "চলমান অংশীদারিত্ব"), value: l("37", "৩৭"), note: l("across 11 districts", "১১টি জেলায়"), warn: false },
    { label: l("Open projects", "খোলা প্রকল্প"), value: l("22", "২২"), note: l("5 new this week", "এই সপ্তাহে ৫টি নতুন"), warn: false },
    { label: l("Payments held for release", "ছাড়ের অপেক্ষায় টাকা"), value: l("৳18.6 lakh", "৳১৮.৬ লাখ"), note: l("9 waiting for proof", "৯টি প্রমাণের অপেক্ষায়"), warn: false },
    { label: l("Open disputes", "খোলা অভিযোগ"), value: l("2", "২"), note: l("1 over 5 days", "১টি ৫ দিনের বেশি"), warn: true },
  ],
  queue: [
    { name: l("Shahidul Rahman", "শহিদুল রহমান"), joined: l("joined 18 Dec", "যোগ ১৮ ডিসে"), role: "farmer" as const, area: l("Shajahanpur, Bogura", "শাজাহানপুর, বগুড়া"), checks: l("NID ✓ · Phone ✓ · Farm photo ?", "এনআইডি ✓ · ফোন ✓ · খামারের ছবি ?"), action: "review" as const },
    { name: l("Nusrat Sultana", "নুসরাত সুলতানা"), joined: l("joined 18 Dec", "যোগ ১৮ ডিসে"), role: "investor" as const, area: l("Rajshahi city", "রাজশাহী শহর"), checks: l("NID ✓ · Phone ✓", "এনআইডি ✓ · ফোন ✓"), action: "approve" as const },
    { name: l("Mosammat Kulsum", "মোসাম্মত কুলসুম"), joined: l("joined 19 Dec", "যোগ ১৯ ডিসে"), role: "farmer" as const, area: l("Sherpur, Bogura", "শেরপুর, বগুড়া"), checks: l("NID name mismatch", "এনআইডিতে নাম মেলেনি"), action: "docs" as const },
  ],
  byType: [
    { label: l("Cow farming", "গরু পালন"), value: 15 }, { label: l("Goat farming", "ছাগল পালন"), value: 8 },
    { label: l("Rice", "ধান"), value: 6 }, { label: l("Poultry", "মুরগি"), value: 4 }, { label: l("Other", "অন্যান্য"), value: 4 },
  ],
  attention: [
    { tag: l("Dispute · 6 days", "অভিযোগ · ৬ দিন"), tone: "rust" as const, text: l("Duck farm, Mohanganj: investor asks why 40 ducks are missing from the count.", "হাঁসের খামার, মোহনগঞ্জ: বিনিয়োগকারী জানতে চান গণনায় ৪০টি হাঁস কম কেন।") },
    { tag: l("No update · 15 days", "খবর নেই · ১৫ দিন"), tone: "wheat" as const, text: l("Vegetable project, Jhikargacha: farmer hasn't posted photos or expenses.", "সবজি প্রকল্প, ঝিকরগাছা: কৃষক ছবি বা খরচ দেননি।") },
    { tag: l("Payment proof waiting", "পেমেন্টের প্রমাণ বাকি"), tone: "mint" as const, text: l("Winter cow fattening, Bogura: 3rd payment, weight photos due 5 Jan.", "শীতকালীন গরু মোটাতাজাকরণ, বগুড়া: ৩য় কিস্তি, ওজনের ছবি ৫ জানুয়ারি।") },
  ],
  activity: [
    { when: "10:42", text: l("New project posted: Boro rice, 5 acres, Birganj", "নতুন প্রকল্প: বোরো ধান, ৫ একর, বীরগঞ্জ") },
    { when: "10:15", text: l("Agreement signed: goat rearing, Kalai", "চুক্তি স্বাক্ষর: ছাগল পালন, কালাই") },
    { when: "09:58", text: l("৳1,60,000 released to Abdul Karim", "আব্দুল করিমকে ৳১,৬০,০০০ ছাড় করা হয়েছে") },
    { when: "09:20", text: l("4 new farmers from Rangpur division", "রংপুর বিভাগ থেকে ৪ জন নতুন কৃষক") },
  ],
};

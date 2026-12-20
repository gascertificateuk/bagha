import type { L } from "../i18n/config";

// Sample location tree: Division > District > Upazila > Union > Village.
// The real site will load the full list of Bangladesh's 64 districts and
// 495 upazilas from the database; this sample covers the areas used in the demo.
export type Place = { id: string; name: L; children?: Place[] };

const p = (id: string, en: string, bn: string, children?: Place[]): Place => ({ id, name: { en, bn }, children });
const villages = (...pairs: [string, string][]) => pairs.map(([en, bn]) => p(en.toLowerCase().replace(/\s+/g, "-"), en, bn));

export const divisions: Place[] = [
  p("rajshahi", "Rajshahi", "রাজশাহী", [
    p("bogura", "Bogura", "বগুড়া", [
      p("shajahanpur", "Shajahanpur", "শাজাহানপুর", [
        p("amrul", "Amrul", "আমরুল", villages(["Amrul", "আমরুল"], ["Dongapara", "ডোংগাপাড়া"], ["Chandpara", "চাঁদপাড়া"])),
        p("kharna", "Kharna", "খরনা", villages(["Kharna", "খরনা"], ["Baraipara", "বারইপাড়া"])),
        p("majhira", "Majhira", "মাঝিড়া", villages(["Majhira", "মাঝিড়া"], ["Joyshidhi", "জয়সিধি"])),
      ]),
      p("sherpur", "Sherpur", "শেরপুর", [
        p("khamarkandi", "Khamarkandi", "খামারকান্দি", villages(["Khamarkandi", "খামারকান্দি"], ["Ranirhat", "রানীরহাট"])),
        p("shimabari", "Shimabari", "সীমাবাড়ি", villages(["Shimabari", "সীমাবাড়ি"], ["Bishalpur", "বিশালপুর"])),
      ]),
      p("gabtali", "Gabtali", "গাবতলী", [p("nashipur", "Nashipur", "নশিপুর", villages(["Nashipur", "নশিপুর"], ["Durgahata", "দুর্গাহাটা"]))]),
    ]),
    p("rajshahi-d", "Rajshahi", "রাজশাহী", [
      p("tanore", "Tanore", "তানোর", [
        p("kalma", "Kalma", "কলমা", villages(["Kalma", "কলমা"], ["Badhair", "বাধাইড়"])),
        p("talando", "Talando", "তালন্দ", villages(["Talando", "তালন্দ"], ["Chanduria", "চান্দুড়িয়া"])),
      ]),
      p("godagari", "Godagari", "গোদাগাড়ী", [p("rishikul", "Rishikul", "ঋষিকুল", villages(["Rishikul", "ঋষিকুল"], ["Mohonpur", "মোহনপুর"]))]),
    ]),
    p("joypurhat", "Joypurhat", "জয়পুরহাট", [p("kalai", "Kalai", "কালাই", [p("udaipur", "Udaipur", "উদয়পুর", villages(["Udaipur", "উদয়পুর"], ["Matrai", "মাত্রাই"]))])]),
    p("naogaon", "Naogaon", "নওগাঁ", [p("mohadevpur", "Mohadevpur", "মহাদেবপুর", [p("enayetpur", "Enayetpur", "এনায়েতপুর", villages(["Enayetpur", "এনায়েতপুর"]))])]),
  ]),
  p("dhaka", "Dhaka", "ঢাকা", [
    p("gazipur", "Gazipur", "গাজীপুর", [
      p("kaliakair", "Kaliakair", "কালিয়াকৈর", [p("mouchak", "Mouchak", "মৌচাক", villages(["Mouchak", "মৌচাক"], ["Fulbaria", "ফুলবাড়িয়া"]))]),
      p("sreepur", "Sreepur", "শ্রীপুর", [p("barmi", "Barmi", "বরমী", villages(["Barmi", "বরমী"], ["Telihati", "তেলিহাটি"]))]),
    ]),
    p("manikganj", "Manikganj", "মানিকগঞ্জ", [p("singair", "Singair", "সিংগাইর", [p("jamirta", "Jamirta", "জামির্তা", villages(["Jamirta", "জামির্তা"]))])]),
  ]),
  p("mymensingh", "Mymensingh", "ময়মনসিংহ", [
    p("netrokona", "Netrokona", "নেত্রকোনা", [p("mohanganj", "Mohanganj", "মোহনগঞ্জ", [p("gaglajur", "Gaglajur", "গাগলাজুর", villages(["Gaglajur", "গাগলাজুর"], ["Teligati", "তেলিগাতী"]))])]),
    p("mymensingh-d", "Mymensingh", "ময়মনসিংহ", [p("trishal", "Trishal", "ত্রিশাল", [p("dhanikhola", "Dhanikhola", "ধানীখোলা", villages(["Dhanikhola", "ধানীখোলা"]))])]),
  ]),
  p("rangpur", "Rangpur", "রংপুর", [
    p("dinajpur", "Dinajpur", "দিনাজপুর", [p("birganj", "Birganj", "বীরগঞ্জ", [p("paltapur", "Paltapur", "পাল্টাপুর", villages(["Paltapur", "পাল্টাপুর"]))])]),
    p("thakurgaon", "Thakurgaon", "ঠাকুরগাঁও", [p("ranisankail", "Ranisankail", "রানীশংকৈল", [p("nekmorod", "Nekmorod", "নেকমরদ", villages(["Nekmorod", "নেকমরদ"]))])]),
  ]),
  p("khulna", "Khulna", "খুলনা", [p("jashore", "Jashore", "যশোর", [p("jhikargacha", "Jhikargacha", "ঝিকরগাছা", [p("godkhali", "Godkhali", "গদখালী", villages(["Godkhali", "গদখালী"], ["Panisara", "পানিসারা"]))])])]),
  p("chattogram", "Chattogram", "চট্টগ্রাম", [
    p("cumilla", "Cumilla", "কুমিল্লা", [p("daudkandi", "Daudkandi", "দাউদকান্দি", [p("gouripur", "Gouripur", "গৌরীপুর", villages(["Gouripur", "গৌরীপুর"]))])]),
    p("chattogram-d", "Chattogram", "চট্টগ্রাম", [p("hathazari", "Hathazari", "হাটহাজারী", [p("fatika", "Fatika", "ফটিকা", villages(["Fatika", "ফটিকা"]))])]),
  ]),
  p("barishal", "Barishal", "বরিশাল", [p("patuakhali", "Patuakhali", "পটুয়াখালী", [p("kalapara", "Kalapara", "কলাপাড়া", [p("lalua", "Lalua", "লালুয়া", villages(["Lalua", "লালুয়া"]))])])]),
  p("sylhet", "Sylhet", "সিলেট", [p("sunamganj", "Sunamganj", "সুনামগঞ্জ", [p("tahirpur", "Tahirpur", "তাহিরপুর", [p("badaghat", "Badaghat", "বাদাঘাট", villages(["Badaghat", "বাদাঘাট"]))])])]),
];

/** Where a person or project is. Only division/district/upazila are ever shown publicly. */
export type Location = { division: string; district: string; upazila: string; union?: string };

function find(list: Place[] | undefined, id?: string) {
  return list?.find((x) => x.id === id);
}

/** "Shajahanpur, Bogura" — the public, general area. Never more precise. */
export function publicArea(loc: Location, lang: "en" | "bn") {
  const d = find(divisions, loc.division);
  const dist = find(d?.children, loc.district);
  const up = find(dist?.children, loc.upazila);
  return [up?.name[lang], dist?.name[lang]].filter(Boolean).join(lang === "bn" ? ", " : ", ");
}

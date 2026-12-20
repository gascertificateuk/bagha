// Every photo is imported here once, so Next.js can resize, compress and lazy-load it.
import hero from "@/assets/images/hero-farmer-cow.jpg";
import cow from "@/assets/images/cow-crop.jpg";
import goat from "@/assets/images/goat.jpg";
import ducks from "@/assets/images/ducks.jpg";
import rice from "@/assets/images/rice.jpg";
import potato from "@/assets/images/potato.jpg";
import mango from "@/assets/images/mango.jpg";
import harvest from "@/assets/images/harvest.jpg";
import farmerSoil from "@/assets/images/farmer-soil.jpg";
import farmerPortrait from "@/assets/images/farmer-portrait.jpg";
import abdul from "@/assets/images/farmer-avatar.jpg";
import nurul from "@/assets/images/farmer2-avatar.jpg";

export const images = { hero, cow, goat, ducks, rice, potato, mango, harvest, farmerSoil, farmerPortrait, abdul, nurul };
export type ImageKey = keyof typeof images;

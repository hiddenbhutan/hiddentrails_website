import crane from "@/assets/species/crane.jpg";
import heron from "@/assets/species/heron.jpg";
import ibisbill from "@/assets/species/ibisbill.jpg";
import monal from "@/assets/species/monal.jpg";
import raven from "@/assets/species/raven.jpg";
import redPanda from "@/assets/species/red-panda.jpg";

const file = (name: string) => `https://commons.wikimedia.org/wiki/File:${name}`;
const BY_SA_4 = { license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" };

/** Facts are from the app's species records. Photos are from Wikimedia Commons, credited on /credits. */
export const species = {
  monal: {
    name: "Himalayan monal", latin: "Lophophorus impejanus", status: "Least concern", months: "April to September",
    note: "Common through Bhutan’s high temperate and subalpine forest.",
    photo: monal, author: "Pratap Gurung", source: file("Himalayan_Monal_at_Sagarmatha_National_Park,_Nepal.jpg"), ...BY_SA_4,
  },
  crane: {
    name: "Black-necked crane", latin: "Grus nigricollis", status: "Near threatened", months: "November to March",
    note: "Winters in the Phobjikha valley, on the Gangtey Trail.",
    photo: crane, author: "Sumeetmoghe", source: file("Black_necked_crane_at_Hanle.jpg"), ...BY_SA_4,
  },
  redPanda: {
    name: "Red panda", latin: "Ailurus fulgens", status: "Endangered", months: "May",
    note: "Recorded along the Gangkar Puensum Trek.",
    photo: redPanda, author: "Sunuwargr", source: file("Red_Panda,_Gentle_Tree-Dweller_of_the_Himalayas.jpg"), ...BY_SA_4,
  },
  heron: {
    name: "White-bellied heron", latin: "Ardea insignis", status: "Critically endangered", months: "All year",
    note: "Rare, but possible along the Wang Chhu.",
    photo: heron, author: "Rohit Naniwadekar", source: file("White-Bellied_Heron_DSCN1518_06,_crop.jpg"), ...BY_SA_4,
  },
  ibisbill: {
    name: "Ibisbill", latin: "Ibidorhyncha struthersii", status: "Least concern", months: "All year",
    note: "Look on the shingle beds of the Paro Chhu.",
    photo: ibisbill, author: "Dr. Raju Kasambe", source: file("Ibisbill_Ibidorhyncha_struthersii_by_Dr_Raju_Kasambe_(4).jpg"), ...BY_SA_4,
  },
  raven: {
    name: "Raven", latin: "Corvus corax", status: "Least concern", months: "All year",
    note: "Bhutan’s national bird, from town to high pass.",
    photo: raven, author: "Juan Lacruz", source: file("Corvus_corax.jpg"),
    license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
};

export type Species = (typeof species)[keyof typeof species];

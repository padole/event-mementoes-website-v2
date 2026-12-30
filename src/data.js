// Everything a non-developer may want to change lives in this file.

export const business = {
  phoneDisplay: "07909 416097",
  phoneLink: "+447909416097",
  whatsapp: "447909416097",
  instagram: "https://www.instagram.com/eventmementoesuk/",
  instagramHandle: "@eventmementoesuk",
};

// `focus` is the part of the photo to keep in view when a phone crops it.
export const slides = [
  { src: "media/wedding-table.jpg", focus: "62% 50%", label: "Wedding in brown velvet and gold", alt: "Wedding tables in brown velvet with gold candle stands, crystal drops and a rose and lily centrepiece" },
  { src: "media/princess-plate.jpg", focus: "50% 100%", label: "Princess party in pink", alt: "Pink party table with a napkin in a gold ring, gold-rimmed plates and a white branch centrepiece" },
  { src: "media/velvet-gold.jpg", focus: "78% 0%", label: "Velvet cloth and gold stands", alt: "Brown velvet tablecloth with gold candle stands, a wine glass and fresh flowers" },
];

export const occasions = [
  { name: "Wedding", text: "Stage, backdrop, tables and lighting", src: "media/white-roses.jpg", alt: "White rose table runner with black plates and gold napkin rings" },
  { name: "Baby shower", text: "Themed backdrop, balloons and tables", src: "media/baby-blue.jpg", alt: "Babygrow-shaped menu and royal blue napkin on a gold charger" },
  { name: "Kids' party", text: "Character tables and child-size chairs", src: "media/football-party.jpg", alt: "White carved chair at a football-themed party table" },
  { name: "Birthday", text: "Sequin walls and light\u2011up numbers", src: "media/lets-celebrate.jpg", alt: "Let's Celebrate sign beside a sequin wall and dark drapes" },
];
export const moreOccasions = ["Proposal", "Corporate event", "Planning and coordination"];

export const hire = {
  Seating: ["Kids' tables", "Kids' chairs", "Adult chairs", "Chair covers and sashes"],
  Table: ["Table covers", "Charger plates", "Napkins", "Napkin rings", "Glasses", "Centrepieces", "Flowers and vases"],
  Room: ["Backdrop", "Fabric drapes", "Uplighting", "Light-up numbers", "Walkway runner", "Bouncy castle"],
};

// The £300 price was advertised for November to December 2026. After `ends`,
// the site keeps the package but asks people to message for the price.
export const offer = {
  ends: "2026-12-31",
  price: "£300",
  includes: ["20 chairs", "Table setting for 20", "Designed backdrop", "Centrepieces", "Floral arrangements", "Walkway runner", "Uplighting and LED effects"],
  optional: "Chair covers, sashes and light-up numbers are optional.",
};
export const offerIsLive = (now = new Date()) => now <= new Date(`${offer.ends}T23:59:59`);

export const whatsappLink = (text) => `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`;

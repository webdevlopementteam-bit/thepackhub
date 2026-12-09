export const companyAddress =
  "H-4, DSIIDC Industrial Area, Sector 5, Bawana, Delhi, 110039";

export const companyPhone = "+919205358010";

const mapQuery = encodeURIComponent(`The Pack Hub, ${companyAddress}`);

export const companyMapUrl =
  `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

export const companyMapEmbedUrl =
  `https://maps.google.com/maps?q=${mapQuery}&output=embed`;

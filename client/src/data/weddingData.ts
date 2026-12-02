const groomAvatar = "/groom-portrait.png";
const brideAvatar = "/bride-portrait.png";
const coupleImg = "/couple-portrait.png";
const coupleBg = "/meet-the-couple.png";
const coupleVideo = "";
const weddingCardImg = "/nikkah-invitation.svg";
const receptionCardImg = "/wedding-invitation.svg";

export const weddingData = {
  groom: {
    name: "Hasanuzamaan",
    fullName: "Hasanuzamaan",
    role: "The Groom",
    address: "Nellikunnummal (H), Kottarakoth, Thamarassery, Kozhikode, Kerala.",
    location: "Thamarassery, Kozhikode, Kerala",
    profession: "",
    family:{
      father: "Mr. Abdul Nazar",
      mother: "Mrs. Shanitha Nazar",
      brothers: "Hashi Rahman & Muhammed Hisan",
    },
    jobTitle: "",
    company: "",
    photoUrl: groomAvatar,
    quote: "",
    social: {
      linkedin: null,
      instagram: null,
    },
  },
  bride: {
    name: "Shabanu Yasmin",
    fullName: "Shabanu Yasmin",
    role: "The Bride",
    address: "Malapparambil (H), Tirur, Kerala.",
    location: "Tirur, Kerala",
    profession: "",
    jobTitle: "",
    company: "",
    family:{
      father: "Mr. Mohammed Shafi",
      mother: "Mrs. Sameera",
      sister: "Shahana",
    },
    photoUrl: brideAvatar,
    quote: "",
    social: {
      linkedin: null,
      instagram: null,
    },
  },
  wedding: {
    date: new Date("2026-12-20T11:00:00+05:30"),
    dateString: "20 & 21 December 2026",
    dateShort: "20 & 21.12.2026",
    location: "Tirur & Thamarassery, Kerala",
    ceremony: {
      title: "Hasanuzamaan & Shabanu Yasmin - Nikkah Ceremony",
      start: "2026-12-20T11:00:00+05:30",
      place: "Amaanath Convention Centre",
      date: "Sunday, 20 December 2026",
      time: "11:00 AM IST",
      location: "Amaanath Convention Centre, Tirur, Kerala",
      geolocation: "Tirur, Kerala",
      googleMapUrl: "https://www.google.com/maps/search/?api=1&query=Amaanath+Convention+Centre+Tirur+Kerala",
      description: "Together with our families, we warmly invite you to our Nikkah ceremony. Join us with your love and duas as we begin our life together.",
      invitationCardUrl: weddingCardImg,
    },
    reception: {
      title: "Hasanuzamaan & Shabanu Yasmin - Wedding",
      start: "2026-12-21T11:00:00+05:30",
      place: "N.K House",
      date: "Monday, 21 December 2026",
      time: "11:00 AM IST",
      location: "N.K House, Kottarakoth, Thamarassery, Kozhikode, Kerala",
      geolocation: "Kottarakoth, Thamarassery, Kozhikode, Kerala",
      googleMapUrl: "https://www.google.com/maps/search/?api=1&query=N.K+House+Kottarakoth+Thamarassery+Kozhikode+Kerala",
      description: "Please join our families to celebrate our wedding. We look forward to sharing this special day with you and receiving your blessings.",
      invitationCardUrl: receptionCardImg,
    },
  },
  couple: {
    photoUrl: coupleImg,
    photoWithoutBg: coupleBg,
    videoUrl: coupleVideo,
  },
  people: [
    {
      name: "Father of Groom",
      profileUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e",
      relationship: "Father",
      side: "groom",
      instagramUrl: null,
    },
    {
      name: "Mother of Groom",
      profileUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
      relationship: "Mother",
      side: "groom",
      instagramUrl: null,
    },
    {
      name: "Father of Bride",
      profileUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
      relationship: "Father",
      side: "bride",
      instagramUrl: null,
    },
    {
      name: "Mother of Bride",
      profileUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80",
      relationship: "Mother",
      side: "bride",
      instagramUrl: null,
    },
    {
      name: "Best Man",
      profileUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
      relationship: "Best Friend",
      side: "groom",
      instagramUrl: null,
    },
    {
      name: "Maid of Honor",
      profileUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
      relationship: "Best Friend",
      side: "bride",
      instagramUrl: null,
    },
  ],
  gallery: [
    {
      url: "https://images.unsplash.com/photo-1519741497674-611481863552",
      alt: "Wedding moment 1",
    },
    {
      url: "https://images.unsplash.com/photo-1591604466107-ec97de577aff",
      alt: "Wedding moment 2",
    },
    {
      url: "https://images.unsplash.com/photo-1606800052052-a08af7148866",
      alt: "Wedding moment 3",
    },
    {
      url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a",
      alt: "Wedding moment 4",
    },
    {
      url: "https://images.unsplash.com/photo-1519225421980-715cb0215aed",
      alt: "Wedding moment 5",
    },
    {
      url: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6",
      alt: "Wedding moment 6",
    },
    {
      url: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e",
      alt: "Wedding moment 7",
    },
    {
      url: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486",
      alt: "Wedding moment 8",
    },
  ],
};

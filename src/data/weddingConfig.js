export const weddingConfig = {
  couple: {
    bride: "Bhavana",
    groom: "Darshan",
    tagline: "Together with their families",
    hashtag: "#BhavanaWedsDarshan",
  },
  // ISO date format with IST (+05:30) so the countdown is accurate worldwide
  muhurthamIso: "2027-02-14T09:30:00+05:30",
  displayDate: "February 14, 2027",
  city: "Mysuru, Karnataka",
  events: [
    {
      id: "reception",
      title: "Wedding Reception",
      date: "Saturday, Feb 13, 2027",
      time: "7:00 PM onwards",
      startIso: "20270213T190000",
      endIso: "20270213T220000",
      venue: "Grand Convention Hall, Mysuru",
      dressCode: "Traditional / Festive",
      mapUrl: "https://maps.google.com/?q=Mysuru",
    },
    {
      id: "muhurtham",
      title: "Muhurtham",
      date: "Sunday, Feb 14, 2027",
      time: "9:30 AM – 10:15 AM",
      startIso: "20270214T093000",
      endIso: "20270214T113000",
      venue: "Grand Convention Hall, Mysuru",
      dressCode: "South Indian Traditional",
      mapUrl: "https://maps.google.com/?q=Mysuru",
    },
  ],
  rsvpWhatsappNumber: "919999999999", // Country code + 10-digit number (no + or spaces)
};
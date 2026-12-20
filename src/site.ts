// Everything to change before showing this demo to a gym.
export const PLACE = {
  name: "FitAkhada",
  tagline: "Gym and fitness centre in Bokaro Steel City",
  // 10-digit mobile without +91. Empty: WhatsApp asks which contact, Call is hidden.
  // The developer's own number while this is a demo. A real business puts its number here.
  phone: "9852104967",
  address: "Sector 4, Bokaro Steel City, Jharkhand 827004",
  mapQuery: "Sector 4, Bokaro Steel City",
  hoursText: "Monday to Saturday, 5 am to 10 pm",
  // Sample fees in rupees. The first plan must be the one month plan.
  plans: [
    { id: "m1", name: "1 month", months: 1, price: 1200 },
    { id: "m3", name: "3 months", months: 3, price: 3000 },
    { id: "m6", name: "6 months", months: 6, price: 5400 },
    { id: "m12", name: "12 months", months: 12, price: 9000 },
  ],
  trainerPerMonth: 1500,
  programs: [
    { name: "Strength", text: "Free weights and machines with a plan that grows each week." },
    { name: "Weight loss", text: "Cardio and circuit training with a simple food guide." },
    { name: "Women's batch", text: "A separate afternoon slot with a woman trainer." },
    { name: "Yoga", text: "Stretching, breathing and balance, three days a week." },
  ],
  batches: [
    { name: "Early morning", time: "5:00 am to 8:00 am" },
    { name: "Morning", time: "8:00 am to 11:00 am" },
    { name: "Women only", time: "12:00 pm to 3:00 pm" },
    { name: "Evening", time: "4:00 pm to 10:00 pm" },
  ],
};

export const DEVELOPER = { name: "Aman Raj", phone: "9852104967" };

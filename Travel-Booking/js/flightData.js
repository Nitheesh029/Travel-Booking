// Mock flight data
const flightResults = [
  {
    id: 1,
    airline: {
      name: "American Airlines",
      logo: "https://images.pexels.com/photos/723240/pexels-photo-723240.jpeg?auto=compress&cs=tinysrgb&w=50&h=50",
    },
    flightNumber: "AA 1825",
    departure: {
      time: "08:30",
      airport: "JFK",
    },
    arrival: {
      time: "11:45",
      airport: "LAX",
    },
    duration: "5h 15m",
    durationMinutes: 315,
    stops: 0,
    price: 299,
    rating: 4.2,
    aircraft: "Boeing 737-800",
  },
  {
    id: 2,
    airline: {
      name: "Delta Airlines",
      logo: "https://images.pexels.com/photos/723240/pexels-photo-723240.jpeg?auto=compress&cs=tinysrgb&w=50&h=50",
    },
    flightNumber: "DL 2156",
    departure: {
      time: "14:20",
      airport: "JFK",
    },
    arrival: {
      time: "17:55",
      airport: "LAX",
    },
    duration: "5h 35m",
    durationMinutes: 335,
    stops: 0,
    price: 349,
    rating: 4.5,
    aircraft: "Airbus A321",
  },
  {
    id: 3,
    airline: {
      name: "United Airlines",
      logo: "https://images.pexels.com/photos/723240/pexels-photo-723240.jpeg?auto=compress&cs=tinysrgb&w=50&h=50",
    },
    flightNumber: "UA 447",
    departure: {
      time: "06:15",
      airport: "JFK",
    },
    arrival: {
      time: "12:30",
      airport: "LAX",
    },
    duration: "6h 15m",
    durationMinutes: 375,
    stops: 1,
    price: 249,
    rating: 4.0,
    aircraft: "Boeing 757-200",
  },
  {
    id: 4,
    airline: {
      name: "JetBlue Airways",
      logo: "https://images.pexels.com/photos/723240/pexels-photo-723240.jpeg?auto=compress&cs=tinysrgb&w=50&h=50",
    },
    flightNumber: "B6 515",
    departure: {
      time: "18:45",
      airport: "JFK",
    },
    arrival: {
      time: "22:10",
      airport: "LAX",
    },
    duration: "5h 25m",
    durationMinutes: 325,
    stops: 0,
    price: 319,
    rating: 4.3,
    aircraft: "Airbus A320",
  },
  {
    id: 5,
    airline: {
      name: "Southwest Airlines",
      logo: "https://images.pexels.com/photos/723240/pexels-photo-723240.jpeg?auto=compress&cs=tinysrgb&w=50&h=50",
    },
    flightNumber: "WN 1247",
    departure: {
      time: "12:10",
      airport: "JFK",
    },
    arrival: {
      time: "18:45",
      airport: "LAX",
    },
    duration: "6h 35m",
    durationMinutes: 395,
    stops: 1,
    price: 199,
    rating: 3.8,
    aircraft: "Boeing 737-700",
  },
  {
    id: 6,
    airline: {
      name: "Alaska Airlines",
      logo: "https://images.pexels.com/photos/723240/pexels-photo-723240.jpeg?auto=compress&cs=tinysrgb&w=50&h=50",
    },
    flightNumber: "AS 1182",
    departure: {
      time: "09:40",
      airport: "JFK",
    },
    arrival: {
      time: "13:25",
      airport: "LAX",
    },
    duration: "5h 45m",
    durationMinutes: 345,
    stops: 0,
    price: 379,
    rating: 4.4,
    aircraft: "Boeing 737 MAX 9",
  },
];

// Airport codes mapping for display
const airportCodes = {
  JFK: "John F. Kennedy International Airport",
  LAX: "Los Angeles International Airport",
  ORD: "Chicago O'Hare International Airport",
  MIA: "Miami International Airport",
  DFW: "Dallas/Fort Worth International Airport",
};

// Function to get airport name from code
function getAirportName(code) {
  return airportCodes[code] || code;
}

// Function to format date for display
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// Function to generate booking reference
function generateBookingReference() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "";
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

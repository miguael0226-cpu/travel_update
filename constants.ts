
import { Itinerary } from './types';

export const INITIAL_TOKYO_ITINERARY: Itinerary = {
  destination: "Tokyo, Japan",
  budget: "Moderate",
  interests: ["Food", "Culture", "History"],
  days: [
    {
      day: 1,
      date: "2024-05-15",
      activities: [
        {
          id: "t1-1",
          time: "09:00 AM",
          location: "Senso-ji Temple",
          description: "Visit Tokyo's oldest temple in the heart of Asakusa. Walk through the Kaminarimon Gate.",
          lat: 35.7147,
          lng: 139.7966,
          tips: "Try the freshly made Senbei (rice crackers) at Nakamise street.",
          transportToNext: {
            type: "Metro",
            duration: "15 mins",
            details: "Take the Ginza Line from Asakusa to Ueno."
          }
        },
        {
          id: "t1-2",
          time: "11:30 AM",
          location: "Ueno Park & Museums",
          description: "Explore the vast park, visit the Tokyo National Museum or just enjoy the greenery.",
          lat: 35.7141,
          lng: 139.7733,
          tips: "The park is massive, wear comfortable walking shoes!",
          transportToNext: {
            type: "Walking",
            duration: "10 mins",
            details: "Short walk to Ameyoko Market."
          }
        },
        {
          id: "t1-3",
          time: "02:00 PM",
          location: "Ameyoko Market",
          description: "A bustling street market under the railway tracks. Great for street food and shopping.",
          lat: 35.7088,
          lng: 139.7745,
          tips: "Great place for lunch, try the seafood bowls (Kaisen-don)."
        }
      ]
    },
    {
      day: 2,
      date: "2024-05-16",
      activities: [
        {
          id: "t2-1",
          time: "10:00 AM",
          location: "Meiji Jingu Shrine",
          description: "A peaceful forest in the middle of the city dedicated to Emperor Meiji.",
          lat: 35.6764,
          lng: 139.6993,
          tips: "It's a long walk from the gate to the shrine, stay hydrated.",
          transportToNext: {
            type: "Walking",
            duration: "5 mins",
            details: "Walk directly to Harajuku's Takeshita Street."
          }
        },
        {
          id: "t2-2",
          time: "12:30 PM",
          location: "Takeshita Street & Harajuku",
          description: "Center of Japan's teenage street fashion and quirky boutiques.",
          lat: 35.6716,
          lng: 139.7042,
          tips: "Don't miss the famous Harajuku crepes!",
          transportToNext: {
            type: "Metro",
            duration: "10 mins",
            details: "Take the Yamanote Line to Shibuya."
          }
        },
        {
          id: "t2-3",
          time: "03:30 PM",
          location: "Shibuya Crossing",
          description: "The world's busiest pedestrian crossing. See the Hachiko statue.",
          lat: 35.6595,
          lng: 139.7005,
          tips: "Go to the Starbucks overlooking the crossing for the best video view."
        }
      ]
    },
    {
        day: 3,
        date: "2024-05-17",
        activities: [
          {
            id: "t3-1",
            time: "08:00 AM",
            location: "Tsukiji Outer Market",
            description: "Legendary seafood market with incredible sushi breakfast options.",
            lat: 35.6655,
            lng: 139.7707,
            tips: "Arrive early as many shops close by early afternoon.",
            transportToNext: {
                type: "Metro",
                duration: "20 mins",
                details: "Take the Oedo Line to Akihabara."
            }
          },
          {
            id: "t3-2",
            time: "11:00 AM",
            location: "Akihabara Electric Town",
            description: "The mecca for anime, manga, and electronics.",
            lat: 35.6984,
            lng: 139.7731,
            tips: "Visit the massive Yodobashi Camera for any electronic needs."
          }
        ]
    }
  ]
};

export const INTEREST_TAGS = ["Food", "Nature", "Shopping", "History", "Relaxation", "Adventure", "Nightlife", "Art"];

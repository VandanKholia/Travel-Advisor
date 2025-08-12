//apikey = AIzaSyA07wnqNIlDgWK7jKlEQS4g6PDrpHqvNsU
import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = import.meta.env.VITE_GOOGLE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({
  model: "gemini-1.5-flash",
});

const generationConfig = {
  temperature: 1,
  topP: 0.95,
  topK: 40,
  maxOutputTokens: 8192,
  responseMimeType: "application/json",
};


 export const chatSession = model.startChat({
    generationConfig,
    history: [
      {
        role: "user",
        parts: [
          {text: "Generate Travel Plan for Location: Las Vegas, for 3 Days for Couple with a Cheap budget. Give me a Hotels options list with HotelName, Hotel address, Price, hotel image url, geo coordinates, rating, descriptions and suggest itinerary with placeName, Place Details, Place Image Url, Geo Coordinates, ticket Pricing, rating, Time travel each of the location for 3 days with each day plan with best time to visit in JSON format."},
        ],
      },
      {
        role: "model",
        parts: [
          {text: "```json\n{\n  \"hotelOptions\": [\n    {\n      \"hotelName\": \"The D Las Vegas\",\n      \"hotelAddress\": \"301 Fremont Street, Las Vegas, NV 89101\",\n      \"price\": \"$50-$80 per night\",\n      \"hotelImageUrl\": \"https://www.theD.com/images/hero-images/hero-image-the-d.jpg\",\n      \"geoCoordinates\": \"36.1699° N, 115.1422° W\",\n      \"rating\": \"3.5 stars\",\n      \"description\": \"A budget-friendly casino hotel located in the heart of Fremont Street Experience. Offers a variety of restaurants, bars, and entertainment options.\"\n    },\n    {\n      \"hotelName\": \"Golden Nugget Las Vegas\",\n      \"hotelAddress\": \"129 E Fremont St, Las Vegas, NV 89101\",\n      \"price\": \"$70-$120 per night\",\n      \"hotelImageUrl\": \"https://www.goldennugget.com/las-vegas/images/hero-images/goldennugget-las-vegas.jpg\",\n      \"geoCoordinates\": \"36.1695° N, 115.1415° W\",\n      \"rating\": \"4 stars\",\n      \"description\": \"A historic casino hotel with a vibrant atmosphere. Features a shark tank, a variety of restaurants, and a luxurious spa.\"\n    },\n    {\n      \"hotelName\": \"Circus Circus Hotel & Casino\",\n      \"hotelAddress\": \"2880 S Las Vegas Blvd, Las Vegas, NV 89109\",\n      \"price\": \"$40-$60 per night\",\n      \"hotelImageUrl\": \"https://www.circuscircus.com/images/hero-images/hero-image-circus-circus.jpg\",\n      \"geoCoordinates\": \"36.1031° N, 115.1718° W\",\n      \"rating\": \"3 stars\",\n      \"description\": \"A family-friendly hotel with a circus theme. Offers a variety of attractions, including a midway with carnival games and rides.\"\n    }\n  ],\n  \"itinerary\": {\n    \"day1\": {\n      \"plan\": [\n        {\n          \"placeName\": \"Fremont Street Experience\",\n          \"placeDetails\": \"A pedestrian mall with a vibrant atmosphere. Enjoy live music, street performers, and the world-famous Fremont Street Experience canopy.\",\n          \"placeImageUrl\": \"https://www.vegasexperience.com/sites/default/files/styles/large_gallery_image/public/2017-03/Fremont_Street_Experience_Night_Time_Las_Vegas_Nevada_USA.jpg\",\n          \"geoCoordinates\": \"36.1699° N, 115.1422° W\",\n          \"ticketPricing\": \"Free\",\n          \"rating\": \"4.5 stars\",\n          \"timeToVisit\": \"Evening\"\n        },\n        {\n          \"placeName\": \"The Mob Museum\",\n          \"placeDetails\": \"Learn about the history of organized crime in Las Vegas and the United States.\",\n          \"placeImageUrl\": \"https://www.themobmuseum.org/sites/default/files/styles/hero_banner/public/2022-08/MOB-Exterior-2.jpg\",\n          \"geoCoordinates\": \"36.1687° N, 115.1424° W\",\n          \"ticketPricing\": \"$29.95\",\n          \"rating\": \"4.5 stars\",\n          \"timeToVisit\": \"Afternoon\"\n        }\n      ]\n    },\n    \"day2\": {\n      \"plan\": [\n        {\n          \"placeName\": \"Hoover Dam\",\n          \"placeDetails\": \"A massive hydroelectric dam located on the Colorado River, offering breathtaking views and a glimpse into engineering history.\",\n          \"placeImageUrl\": \"https://www.nps.gov/hdam/learn/nature/images/hoover-dam-wide-shot.jpg\",\n          \"geoCoordinates\": \"36.0004° N, 114.9683° W\",\n          \"ticketPricing\": \"$30\",\n          \"rating\": \"4.5 stars\",\n          \"timeToVisit\": \"Morning\"\n        },\n        {\n          \"placeName\": \"Red Rock Canyon National Conservation Area\",\n          \"placeDetails\": \"A scenic area with towering red sandstone cliffs, hiking trails, and stunning views.\",\n          \"placeImageUrl\": \"https://www.nps.gov/redr/learn/nature/images/red-rock-canyon-sunset.jpg\",\n          \"geoCoordinates\": \"36.1224° N, 115.2480° W\",\n          \"ticketPricing\": \"$15 per vehicle\",\n          \"rating\": \"4.5 stars\",\n          \"timeToVisit\": \"Afternoon\"\n        }\n      ]\n    },\n    \"day3\": {\n      \"plan\": [\n        {\n          \"placeName\": \"Bellagio Conservatory & Botanical Garden\",\n          \"placeDetails\": \"A stunning indoor garden featuring elaborate floral displays and seasonal themes.\",\n          \"placeImageUrl\": \"https://www.bellagio.com/content/dam/mgmresorts/bellagio/images/featured-content/conservatory-and-botanical-garden/conservatory-and-botanical-garden-hero.jpg\",\n          \"geoCoordinates\": \"36.1123° N, 115.1729° W\",\n          \"ticketPricing\": \"Free\",\n          \"rating\": \"4.5 stars\",\n          \"timeToVisit\": \"Morning\"\n        },\n        {\n          \"placeName\": \"High Roller Observation Wheel\",\n          \"placeDetails\": \"A giant observation wheel offering panoramic views of the Las Vegas Strip.\",\n          \"placeImageUrl\": \"https://www.caesars.com/content/dam/caesars/lynx/high-roller/high-roller-observation-wheel-hero.jpg\",\n          \"geoCoordinates\": \"36.1139° N, 115.1721° W\",\n          \"ticketPricing\": \"$35\",\n          \"rating\": \"4 stars\",\n          \"timeToVisit\": \"Afternoon\"\n        }\n      ]\n    }\n  }\n}\n```\n\n**Please note:**\n\n* Prices for hotels and attractions are approximate and may vary depending on the time of year and availability.\n* This itinerary is just a suggestion and can be adjusted based on your interests and preferences. \n* Transportation costs are not included in the budget. You can use public transportation (the Las Vegas Monorail), taxis, ride-sharing services, or rent a car to get around.\n* Be sure to check for any special offers or discounts available at the hotels and attractions you plan to visit. \n"},
        ],
      },
    ],
  });

 
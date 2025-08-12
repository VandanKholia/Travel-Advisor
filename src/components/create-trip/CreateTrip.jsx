import React, { useState } from "react";
import { motion } from "framer-motion";
import { chatSession } from "../GeminiAI";
import { doc, setDoc } from "firebase/firestore"; 
import { db, auth, provider, signInWithPopup, signOut } from "../../database/firebaseConfig";
import { Modal, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function CreateTrip() {
  const AI_PROMPT =
    "Generate Travel Plan for Location: {location}, for {days} Days for {travelers} people with a {budget} budget. Give me a Hotels options list with HotelName, Hotel address, Price, hotel image url, geo coordinates, rating, descriptions and suggest itinerary with placeName, Place Details, Place Image Url, Geo Coordinates, ticket Pricing, rating, Time travel each of the location for {days} days with each day plan with best time to visit in JSON format.";

  const [tripData, setTripData] = useState({
    place: "",
    days: "",
    travelers: "",
    budget: "",
  });
  const [user, setUser] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value } = e.target;
    setTripData((preData) => ({
      ...preData,
      [name]: value,
    }));
  };

  const handleBudget = (budget) => {
    setTripData((preData) => ({
      ...preData,
      budget: budget,
    }));
  };

  const handleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      setUser(result.user); // Save user details
      console.log("User Info:", result.user);
      localStorage.setItem('user',JSON.stringify(result.user));
      setShowModal(false);
      fetchTripData();
    } catch (error) {
      console.error("Login Failed:", error);
    }
  };

  // const handleLogout = async () => {
  //   await signOut(auth);
  //   setUser(null);
  //   console.log("User logged out");
  // };

  const fetchTripData = async () => {
    const user = localStorage.getItem('user');

    if (!user) {
      setShowModal(true); 
      return;
    }
    
    const FINAL_PROMPT = AI_PROMPT.replace("{location}", tripData.place)
      .replace("{days}", tripData.days)
      .replace("{budget}", tripData.budget)
      .replace("{travelers}", tripData.travelers)
      .replace("{days}", tripData.days);

    console.log(tripData);
    const result = await chatSession.sendMessage(FINAL_PROMPT);
    console.log(result.response.text());
    SaveTrip(result.response.text());
  };

  const SaveTrip=async(data)=>{
    const user = JSON.parse(localStorage.getItem('user'));
    const id = Date.now().toString()
     await setDoc(doc(db, "AITrips", id), {
        userChoice:tripData,
        tripData:JSON.parse(data),
        userEmail:user?.email,
        id:id
      
  });
  navigate('/viewTrip/'+id);
 }

  return (
    <div className="container d-flex flex-column align-items-center vh-100">
      <motion.h1
        className="text-primary fw-bold my-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Tell Us Your Travel Preferences 🌍
      </motion.h1>

      <div className="container my-4 w-75">
        <h3>Where are you going?</h3>
        <input
          type="text"
          className="form-control shadow-sm"
          placeholder="Enter a destination"
          value={tripData.place}
          name="place"
          onChange={handleChange}
        />

        <h3 className="mt-4">How many days?</h3>
        <input
          type="number"
          className="form-control shadow-sm"
          placeholder="Eg. 3"
          value={tripData.days}
          name="days"
          onChange={handleChange}
        />

        <h3 className="mt-4">Number of travelers?</h3>
        <input
          type="number"
          className="form-control shadow-sm"
          placeholder="Eg. 5"
          value={tripData.travelers}
          name="travelers"
          onChange={handleChange}
        />
      </div>

      <div className="container w-75 my-4">
        <h3>Select Your Budget 💰</h3>
        <div className="row justify-content-center">
          {["Cheap", "Moderate", "Luxury"].map((budget) => (
            <div key={budget} className="col-md-4">
              <motion.div
                className={`card shadow-sm p-3 mb-3 text-center ${
                  tripData.budget === budget ? "border-primary border-3" : ""
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleBudget(budget)}
                style={{ cursor: "pointer" }}
              >
                <h5 className="fw-bold">{budget}</h5>
                <p className="text-muted">
                  {budget === "Cheap"
                    ? "Pocket-friendly options"
                    : budget === "Moderate"
                    ? "Balanced expenses"
                    : "Luxury experience"}
                </p>
              </motion.div>
            </div>
          ))}
        </div>

        <motion.button
          className="btn btn-primary btn-lg mt-3 px-4 py-2 shadow"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={fetchTripData}
        >
          Generate Trip ✈️
        </motion.button>
      </div>
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Sign In Required</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Please sign in with Google to generate your trip.</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Close
          </Button>
          <Button variant="primary" onClick={handleLogin}>
            Sign in with Google
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default CreateTrip;


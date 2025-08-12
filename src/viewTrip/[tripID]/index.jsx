import React, { useEffect, useState } from 'react';
import { db } from '../../database/firebaseConfig';
import { doc, getDoc } from 'firebase/firestore';
import { Toast } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import TripInfoSec from './tripInfoSec';

function ViewTrip() {
  const { tripID } = useParams();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true); // Add a loading state

  useEffect(() => {
    if (tripID) {
      getTripData();
    }
  }, [tripID]);

  const getTripData = async () => {
    setLoading(true);
    try {
      const tripRef = doc(db, 'AITrips', tripID);
      const docSnap = await getDoc(tripRef);

      if (docSnap.exists()) {
        console.log("Document:", docSnap.data());
        setTrip(docSnap.data());
      } else {
        console.log("No document");
        Toast('No trips found');
        setTrip(null); // Ensure trip is set to null if no data is found
      }
    } catch (error) {
      console.error("Error fetching trip data:", error);
      Toast('Error fetching trip');
    }
    setLoading(false);
  };

  return (
    <div className='p-15'>
      {loading ? <p>Loading trip details...</p> : <TripInfoSec trip={trip} />}
    </div>
  );
}

export default ViewTrip;

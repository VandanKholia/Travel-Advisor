import React from 'react';

export default function TripInfoSec({ trip }) {
  if (!trip) {
    return <p className="text-center text-muted">No trip details available.</p>;
  }

  return (
    <div className="container-fluid px-0">
      <div className="card border-0 shadow-sm">
        {/* Image Section */}
        <div className="position-relative">
          <img
            src="https://www.wiredforadventure.com/wp-content/uploads/2019/08/hendrik-cornelissen-qrcOR33ErA-unsplash-scaled.jpg"
            className="card-img-top img-fluid w-100 object-cover"
            alt="Trip Destination"
            style={{ 
              height: '350px', 
              objectFit: 'cover' 
            }}
          />
        </div>

        {/* Details Banner */}
        <div className="bg-white shadow-sm p-3">
          <div className="">
            <h2 className="fw-bold mb-0">
              {trip.userChoice?.place || "North Carolina, USA"}
            </h2>
            
            <div className="d-flex gap-2">
              {/* Trip Duration */}
              <div className="d-flex align-items-center rounded-pill px-2 py-1">
                <span className="text-muted small">
                  {trip.userChoice?.days || "2 Day"} days
                </span>
              </div>

              {/* Budget */}
              <div className="d-flex align-items-center bg-light rounded-pill px-2 py-1">
                <i className="bi bi-wallet2 me-2 text-success"></i>
                <span className="text-muted small">
                  {trip.userChoice?.budget || "Moderate Budget"}
                </span>
              </div>

              {/* Number of Travelers */}
              <div className="d-flex align-items-center bg-light rounded-pill px-2 py-1">
                <i className="bi bi-people me-2 text-secondary"></i>
                <span className="text-muted small">
                  {trip.userChoice?.travelers || "2 People"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
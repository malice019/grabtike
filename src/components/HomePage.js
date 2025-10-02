// src/components/HomePage.js
import React, { useState } from 'react';

function HomePage() {
  const [bookingData, setBookingData] = useState({
    pickup: '',
    destination: ''
  });
  const [estimatedFare, setEstimatedFare] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [tricycleBooked, setTricycleBooked] = useState(false);

  const handleChange = (e) => {
    const newData = {
      ...bookingData,
      [e.target.name]: e.target.value
    };
    setBookingData(newData);
    
    if (newData.pickup && newData.destination) {
      const baseFare = 40;
      const distanceFare = Math.round((newData.pickup.length + newData.destination.length) * 1.5);
      setEstimatedFare(baseFare + distanceFare);
    } else {
      setEstimatedFare(null);
    }
  };

  const useCurrentLocation = () => {
    setBookingData({
      ...bookingData,
      pickup: 'Current Location'
    });
    alert('📍 Using your current location');
  };

  const handleBookRide = (e) => {
    e.preventDefault();
    if (!estimatedFare) {
      alert('Please enter both pickup and destination locations');
      return;
    }
    
    setIsSearching(true);
    
    // Simulate finding a tricycle
    setTimeout(() => {
      setIsSearching(false);
      setTricycleBooked(true);
      alert(`🛺 Tricycle booked! Fare: ₱${estimatedFare}\nDriver: Juan Dela Cruz\nETA: 3 minutes`);
    }, 3000);
  };

  return (
    <div className="home-page">
      {/* Header */}
      <div className="header">
        <h1>GrabTrike PH</h1>
      </div>

      {/* Vehicle Type Badge */}
      <div className="vehicle-badge">
        <div className="tricycle-badge">
          <span className="badge-icon">🛺</span>
          <span className="badge-text">Tricycle</span>
        </div>
      </div>

      {/* Booking Form */}
      <div className="booking-form">
        <form onSubmit={handleBookRide}>
          {/* Pickup Location */}
          <div className="location-input">
            <div className="icon pickup-icon"></div>
            <input
              type="text"
              name="pickup"
              value={bookingData.pickup}
              onChange={handleChange}
              placeholder="Enter pickup location"
              required
            />
            <button 
              type="button" 
              className="current-location-btn"
              onClick={useCurrentLocation}
            >
              📍
            </button>
          </div>

          {/* Destination Location */}
          <div className="location-input">
            <div className="icon destination-icon"></div>
            <input
              type="text"
              name="destination"
              value={bookingData.destination}
              onChange={handleChange}
              placeholder="Where to?"
              required
            />
          </div>

          {/* Fare Estimate */}
          {estimatedFare && (
            <div className="fare-estimate">
              <div className="fare-label">Estimated Fare</div>
              <div className="fare-amount">₱{estimatedFare}</div>
            </div>
          )}

          <button 
            type="submit" 
            className="book-button"
            disabled={isSearching}
          >
            {isSearching ? 'Finding Tricycle...' : 
             estimatedFare ? `Book Tricycle - ₱${estimatedFare}` : 'Enter locations to book'}
          </button>
        </form>
      </div>

      {/* Map Area - Simple Version */}
      <div className="map-container">
        <div className="map-placeholder">
          {isSearching ? (
            <div className="searching-state">
              <div className="loading-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <p>Finding nearby tricycles...</p>
              <div className="tricycle-animation">
                <div className="tricycle">🛺</div>
                <div className="tricycle">🛺</div>
                <div className="tricycle">🛺</div>
              </div>
            </div>
          ) : tricycleBooked ? (
            <div className="booked-state">
              <div className="success-icon">✅</div>
              <p>Tricycle Booked!</p>
              <p className="driver-info">Driver: Juan Dela Cruz</p>
              <p className="eta">ETA: 3 minutes</p>
            </div>
          ) : (
            <div className="ready-state">
              <p>🗺️ Interactive Map</p>
              <p className="map-subtext">Enter locations to book a tricycle</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default HomePage;
// src/App.js
import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  // Authentication state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Booking state
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [estimatedFare, setEstimatedFare] = useState(null);
  const [rideStatus, setRideStatus] = useState('ready');
  const [driverInfo, setDriverInfo] = useState(null);
  const [eta, setEta] = useState(null);

  // Sample driver data
  const sampleDrivers = [
    { id: 1, name: 'Juan Dela Cruz', rating: 4.8, plate: 'ABC 123', vehicle: '🛺' },
    { id: 2, name: 'Maria Santos', rating: 4.9, plate: 'XYZ 789', vehicle: '🛺' }
  ];

  // Login handler
  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      setIsLoggedIn(true);
    } else {
      alert('Please enter email and password');
    }
  };

  // Calculate fare when locations change
  const calculateFare = (newPickup, newDestination) => {
    if (newPickup && newDestination) {
      const baseFare = 40;
      const distanceFare = Math.round((newPickup.length + newDestination.length) * 1.5);
      setEstimatedFare(baseFare + distanceFare);
    } else {
      setEstimatedFare(null);
    }
  };

  // Use current location
  const useCurrentLocation = () => {
    setPickup('Current Location');
    calculateFare('Current Location', destination);
  };

  // Book ride function
  const handleBookRide = () => {
    if (!estimatedFare) {
      alert('Please enter both pickup and destination locations');
      return;
    }

    setRideStatus('searching');
    
    // Simulate driver matching
    setTimeout(() => {
      const matchedDriver = sampleDrivers[0];
      setDriverInfo(matchedDriver);
      setRideStatus('matched');
      setEta(5);
      
      // Start ETA countdown
      const etaInterval = setInterval(() => {
        setEta(prev => {
          if (prev <= 1) {
            clearInterval(etaInterval);
            setRideStatus('arriving');
            
            // Automatically start ride after 3 seconds when driver arrives
            setTimeout(() => {
              setRideStatus('in_progress');
              
              // Automatically complete ride after 8 seconds
              setTimeout(() => {
                setRideStatus('completed');
              }, 8000);
            }, 3000);
            
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }, 3000);
  };

  // Complete ride and reset
  const completeRide = () => {
    setRideStatus('ready');
    setPickup('');
    setDestination('');
    setEstimatedFare(null);
    setDriverInfo(null);
    setEta(null);
  };

  // Simple Map Component
  const SimpleMap = ({ status, driverName }) => {
    return (
      <div className="map-placeholder">
        <div className="map-content">
          {status === 'searching' && (
            <div className="map-searching">
              <div className="map-dots">
                <div className="map-dot">🛺</div>
                <div className="map-dot">🛺</div>
                <div className="map-dot">🛺</div>
              </div>
              <p>Searching for nearby tricycles...</p>
            </div>
          )}
          
          {status === 'matched' && (
            <div className="map-matched">
              <div className="user-location">📍 You</div>
              <div className="driver-coming">🛺 {driverName}</div>
              <div className="route-line"></div>
              <p>Driver is coming to your location</p>
            </div>
          )}
          
          {status === 'arriving' && (
            <div className="map-arriving">
              <div className="arrived-spotlight">
                <div className="driver-here">🛺</div>
                <div className="you-here">📍</div>
              </div>
              <p>Driver has arrived at your location!</p>
            </div>
          )}
          
          {status === 'in_progress' && (
            <div className="map-riding">
              <div className="moving-vehicle">
                <div className="vehicle-moving">🛺</div>
                <div className="road-line"></div>
              </div>
              <p>On the way to your destination</p>
            </div>
          )}
          
          {(status === 'ready' || status === 'completed') && (
            <div className="map-ready">
              <div className="map-grid">
                <div className="grid-point">🛺</div>
                <div className="grid-point">🛺</div>
                <div className="grid-point">🛺</div>
                <div className="user-point">📍</div>
              </div>
              <p>🗺️ Mapbox Ready! Available tricycles in your area</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Render different content based on ride status
  const renderBookingContent = () => {
    switch(rideStatus) {
      case 'searching':
        return (
          <div className="status-searching">
            <SimpleMap status="searching" driverName={driverInfo?.name} />
            <div className="loading-animation">
              <div className="loading-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
            <h2>Finding you a tricycle...</h2>
            <p>Matching with nearby drivers</p>
          </div>
        );

      case 'matched':
        return (
          <div className="status-matched">
            <SimpleMap status="matched" driverName={driverInfo?.name} />
            <div className="driver-card">
              <div className="driver-avatar">👨</div>
              <div className="driver-details">
                <h3>{driverInfo.name}</h3>
                <div className="driver-info">
                  <span className="rating">⭐ {driverInfo.rating}</span>
                  <span className="plate">{driverInfo.plate}</span>
                </div>
                <div className="eta-display">Arriving in {eta} minutes</div>
              </div>
            </div>
          </div>
        );

      case 'arriving':
        return (
          <div className="status-arriving">
            <SimpleMap status="arriving" driverName={driverInfo?.name} />
            <div className="arrival-alert">
              <div className="alert-icon">🎉</div>
              <h2>Your ride has arrived!</h2>
              <p>{driverInfo.name} is here with {driverInfo.vehicle} {driverInfo.plate}</p>
              <div className="auto-start">
                <div className="loading-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <p>Ride will start automatically...</p>
              </div>
            </div>
          </div>
        );

      case 'in_progress':
        return (
          <div className="status-in-progress">
            <SimpleMap status="in_progress" driverName={driverInfo?.name} />
            <div className="ride-progress">
              <div className="progress-bar">
                <div className="progress-fill"></div>
              </div>
              <h3>On the way to your destination</h3>
              <p>You're riding with {driverInfo.name}</p>
              <div className="trip-info">
                <div className="trip-detail">
                  <span>From:</span>
                  <span>{pickup}</span>
                </div>
                <div className="trip-detail">
                  <span>To:</span>
                  <span>{destination}</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'completed':
        return (
          <div className="status-completed">
            <div className="completion-animation">✅</div>
            <h2>Ride Completed!</h2>
            <div className="fare-summary">
              <div className="fare-line">
                <span>Base Fare:</span>
                <span>₱40</span>
              </div>
              <div className="fare-line">
                <span>Distance:</span>
                <span>₱{estimatedFare - 40}</span>
              </div>
              <div className="fare-total">
                <span>Total:</span>
                <span>₱{estimatedFare}</span>
              </div>
            </div>
            <button className="rate-btn">⭐ Rate Driver</button>
            <button className="new-ride-btn" onClick={completeRide}>
              Book New Ride
            </button>
          </div>
        );

      default:
        return (
          <div className="booking-interface">
            <div className="vehicle-badge">
              <span className="badge-icon">🛺</span>
              <span className="badge-text">Tricycle</span>
            </div>

            {/* Map Placeholder */}
            <div className="map-section">
              <SimpleMap status="ready" driverName={driverInfo?.name} />
            </div>

            <div className="location-inputs">
              <div className="location-input">
                <span className="input-icon">📍</span>
                <input 
                  type="text" 
                  placeholder="Current location"
                  value={pickup}
                  onChange={(e) => {
                    setPickup(e.target.value);
                    calculateFare(e.target.value, destination);
                  }}
                />
                <button className="location-btn" onClick={useCurrentLocation}>
                  📍
                </button>
              </div>
              <div className="location-input">
                <span className="input-icon">🎯</span>
                <input 
                  type="text" 
                  placeholder="Where to?"
                  value={destination}
                  onChange={(e) => {
                    setDestination(e.target.value);
                    calculateFare(pickup, e.target.value);
                  }}
                />
              </div>
            </div>

            {estimatedFare && (
              <div className="fare-estimate">
                <div className="fare-amount">₱{estimatedFare}</div>
                <div className="fare-label">Estimated Fare</div>
              </div>
            )}

            <button 
              className="book-btn" 
              onClick={handleBookRide}
              disabled={!estimatedFare}
            >
              {estimatedFare ? `Book GrabTrike - ₱${estimatedFare}` : 'Enter locations to book'}
            </button>
          </div>
        );
    }
  };

  // Login Screen
  if (!isLoggedIn) {
    return (
      <div className="login-container">
        <div className="login-box">
          <h1>GrabTrike PH</h1>
          <form onSubmit={handleLogin}>
            <div className="input-group">
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="input-group">
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="login-btn">Login to GrabTrike</button>
          </form>
          <p className="signup-link">
            Don't have an account? <span>Sign up</span>
          </p>
        </div>
      </div>
    );
  }

  // Main App
  return (
    <div className="App">
      {/* Header */}
      <div className="app-header">
        <h1>GrabTrike</h1>
        <button className="notif-btn">🔔</button>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {renderBookingContent()}
      </div>

      {/* Bottom Navigation */}
      <div className="bottom-nav">
        <button className={rideStatus === 'ready' ? 'nav-active' : ''}>🏠 Home</button>
        <button>📝 History</button>
        <button onClick={() => setIsLoggedIn(false)}>👤 Logout</button>
      </div>
    </div>
  );
}

export default App;
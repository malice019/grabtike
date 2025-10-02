// src/components/BookingHistoryPage.js
import React from 'react';

function BookingHistoryPage() {
  const tripHistory = [
    {
      id: 1,
      date: '2024-01-15',
      pickup: 'SM Mall',
      destination: 'Home',
      fare: '₱50',
      status: 'Completed'
    },
    {
      id: 2,
      date: '2024-01-14',
      pickup: 'University',
      destination: 'Market',
      fare: '₱40',
      status: 'Completed'
    }
  ];

  return (
    <div className="booking-history">
      <h2>Your Trip History</h2>
      
      {tripHistory.length === 0 ? (
        <p>No trips found.</p>
      ) : (
        <div className="trips-list">
          {tripHistory.map(trip => (
            <div key={trip.id} className="trip-card">
              <div className="trip-info">
                <p><strong>Date:</strong> {trip.date}</p>
                <p><strong>From:</strong> {trip.pickup}</p>
                <p><strong>To:</strong> {trip.destination}</p>
                <p><strong>Fare:</strong> {trip.fare}</p>
                <p><strong>Status:</strong> {trip.status}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default BookingHistoryPage;
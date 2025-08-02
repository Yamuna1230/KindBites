import React, { useState, useEffect } from 'react';
import { GoogleMap, Marker, useLoadScript } from '@react-google-maps/api';

const containerStyle = {
  width: '100%',
  height: '500px',
};

const recipients = [
  {
    id: 1,
    name: 'Abhi',
    lat: 16.511,
    lng: 80.6185,
    needs: 'Fruits, Vegetables',
  },
  {
    id: 2,
    name: 'Yamuna',
    lat: 16.5062,
    lng: 80.648,
    needs: 'Rice, Curry',
  },
  {
    id: 3,
    name: 'Anjali',
    lat: 16.5065,
    lng: 80.621,
    needs: 'Bread, Milk',
  },
  {
    id: 4,
    name: 'Ravi',
    lat: 16.507,
    lng: 80.63,
    needs: 'Water, Canned Food',
  },
  {
    id: 5,
    name: 'Sita',
    lat: 16.505,
    lng: 80.629,
    needs: 'Baby food, Rice',
  },
  {
    id: 6,
    name: 'Krishna',
    lat: 16.508,
    lng: 80.6205,
    needs: 'Clothes, Chapati',
  },
];

const FindRecipients = () => {
  const [location, setLocation] = useState(null);
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: 'AIzaSyBDXXm7bUbk133NM70mhPTwwY5dk1yzyGQ', // Replace this with your actual key
  });

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      () => alert('Please allow location access.')
    );
  }, []);

  if (!isLoaded) return <div>Loading...</div>;

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Find Recipients Near You</h2>
      {location && (
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={location}
          zoom={13}
        >
          <Marker position={location} label="You" />

          {recipients.map((recipient) => (
            <Marker
              key={recipient.id}
              position={{ lat: recipient.lat, lng: recipient.lng }}
              label={recipient.name}
              title={`Needs: ${recipient.needs}`}
            />
          ))}
        </GoogleMap>
      )}
    </div>
  );
};

export default FindRecipients;

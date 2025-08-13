import React from 'react';
import { Link } from 'react-router-dom';
import CardPatient from '../components/cardPatient';
import CardDocs from '../components/CardDocs';
import CardAppointments from '../components/CardAppointments';
import Button from '../components/Button';

const Home = () => {
  return <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to MedCare Management System
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Streamline your healthcare practice with our comprehensive management
          solution. Easily manage patients, doctors, and appointments all in one
          place.
        </p>
        <Link to="/patients">
          <Button />
        </Link>
      </div>
      <div className="grid md:grid-cols-3 gap-16 mt-16">

        <CardPatient />

        <CardDocs />
        
        <CardAppointments />

      </div>
    </div>;
};
export default Home;
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Patients from './pages/Patients';
import Doctors from './pages/Doctors';
import Appointments from './pages/Appointments';
import AddPatient from './pages/AddPatient';
import AddDoctor from './pages/AddDoctor';
import AddAppointment from './pages/AddAppointment';
export function App() {
  return <Router>
      <Routes>
        <Route path="/" element={<Layout>
              <Home />
            </Layout>} />
        <Route path="/patients" element={<Layout>
              <Patients />
            </Layout>} />
        <Route path="/doctors" element={<Layout>
              <Doctors />
            </Layout>} />
        <Route path="/appointments" element={<Layout>
              <Appointments />
            </Layout>} />
        <Route path="/add-patient" element={<Layout>
              <AddPatient />
            </Layout>} />
        <Route path="/add-doctor" element={<Layout>
              <AddDoctor />
            </Layout>} />
        <Route path="/add-appointment" element={<Layout>
              <AddAppointment />
            </Layout>} />
      </Routes>
    </Router>;
}
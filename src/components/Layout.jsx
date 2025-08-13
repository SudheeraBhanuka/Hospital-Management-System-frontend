import React from 'react';
import Navbar from './Navbar';
const Layout = ({
  children
}) => {
  return <div className="min-h-screen bg-gradient-to-t from-[#f3e7e9] to-[#e3eeff]">
      <Navbar />
      <main className="container mx-auto px-4 py-8">{children}</main>
    </div>;
};
export default Layout;
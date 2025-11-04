import React from 'react';

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gray-100 p-10 text-center">
        <h1 className="text-4xl font-bold text-blue-600 mb-4">Welcome to HopeLoan</h1>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto">
          At HopeLoan, we provide trusted and affordable financial solutions to help you achieve your dreams. Whether it's a home, business, or personal goal, we’re here to support your journey.
        </p>
        <img
          src="https://via.placeholder.com/600x300"
          alt="Hope Loan"
          className="mx-auto mt-6 rounded-lg shadow-md"
        />
      </section>

      {/* About Section */}
      <section className="p-10 text-center">
        <h2 className="text-3xl font-semibold text-blue-600 mb-4">Why Choose HopeLoan?</h2>
        <p className="text-gray-700 max-w-3xl mx-auto">
          With years of experience in financial services, HopeLoan offers flexible loan options, low-interest rates, and quick approval processes. We value trust, transparency, and customer satisfaction.
        </p>
        <div className="flex justify-center space-x-6 mt-6">
          <img src="https://via.placeholder.com/200" alt="Loan Service 1" className="rounded-lg shadow-md" />
          <img src="https://via.placeholder.com/200" alt="Loan Service 2" className="rounded-lg shadow-md" />
          <img src="https://via.placeholder.com/200" alt="Loan Service 3" className="rounded-lg shadow-md" />
        </div>
      </section>
    </div>
  );
}

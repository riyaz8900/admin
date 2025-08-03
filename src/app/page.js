"use client"
import { useState, useEffect } from "react";
import { FiMail, FiCalendar, FiUser, FiPhone, FiDollarSign, FiClock, FiUsers } from "react-icons/fi";

export default function Dashboard() {
  const [contacts, setContacts] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("bookings");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [contactsRes, bookingsRes] = await Promise.all([
          fetch("https://backend-booking-b6mr.onrender.com/api/contact"),
          fetch("https://backend-booking-b6mr.onrender.com/api/bookings")
        ]);
        
        if (!contactsRes.ok || !bookingsRes.ok) {
          throw new Error("Failed to fetch data");
        }

        const contactsData = await contactsRes.json();
        const bookingsData = await bookingsRes.json();

        setContacts(contactsData.data || []);
        setBookings(bookingsData.data || []);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-lg font-medium text-gray-700">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="p-6  mx-auto bg-white rounded-xl shadow-md text-center">
          <div className="text-red-500 text-4xl mb-3">⚠️</div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Error Loading Data</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <h1 className="text-sm lg:text-xl font-bold text-gray-900">Booking Dashboard</h1>
            <div className="flex items-center space-x-4">
              <div className="bg-blue-100 text-blue-800 px-3 text-xs py-1 rounded-full lg:text-sm font-medium">
                {bookings.length} Bookings
              </div>
              <div className="bg-purple-100 text-purple-800 px-3 text-xs py-1 lg:text-sm rounded-full font-medium">
                {contacts.length} Contacts
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container  mx-auto px-4 py-6 sm:px-6 lg:px-8">
        {/* Tab Navigation */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab("bookings")}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "bookings"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              <FiCalendar className="inline mr-2" />
              Bookings
            </button>
            <button
              onClick={() => setActiveTab("contacts")}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "contacts"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              <FiMail className="inline mr-2" />
              Contact Requests
            </button>
          </nav>
        </div>

        {/* Content based on active tab */}
        {activeTab === "bookings" ? (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-800">Recent Bookings</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {bookings.map((booking) => (
                <div key={booking._id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition">
                  <div className="p-5">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-bold text-lg text-gray-800">{booking.fullName}</h3>
                        <p className="text-gray-500 flex items-center mt-1">
                          <FiMail className="mr-2" /> {booking.emailAddress}
                        </p>
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                      }`}>
                        {booking.status}
                      </span>
                    </div>
                    
                    <div className="mt-4 space-y-3">
                      <div className="flex items-center text-gray-600">
                        <FiPhone className="mr-2" />
                        <span>{booking.phoneNumber}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <FiCalendar className="mr-2" />
                        <span>{new Date(booking.bookingDate.date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <FiClock className="mr-2" />
                        <span>{booking.bookingDate.time}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <FiUsers className="mr-2" />
                        <span>{booking.passengers.adults} adults, {booking.passengers.children} children</span>
                      </div>
                    </div>
                    
                    {booking.message && (
                      <div className="mt-4 pt-4 border-t border-gray-100">
                        <p className="text-sm text-gray-600">{booking.message}</p>
                      </div>
                    )}
                  </div>
                  <div className="bg-gray-50 px-5 py-3 text-xs text-gray-500">
                    Created: {new Date(booking.createdAt).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-800">Contact Requests</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {contacts.map((contact) => (
                <div key={contact._id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition">
                  <div className="p-5">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-bold text-lg text-gray-800">{contact.name}</h3>
                        <p className="text-gray-500 flex items-center mt-1">
                          <FiMail className="mr-2" /> {contact.email}
                        </p>
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        contact.status === 'new' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {contact.status}
                      </span>
                    </div>
                    
                    <div className="mt-4 space-y-3">
                      <div className="flex items-center text-gray-600">
                        <FiDollarSign className="mr-2" />
                        <span>Budget: {contact.budget}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <FiUser className="mr-2" />
                        <span>Service: {contact.service}</span>
                      </div>
                    </div>
                    
                    {contact.message && (
                      <div className="mt-4 pt-4 border-t border-gray-100">
                        <p className="text-sm text-gray-600">{contact.message}</p>
                      </div>
                    )}
                  </div>
                  <div className="bg-gray-50 px-5 py-3 text-xs text-gray-500">
                    Created: {new Date(contact.createdAt).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
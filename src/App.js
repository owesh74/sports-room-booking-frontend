import React, { useState, useEffect } from 'react';
import { Calendar, Clock, User, Home, BookOpen, CheckCircle, XCircle, Users, Gamepad2 } from 'lucide-react';

const SportsBookingApp = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedGame, setSelectedGame] = useState('');
  const [bookings, setBookings] = useState([]);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [confirmationDetails, setConfirmationDetails] = useState(null);

  // Mock data for games and time slots
  const games = [
    { id: 1, name: 'Table Tennis', maxPlayers: 4, duration: 60 },
    { id: 2, name: 'Chess', maxPlayers: 2, duration: 45 },
    { id: 3, name: 'Carrom', maxPlayers: 4, duration: 45 },
    { id: 4, name: 'Pool', maxPlayers: 4, duration: 60 }
  ];

  const timeSlots = [
    '09:00 - 10:00', '10:00 - 11:00', '11:00 - 12:00',
    '12:00 - 13:00', '14:00 - 15:00', '15:00 - 16:00',
    '16:00 - 17:00', '17:00 - 18:00'
  ];

  // Mock user data (since no auth yet)
  const currentUser = {
    id: 1,
    name: 'Owesh Khan',
    rollNumber: 'UGF23CS117',
    phone: '762043704'
  };

  // Generate available slots based on selected date and game
  const getAvailableSlots = () => {
    if (!selectedDate || !selectedGame) return [];
    
    return timeSlots.map(slot => {
      const isBooked = bookings.some(booking => 
        booking.date === selectedDate && 
        booking.game === selectedGame && 
        booking.timeSlot === slot
      );
      
      return {
        time: slot,
        available: !isBooked,
        bookedBy: isBooked ? bookings.find(b => 
          b.date === selectedDate && b.game === selectedGame && b.timeSlot === slot
        )?.userName : null
      };
    });
  };

  // Book a slot
  const bookSlot = (timeSlot) => {
    const newBooking = {
      id: Date.now(),
      userId: currentUser.id,
      userName: currentUser.name,
      game: selectedGame,
      date: selectedDate,
      timeSlot: timeSlot,
      status: 'confirmed',
      bookedAt: new Date().toISOString()
    };

    setBookings([...bookings, newBooking]);
    setConfirmationDetails(newBooking);
    setShowConfirmation(true);
  };

  // Cancel a booking
  const cancelBooking = (bookingId) => {
    setBookings(bookings.filter(b => b.id !== bookingId));
  };

  // Get user's bookings
  const getUserBookings = () => {
    return bookings.filter(booking => booking.userId === currentUser.id);
  };

  // Admin access state
  const [isAdmin, setIsAdmin] = useState(false);

  // Navigation Component
  const Navigation = () => (
    <nav className="bg-blue-600 text-white p-4 shadow-lg">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <Gamepad2 className="h-8 w-8" />
          <h1 className="text-xl font-bold">Sports Room Booking</h1>
        </div>
        <div className="flex space-x-6">
          <button
            onClick={() => setCurrentPage('home')}
            className={`flex items-center space-x-1 px-3 py-2 rounded ${
              currentPage === 'home' ? 'bg-blue-700' : 'hover:bg-blue-500'
            }`}
          >
            <Home className="h-4 w-4" />
            <span>Home</span>
          </button>
          <button
            onClick={() => setCurrentPage('bookings')}
            className={`flex items-center space-x-1 px-3 py-2 rounded ${
              currentPage === 'bookings' ? 'bg-blue-700' : 'hover:bg-blue-500'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span>Bookings</span>
          </button>
          <button
            onClick={() => setCurrentPage('profile')}
            className={`flex items-center space-x-1 px-3 py-2 rounded ${
              currentPage === 'profile' ? 'bg-blue-700' : 'hover:bg-blue-500'
            }`}
          >
            <User className="h-4 w-4" />
            <span>Profile</span>
          </button>
          <button
            onClick={() => isAdmin ? setCurrentPage('admin') : setCurrentPage('adminLogin')}
            className={`flex items-center space-x-1 px-3 py-2 rounded ${
              currentPage === 'admin' || currentPage === 'adminLogin' ? 'bg-blue-700' : 'hover:bg-blue-500'
            }`}
          >
            <Users className="h-4 w-4" />
            <span>{isAdmin ? 'Admin' : 'Admin'}</span>
          </button>
        </div>
      </div>
    </nav>
  );

  // Home Page Component
  const HomePage = () => {
    const todayBookings = getUserBookings().filter(
      booking => booking.date === new Date().toISOString().split('T')[0]
    );
    
    return (
      <div className="max-w-6xl mx-auto p-6">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Welcome to Sports Room</h2>
          <p className="text-gray-600">Book your favorite indoor games and enjoy your time!</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-lg text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100">Total Games</p>
                <p className="text-2xl font-bold">{games.length}</p>
              </div>
              <Gamepad2 className="h-8 w-8 text-blue-200" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 rounded-lg text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100">Your Bookings</p>
                <p className="text-2xl font-bold">{getUserBookings().length}</p>
              </div>
              <BookOpen className="h-8 w-8 text-green-200" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-6 rounded-lg text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100">Today's Bookings</p>
                <p className="text-2xl font-bold">{todayBookings.length}</p>
              </div>
              <Calendar className="h-8 w-8 text-purple-200" />
            </div>
          </div>
        </div>

        {/* Available Games */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold mb-4 flex items-center">
            <Gamepad2 className="h-5 w-5 mr-2 text-blue-600" />
            Available Games
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {games.map(game => (
              <div key={game.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <h4 className="font-semibold text-gray-800">{game.name}</h4>
                <div className="text-sm text-gray-600 mt-2">
                  <p className="flex items-center"><Users className="h-4 w-4 mr-1" /> Max Players: {game.maxPlayers}</p>
                  <p className="flex items-center"><Clock className="h-4 w-4 mr-1" /> Duration: {game.duration} min</p>
                </div>
                <button
                  onClick={() => {
                    setSelectedGame(game.name);
                    setCurrentPage('bookings');
                  }}
                  className="mt-3 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition-colors"
                >
                  Book Now
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Today's Schedule */}
        {todayBookings.length > 0 && (
          <div className="mt-8 bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-4 flex items-center">
              <Calendar className="h-5 w-5 mr-2 text-green-600" />
              Today's Schedule
            </h3>
            <div className="space-y-3">
              {todayBookings.map(booking => (
                <div key={booking.id} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div>
                    <p className="font-medium">{booking.game}</p>
                    <p className="text-sm text-gray-600">{booking.timeSlot}</p>
                  </div>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                    Confirmed
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  // Bookings Page Component
  const BookingsPage = () => {
    const availableSlots = getAvailableSlots();
    const userBookings = getUserBookings();

    return (
      <div className="max-w-6xl mx-auto p-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Book Your Slot</h2>

        {/* Booking Form */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-xl font-semibold mb-4">Select Game & Date</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Game
              </label>
              <select
                value={selectedGame}
                onChange={(e) => setSelectedGame(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Choose a game</option>
                {games.map(game => (
                  <option key={game.id} value={game.name}>{game.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Date
              </label>
              <input
                type="date"
                value={selectedDate}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Available Slots */}
          {selectedGame && selectedDate && (
            <div>
              <h4 className="text-lg font-semibold mb-4">Available Time Slots</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {availableSlots.map((slot, index) => (
                  <button
                    key={index}
                    onClick={() => slot.available && bookSlot(slot.time)}
                    disabled={!slot.available}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      slot.available
                        ? 'border-green-300 bg-green-50 text-green-800 hover:bg-green-100 cursor-pointer'
                        : 'border-red-300 bg-red-50 text-red-800 cursor-not-allowed'
                    }`}
                  >
                    <div className="flex items-center justify-center space-x-1">
                      {slot.available ? (
                        <CheckCircle className="h-4 w-4" />
                      ) : (
                        <XCircle className="h-4 w-4" />
                      )}
                      <span className="text-sm font-medium">{slot.time}</span>
                    </div>
                    {!slot.available && (
                      <div className="text-xs mt-1">Booked</div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User's Bookings */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold mb-4">My Bookings</h3>
          {userBookings.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <BookOpen className="h-12 w-12 mx-auto mb-3 text-gray-300" />
              <p>No bookings yet. Book your first slot above!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {userBookings.map(booking => (
                <div key={booking.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-800">{booking.game}</h4>
                    <div className="text-sm text-gray-600 mt-1">
                      <p className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {new Date(booking.date).toLocaleDateString()}
                      </p>
                      <p className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {booking.timeSlot}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                      {booking.status}
                    </span>
                    <button
                      onClick={() => cancelBooking(booking.id)}
                      className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  // Profile Page Component
  const ProfilePage = () => {
    const userBookings = getUserBookings();
    const upcomingBookings = userBookings.filter(booking => 
      new Date(booking.date) >= new Date()
    );
    const pastBookings = userBookings.filter(booking => 
      new Date(booking.date) < new Date()
    );

    return (
      <div className="max-w-4xl mx-auto p-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Profile</h2>

        {/* User Info */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-xl font-semibold mb-4">Personal Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <p className="mt-1 text-gray-900">{currentUser.name}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Roll Number</label>
              <p className="mt-1 text-gray-900">{currentUser.rollNumber}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Phone</label>
              <p className="mt-1 text-gray-900">{currentUser.phone}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Total Bookings</label>
              <p className="mt-1 text-gray-900">{userBookings.length}</p>
            </div>
          </div>
        </div>

        {/* Booking History */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Upcoming Bookings */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4 text-green-600">Upcoming Bookings</h3>
            {upcomingBookings.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No upcoming bookings</p>
            ) : (
              <div className="space-y-3">
                {upcomingBookings.map(booking => (
                  <div key={booking.id} className="p-3 bg-green-50 rounded-lg">
                    <p className="font-medium">{booking.game}</p>
                    <p className="text-sm text-gray-600">{new Date(booking.date).toLocaleDateString()} • {booking.timeSlot}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Past Bookings */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-600">Past Bookings</h3>
            {pastBookings.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No past bookings</p>
            ) : (
              <div className="space-y-3">
                {pastBookings.map(booking => (
                  <div key={booking.id} className="p-3 bg-gray-50 rounded-lg">
                    <p className="font-medium">{booking.game}</p>
                    <p className="text-sm text-gray-600">{new Date(booking.date).toLocaleDateString()} • {booking.timeSlot}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // Admin Login Component
  const AdminLogin = () => {
    const [adminCode, setAdminCode] = useState('');
    const [error, setError] = useState('');

    const handleAdminLogin = (e) => {
      e.preventDefault();
      if (adminCode === 'admin123') {
        setIsAdmin(true);
        setCurrentPage('admin');
        setError('');
      } else {
        setError('Invalid admin code');
      }
    };

    return (
      <div className="max-w-md mx-auto p-6 mt-20">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Admin Access</h2>
          <form onSubmit={handleAdminLogin}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Admin Code
              </label>
              <input
                type="password"
                value={adminCode}
                onChange={(e) => setAdminCode(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter admin code"
                required
              />
            </div>
            {error && (
              <div className="mb-4 p-3 bg-red-100 border border-red-300 text-red-700 rounded">
                {error}
              </div>
            )}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Login as Admin
            </button>
          </form>
          {/* <div className="mt-4 p-3 bg-yellow-100 border border-yellow-300 text-yellow-700 rounded text-sm">
            <strong>Demo Code:</strong> admin123
          </div> */}
        </div>
      </div>
    );
  };

  // Admin Page Component (Enhanced version)
  const AdminPage = () => {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [selectedDate, setSelectedDateAdmin] = useState(new Date().toISOString().split('T')[0]);
    
    const allBookings = bookings;
    const todayBookings = bookings.filter(
      booking => booking.date === new Date().toISOString().split('T')[0]
    );
    const selectedDateBookings = bookings.filter(
      booking => booking.date === selectedDate
    );

    // Game-wise booking stats
    const gameStats = games.map(game => ({
      ...game,
      bookingCount: allBookings.filter(booking => booking.game === game.name).length
    }));

    return (
      <div className="max-w-6xl mx-auto p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800">Admin Dashboard</h2>
          <button
            onClick={() => {
              setIsAdmin(false);
              setCurrentPage('home');
            }}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
          >
            Logout Admin
          </button>
        </div>

        {/* Admin Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-md mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`px-6 py-3 font-medium text-sm ${
                  activeTab === 'dashboard'
                    ? 'border-b-2 border-blue-500 text-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => setActiveTab('bookings')}
                className={`px-6 py-3 font-medium text-sm ${
                  activeTab === 'bookings'
                    ? 'border-b-2 border-blue-500 text-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                All Bookings
              </button>
              <button
                onClick={() => setActiveTab('daily')}
                className={`px-6 py-3 font-medium text-sm ${
                  activeTab === 'daily'
                    ? 'border-b-2 border-blue-500 text-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Daily View
              </button>
              <button
                onClick={() => setActiveTab('games')}
                className={`px-6 py-3 font-medium text-sm ${
                  activeTab === 'games'
                    ? 'border-b-2 border-blue-500 text-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Games Management
              </button>
            </nav>
          </div>
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <>
            {/* Admin Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-blue-100 p-6 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-blue-800">Total Bookings</h4>
                    <p className="text-3xl font-bold text-blue-600">{allBookings.length}</p>
                  </div>
                  <BookOpen className="h-8 w-8 text-blue-500" />
                </div>
              </div>
              <div className="bg-green-100 p-6 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-green-800">Today's Bookings</h4>
                    <p className="text-3xl font-bold text-green-600">{todayBookings.length}</p>
                  </div>
                  <Calendar className="h-8 w-8 text-green-500" />
                </div>
              </div>
              <div className="bg-purple-100 p-6 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-purple-800">Active Games</h4>
                    <p className="text-3xl font-bold text-purple-600">{games.length}</p>
                  </div>
                  <Gamepad2 className="h-8 w-8 text-purple-500" />
                </div>
              </div>
              <div className="bg-orange-100 p-6 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-orange-800">This Week</h4>
                    <p className="text-3xl font-bold text-orange-600">{allBookings.length}</p>
                  </div>
                  <Clock className="h-8 w-8 text-orange-500" />
                </div>
              </div>
            </div>

            {/* Recent Bookings */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-4">Recent Bookings</h3>
              {allBookings.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No bookings yet</p>
              ) : (
                <div className="space-y-3">
                  {allBookings.slice(-5).reverse().map(booking => (
                    <div key={booking.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-semibold">{booking.userName}</p>
                        <p className="text-sm text-gray-600">{booking.game} • {booking.timeSlot}</p>
                        <p className="text-sm text-gray-500">{new Date(booking.date).toLocaleDateString()}</p>
                      </div>
                      <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                        {booking.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {/* All Bookings Tab */}
        {activeTab === 'bookings' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-4">All Bookings</h3>
            {allBookings.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No bookings yet</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50">
                      <th className="text-left p-3 font-semibold">User</th>
                      <th className="text-left p-3 font-semibold">Game</th>
                      <th className="text-left p-3 font-semibold">Date</th>
                      <th className="text-left p-3 font-semibold">Time</th>
                      <th className="text-left p-3 font-semibold">Status</th>
                      <th className="text-left p-3 font-semibold">Booked At</th>
                      <th className="text-left p-3 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allBookings.map(booking => (
                      <tr key={booking.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="p-3 font-medium">{booking.userName}</td>
                        <td className="p-3">{booking.game}</td>
                        <td className="p-3">{new Date(booking.date).toLocaleDateString()}</td>
                        <td className="p-3">{booking.timeSlot}</td>
                        <td className="p-3">
                          <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                            {booking.status}
                          </span>
                        </td>
                        <td className="p-3 text-sm text-gray-600">
                          {new Date(booking.bookedAt).toLocaleString()}
                        </td>
                        <td className="p-3">
                          <button
                            onClick={() => cancelBooking(booking.id)}
                            className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600 transition-colors"
                          >
                            Cancel
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Daily View Tab */}
        {activeTab === 'daily' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">Daily Bookings View</h3>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDateAdmin(e.target.value)}
                  className="p-2 border border-gray-300 rounded-lg"
                />
              </div>
              
              {selectedDateBookings.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No bookings for selected date</p>
              ) : (
                <div className="space-y-4">
                  {games.map(game => {
                    const gameBookings = selectedDateBookings.filter(booking => booking.game === game.name);
                    if (gameBookings.length === 0) return null;
                    
                    return (
                      <div key={game.id} className="border border-gray-200 rounded-lg p-4">
                        <h4 className="font-semibold text-lg mb-3">{game.name}</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {gameBookings.map(booking => (
                            <div key={booking.id} className="p-3 bg-blue-50 rounded-lg">
                              <p className="font-medium">{booking.timeSlot}</p>
                              <p className="text-sm text-gray-600">{booking.userName}</p>
                              <p className="text-xs text-gray-500">
                                Booked: {new Date(booking.bookedAt).toLocaleTimeString()}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Games Management Tab */}
        {activeTab === 'games' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-6">Games Management</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {gameStats.map(game => (
                <div key={game.id} className="border border-gray-200 rounded-lg p-6">
                  <h4 className="font-semibold text-lg mb-2">{game.name}</h4>
                  <div className="space-y-2 text-sm text-gray-600">
                    <p className="flex justify-between">
                      <span>Max Players:</span>
                      <span>{game.maxPlayers}</span>
                    </p>
                    <p className="flex justify-between">
                      <span>Duration:</span>
                      <span>{game.duration} min</span>
                    </p>
                    <p className="flex justify-between">
                      <span>Total Bookings:</span>
                      <span className="font-semibold text-blue-600">{game.bookingCount}</span>
                    </p>
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex space-x-2">
                      <button className="flex-1 px-3 py-2 bg-blue-500 text-white rounded text-sm hover:bg-blue-600">
                        Edit
                      </button>
                      <button className="flex-1 px-3 py-2 bg-gray-500 text-white rounded text-sm hover:bg-gray-600">
                        Disable
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  // Confirmation Modal
  const ConfirmationModal = () => {
    if (!showConfirmation || !confirmationDetails) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
          <div className="text-center">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Booking Confirmed!</h3>
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <p className="font-semibold text-gray-800">{confirmationDetails.game}</p>
              <p className="text-gray-600">{new Date(confirmationDetails.date).toLocaleDateString()}</p>
              <p className="text-gray-600">{confirmationDetails.timeSlot}</p>
            </div>
            <p className="text-gray-600 mb-6">
              Your slot has been successfully booked. Please arrive 5 minutes before your scheduled time.
            </p>
            <button
              onClick={() => setShowConfirmation(false)}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Great!
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      {/* Page Content */}
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'bookings' && <BookingsPage />}
      {currentPage === 'profile' && <ProfilePage />}
      {currentPage === 'admin' && isAdmin && <AdminPage />}
      {currentPage === 'adminLogin' && <AdminLogin />}

      {/* Confirmation Modal */}
      <ConfirmationModal />
    </div>
  );
};

export default SportsBookingApp;
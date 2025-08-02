

import { useState, useEffect } from "react";
import axios from "axios";
import { FaCamera, FaHeart, FaRegHeart, FaEdit, FaSignOutAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { FiCalendar, FiPhone, FiMail, FiMapPin, FiHome } from "react-icons/fi";
import { UserContext } from "../Usercontext";
import { useContext } from "react";

const UserProfile = () => {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    mobileNo: "",
    dob: "",
    address: "",
    state: "",
    country: "",
    zipCode: "",
    profileImage: "",
  });
  const [activeTab, setActiveTab] = useState("Profile");
  const [favorites, setFavorites] = useState([]);
  const navigate = useNavigate();
  const { user, logout } = useContext(UserContext);

  // Sample data - replace with actual API calls
  useEffect(() => {
    // Fetch user profile
    const fetchProfile = async () => {
      try {
        const res = await axios.get("http://localhost:3000/profile", {
          withCredentials: true,
        });
        setProfile(res.data.user);
      } catch (error) {
        console.error("Error fetching profile:", error);
      }
    };

    // Fetch favorites
    const fetchFavorites = async () => {
      // In a real app, you would fetch this from your backend
      const favs = [
        {
          id: 1,
          name: "Konark Sun Temple",
          rating: 4.9,
          location: "Konark, India",
          price: "₹2000.99",
          discount: "10%",
          image: "t3.jpg",
          isFavorite: true,
        },
        {
          id: 2,
          name: "Varanasi Ghats",
          rating: 5.0,
          location: "Varanasi, India",
          price: "₹3500.50",
          discount: "50%",
          image: "t7.jpg",
          isFavorite: true,
        },
        {
          id: 3,
          name: "Alanda Marbella Hotel",
          rating: 4.8,
          location: "Marbella, Spain",
          price: "₹1100.25",
          discount: "20%",
          image: "t4.jpeg",
          isFavorite: true,
        },
        {
          id: 4,
          name: "Jumeirah Zabeel Saray",
          rating: 4.9,
          location: "Palm Jumeirah, UAE",
          price: "₹1225.00",
          discount: "10%",
          image: "t8.jpg",
          isFavorite: true,
        },
      ];
      setFavorites(favs);
    };

    fetchProfile();
    fetchFavorites();
  }, []);

  const handleLogout = async () => {
    try {
      await logout(); // Using the logout function from your UserContext
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const toggleFavorite = (id) => {
    setFavorites(favorites.map(item => 
      item.id === id ? {...item, isFavorite: !item.isFavorite} : item
    ));
  };

  const bookingHistory = [
    {
      id: "#123456",
      place: "Goa",
      startDate: "12/05/2023",
      endDate: "17/05/2023",
      price: "₹250.00",
      status: "expired",
    },
    {
      id: "#987654",
      place: "Konkan",
      startDate: "18/06/2022",
      endDate: "12/05/2022",
      price: "₹320.00",
      status: "expired",
    },
  ];

  const activeBookings = [
    {
      id: "#123456",
      place: "Pune",
      startDate: "12/09/2024",
      endDate: "12/08/2024",
      price: "₹250.00",
      status: "active",
    },
    {
      id: "#987654",
      place: "Mumbai",
      startDate: "18/06/2025",
      endDate: "12/07/2025",
      price: "₹320.00",
      status: "active",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-gray-50">
      {/* Cover Photo */}
      <div className="relative h-48 md:h-60 bg-gray-200">
        <img
          src="bg.jpg"
          alt="Cover"
          className="w-full h-full object-cover brightness-75"
        />
        <button className="absolute right-4 bottom-4 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition duration-300 shadow-md">
          <FaCamera /> Upload Cover Photo
        </button>
      </div>

      {/* Profile Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative">
        <div className="flex flex-col items-center md:items-start md:flex-row md:justify-between">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="relative">
              <img
                src={
                  profile.profileImage ||
                  "https://randomuser.me/api/portraits/men/45.jpg"
                }
                alt="Profile"
                className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover"
              />
              <button className="absolute bottom-0 right-0 bg-orange-500 text-white p-2 rounded-full shadow-md hover:bg-orange-600 transition duration-300">
                <FaCamera className="text-sm" />
              </button>
            </div>
            <div className="text-center md:text-left mt-4 md:mt-16">
              <h2 className="text-2xl font-bold text-gray-800">{profile.name}</h2>
              <p className="text-gray-600">{profile.email}</p>
              <div className="mt-2 flex gap-2 justify-center md:justify-start">
                <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-1 rounded-full text-sm flex items-center gap-1 transition duration-300">
                  <FaEdit size={12} /> Edit Profile
                </button>
                <button
                  onClick={handleLogout}
                  className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-1 rounded-full text-sm flex items-center gap-1 transition duration-300"
                >
                  <FaSignOutAlt size={12} /> Logout
                </button>
              </div>
            </div>
          </div>
          
          {/* Stats */}
          <div className="hidden md:flex gap-8 mt-6 md:mt-16">
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-500">12</div>
              <div className="text-gray-500 text-sm">Bookings</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-500">8</div>
              <div className="text-gray-500 text-sm">Favorites</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-500">4</div>
              <div className="text-gray-500 text-sm">Reviews</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex overflow-x-auto mt-8 pb-2 hide-scrollbar">
          <div className="flex space-x-1">
            {[
              "Profile",
              "Booking History",
              "New Bookings",
              "My Favourites",
              "Account Settings",
            ].map((tab) => (
              <button
                key={tab}
                className={`px-4 py-2 whitespace-nowrap rounded-lg transition duration-300 ${
                  activeTab === tab
                    ? "bg-orange-500 text-white shadow-md"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="mt-6 mb-10 bg-white rounded-xl shadow-sm p-4 md:p-6">
          {/* Profile Tab */}
          {activeTab === "Profile" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-gray-800 border-b pb-2">Personal Information</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="bg-orange-100 p-2 rounded-full">
                      <FiMail className="text-orange-500" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <p className="font-medium">{profile.email || "Not provided"}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="bg-orange-100 p-2 rounded-full">
                      <FiPhone className="text-orange-500" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Mobile</p>
                      <p className="font-medium">{profile.mobileNo || "Not provided"}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="bg-orange-100 p-2 rounded-full">
                      <FiCalendar className="text-orange-500" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Date of Birth</p>
                      <p className="font-medium">{profile.dob || "Not provided"}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-gray-800 border-b pb-2">Address Information</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="bg-orange-100 p-2 rounded-full">
                      <FiHome className="text-orange-500" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Address</p>
                      <p className="font-medium">{profile.address || "Not provided"}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="bg-orange-100 p-2 rounded-full">
                      <FiMapPin className="text-orange-500" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">State/Country</p>
                      <p className="font-medium">
                        {profile.state ? `${profile.state}, ${profile.country}` : "Not provided"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="bg-orange-100 p-2 rounded-full">
                      <FiMapPin className="text-orange-500" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Zip Code</p>
                      <p className="font-medium">{profile.zipCode || "Not provided"}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Booking History Tab */}
          {activeTab === "Booking History" && (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Booking ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Place</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dates</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {bookingHistory.map((booking) => (
                    <tr key={booking.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{booking.id}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{booking.place}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {booking.startDate} - {booking.endDate}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{booking.price}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                          booking.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {booking.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button className="text-orange-600 hover:text-orange-900">View Details</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* New Bookings Tab */}
          {activeTab === "New Bookings" && (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Booking ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Place</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dates</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {activeBookings.map((booking) => (
                    <tr key={booking.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{booking.id}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{booking.place}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {booking.startDate} - {booking.endDate}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{booking.price}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                          booking.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {booking.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button className="text-orange-600 hover:text-orange-900 mr-3">View</button>
                        <button className="text-red-600 hover:text-red-900">Cancel</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Favorites Tab */}
          {activeTab === "My Favourites" && (
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-6">Your Favorite Destinations</h3>
              {favorites.filter(f => f.isFavorite).length === 0 ? (
                <div className="text-center py-10">
                  <div className="text-gray-400 mb-4">No favorites yet</div>
                  <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg">
                    Explore Destinations
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {favorites.filter(f => f.isFavorite).map((item) => (
                    <div key={item.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition duration-300 border border-gray-100">
                      <div className="relative">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-48 object-cover"
                        />
                        <button
                          onClick={() => toggleFavorite(item.id)}
                          className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:bg-red-50 transition duration-300"
                        >
                          {item.isFavorite ? (
                            <FaHeart className="text-red-500" />
                          ) : (
                            <FaRegHeart className="text-gray-400" />
                          )}
                        </button>
                        <div className="absolute bottom-3 left-3 bg-orange-500 text-white text-xs px-2 py-1 rounded">
                          {item.discount} OFF
                        </div>
                      </div>
                      <div className="p-4">
                        <h4 className="font-bold text-gray-800 mb-1">{item.name}</h4>
                        <p className="text-gray-500 text-sm mb-2">{item.location}</p>
                        <div className="flex justify-between items-center">
                          <div className="flex items-center">
                            <span className="text-yellow-500 mr-1">★</span>
                            <span className="text-gray-700 font-medium">{item.rating}</span>
                          </div>
                          <span className="font-bold text-orange-500">{item.price}</span>
                        </div>
                        <button className="mt-3 w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg text-sm transition duration-300">
                          Book Now
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Account Settings Tab */}
          {activeTab === "Account Settings" && (
            <div className="max-w-2xl mx-auto">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">Account Settings</h3>
              <div className="space-y-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-medium text-gray-700 mb-3">Change Password</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm text-gray-600 mb-1">Current Password</label>
                      <input type="password" className="w-full px-3 py-2 border border-gray-300 rounded-md" />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-600 mb-1">New Password</label>
                      <input type="password" className="w-full px-3 py-2 border border-gray-300 rounded-md" />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-600 mb-1">Confirm New Password</label>
                      <input type="password" className="w-full px-3 py-2 border border-gray-300 rounded-md" />
                    </div>
                    <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-md text-sm">
                      Update Password
                    </button>
                  </div>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-medium text-gray-700 mb-3">Notification Preferences</h4>
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded text-orange-500" defaultChecked />
                      <span className="text-sm text-gray-600">Email notifications</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded text-orange-500" defaultChecked />
                      <span className="text-sm text-gray-600">SMS notifications</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded text-orange-500" />
                      <span className="text-sm text-gray-600">Push notifications</span>
                    </label>
                    <button className="mt-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-md text-sm">
                      Save Preferences
                    </button>
                  </div>
                </div>
                
                <div className="bg-red-50 p-4 rounded-lg border border-red-100">
                  <h4 className="font-medium text-red-700 mb-3">Danger Zone</h4>
                  <p className="text-sm text-red-600 mb-3">Deleting your account will remove all your data permanently.</p>
                  <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm">
                    Delete Account
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
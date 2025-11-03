import React, { useContext, useState } from 'react';
import registerBg from '../assets/Login.jpg';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Register = () => {
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    address: '',
    province: '',
    district: '',
    city: '',
    nic: '',
    mobile: ''
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long");
      setLoading(false);
      return;
    }

    try {
      await register(formData.email, formData.password, "user");
      navigate('/');
    } catch (err) {
      console.error('Registration error:', err);
      
      // Handle Firebase errors
      switch (err.code) {
        case 'auth/email-already-in-use':
          setError('This email is already registered. Please sign in instead.');
          break;
        case 'auth/invalid-email':
          setError('Invalid email format. Please enter a valid email.');
          break;
        case 'auth/weak-password':
          setError('Password is too weak. Please use a stronger password.');
          break;
        case 'auth/network-request-failed':
          setError('Network error. Please check your internet connection.');
          break;
        default:
          setError('Registration failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <div className="flex bg-white rounded-xl shadow-2xl overflow-hidden max-w-6xl w-full">

        {/* Left image section */}
        <div className="hidden md:block w-1/3 relative">
          <div
            className="h-full bg-cover bg-center"
            style={{
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.5)), url(${registerBg})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            <div className="absolute bottom-0 left-0 right-0 p-6 flex justify-between items-center bg-black bg-opacity-30">
              <p className="text-white text-sm">Already have an account?</p>
              <Link 
                to="/login" 
                className="px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md transition duration-200 shadow-lg"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>

        {/* Right form section */}
        <div className="w-full md:w-2/3 p-6 sm:p-10 lg:p-12">

          <div className="flex justify-center mb-4">
            <svg width="48" height="48" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="50" cy="50" r="45" fill="#f0f0f0"/>
              <path d="M50 15C33.4315 15 20 28.4315 20 45C20 61.5685 33.4315 75 50 75C66.5685 75 80 61.5685 80 45C80 28.4315 66.5685 15 50 15Z" fill="#ffcc99"/>
              <path d="M50 15C58.8366 15 66 22.1634 66 31C66 39.8366 58.8366 47 50 47V15Z" fill="#808080"/>
              <path d="M50 47C41.1634 47 34 39.8366 34 31C34 22.1634 41.1634 15 50 15V47Z" fill="#ff6666"/>
              <path d="M50 75C58.8366 75 66 67.8366 66 59C66 50.1634 58.8366 43 50 43V75Z" fill="#6699ff"/>
              <path d="M50 43C41.1634 43 34 50.1634 34 59C34 67.8366 41.1634 75 50 75V43Z" fill="#99ff99"/>
            </svg>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-4">
            Tell us about yourself!
          </h2>

          {error && (
            <p className="text-red-500 text-center mb-4 text-sm bg-red-100 p-3 rounded-md border border-red-200">
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Name and Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className="text-gray-700 text-sm font-medium">
                  First Name <span className="text-red-500">*</span>
                </label>
                <input 
                  id="firstName" 
                  type="text" 
                  required
                  value={formData.firstName} 
                  onChange={handleChange}
                  disabled={loading}
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100" 
                />
              </div>
              <div>
                <label htmlFor="lastName" className="text-gray-700 text-sm font-medium">
                  Last Name <span className="text-red-500">*</span>
                </label>
                <input 
                  id="lastName" 
                  type="text" 
                  required
                  value={formData.lastName} 
                  onChange={handleChange}
                  disabled={loading}
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100" 
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="email" className="text-gray-700 text-sm font-medium">
                  Email <span className="text-red-500">*</span>
                </label>
                <input 
                  id="email" 
                  type="email" 
                  required
                  value={formData.email} 
                  onChange={handleChange}
                  disabled={loading}
                  placeholder="example@email.com"
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100" 
                />
              </div>
              <div>
                <label htmlFor="password" className="text-gray-700 text-sm font-medium">
                  Password <span className="text-red-500">*</span>
                </label>
                <input 
                  id="password" 
                  type="password" 
                  required
                  minLength={6}
                  value={formData.password} 
                  onChange={handleChange}
                  disabled={loading}
                  placeholder="Min. 6 characters"
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100" 
                />
              </div>
              <div>
                <label htmlFor="confirmPassword" className="text-gray-700 text-sm font-medium">
                  Confirm Password <span className="text-red-500">*</span>
                </label>
                <input 
                  id="confirmPassword" 
                  type="password" 
                  required
                  value={formData.confirmPassword} 
                  onChange={handleChange}
                  disabled={loading}
                  placeholder="Re-enter password"
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100" 
                />
              </div>
            </div>

            {/* Address */}
            <div>
              <label htmlFor="address" className="text-gray-700 text-sm font-medium">
                Home Address <span className="text-red-500">*</span>
              </label>
              <input 
                id="address" 
                type="text" 
                required
                value={formData.address} 
                onChange={handleChange}
                disabled={loading}
                placeholder="Street address"
                className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100" 
              />
            </div>

            {/* Province, District, City */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="province" className="text-gray-700 text-sm font-medium">
                  Province <span className="text-red-500">*</span>
                </label>
                <select 
                  id="province" 
                  required 
                  value={formData.province} 
                  onChange={handleChange}
                  disabled={loading}
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                >
                  <option value="">Select</option>
                  <option value="dhaka">Dhaka</option>
                  <option value="chittagong">Chittagong</option>
                  <option value="rajshahi">Rajshahi</option>
                  <option value="khulna">Khulna</option>
                  <option value="barisal">Barisal</option>
                  <option value="sylhet">Sylhet</option>
                  <option value="rangpur">Rangpur</option>
                  <option value="mymensingh">Mymensingh</option>
                </select>
              </div>
              <div>
                <label htmlFor="district" className="text-gray-700 text-sm font-medium">
                  District <span className="text-red-500">*</span>
                </label>
                <select 
                  id="district" 
                  required 
                  value={formData.district} 
                  onChange={handleChange}
                  disabled={loading}
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                >
                  <option value="">Select</option>
                  <option value="dhaka">Dhaka</option>
                  <option value="gazipur">Gazipur</option>
                  <option value="narayanganj">Narayanganj</option>
                </select>
              </div>
              <div>
                <label htmlFor="city" className="text-gray-700 text-sm font-medium">
                  City <span className="text-red-500">*</span>
                </label>
                <select 
                  id="city" 
                  required 
                  value={formData.city} 
                  onChange={handleChange}
                  disabled={loading}
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                >
                  <option value="">Select</option>
                  <option value="dhaka">Dhaka</option>
                  <option value="mirpur">Mirpur</option>
                  <option value="uttara">Uttara</option>
                </select>
              </div>
            </div>

            {/* NIC & Mobile */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="nic" className="text-gray-700 text-sm font-medium">
                  NIC <span className="text-red-500">*</span>
                </label>
                <input 
                  id="nic" 
                  type="text" 
                  required
                  value={formData.nic} 
                  onChange={handleChange}
                  disabled={loading}
                  placeholder="National ID Card"
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100" 
                />
              </div>
              <div>
                <label htmlFor="mobile" className="text-gray-700 text-sm font-medium">
                  Mobile Number <span className="text-red-500">*</span>
                </label>
                <input 
                  id="mobile" 
                  type="tel" 
                  required
                  value={formData.mobile} 
                  onChange={handleChange}
                  disabled={loading}
                  placeholder="+880 1XXX-XXXXXX"
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100" 
                />
              </div>
            </div>

            {/* Submit button */}
            <div className="pt-4 flex justify-center">
              <button 
                type="submit"
                disabled={loading}
                className="w-full sm:w-1/2 px-6 py-3 text-white font-semibold rounded-md bg-blue-600 hover:bg-blue-700 transition duration-300 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Creating Account...' : 'Register'}
              </button>
            </div>

            {/* Mobile Sign In Link */}
            <div className="md:hidden text-center pt-4">
              <p className="text-gray-600 text-sm mb-2">Already have an account?</p>
              <Link 
                to="/login" 
                className="text-blue-600 font-semibold hover:text-blue-700 transition duration-200"
              >
                Sign In
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '../services/api.jsx';

const fetchProfile = async () => {
  const { data } = await api.get('/profile');
  return data;
};

const Profile = () => {
  const navigate = useNavigate();

  const { data: user, isLoading, isError, error } = useQuery({
    queryKey: ['profile'],
    queryFn: fetchProfile,
    retry: false,
  });

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-full max-w-md p-8 bg-white rounded-xl shadow-md text-center">
          <p className="text-red-600 mb-4">{error.response?.data?.message || 'Failed to load profile'}</p>
          <button onClick={handleLogout} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Login Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="w-full max-w-md p-8 bg-white rounded-xl shadow-md text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">User Profile</h2>
        
        <div className="space-y-4 mb-8 text-left">
          <div className="p-4 bg-gray-50 rounded-lg border">
            <p className="text-sm text-gray-500 mb-1">Name</p>
            <p className="text-lg font-medium text-gray-900">{user?.name}</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg border">
            <p className="text-sm text-gray-500 mb-1">Email</p>
            <p className="text-lg font-medium text-gray-900">{user?.email}</p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="w-full py-2 text-red-600 border border-red-600 rounded-lg hover:bg-red-50 focus:outline-none focus:ring-4 focus:ring-red-200 transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Profile;

import { useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api.jsx';

const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const [email, setEmail] = useState(searchParams.get('email') || '');
  const [otp, setOtp] = useState('');
  const [status, setStatus] = useState('idle'); // idle, verifying, success, error
  const [message, setMessage] = useState('');

  const handleVerify = async (e) => {
    e.preventDefault();
    setStatus('verifying');
    setMessage('');

    if (!email || !otp) {
      setStatus('error');
      setMessage('Please provide both email and 4-digit OTP code.');
      return;
    }

    try {
      const { data } = await api.post('/verify-email', { email, otp });
      setStatus('success');
      setMessage(data.message);
    } catch (err) {
      setStatus('error');
      setMessage(err.response?.data?.message || 'Verification failed');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-full max-w-md p-8 bg-white rounded-xl shadow-md">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">Verify Email</h2>
        <p className="text-center text-sm text-gray-500 mb-6">Enter the 4-digit code sent to your email</p>
        
        {status === 'success' ? (
          <div className="text-center">
            <div className="mb-4 p-3 text-sm flex items-center justify-center text-green-700 bg-green-100 rounded">
              {message}
            </div>
            <Link to="/login" className="inline-block px-6 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition">
              Click Here to Login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleVerify} className="space-y-4">
            {status === 'error' && (
              <div className="p-3 text-sm text-red-700 bg-red-100 rounded">{message}</div>
            )}
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                readOnly={!!searchParams.get('email')}
                className={`w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${!!searchParams.get('email') ? 'bg-gray-100 cursor-not-allowed' : ''}`}
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">4-Digit Code</label>
              <input
                type="text"
                maxLength="4"
                pattern="\d{4}"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="Ex. 1234"
                className="w-full px-4 py-3 mt-1 text-center text-2xl tracking-[0.5em] font-mono border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            
            <button
              type="submit"
              disabled={status === 'verifying'}
              className="w-full py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 disabled:opacity-50"
            >
              {status === 'verifying' ? 'Verifying...' : 'Verify Account'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default VerifyEmail;

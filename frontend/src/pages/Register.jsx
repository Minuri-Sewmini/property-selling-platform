
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
    House,
    User,
    Mail,
    Lock,
    Eye,
    EyeOff
} from 'lucide-react';

function Register() {
    const navigate = useNavigate();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');

        if (password !== confirmPassword) {
            setError('Passwords do not match!');
            return;
        }

        if (password.length < 6) {
            setError('Password must contain at least 6 characters.');
            return;
        }

        setLoading(true);

        try {
            const response = await axios.post(
                'http://localhost:5000/api/auth/register',
                { name, email, password }
            );

            localStorage.setItem('token', response.data.token);
            localStorage.setItem(
                'user',
                JSON.stringify(response.data.user)
            );

            navigate('/');
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Registration failed. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    const passwordLongEnough = password.length >= 6;

    const passwordsMatch =
        confirmPassword.length > 0 &&
        password === confirmPassword;

    const inputClass =
        'w-full bg-white border border-[#DCE5DA] px-4 py-3 text-sm text-gray-800 outline-none focus:border-[#356B45] focus:ring-2 focus:ring-[#356B45]/10 transition';

    const labelClass =
        'block text-sm font-medium text-gray-700 mb-2';

    return (
        <div className="min-h-screen bg-[#F7F9F6] flex flex-col">

            {/* Header */}
            <header className="w-full bg-[#F5F8F3] border-b border-[#E1E9DF]">
                <div className="w-full px-5 sm:px-8 lg:px-12 py-4 flex items-center justify-between">

                    <Link to="/" className="flex items-center gap-2.5">
                        <div className="w-10 h-10 bg-[#356B45] flex items-center justify-center text-white">
                            <House size={22} />
                        </div>

                        <span className="text-xl font-bold text-[#285638]">
                            Houseobay
                        </span>
                    </Link>

                    <Link
                        to="/"
                        className="text-sm text-gray-600 hover:text-[#356B45]"
                    >
                        Back to Home
                    </Link>
                </div>
            </header>

            {/* Register Content */}
            <main className="flex-1 flex items-center justify-center px-4 py-10">

                <div className="w-full max-w-md bg-white border border-[#E1E9DF] p-7 sm:p-10">

                    {/* Heading */}
                    <div className="mb-7">
                        <h1 className="text-2xl font-bold text-gray-900">
                            Create Your Account
                        </h1>

                        <p className="text-sm text-gray-500 mt-2">
                            Join Houseobay and start exploring properties.
                        </p>
                    </div>

                    <form onSubmit={handleRegister} className="space-y-5">

                        {/* Full Name */}
                        <div>
                            <label
                                htmlFor="register-name"
                                className={labelClass}
                            >
                                Full Name
                            </label>

                            <div className="relative">
                                <User
                                    size={18}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    id="register-name"
                                    type="text"
                                    placeholder="Enter your full name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className={`${inputClass} pl-11`}
                                    required
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div>
                            <label
                                htmlFor="register-email"
                                className={labelClass}
                            >
                                Email Address
                            </label>

                            <div className="relative">
                                <Mail
                                    size={18}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    id="register-email"
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className={`${inputClass} pl-11`}
                                    required
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label
                                htmlFor="register-password"
                                className={labelClass}
                            >
                                Password
                            </label>

                            <div className="relative">
                                <Lock
                                    size={18}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    id="register-password"
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="At least 6 characters"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className={`${inputClass} pl-11 pr-12`}
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#356B45]"
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                >
                                    {showPassword
                                        ? <EyeOff size={19} />
                                        : <Eye size={19} />
                                    }
                                </button>
                            </div>

                            {password.length > 0 && (
                                <p className={`text-xs mt-1.5 ${
                                    passwordLongEnough
                                        ? 'text-[#356B45]'
                                        : 'text-gray-500'
                                }`}>
                                    {passwordLongEnough
                                        ? 'Password length looks good'
                                        : `${password.length} of 6 characters`}
                                </p>
                            )}
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label
                                htmlFor="register-confirm"
                                className={labelClass}
                            >
                                Confirm Password
                            </label>

                            <div className="relative">
                                <Lock
                                    size={18}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    id="register-confirm"
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    placeholder="Re-enter your password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className={`${inputClass} pl-11 pr-12`}
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#356B45]"
                                    aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                                >
                                    {showConfirmPassword
                                        ? <EyeOff size={19} />
                                        : <Eye size={19} />
                                    }
                                </button>
                            </div>

                            {confirmPassword.length > 0 && (
                                <p className={`text-xs mt-1.5 ${
                                    passwordsMatch
                                        ? 'text-[#356B45]'
                                        : 'text-red-500'
                                }`}>
                                    {passwordsMatch
                                        ? 'Passwords match'
                                        : 'Passwords do not match'}
                                </p>
                            )}
                        </div>

                        {/* Error */}
                        {error && (
                            <p
                                role="alert"
                                className="text-sm text-red-600 bg-red-50 border border-red-200 p-3"
                            >
                                {error}
                            </p>
                        )}

                        {/* Register Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#356B45] text-white py-3 text-sm font-semibold hover:bg-[#285638] transition disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Creating Account...' : 'Create Account'}
                        </button>

                    </form>

                    {/* Login Link */}
                    <div className="border-t border-[#E8EDE6] mt-7 pt-6 text-center">
                        <p className="text-sm text-gray-500">
                            Already have an account?{' '}

                            <Link
                                to="/login"
                                className="text-[#356B45] font-semibold hover:underline"
                            >
                                Sign In
                            </Link>
                        </p>
                    </div>

                </div>
            </main>

            {/* Footer */}
            <footer className="text-center py-5 border-t border-[#E1E9DF] bg-[#F5F8F3]">
                <p className="text-xs text-gray-500">
                    © 2026 Houseobay. All rights reserved.
                </p>
            </footer>

        </div>
    );
}

export default Register;

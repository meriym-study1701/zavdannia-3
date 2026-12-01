import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useToast } from './Toast';

function Login() {
    const [loginData, setLoginData] = useState({ login: '', password: '' });
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();
    const toast = useToast();

    const handleChange = (e) => {
        setLoginData({ ...loginData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const res = await api.post('/api/login', loginData);
            toast.success('Successfully logged in!');
            navigate('/collections'); // Redirect on success
        } catch (err) {
            if (err.response && err.response.status === 404) {
                toast.error('Such user not found');
            } else if (err.response && err.response.status === 401) {
                toast.error('Invalid login credentials');
            } else {
                toast.error('An unexpected error occurred');
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="login-container">
            <h2>Welcome Back</h2>
            <form onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    name="login" 
                    placeholder="Login" 
                    onChange={handleChange} 
                    required 
                />
                <input 
                    type="password" 
                    name="password" 
                    placeholder="Password" 
                    onChange={handleChange} 
                    required 
                />
                <button type="submit" disabled={isLoading}>
                    {isLoading ? 'Logging in...' : 'Login'}
                </button>
            </form>
            <div className='link-login'>
                <Link to={`/register`}>If u dont have registered yet</Link>
            </div>
        </div>
    );
}

export default Login;

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useToast } from './Toast';

function Register() {
    const [registerData, setRegisterData] = useState({ login: '', password: '', isAdmin: false });
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();
    const toast = useToast();

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setRegisterData((prevData) => ({
            ...prevData,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const res = await api.post('/api/register', registerData);
            toast.success('Registration successful! Please login.');
            navigate('/login'); // Redirect on success
        } catch (err) {
            toast.error(err.response?.data?.error || 'An error occurred during registration');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className='login-container'>
            <h2>Create Account</h2>
            <form onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    name="login" 
                    placeholder="Login" 
                    value={registerData.login} 
                    onChange={handleChange} 
                    required 
                />
                <input 
                    type="password" 
                    name="password" 
                    placeholder="Password" 
                    value={registerData.password} 
                    onChange={handleChange} 
                    required 
                />
                <div className='isAdmin'>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                        <input 
                            type="checkbox" 
                            name="isAdmin" 
                            checked={registerData.isAdmin} 
                            onChange={handleChange} 
                        />
                        <span>Register as Admin</span>
                    </label>
                </div>
                <button type="submit" disabled={isLoading}>
                    {isLoading ? 'Registering...' : 'Register'}
                </button>
            </form>
            <div className='link-login'>
                <Link to={`/login`}>If u have account already</Link>
            </div>
        </div>
    );
}

export default Register;

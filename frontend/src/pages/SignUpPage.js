import { useState } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };
    const navigate = useNavigate()
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            setError(null);
            const response = await axios.post('http://localhost:5000/api/auth/signup', formData, {
                withCredentials: true
            });
            // const response = await axios.post('http://192.168.0.105:5000/api/auth/login', formData, {
            //     withCredentials: true
            // });
            console.log('Account Created successful:', response.data);
            navigate("/dashboard")
            // Add your login success logic here (e.g., redirect or set auth state)
        } catch (err) {
            console.error('SignUp error:', err);
            setError(err.response?.data?.message || 'SignUp failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <SignUpContainer>
            <SignUpCard>
                <h1>SignUp</h1>
                {error && <ErrorMessage>{error}</ErrorMessage>}
                <form onSubmit={handleSubmit}>
                    <InputGroup>
                        <label htmlFor="fullName">Full Name</label>
                        <input
                            type="text"
                            id="fullName"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="Enter your Full Name"
                            required
                        />
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            required
                        />
                    </InputGroup>
                    <InputGroup>
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Enter your password"
                            required
                        />
                    </InputGroup>
                    <LoginButton type="submit" disabled={loading}>
                        {loading ? 'Creating an Account...' : 'Sign Up'}
                    </LoginButton>
                </form>
                <SwitchText>
                    Already have an account?{' '}
                    <span className="switch-link" onClick={() => navigate('/')}>Login</span>
                </SwitchText>
            </SignUpCard>
        </SignUpContainer>
    );
};

export default LoginPage;

const SignUpContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    padding: 20px;
    background-color: #e08181ff;
`;

const SignUpCard = styled.div`
    background: white;
    padding: 2rem;
    border-radius: 10px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    width: 100%;
    max-width: 400px;

    h1 {
        text-align: center;
        color: #333;
        margin-bottom: 1.5rem;
        font-size: 2rem;
    }

    form {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }

    @media (max-width: 480px) {
        padding: 1.5rem;
        h1 {
            font-size: 1.75rem;
        }
    }
`;

const InputGroup = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.5rem;

    label {
        color: #555;
        font-size: 0.9rem;
    }

    input {
        padding: 0.75rem;
        border: 1px solid #ddd;
        border-radius: 4px;
        font-size: 1rem;
        transition: border-color 0.2s;

        &:focus {
            outline: none;
            border-color: #4CAF50;
        }
    }
`;

const LoginButton = styled.button`
    background-color: #4CAF50;
    color: white;
    padding: 0.75rem;
    border: none;
    border-radius: 4px;
    font-size: 1rem;
    cursor: pointer;
    transition: background-color 0.2s;
    margin-top: 1rem;

    &:hover {
        background-color: #45a049;
    }

    &:disabled {
        background-color: #cccccc;
        cursor: not-allowed;
    }

    @media (max-width: 480px) {
        padding: 0.875rem;
    }
`;

const ErrorMessage = styled.div`
    background-color: #ffebee;
    color: #c62828;
    padding: 0.75rem;
    border-radius: 4px;
    margin-bottom: 1rem;
    text-align: center;
    font-size: 0.9rem;
`;

const SwitchText = styled.div`
    text-align: center;
    margin-top: 1rem;
    font-size: 1rem;
    color: #555;
    .switch-link {
        color: #4CAF50;
        cursor: pointer;
        text-decoration: underline;
        margin-left: 4px;
        &:hover {
            color: #388e3c;
        }
    }
    @media (max-width: 480px) {
        font-size: 0.95rem;
    }
`;

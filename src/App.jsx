import { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';

const LoginScreen = () => {
    const { login, token, logout } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const success = await login(email, password); // Defaults to student login
        if (success) alert('Login Successful!');
        else alert('Login Failed');
    };

    if (token) return (
        <div>
            <h1>You are logged in!</h1>
            <button onClick={logout}>Logout</button>
        </div>
    );

    return (
        <form onSubmit={handleSubmit} style={{ padding: 20 }}>
            <h1>Login</h1>
            <input 
                placeholder="Email" 
                value={email} 
                onChange={e => setEmail(e.target.value)} 
                style={{ display: 'block', margin: 10 }}
            />
            <input 
                type="password" 
                placeholder="Password" 
                value={password} 
                onChange={e => setPassword(e.target.value)} 
                style={{ display: 'block', margin: 10 }}
            />
            <button type="submit">Login</button>
        </form>
    );
};

function App() {
    return (
        <AuthProvider>
            <LoginScreen />
        </AuthProvider>
    );
}

export default App;
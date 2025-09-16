// src/pages/LoginPage.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth'; // Importer le hook


const LoginPage: React.FC = () => {
    const [usernameOrEmail, setUsernameOrEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login, error, isLoading, setError } = useAuth(); // Utiliser le hook useAuth
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null); // Clear previous errors via hook setter

        const success = await login({ usernameOrEmail, password });
        if (success) {
            navigate('/profile'); // Rediriger vers le profil après une connexion réussie
        }
        // L'erreur est déjà gérée et stockée dans le hook si la connexion échoue
    };

    return (
        <div
            className='relative flex items-center justify-center h-screen w-screen overflow-hidden bg-center bg-cover bg-no-repeat'
            style={{ backgroundImage: "url('images/bg2.jpg')" }}
        >
            <div className='relative opacity-75 rounded-lg shadow-xl flex items-center justify-center p-8' style={{ width: '1200px', height: '700px' }}>
                <div className='max-w-md w-full '>
                    <div className="p-8 rounded-lg text-center max-w-sm mx-auto bg-cover bg-center" style={{backgroundImage : "url('images/bg2.jpg')"}}>
                        <h2 className='text-black font-bold text-2xl'>Se connecter</h2>
                    </div>
                    {error && <p style={{ color: 'red' }}>{error}</p>}
                    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-lg text-center max-w-sm mx-auto">
                        <div style={{ marginBottom: '15px' }}>
                            <input
                                type="text"
                                id="usernameOrEmail"
                                placeholder='Email or User name'
                                value={usernameOrEmail}
                                onChange={(e) => setUsernameOrEmail(e.target.value)}
                                required
                                className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div style={{ marginBottom: '15px' }}>
                            <input
                                type="password"
                                id="password"
                                placeholder='Password'
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <button type="submit" disabled={isLoading} style={{ width: '100%', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                            {isLoading ? 'Connexion en cours...' : 'Connexion'}
                        </button>
                    </form>
                </div>

            </div>
            <div className="absolute bottom-4 text-gray-400 text-sm">
                &copy; 2025  All rights reserved | Created by <a href="#" className="text-blue-400 hover:underline">Niaina</a>
            </div>

        </div>
    );
};

export default LoginPage;
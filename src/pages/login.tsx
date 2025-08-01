import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png';
import { Mail, Lock, Eye, EyeOff, ArrowLeft } from 'lucide-react'
import { FaGoogle, FaFacebookF } from "react-icons/fa";


export default function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();
    const handleLogin = (event: React.FormEvent) => {
        event.preventDefault(); 
        navigate('/home');
    };

    return (
        <div className="flex flex-col items-center justify-center">

            <div className="w-full max-w-sm h-15 relative flex justify-center items-center mb-9 border-b-2 border-gray-300">
                <button type="button" aria-label="Voltar" className="absolute left-2 ml-7">
                    <ArrowLeft className="h-6 w-6" />
                </button>
                <h1 className="text-xl font-medium text-center">
                    Entrar
                </h1>
            </div>

            <img src={logo} alt="Logo da Elektro" className="mx-auto w-82.5 h-auto" />

            <form onSubmit={handleLogin} className="flex space-y-3 flex-col items-center justify-center max-w-sm p-0">
                <div className="flex w-81.5 h-10 items-end border-b-2 border-gray-300 ">
                    <Mail className="w-5 h-5 mr-2 mb-0.5" />
                    <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        className="w-full bg-transparent border-none focus:outline-none placeholder-gray-400"
                        placeholder="Digite seu email"
                    />
                </div>

                <div className="flex w-81.5 h-10 items-end border-b-2 border-gray-300 ">
                    <Lock className="w-5 h-5 mr-2 mb-0.5" />
                    <input
                        id="password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        required
                        className="w-full bg-transparent border-none focus:outline-none placeholder-gray-400"
                        placeholder="Digite sua senha"
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="mb-0.5"
                        aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                    >
                        {showPassword ? (
                            <Eye className="w-5 h-5" />
                        ) : (
                            <EyeOff className="w-5 h-5" />
                        )}
                    </button>
                </div>

                <div className="w-80 text-right">
                    <a href="#" className="text-sm font-medium text-gray-600 underline">
                        Esqueci minha senha
                    </a>
                </div>

                <div className="w-47 h-10 p-2.5 bg-zinc-800 rounded-2xl flex items-center gap-2.5">
                    <button type="submit" className="w-full text-gray-300 justify-center text-sm font-medium">
                        Entrar
                    </button>
                </div>
            </form >
            <div className="w-80 mt-8">
                <div className="relative flex items-center">
                    <div className="flex-grow border-1 border-gray-950"></div>
                    <span className="flex-shrink mx-4 text-sm text-gray-950">ou</span>
                    <div className="flex-grow border-1 border-gray-950"></div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-9">
                    <div className="flex justify-center">
                        <button type="button" aria-label="Login com Facebook" className="flex h-17 w-17 items-center justify-center rounded-full bg-zinc-800 text-white transition-colors hover:bg-zinc-700">
                            <FaFacebookF className="h-5 w-5" />
                        </button>
                    </div>
                    <div className="flex justify-center">
                        <button type="button" aria-label="Login com Google" className="flex h-17 w-17 items-center justify-center rounded-full bg-zinc-800 text-white transition-colors hover:bg-zinc-700">
                            <FaGoogle className="h-5 w-5" />
                        </button>
                    </div>
                </div>
            </div>

            <div className="w-80 text-center mt-10">
                <a href="/cadastro" className="text-sm font-medium text-sky-700 underline">
                    Não possui cadastro? Cadastre-se!
                </a>
            </div>
        </div >
    );
}
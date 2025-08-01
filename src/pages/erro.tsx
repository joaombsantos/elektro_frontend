import React from 'react';
import { useNavigate } from 'react-router-dom';
import errorImage from "../assets/error.jpg";
import { ArrowLeft } from "lucide-react";

export default function Erro() {
    const navigate = useNavigate();

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-4">

            <img src={errorImage} alt="Imagem de erro 404" className="w-full max-w-sm" />
            
            <button
                type="button"
                onClick={() => navigate('/home')}
                className="fixed bottom-8 right-8 flex h-14 w-14 items-center justify-center rounded-full bg-zinc-200 text-zinc-800 transition-colors hover:bg-zinc-300 shadow-lg"
                aria-label="Voltar para a página inicial"
            >
                <ArrowLeft className="h-7 w-7" />
            </button>
        </div>
    );
}

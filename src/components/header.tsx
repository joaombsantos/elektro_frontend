import { useState } from 'react';
import { Menu, ShoppingCart, User } from "lucide-react";
import { useNavigate } from 'react-router-dom';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();
    return (
        <>
            <header className="flex w-full items-center justify-between bg-zinc-800 px-6 text-white h-17.5 rounded-b-2xl">
                <button
                    type="button"
                    aria-label="Abrir Menu"
                    onClick={() => setIsMenuOpen(true)}
                >
                    <Menu className="h-6 w-6" />
                </button>
                <button type="button" aria-label="Carrinho de Compras">
                    <ShoppingCart className="h-6 w-6" />
                </button>
            </header>

            {isMenuOpen && (
                <div 
                    className="fixed inset-0 bg-black/50 z-40"
                    onClick={() => setIsMenuOpen(false)}
                ></div>
            )}

            <div
                onClick={(e) => e.stopPropagation()}
                className={`fixed top-0 left-0 h-full w-55 bg-gray-50 shadow-lg transform transition-transform duration-300 ease-in-out z-50 ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}
            >
                <div className="flex items-center justify-between p-4 text-white bg-zinc-800 h-17.5">
                    <div className="flex items-center gap-3">
                        <User className="h-6 w-6" />
                        <span className="font-semibold text-lg">Usuário</span>
                    </div>
                    <button
                        type="button"
                        aria-label="Fechar Menu"
                        onClick={() => setIsMenuOpen(false)}
                    >
                    </button>
                </div>

                <nav className="flex flex-col p-4 space-y-2">
                    <a href="" className="p-2 border-b-2 border-gray-300 pb-3">Editar dados</a>
                    <a href="" className="p-2 border-b-2 border-gray-300 pb-3">Meus pedidos</a>
                    <a href="" className="p-2 border-b-2 border-gray-300 pb-3">Meus produtos</a>
                    <a href="" className="p-2 rounded-md">Meu carrinho</a>
                </nav>

                <div className="absolute bottom-0 left-0 w-full p-4 border-zinc-700">
                    <a href="" className="p-2 rounded-md hover:bg-zinc-700 transition-colors w-full block">Sair</a>
                </div>
            </div>

            {isMenuOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-[-1]"
                    onClick={() => navigate('/login')}
                ></div>
            )}
        </>
    )
}
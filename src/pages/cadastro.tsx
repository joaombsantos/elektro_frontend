import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from "lucide-react";
import { FaGoogle, FaFacebookF } from "react-icons/fa";

export default function Cadastro() {

    const navigate = useNavigate();

    return (
        <div className="flex flex-col items-center justify-center">
            <div className="w-full max-w-sm h-15 relative flex justify-center items-center mb-9 border-b-2 border-gray-300">
                <button onClick={() => navigate('/login')} type="button" aria-label="Voltar" className="absolute left-2 ml-7">
                    <ArrowLeft className="h-6 w-6" />
                </button>
                <h1 className="text-xl font-medium text-center">
                    Cadastrar-se
                </h1>
            </div>

            <div className="w-80 mt-8">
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
                <div className="relative flex items-center">
                    <div className="flex-grow border-1 border-gray-950"></div>
                    <span className="flex-shrink mx-4 text-sm text-gray-950">ou</span>
                    <div className="flex-grow border-1 border-gray-950"></div>
                </div>
            </div>

            <form action="" className="flex space-y-9 flex-col mt-9 items-center justify-center max-w-sm">
                <div className="w-81.5 h-10 items-end">
                    <label htmlFor="">Nome</label>
                    <div className="border-b-2 border-gray-300">
                        <input
                            id="name"
                            name="name"
                            type="text"
                            required
                            className="w-full bg-transparent border-none  focus:outline-none placeholder-gray-400"
                            placeholder="Digite seu nome completo"
                        />
                    </div>
                </div>
                <div className="w-81.5 h-10 items-end ">
                    <label htmlFor="">CPF</label>
                    <div className="border-b-2 border-gray-300">
                        <input
                            id="cpf"
                            name="cpf"
                            type="text"
                            required
                            className="w-full bg-transparent border-none  focus:outline-none placeholder-gray-400"
                            placeholder="Digite seu CPF"
                        />
                    </div>
                </div>
                <div className="w-81.5 h-10 items-end ">
                    <label htmlFor="">Telefone</label>
                    <div className="border-b-2 border-gray-300">
                        <input
                            id="cellphone"
                            name="cellphone"
                            type="text"
                            required
                            className="w-full bg-transparent border-none  focus:outline-none placeholder-gray-400"
                            placeholder="Digite seu telefone"
                        />
                    </div>
                </div>
                <div className="w-81.5 h-10 items-end ">
                    <label htmlFor="">E-mail</label>
                    <div className="border-b-2 border-gray-300">
                        <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            className="w-full bg-transparent border-none  focus:outline-none placeholder-gray-400"
                            placeholder="Digite seu e-mail"
                        />
                    </div>
                </div>
                <div className="w-81.5 h-10 items-end">
                    <label htmlFor="">Senha</label>
                    <div className="border-b-2 border-gray-300">
                        <input
                            id="password"
                            name="password"
                            type="password"
                            required
                            className="w-full bg-transparent border-none  focus:outline-none placeholder-gray-400"
                            placeholder="Digite sua senha"
                        />
                    </div>
                </div>
                <div className="w-81.5 h-10 items-end ">
                    <label htmlFor="">Confirme sua senha</label>
                    <div className="border-b-2 border-gray-300">
                        <input
                            id="password"
                            name="password"
                            type="password"
                            required
                            className="w-full bg-transparent border-none  focus:outline-none placeholder-gray-400"
                            placeholder="Confirme sua senha"
                        />
                    </div>
                </div>
                <div className="w-47 h-10 p-2.5 bg-zinc-800 rounded-2xl flex items-center gap-2.5">
                    <button type="submit" className="w-full text-gray-300 justify-center text-sm font-medium">
                        Cadastrar-se!
                    </button>
                </div>
            </form >
        </div>
    )
}

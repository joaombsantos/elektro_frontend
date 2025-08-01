import Header from "../components/header";
import logo from '../assets/logo.png';
import slide1 from "../assets/slide1.png"
import slide2 from "../assets/slide2.png";
import slide3 from "../assets/slide3.png";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

import Categorias from "../components/categorias";
import cat1 from '../assets/cat1.png';
import cat2 from '../assets/cat2.png';
import cat3 from '../assets/cat3.png';
import cat4 from '../assets/cat4.png';
import cat5 from '../assets/cat5.png';
import cat6 from '../assets/cat6.png';
import cat7 from '../assets/cat7.png';
import cat8 from '../assets/cat8.png';

import Card from "../components/card";
import pvc1 from "../assets/pvc1.png";
import pvc2 from "../assets/pvc2.png";
import pvc3 from "../assets/pvc3.png";
import pvc4 from "../assets/pvc4.png";
import pvc5 from "../assets/pvc5.png";
import des1 from "../assets/des1.png";
import des2 from "../assets/des2.png";
import des3 from "../assets/des3.png";
import des4 from "../assets/des4.png";
import des5 from "../assets/des5.png";
import mv1 from "../assets/mv1.png";
import mv2 from "../assets/mv2.png";
import mv3 from "../assets/mv3.png";
import mv4 from "../assets/mv4.png";
import mv5 from "../assets/mv5.png";

import { FaFacebookF, FaInstagram, FaTiktok, FaTwitter, FaLinkedin } from "react-icons/fa";



export default function Home() {
    return (
        <div className="flex flex-col justify-center">
            <Header />
            <div className="flex justify-center mt-6">
                <img src={logo} alt="Logo da Eleketro" className="w-8.5 h-8.5 " />
                <h1 className="justify-start text-amber-500 text-2xl font-bold">Bem-vindo à Elektro!</h1>
            </div>
            <div className="flex justify-center">
                <div className="mt-6 w-87 h-52.5 flex flex-col justify-center items-center px-4 border-b-2 border-gray-300">
                    <div className="w-full h-47.5 max-w-lg aspect-video relative pb-1">
                        <Swiper
                            className="w-full h-full"
                            modules={[Autoplay, Pagination]}
                            slidesPerView={1}
                            spaceBetween={30}
                            centeredSlides={true}
                            loop={true}
                            autoplay={{
                                delay: 3000,
                                disableOnInteraction: false,
                            }}
                            pagination={{
                                clickable: false,
                                el: '.custom-pagination-container'
                            }}
                            allowTouchMove={false}
                        >
                            <SwiperSlide>
                                <img src={slide1} alt="Imagem do carrossel 1" className="w-full h-full object-cover rounded-lg" />
                            </SwiperSlide>
                            <SwiperSlide>
                                <img src={slide2} alt="Imagem do carrossel 2" className="w-full h-full object-cover rounded-lg" />
                            </SwiperSlide>
                            <SwiperSlide>
                                <img src={slide3} alt="Imagem do carrossel 3" className="w-full h-full object-cover rounded-lg" />
                            </SwiperSlide>
                        </Swiper>
                    </div>
                    <div className="mySwiper custom-pagination-container flex justify-center pb-5"></div>
                </div>
            </div>
            <style>
                {`
                    .mySwiper .swiper-pagination {
                        width: 12px;
                        height: 12px;
                        bottom: 0px !important;
                    }
                    .mySwiper .swiper-pagination-bullet-active {
                        background-color: #27272a !important;
                    }
                `}
            </style>

            <h2 className="flex ml-8 mt-5 text-black ">
                Categorias Elektro
            </h2>

            <div className="mt-2 w-full max-w-lg px-4">
                <div className="grid grid-cols-4 gap-x-4 gap-y-6">
                    <Categorias imagem={cat1} text={"Celulares"} />
                    <Categorias imagem={cat2} text={"Notebooks"} />
                    <Categorias imagem={cat3} text={"Tablets"} />
                    <Categorias imagem={cat4} text={"Periféricos"} />
                    <Categorias imagem={cat5} text={"TVs"} />
                    <Categorias imagem={cat6} text={"Acessórios"} />
                    <Categorias imagem={cat7} text={"PCs"} />
                    <Categorias imagem={cat8} text={"Smartwatches"} />
                </div>
            </div>

            <h2 className="flex ml-8 mt-5 text-black pb-2 border-b-2 border-gray-300 w-81.5">
                Para você
            </h2>

            <div className="mt-4 w-full">
                <div className="pl-4">
                    <Swiper
                        slidesPerView={2}
                        spaceBetween={16}
                        className="ParaVoce"
                    >
                        <SwiperSlide className="w-auto">
                            <Card imagem={pvc1} text="Celular" price="R$ 800,00" />
                        </SwiperSlide>
                        <SwiperSlide className="w-auto">
                            <Card imagem={pvc2} text="Capa protetora" price="R$ 20,00" />
                        </SwiperSlide>
                        <SwiperSlide className="w-auto">
                            <Card imagem={pvc3} text="Carregador" price="R$ 50,00" />
                        </SwiperSlide>
                        <SwiperSlide className="w-auto">
                            <Card imagem={pvc4} text="Mousepad" price="R$ 60,00" />
                        </SwiperSlide>
                        <SwiperSlide className="w-auto">
                            <Card imagem={pvc5} text="Teclado" price="R$ 120,00" />
                        </SwiperSlide>
                    </Swiper>
                </div>
            </div>
            <h2 className="flex ml-8 mt-5 text-black pb-2 border-b-2 border-gray-300 w-81.5">
                Produtos em destaque
            </h2>

            <div className="mt-4 w-full">
                <div className="pl-4">
                    <Swiper
                        slidesPerView={2}
                        spaceBetween={16}
                        className="Destaque"
                    >
                        <SwiperSlide className="w-auto">
                            <Card imagem={des1} text="Smart TV" price="R$ 1400,00" />
                        </SwiperSlide>
                        <SwiperSlide className="w-auto">
                            <Card imagem={des2} text="Monitor" price="R$ 750,00" />
                        </SwiperSlide>
                        <SwiperSlide className="w-auto">
                            <Card imagem={des3} text="Headset" price="R$ 250,00" />
                        </SwiperSlide>
                        <SwiperSlide className="w-auto">
                            <Card imagem={des4} text="Tablet" price="R$ 300,00" />
                        </SwiperSlide>
                        <SwiperSlide className="w-auto">
                            <Card imagem={des5} text="Notebook" price="R$ 900,00" />
                        </SwiperSlide>
                    </Swiper>
                </div>
            </div>
            <h2 className="flex ml-8 mt-5 text-black pb-2 border-b-2 border-gray-300 w-81.5">
                Mais vendidos
            </h2>

            <div className="mt-4 w-full">
                <div className="pl-4">
                    <Swiper
                        slidesPerView={2}
                        spaceBetween={16}
                        className="MaisVendidos"
                    >
                        <SwiperSlide className="w-auto">
                            <Card imagem={mv1} text="Smartphone" price="R$ 3200,00" />
                        </SwiperSlide>
                        <SwiperSlide className="w-auto">
                            <Card imagem={mv2} text="Smartwatch" price="R$ 900,00" />
                        </SwiperSlide>
                        <SwiperSlide className="w-auto">
                            <Card imagem={mv3} text="Mouse" price="R$ 50,00" />
                        </SwiperSlide>
                        <SwiperSlide className="w-auto">
                            <Card imagem={mv4} text="Fone de ouvido" price="R$ 50,00" />
                        </SwiperSlide>
                        <SwiperSlide className="w-auto">
                            <Card imagem={mv5} text="Caixa de som" price="R$ 300,00" />
                        </SwiperSlide>
                    </Swiper>
                </div>
            </div>

            <div className="w-full h-44 mt-8 flex flex-col items-center justify-center bg-orange-400">
                <p>
                    Siga-nos nas redes sociais!
                </p>
                <div className="flex gap-2 mt-4">
                    <FaFacebookF className="h-6 w-6"/>
                    <FaInstagram className="h-6 w-6"/>
                    <FaTiktok className="h-6 w-6"/>
                    <FaTwitter className="h-6 w-6"/>
                    <FaLinkedin className="h-6 w-6"/>
                </div>
            </div>
        </div>
    );
}
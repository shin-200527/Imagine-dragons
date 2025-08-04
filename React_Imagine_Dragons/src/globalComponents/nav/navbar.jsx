import { Link } from "react-router-dom";
import "../../index.css"
import { useState } from "react";
import logo from "./logo.png"

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-black py-4">
            <div className="container mx-auto flex justify-between items-center">
                <img src={logo} alt="Логотип" className="h-10" />
                <ul className="flex space-x-8 text-white text-roboto_mono">
                    <li>
                        <button>
                        <Link to="/obzor">Обзор</Link>

                        </button>
                    </li>
                    <li><button><Link to="/music">Музыка</Link></button></li>
                    <li><button>Аудитория</button></li>
                    <li><button><Link to="/">Профиль</Link></button></li>
                </ul>

                <div className="relative inline-block text-left">
                    <button
                        className="px-4 py-1 border-[0.5px]  text-roboto_mono  border-white text-white rounded-[5px]"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        Русский
                    </button>

                    {isOpen && (
                        <div className="absolute bg-white w-full  text-roboto_mono text-black rounded-[5px] ">
                            <ul>
                                <li className="px-4 py-1 cursor-pointer">English</li>
                            </ul>
                        </div>
                    )}
                </div>


            </div>
        </nav>
    );
}
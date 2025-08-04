import { useState } from 'react';
import { Overview } from "./overview/overview";
import { About } from './about/About&Contacts';
import "./index.css"

export const Main = () => {
    const [activeTab, setActiveTab] = useState('overview');

    const tabClass = (tab) => `
    relative text-roboto_mono py-2 transition-all duration-300 ease-in-out 
    after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2
    after:h-[2px] after:bg-black after:transition-all after:duration-300 after:ease-in-out
    ${activeTab === tab ? "font-bold text-black after:w-6" : "font-thin text-gray-500 after:w-0"}`;



    return (
        <div className="bg-white">
            <div className="container mx-auto">
                <div className="flex py-9">
                    <button className={tabClass("overview")} onClick={() => setActiveTab("overview")}>
                        Overview
                    </button>
                    <button className={`ms-10 ${tabClass("about")}`} onClick={() => setActiveTab("about")}>
                        About & Contacts
                    </button>

                </div>

                <div className={`transition-opacity duration-500 ${activeTab === "overview" ? "opacity-100" : "opacity-0 h-0 overflow-hidden"}`}>
                    {activeTab === "overview" && <Overview />}
                </div>

                <div className={`transition-opacity duration-500 ${activeTab === "about" ? "opacity-100" : "opacity-0 h-0 overflow-hidden"}`}>
                    {activeTab === "about" && <About />}
                </div>
            </div>
        </div>
    );
};

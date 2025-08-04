import { useState } from "react";

export const Music = () => {
    const [activeTab, setActiveTab] = useState('Songs');

    const tabClass = (tab) => `
    relative text-roboto_mono py-2 transition-all duration-300 ease-in-out 
    after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2
    after:h-[2px] after:bg-black after:transition-all after:duration-300 after:ease-in-out
    ${activeTab === tab ? "font-bold text-black after:w-6" : "font-thin text-gray-500 after:w-0"}`;
    return (
        <main className="bg-white">
            <div className="container text-gotham mx-auto">
                <p className="text-3xl py-[38px] text-gotham-bold">
                    Music
                </p>
                <div className="flex">
                    <button className={tabClass("Songs")} onClick={() => setActiveTab("Songs")}>
                        Songs
                    </button>
                    <button className={`ms-10 ${tabClass("Releases")}`} onClick={() => setActiveTab("Releases")}>
                        Releases
                    </button>
                    <button className={`ms-10 ${tabClass("Playlists")}`} onClick={() => setActiveTab("Playlists")}>
                        Playlists
                    </button>
                </div>
                {/* <div>
                    <div className={`transition-opacity duration-500 ${activeTab === "Songs" ? "opacity-100" : "opacity-0 h-0 overflow-hidden"}`}>
                        {activeTab === "Songs" && <Songs/>}
                    </div>
                    <div className={`transition-opacity duration-500 ${activeTab === "Releases" ? "opacity-100" : "opacity-0 h-0 overflow-hidden"}`}>
                        {activeTab === "Release" && <Releases />}
                    </div>
                    <div className={`transition-opacity duration-500 ${activeTab === "Playlists" ? "opacity-100" : "opacity-0 h-0 overflow-hidden"}`}>
                        {activeTab === "Playlists" && <Playlists />}
                    </div>
                </div> */}
            </div>
        </main>
    )
}
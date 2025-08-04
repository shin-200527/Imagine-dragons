import { useState } from "react";
import { Release } from "./reales/realease";
import { Message } from "./message/message";

export const Artist_pick = () => {
    const [activeTab, setActiveTab] = useState("left");

    return (
        <div className="w-2/5 ms-[50px] pe-[10px]">
            <p className="font-bold text-roboto_mono mb-6">Artist pick</p>
            <div className="border border-black rounded-[5px] px-3 py-4">
                <div className="flex justify-center text-roboto_mono">
                    <button
                        onClick={() => setActiveTab("left")}
                        className={`pb-1 text-xs transition-all duration-300 ${activeTab === "left"
                            ? "border-b-2 border-black  font-bold w-[20px] flex justify-center"
                            : "w-[20px] flex justify-center font-thin"
                            }`}
                    >
                        Release
                    </button>
                    <button
                        onClick={() => setActiveTab("right")}
                        className={`pb-1 text-xs transition-all duration-300 ms-[50px] ${activeTab === "right"
                            ? "border-b-2 border-black font-bold w-[20px] flex justify-center"
                            : "w-[20px] flex justify-center font-thin"
                            }`}
                    >
                        Message
                    </button>
                </div>
                <div>
                    {activeTab === "left" && (
                        <Release />
                    )}
                    {activeTab === "right" && <Message />}
                </div>
            </div>
            <div className="mt-5 flex justify-center items-center">
                <button className=" border border-gray-400 text-xs text-roboto_mono py-2 px-3 rounded-[5px]">
                    Save pick
                </button>
            </div>
        </div>
    );
};
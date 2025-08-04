import { useState } from "react";
import { BtnToggle } from "../../../header/button/button";
import insta from "./insta.png";
import tiktok from "./tiktok.png";

export const Info = () => {
    const [isEditing, setIsEditing] = useState(false);
    const [text, setText] = useState({ insta: "", tiktok: "" });
    const [prevText, setPrevText] = useState({ insta: "", tiktok: "" });

    const handleToggleClick = () => {
        setPrevText(text);
        setIsEditing((prev) => !prev);
    };

    const SaveCancel = () => {
        if (!isEditing) return null;
        return (
            <div className="absolute bottom-23 mt-5 left-0 ms-13 bg-white p-2 z-10  rounded">
                <button
                    className="border text-xs border-gray-400 rounded-[5px] px-4 py-1"
                    onClick={() => {
                        setPrevText(text);
                        setIsEditing(false);
                    }}
                >
                    Save
                </button>
                <button
                    className="text-red-500 text-xs ms-5"
                    onClick={() => {
                        setText(prevText);
                        setIsEditing(false);
                    }}
                >
                    Cancel
                </button>
            </div>
        );
    };

    return (
        <div className="ms-[52px] w-1/3 relative text-roboto_mono mt-2 mb-3">
            <div>
                <div className="flex justify-between">
                    <p className="font-bold">Info</p>
                    <div className="w-5 cursor-pointer" onClick={handleToggleClick}>
                        <BtnToggle />
                    </div>
                </div>

                <div className="text-[10px] mb-2">
                    Add additional links to your profile so fans can learn more about you.
                </div>

                <div className="space-y-3">
                    <div className="flex items-center gap-2 ">
                        <img src={insta} alt="Instagram" className="w-[12px] h-[12px]" />
                        <p className="text-gray-400 text-xs">Instagram</p>
                        <input
                            type="text"
                            disabled={!isEditing}
                            className={`px-1 text-[10px] bg-white outline-none ${isEditing ? "border border-gray-300 rounded" : ""
                                }`}
                            value={text.insta}
                            onChange={(e) => setText({ ...text, insta: e.target.value })}
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <img src={tiktok} alt="TikTok" className="w-[12px] h-[12px]" />
                        <p className="text-gray-400 text-xs">TikTok</p>
                        <input
                            type="text"
                            disabled={!isEditing}
                            className={`px-1 text-[10px] bg-white outline-none ${isEditing ? "border border-gray-300 rounded" : ""
                                }`}
                            value={text.tiktok}
                            onChange={(e) => setText({ ...text, tiktok: e.target.value })}
                        />
                    </div>
                </div>
            </div>

            {SaveCancel()}
        </div>
    );
};

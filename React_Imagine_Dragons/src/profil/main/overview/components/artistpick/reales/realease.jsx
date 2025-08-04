import { useState } from "react";
import calendar from "./calendar.svg";
import { ReleaseButton } from "./realeseButton/realeseButton";

export const Release = () => {
    const [selectedOption, setSelectedOption] = useState("");
    return (
        <div className=" text-roboto_mono">
            <div className="flex pt-5">
                <div className="w-1/2 pe-2 ">
                    <span className="text-[10px]">Type</span> <br />
                    <select
                        value={selectedOption}
                        onChange={(e) => setSelectedOption(e.target.value)}
                        className={`w-full text-xs border border-black py-2 mt-2 rounded-[5px] mb-3 px-2 ${selectedOption === "" ? "text-gray-400" : "text-black"
                            }`}
                        aria-label="Large select example"
                    >
                        <option value="" disabled>
                            Album, single, EP
                        </option>
                        <option value="1">Album</option>
                        <option value="2">Single</option>
                        <option value="3">Extended Play</option>
                    </select>
                    <span className="text-[10px]">Release date</span> <br />
                    <div className="relative">
                        <input
                            type="text"
                            className="py-2 border border-black rounded-[5px] px-2 text-xs w-full "
                            placeholder="Add release date"
                            aria-label="Release date"
                            aria-describedby="visible-addon"
                        />
                        <img src={calendar} className="absolute bottom-2 right-2" alt="Calendar icon" />
                    </div>
                </div>
                <div className="w-1/2 ps-2">
                    <span className="text-[10px]">Name</span> <br />
                    <input
                        type="text"
                        placeholder="Album name"
                        className="text-xs py-2 mt-2 mb-3 w-full border border-black rounded-[5px] px-2"
                    />
                </div>
            </div>
            <div className="my-6">
                <ReleaseButton />
            </div>
        </div>
    );
};
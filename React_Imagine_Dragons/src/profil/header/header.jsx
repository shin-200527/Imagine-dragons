import "../../index.css";
import bgimage from "./../header/profile.png";
import verified from "./../header/verified.png";
import { BtnToggle } from "./button/button.jsx";

export const Header = () => {
    return (
        <div className="bg-black">
            <div className="container mx-auto relative">
                <img src={bgimage} alt="" className="w-full" />

                <div className="absolute flex  bottom-[97px] text-white text-gotham uppercase items-center left-0 gap-2">
                    artist
                    <img src={verified} alt="verified" className="w-5 h-5" />
                </div>

                <div className="absolute flex bottom-[40px] text-white items-center left-0 gap-4">
                    <p className="text-[45px] text-gotham-bold">Imagine Dragons</p>
                    <p className="mt-4">
                        <BtnToggle />
                    </p>
                </div>
                <div className="absolute bottom-16 text-gotham text-white text-xs items-center bottom-[104px] gap-2 right-0 uppercase">
                    Monthly listeners
                </div>
                <div className="absolute bottom-10 text-gotham text-white items-center bottom-[69px] gap-4 right-0 uppercase">
                    200,650
                </div>
            </div>
        </div>
    );
};

import { useState } from "react";
import Kim from "./Frame9.png";
import Yetter from "./Frame10.png";
import Liman from "./Frame11.png";
import Trash from "./trash.png";
import { BtnToggle2 } from "../../overview/components/button/button";

export const ImageGallery = () => {
    const [show, setShow] = useState(false);

    const TrashIcon= ({ src, alt }) => (
        <div className="relative w-full h-full overflow-hidden">
            <img src={src} alt={alt} className="w-full h-full object-cover" />

            {show && (
                <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center transition duration-300">
                    <img
                        src={Trash}
                        alt="Trash"
                        className="w-[53px] h-[53px] opacity-100 transition-opacity duration-300"
                    />
                </div>
            )}
        </div>
    );

    return (
        <div className="w-3/5">
            <div className="text-roboto_mono pb-3 flex justify-between">
                Image gallery
                <div className="pe-3">
                    <BtnToggle2 onToggle={() => setShow((prev) => !prev)} />
                </div>
            </div>

            <div className="flex">
                <div className="">
                    <img src={Kim} alt="Main" className="w-full h-full"/>
                </div>
                <div className="ms-3 grid content-between">
                    <div className="">
                        <img src={Yetter} alt="Yetter" />
                    </div>
                    <div className="">
                        <TrashIcon src={Liman} alt="Liman" />
                    </div>
                </div>
            </div>
        </div>
    );
};

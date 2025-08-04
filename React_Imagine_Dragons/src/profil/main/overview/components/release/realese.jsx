import Hell from "../../img/Frame4.png"
import reflection from "../../img/Frame17.png"
import { BtnToggle2 } from "../button/button";

export const Reales = () => {
    return (
        <div className=" flex items-end w-3/4">
            <div className="w-1/3 flex items-end">
                <div className=" flex items-center">
                    <button className="bg-gray-300 py-6 px-8 text-5xl">
                        +
                    </button>
                    <p className="ms-3 text-roboto_mono">
                        Add Artist pick
                    </p>
                </div>
            </div>
            <div className="w-1/3 ">
                <p className="font-bold text-16 text-roboto_mono">Latest release</p>
                <div className="flex items-center mt-1">
                    <button className="">
                        <img src={Hell} alt="" className="w-full" />
                    </button>
                    <div className="leading-none ms-3 ">
                        <span className="font-bold text-xs text-gotham-bold">Hell And Silence EP</span> <br />
                        <span className="text-[9px] text-gotham">Album</span> <br />
                        <span className="text-[9px] text-gotham">28 Nov 2024</span>
                    </div>
                </div>
            </div>
            <div className="w-1/3 ">
                <div className="flex justify-between">
                    <p className="font-bold text-16 text-roboto_mono">Future release</p>
                    <BtnToggle2 />
                </div>
                <div className="flex items-center mt-1">
                    <button className="">
                        <img src={reflection} alt="" className="" />
                    </button>
                    <div className="ms-3">
                        <p className="text-xs text-gotham-bold">Reflections (From The Vault Of Smoke + Mirrors)</p>
                        <p className="text-[9px] text-gotham">Album</p>
                    </div>
                </div>
                <p className="font-sans text-[10px] text-gotham">Release 30 Apr 2025</p>
            </div>
        </div>
    );
}
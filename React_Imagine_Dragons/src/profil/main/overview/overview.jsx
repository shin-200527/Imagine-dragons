// import { useState } from "react";
import { BtnToggle2 } from "./components/button/button";
import { Reales } from "./components/release/realese";
import { Popular } from "./components/popular/popular";
import { Artist_pick } from "./components/artistpick/artist-pick";
import "./index.css";
import { SingleEps } from "./components/singleEps/singleEps";

export const Overview = () => {
    return (
        <>
            <div className="flex mb-9 justify-between">
                <Reales />
                <div className="flex justify-between w-[23%]">
                    <div className="text-roboto_mono font-bold">Artist message</div>
                    <BtnToggle2 />
                </div>
            </div>
            <div className="mb-6 flex">
                <Popular />
                <Artist_pick />
            </div>
            <div className="mb-6 ">
                <SingleEps />
            </div>
        </>
    )
}
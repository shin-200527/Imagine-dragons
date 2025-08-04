import { Playlist } from "./addTrackList";
import { useState } from "react";
import { music } from "./track";

export const ReleaseButton = () => {
    const [trackIndex, setTrackIndex] = useState(0); 
    const [tracks, setTracks] = useState([]); 

    const handleAddTrack = () => {
        if (trackIndex < music.length) {
            const nextTrack = music[trackIndex];
            setTracks([...tracks, nextTrack]);
            setTrackIndex(trackIndex + 1);
        } else {
        }
    };

    return (
        <>
            <div className="flex justify-center">
                <button
                    onClick={handleAddTrack}
                    className="w-[80px] h-[80px] bg-gray-300 items-center justify-center text-sm font-semibold"
                >
                    <span className="text-5xl font-thin font-sans">+</span> <br />
                    <span className="text-gotham-bold">Add track</span>
                </button>
            </div>

            <div className="flex justify-center mt-6">
                <ul>
                    {tracks.map((project, index) => (
                        <Playlist key={index} img={project.img} name={project.name} />
                    ))}
                </ul>
            </div>
        </>
    );
};

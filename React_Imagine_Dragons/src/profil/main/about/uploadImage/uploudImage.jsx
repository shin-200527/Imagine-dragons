import { useState } from "react";
import { Image } from "./imageAdd";
import { photo } from "./imagelist";

export const UploadImage = () => {
    const [imageIndex, setTrackIndex] = useState(0);
    const [images, setTracks] = useState([]);
    const [showSave, setShowSave] = useState(false);

    const handleAddImage = () => {
        if (imageIndex < photo.length) {
            const nextImage = photo[imageIndex];
            setTracks([...images, nextImage]);
            setTrackIndex(imageIndex + 1);
            setShowSave(true);
        }
    };

    const handleSave = () => {
        console.log("Saved images:", images);
        setShowSave(false); 
    };

    return (
        <div className="mb-[103px] w-[33%] ms-[86px]">
            <p className="text-roboto_mono">Upload images</p>
            <div className="border border-black px-[10px] rounded-[5px] py-[10px]">
                <p className="text-gray-400 pb-1 text-roboto_mono text-[10px]">Image gallery</p>
                <button
                    onClick={handleAddImage}
                    className="border border-gray-400 text-gotham rounded-[5px] py-2 mb-2 leading-none w-full"
                >
                    <span className="text-4xl">+</span><br />
                    <span className="text-xs text-gotham-bold">Add images</span><br />
                    <span className="text-[10px] text-gray-400 text-roboto_mono">or drag and drop</span>
                </button>
                <p className="text-xs text-roboto_mono">
                    File format: jpg, jpeg or PNG. Images must be at least 690px x 500px. Avoid text logos and busy programm.
                </p>

                <div className="flex justify-between px-12 pt-6 pb-2">
                    {images.map((project, index) => (
                        <Image key={index} img={project.img} />
                    ))}
                </div>
            </div>
            {showSave && (
                <div className="relative mt-4 text-roboto_mono">
                    <button
                        onClick={handleSave}
                        className="text-red-600 py-2 px-4 left-[30%]  absolute"
                    >
                        Cancel
                    </button><button
                        onClick={handleSave}
                        className="border border-gray-300 ms-5 absolute left-[50%] rounded-[5px] py-2 px-4 text-sm mb-4 "
                    >
                        Save pick
                    </button>
                </div>
            )}
        </div>
    );
};

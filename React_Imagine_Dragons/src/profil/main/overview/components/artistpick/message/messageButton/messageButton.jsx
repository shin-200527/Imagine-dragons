import { ImageList } from "./imageList";
import { useState } from "react";
import { Image } from "./addImage"

export const AddButton = () => {
    const [ImageIndex, setImageIndex] = useState(0);
    const [Images, setImages] = useState([]);

    const handleAddImage = () => {
        if (ImageIndex < ImageList.length) {
            const nextImage = ImageList[ImageIndex];
            setImages([...Images, nextImage]);
            setImageIndex(ImageIndex + 1);
        }else{

        }
    };
    return (
        <>
            <div className="flex justify-center">
                <button
                    onClick={handleAddImage}
                    className="w-[80px] h-[80px] bg-gray-300 items-center justify-center text-sm font-semibold"
                >
                    <span className="text-4xl">+</span> <br />
                    <span className="text-gotham-bold">Add Image</span>
                </button>
            </div>

            <div className="flex justify-center mt-6">
                <ul>
                    {Images.map((project, index) => (
                        <Image key={index} img={project.img} name={project.name} />
                    ))}
                </ul>
            </div>
        </>
    )
}
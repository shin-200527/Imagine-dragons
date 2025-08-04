import { useState } from "react";
import { BtnToggle2 } from "../../overview/components/button/button";

export const Bio = () => {
    const [isEditing, setIsEditing] = useState(false);
    const [text, setText] = useState(
        "Расскажите о себе..."
    );
    const [prevText, setPrevText] = useState(text);
    const SaveCancel = () => {
        if (!isEditing) return null;
        return (
            <div className="absolute top-0 text-roboto_mono">
                <button className="border text-xs border-gray-400 rounded-[5px] px-4 py-2"
                    onClick={() => {
                        setPrevText(text);
                        setIsEditing(false);
                    }}
                >
                    Save
                </button>
                <button className="text-red-500 text-xs ms-5"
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
        <div className="w-3/5 pe-3">
            <div className="flex justify-between mt-2 mb-3">
                <p className="text-roboto_mono">Bio</p>
                    <BtnToggle2
                        onToggle={() => {
                            if (!isEditing) {
                                setPrevText(text);
                            }
                            setIsEditing((prev) => !prev);
                        }}
                    />
            </div>
            <div className="">
                <textarea
                    className="w-full py-2 px-2 text-gotham text-xs h-[175px] border border-black rounded-[5px]"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    readOnly={!isEditing}
                />
            </div>
            <div className="relative pb-10">
                <SaveCancel />
            </div>
        </div>
    );
};

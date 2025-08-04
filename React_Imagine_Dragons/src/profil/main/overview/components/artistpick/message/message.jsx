import { useState } from "react";
import { AddButton} from "./messageButton/messageButton";
export const Message = () => {
    const [inputValue, setInputValue] = useState("");
    const [counter, setCounter] = useState(0);
    const handleChange = (e) => {
        const newValue = e.target.value;
        const newLetters = newValue.match(/[a-zA-Zа-яА-Я0-9]/g) || [];
        const newLettersCount = newLetters.length
        if (newLettersCount > 150) {
            return
        }
        setCounter(newLettersCount);
        setInputValue(newValue);
    };

    return (

        <>
            <div className="pt-5 relative">
                <span className="text-gray-500 text-[10px]">Message</span>
                <div className="pt-1">
                    <textarea
                        type="text"
                        value={inputValue}
                        onChange={handleChange}
                        className="border border-gray-500 p-[7px] w-full h-[106px] text-xs rounded text-roboto_mono"
                        placeholder="Печатай буквы..."
                    />
                    <p className="absolute bottom-[10px] right-[10px] text-[10px] text-roboto_mono text-gray-500">{counter}/150</p>
                </div>
            </div>
            <div className="py-5">
                <AddButton />
            </div>
        </>
    );
};

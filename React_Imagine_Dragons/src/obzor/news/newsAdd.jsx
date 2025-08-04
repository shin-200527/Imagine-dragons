import Right from "../../../public/IMG/arrow-right.png"
export const NewsAdd = ({ img, name, text, buttonName }) => {
    return (
        <div className="">
            <img src={img} alt="cover" className="mb-[14px] w-full" />
            <p className="font-bold text-sm text-gotham-bold mb-1 mt-4">{name}</p>
            <p className="text-[10px] text-gotham mb-5">{text}</p>
            <button className="text-[9px] flex">{buttonName} <img src={Right} alt="" className="ms-11" /></button>
        </div>
    );
};

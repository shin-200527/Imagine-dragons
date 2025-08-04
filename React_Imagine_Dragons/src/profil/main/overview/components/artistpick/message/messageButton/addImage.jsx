import trash from "./trash.png"

export const Image = ({ name, img, }) => {
    return (
        <li className="mt-3">
            <div className="flex justify-between text-xs items-center">
                <div className="flex items-center">
                    <img src={img} alt="cover" className="w-[65px] h-[65px]" />
                    <span className="capitalize font-thin ms-[25px] me-[15px] text-[10px] text-gotham">{name}</span>
                    <button><img src={trash} alt="" className="w-[20px] h-[20px]" /></button>
                </div>
            </div>
        </li>
    );
};

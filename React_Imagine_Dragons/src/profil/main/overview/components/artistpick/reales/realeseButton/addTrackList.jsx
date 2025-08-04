import trash from "./trash.png"

export const Playlist = ({ img, name }) => {
    return (
        <li className="mt-3">
            <div className="flex justify-between text-xs items-center">
                <div className="flex items-center">
                    <img src={img} alt="cover" className="w-[35px] h-[35px]" />
                    <span className="capitalize font-bold ms-[11px] me-[10px] text-[10px] text-gotham-bold">{name}</span>
                    <button><img src={trash} alt="" className="w-[20px] h-[20px]" /></button>
                </div>
            </div>
        </li>
    );
};

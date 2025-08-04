export const Playlist = ({ number, img, streams, added, name }) => {
    return (
        <li>
            <div className="flex justify-between text-xs items-center py-2">
                <div className="flex items-center">
                    <img src={img} alt="cover" className="w-35 h-35" />
                    <span className="text-right mx-[14.5px]">{number}</span>
                    <span className="capitalize font-bold">{name}</span>
                </div>
                <div className="text-right">
                    <div>{streams}<span className="ms-12 me-10">{added}</span></div>
                </div>
            </div>
        </li>
    );
};

import down from "./PlayRed.png"
import up from "./PlayGreen.png"
import basshall from "./basshall.png"
export const TopSong = () => {
    return (
        <>
            <div className="text-gotham">
                <div className="flex justify-between items-end border-black  pb-[10px] border-b">
                    <p className="text-xl font-bold text-gotham-bold">Last 7 days</p>
                    <p className="text-[9px]">24 mar-31 mar</p>
                </div>
                <div className="flex text-xs justify-between items-center border-black pb-[20px] pt-[20px] border-b">
                    <p className="font-bold text-gotham-bold">Listeners</p>
                    <div className="flex items-center text-xs">
                        <p>500.5k </p>
                        <img src={down} className="w-[10px] h-[5px] ms-1 " alt="" />
                    </div>
                </div>
                <div className="flex text-xs justify-between items-center border-black pb-[20px] pt-[20px] border-b">
                    <p className="font-bold text-gotham-bold">Streams</p>
                    <div className="flex items-center text-xs">
                        <p>112.7k </p>
                        <p className="text-[20px]  text-gray-400">-</p>
                    </div>
                </div><div className="flex text-xs justify-between items-center border-black pb-[20px] pt-[20px] border-b">
                    <p className="font-bold text-gotham-bold">Followers</p>
                    <div className="flex items-center text-xs">
                        <p>5.60k </p>
                        <img src={up} className="w-[10px] h-[5px] ms-1 " alt="" />
                    </div>
                </div>
            </div>
            <div className="mt-[50px]">
                <div className="border-b border-black flex justify-between items-end pb-[10px]">
                    <p className="text-xl font-bold text-gotham-bold">Your top song</p>
                    <p className="uppercase text-[9px]">
                        Streams
                    </p>
                </div>
                <div className="py-[15px] flex justify-between items-center">
                    <div className="flex items-center">
                        <img src={basshall} alt="" />
                        <span className="text-xs font-bold ms-3 text-gotham-bold">Song name</span>
                    </div>
                    <p className="text-xs font-light">
                        65.4k
                    </p>
                </div>
                <div className="pb-[15px] flex justify-between items-center">
                    <div className="flex items-center">
                        <img src={basshall} alt="" />
                        <span className="text-xs font-bold ms-3 text-gotham-bold" >Song name</span>
                    </div>
                    <p className="text-xs font-light">
                        65.4k
                    </p>
                </div><div className=" flex justify-between items-center">
                    <div className="flex items-center">
                        <img src={basshall} alt="" />
                        <span className="text-xs font-bold ms-3 text-gotham-bold">Song name</span>
                    </div>
                    <p className="text-xs font-light">
                        65.4k
                    </p>
                </div>
            </div>
            <div className="mt-[50px]">
                <div className="border-b border-black flex justify-between items-end pb-[10px]">
                    <p className="text-xl font-bold text-gotham-bold">Playlist</p>
                    <p className="uppercase text-[9px]">
                        Streams
                    </p>
                </div>
                <div className="py-[20px] flex justify-between items-center">
                    <div className="flex items-center">
                        <img src={basshall} alt="" />
                        <div>
                            <p className="text-xs font-bold ms-3 text-gotham-bold">Playlist name</p>
                            <p className="ms-3 text-[10px] ">Song name, Song name, Song name</p>
                        </div>
                    </div>
                    <p className="text-xs font-light">
                        28.5k
                    </p>
                </div>
                <div className="pb-[20px] flex justify-between items-center">
                    <div className="flex items-center">
                        <img src={basshall} alt="" />
                        <div>
                            <p className="text-xs font-bold ms-3 text-gotham-bold">Playlist name</p>
                            <p className="ms-3 text-[10px]">Song name, Song name, Song name</p>
                        </div>
                    </div>
                    <p className="text-xs font-light">
                        24.1k
                    </p>
                </div><div className="pb-[20px] flex justify-between items-center">
                    <div className="flex items-center">
                        <img src={basshall} alt="" />
                        <div>
                            <p className="text-xs font-bold ms-3 text-gotham-bold">Playlist name</p>
                            <p className="ms-3 text-[10px]">Song name, Song name, Song name</p>
                        </div>
                    </div>
                    <p className="text-xs font-light">
                        12.5k
                    </p>
                </div>
            </div>
        </>
    )
}
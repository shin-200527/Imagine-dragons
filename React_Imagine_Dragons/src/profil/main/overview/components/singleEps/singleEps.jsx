import { useState } from "react"
import { Albom } from "./albom/albom/albom"
import { AlbomList } from "./albom/albom/albomList"
import { TopSong } from "./albom/Playlist/topSong"

export const SingleEps = () => {
    const [visibleCount, setVisibleCount] = useState(8)
    const handleLoadMore = () => {
        setVisibleCount((prev) => prev + 8) 
    }

    return (
        <>
            <p className="text-roboto_mono mt-8 mb-6">Single and EPs</p>
            <div className="flex">
                <div className="w-2/3">
                    <div className="grid grid-cols-4 gap-4">
                        {AlbomList.slice(0, visibleCount).map((project, index) => (
                            <Albom key={index} img={project.img} name={project.name} />
                        ))}
                    </div>
                    {visibleCount < AlbomList.length && (
                        <div>
                            <button
                                className="text-roboto_mono text-xs text-gray-500 border border-gray-500 px-3 py-2 rounded-[5px] mt-6"
                                onClick={handleLoadMore}
                            >
                                Load more
                            </button>
                        </div>
                    )}
                </div>
                <div className="w-1/4 ms-16">
                    <TopSong />
                </div>
            </div>
        </>
    )
}

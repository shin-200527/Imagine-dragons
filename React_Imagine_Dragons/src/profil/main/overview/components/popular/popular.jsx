import { Playlist } from "./playlist/playlist"
import { music } from "./playlist/music"


export const Popular = () => {
    return (
        <div className="w-4/5 me-10">
            <div className="text-roboto_mono font-bold capitalize">
                popular
            </div>
            <div className="flex font-bold uppercase justify-between text-[9px] my-6">
                <div>
                    <p className=""># <span className="ms-5">Title</span></p>
                </div>
                <div>
                    <p className="">streams <span className="ms-10 me-12">first added</span></p>
                </div>
            </div>
            <ul>
                {music.map((project)=>{
                    return<Playlist number={project.number} img={project.img} streams={project.streams} added={project.added} name={project.name} />
                })}
            </ul>
        </div>
    )
}
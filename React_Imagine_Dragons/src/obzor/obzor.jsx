import { useState } from "react";
import Align from "../../public/IMG/align-left.png";
import ArrowGray from "./arrow-gray.png"

import { TopSong } from "../profil/main/overview/components/singleEps/albom/Playlist/topSong";
import { NewsAdd } from "./news/newsAdd";
import { NewsList } from "./news/newsList";

export const Obzor = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6;
    const totalPages = Math.ceil(NewsList.length / itemsPerPage);

    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentItems = NewsList.slice(startIndex, startIndex + itemsPerPage);

    return (
        <main className="bg-white">
            <div className="container mx-auto text-gotham">
                <div className="py-9">
                    <p className="text-gotham-bold text-2xl mb-2">Обзор</p>
                    <p className="flex text-sm">
                        <img src={Align} alt="" className="me-2" />
                        300 694 total streams
                    </p>
                </div>

                <div className="flex gap-4">
                    <div className="w-2/3">
                        <div className="grid grid-cols-3 gap-4">
                            {currentItems.map((project) => (
                                <NewsAdd
                                    key={project.number}
                                    img={project.img}
                                    name={project.name}
                                    text={project.text}
                                    buttonName={project.buttonName}
                                />
                            ))}
                        </div>

                        <div className="flex text-roboto_mono justify-center my-9 items-center">
                            {[...Array(totalPages)].map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentPage(index + 1)}
                                    className={`w-[32px] h-[32px] mx-6 rounded-[5px] border-[1px] mx-1 text-sm
                                        ${currentPage === index + 1 ? "border-black" : "border-gray-400"}`}>
                                    {index + 1}
                                </button>
                            ))}


                            <button
                                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                                disabled={currentPage === totalPages}
                                className={`border w-[32px] h-[32px] mx-6 rounded-[5px] px-1 mx-1 flex items-center justify-center ${currentPage === totalPages ? "opacity-50 cursor-not-allowed" : ""
                                    }`}
                            >
                                <img src={ArrowGray} alt="Next" className="" />
                            </button>
                        </div>

                    </div>

                    <div className="w-1/4">
                        <TopSong />
                    </div>
                </div>
            </div>
        </main>
    );
};

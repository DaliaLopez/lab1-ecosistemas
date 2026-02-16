import { useNavigate } from "react-router-dom";
import type { AnimeDetail } from "../types/AnimeDetail";

export default function AnimeDetailCard({ anime }: { anime: AnimeDetail }) {
    const navigate = useNavigate();

    return (
        <div className="card bg-base-100 shadow-2xl max-w-5xl mx-auto p-6 outline-2 outline-transparent
            hover:outline-purple-400 hover:outline-offset-4
            transition-all duration-500 ease-out
            hover:shadow-purple-500">

            <div className="grid md:grid-cols-2 gap-10 m-4">

                <div className="flex flex-col">

                    <figure className="h-full not-[]:overflow-hidden rounded-xl">
                        <img
                            src={anime.images.jpg.large_image_url}
                            alt={anime.titles[0]?.title}
                            className="w-full h-full object-cover"
                        />
                    </figure>

                </div>

                <div className="flex flex-col">

                    <div className="mb-4 mt-2">
                        <button
                            onClick={() => navigate("/")}
                            className="btn bg-purple-500 hover:bg-purple-600 text-white rounded-full px-4 shadow-md transition duration-300 animate-bounce"
                        >
                            ← Back to list
                        </button>
                    </div>

                    <div>
                        <h2 className="text-3xl font-bold text-purple-600 mb-6 leading-tight">
                            {anime.titles.map((t) => t.title).join(" / ")}
                        </h2>

                        <div className="bg-base-300 p-4 rounded-xl mt-2 flex gap-6 mb-4">
                            <p>
                                <span className="font-semibold text-purple-500">Started:</span>{" "}
                                {anime.aired.from?.slice(0, 10)}
                            </p>
                            <p>
                                <span className="font-semibold text-purple-500">Ended:</span>{" "}
                                {anime.aired.to?.slice(0, 10) || "—"}
                            </p>
                        </div>

                        <p className="text-gray-600 leading-relaxed">
                            {anime.synopsis}
                        </p>
                    </div>

                </div>

            </div>
        </div>
    );
}

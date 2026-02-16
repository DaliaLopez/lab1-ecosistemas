import { useNavigate } from 'react-router-dom';
import type { Anime } from '../types/Anime';

export default function AnimeCard({ anime }: { anime: Anime }) {
    const navigate = useNavigate();

    return (
        <div className='relative card bg-base-100 shadow-xl p-4 transition-all duration-500
                    hover:-rotate-1 hover:scale-[1.02] active:scale-95'>
            <figure className='h-72 overflow-hidden'>
                <img src={anime.images.jpg.large_image_url} alt={anime.title}
                className='w-full h-full object-cover rounded-b-md'/>
            </figure>

            <div className='card-body p-4'>
                <h2 className='card-title text-lg font-bold text-purple-700 line-clamp-2'>{anime.title}</h2>
                <p className='text-sm text-gray-500 line-clamp-3'>{anime.synopsis?.slice(0, 150)}... </p>

                <div className='card-actions justify-center mt-3'>
                    <button className='btn btn-sm bg-purple-500 hover:bg-purple-600 text-white rounded-full
                    border-none px-10 py-2 shadow-md hover:shadow-lg transition duration-300'
                    onClick={() => navigate(`/detail/${anime.mal_id}`)}>See more</button>
                </div>
            </div>
        </div>);
}

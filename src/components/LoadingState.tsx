export default function LoadingState({ message = "Loading animes..." }) {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-purple-700">
            <span className="loading loading-spinner loading-lg text-white"></span>
            <p className="mt-4 text-2xl font-semibold text-white animate-pulse">
                {message}
            </p>
        </div>
    );
}

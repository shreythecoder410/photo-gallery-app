import useFetchPhotos from "../custom_hooks/useFetchPhotos";
import PhotoCard from "./PhotoCard";
import { useState, useEffect, useReducer, useMemo, useCallback } from "react";
import { favouriteReducer } from "../reducer/favouriteReducer";

export default function Gallery() {

    const { photos, loading, error } = useFetchPhotos();

    const [search, setSearch] = useState("");

    const [favourites, dispatch] = useReducer(
        favouriteReducer,
        [],
        () => {
            const stored = localStorage.getItem("favourites");
            return stored ? JSON.parse(stored) : [];
        }
    );

    useEffect(() => {
        localStorage.setItem("favourites", JSON.stringify(favourites));
    }, [favourites]);

    const toggleFavourite = (photo) => {
        dispatch({
            type: "TOGGLE_FAV",
            payload: photo
        });
    };

    const handleSearch = useCallback((e) => {
        setSearch(e.target.value);
    }, []);

   
    const filterPhotos = useMemo(() => {
        return photos.filter((photo) =>
            photo.author.toLowerCase().includes(search.toLowerCase())
        );
    }, [photos, search]);

    if (loading) {
        return <p className="text-center mt-10">Loading...</p>;
    }

    if (error) {
        return <p className="text-center mt-10">Error: {error}</p>;
    }

    return (
        <div className="p-4">
            <h2 className="text-xl font-bold mb-2">
  Favourite Photos: {favourites.length}
</h2>

            <input
                type="text"
                placeholder="Search by author"
                className="border p-2 mb-4 w-full"
                value={search}
                onChange={handleSearch}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

{filterPhotos.length === 0 && (
  <p className="text-center text-gray-500 mt-6">
    No photos found
  </p>
)}
                {filterPhotos.map((photo) => (
                    <PhotoCard
                        key={photo.id}
                        photo={photo}
                        toggleFavourite={toggleFavourite}
                        isFav={favourites.some((p) => p.id === photo.id)}
                    />
                ))}

            </div>

        </div>
    );
}
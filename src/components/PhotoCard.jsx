export default function PhotoCard({
  photo,
  toggleFavourite,
  isFav
}) {

  return (

    <div className="border rounded-lg shadow-md overflow-hidden ">

      <img
        src={photo.download_url}
        alt={photo.author}
        className="w-full h-48 object-cover"
      />

      <div className="flex justify-between items-center p-2">

        <p>{photo.author}</p>

        <button
          onClick={() => toggleFavourite(photo)}
          className="text-xl"
        >
          {isFav ? "❤️" : "🤍"}
        </button>

      </div>

    </div>

  );
}
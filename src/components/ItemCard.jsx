import React from "react";
import { useFavorites } from "../Context/FavoriteContext";
import "../style/ItemCard.css";

const ItemCard = ({ item, type, onLearnMore }) => {
  const { addFavorite } = useFavorites();

  // Local SVG placeholder (no external requests, always works)
  const makeSvgPlaceholder = (label = "No Image") => {
    const safe = String(label).replace(/</g, "").replace(/>/g, "");
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="300" height="400" viewBox="0 0 300 400">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#0b0f18"/>
            <stop offset="1" stop-color="#141a2a"/>
          </linearGradient>
        </defs>
        <rect width="300" height="400" rx="18" fill="url(#g)"/>
        <rect x="18" y="18" width="264" height="364" rx="14" fill="none" stroke="#2b3350" stroke-width="2"/>
        <text x="150" y="205" fill="#c9d1ff" font-size="18" font-family="Arial, sans-serif" text-anchor="middle">
          ${safe}
        </text>
        <text x="150" y="235" fill="#7f8bbd" font-size="12" font-family="Arial, sans-serif" text-anchor="middle">
          image not available
        </text>
      </svg>
    `.trim();

    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  };

  const typeLabel = {
    characters: "Character",
    planets: "Planet",
    species: "Species",
    starships: "Starship",
    vehicles: "Vehicle",
  };

  const getImageUrl = () => {
    const baseUrl =
      "https://raw.githubusercontent.com/tbone849/star-wars-guide/master/build/assets/img";

    switch (type) {
      case "characters":
        return `${baseUrl}/characters/${item.uid}.jpg`;
      case "planets":
        return `${baseUrl}/planets/${item.uid}.jpg`;
      case "species":
        return `${baseUrl}/species/${item.uid}.jpg`;
      case "starships":
        return `${baseUrl}/starships/${item.uid}.jpg`;
      case "vehicles":
        return `${baseUrl}/vehicles/${item.uid}.jpg`;
      default:
        return makeSvgPlaceholder("No Image");
    }
  };

  const handleAddFavorite = () => {
    const properties = item.properties || item;

    addFavorite({
      ...properties,
      url: item.url,
      name: item.name,
      id: item.uid,
      type: type,
    });
  };

  const finalFallback = makeSvgPlaceholder(typeLabel[type] || "No Image");

  return (
    <div className="item-card">
      <div className="card-image-container">
        <img
          src={getImageUrl()}
          alt={item.name}
          className="card-image"
          onError={(e) => {
            const src = e.target.src;

            // 1) if JPG fails, try PNG
            if (src.endsWith(".jpg")) {
              e.target.src = src.replace(".jpg", ".png");
              return;
            }

            // 2) if PNG fails too, use local SVG placeholder (always loads)
            e.target.src = finalFallback;
          }}
        />
      </div>

      <div className="card-content">
        <h3 className="card-title">{item.name}</h3>

        <div className="card-actions">
          <button
            className="btn btn-learn-more"
            onClick={() => onLearnMore(item)}
            title="View detailed information"
          >
            Learn More
          </button>

          <button
            className="btn btn-favorite"
            onClick={handleAddFavorite}
            title="Add to favorites"
          >
            ♥
          </button>
        </div>
      </div>
    </div>
  );
};

export default ItemCard;
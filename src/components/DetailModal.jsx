import React from "react";
// Import custom CSS styles for the modal component
import "../style/DetailModal.css";

/**
 * DetailModal Component - Displays comprehensive information about a selected item
 */
const DetailModal = ({ isOpen, onClose, item, type }) => {
  // Early return if modal is not open or no item is selected
  if (!isOpen || !item) return null;

  /**
   * Local SVG placeholder (no external requests, always works)
   */
  const makeSvgPlaceholder = (label = "No Image") => {
    const safe = String(label).replace(/</g, "").replace(/>/g, "");
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="400" height="500" viewBox="0 0 400 500">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#0b0f18"/>
            <stop offset="1" stop-color="#141a2a"/>
          </linearGradient>
        </defs>
        <rect width="400" height="500" rx="20" fill="url(#g)"/>
        <rect x="22" y="22" width="356" height="456" rx="16" fill="none" stroke="#2b3350" stroke-width="2"/>
        <text x="200" y="255" fill="#c9d1ff" font-size="22" font-family="Arial, sans-serif" text-anchor="middle">
          ${safe}
        </text>
        <text x="200" y="290" fill="#7f8bbd" font-size="13" font-family="Arial, sans-serif" text-anchor="middle">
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

  /**
   * Get the detail fields to display based on item type
   */
  const getDetailFields = () => {
    const properties = item.properties || item;

    if (properties.loading) {
      return [{ label: "Loading", value: "Please wait..." }];
    }

    switch (type) {
      case "characters":
        return [
          { label: "Height", value: properties.height },
          { label: "Mass", value: properties.mass },
          { label: "Birth Year", value: properties.birth_year },
          { label: "Gender", value: properties.gender },
          { label: "Hair Color", value: properties.hair_color },
          { label: "Skin Color", value: properties.skin_color },
          { label: "Eye Color", value: properties.eye_color },
        ];

      case "planets":
        return [
          { label: "Diameter", value: properties.diameter },
          { label: "Rotation Period", value: properties.rotation_period },
          { label: "Orbital Period", value: properties.orbital_period },
          { label: "Gravity", value: properties.gravity },
          { label: "Population", value: properties.population },
          { label: "Climate", value: properties.climate },
          { label: "Terrain", value: properties.terrain },
        ];

      case "species":
        return [
          { label: "Classification", value: properties.classification },
          { label: "Designation", value: properties.designation },
          { label: "Average Height", value: properties.average_height },
          { label: "Skin Colors", value: properties.skin_colors },
          { label: "Hair Colors", value: properties.hair_colors },
          { label: "Eye Colors", value: properties.eye_colors },
          { label: "Language", value: properties.language },
        ];

      case "starships":
        return [
          { label: "Model", value: properties.model },
          { label: "Manufacturer", value: properties.manufacturer },
          { label: "Length", value: properties.length },
          { label: "Max Atmosphering Speed", value: properties.max_atmosphering_speed },
          { label: "Crew", value: properties.crew },
          { label: "Passengers", value: properties.passengers },
          { label: "Cargo Capacity", value: properties.cargo_capacity },
          { label: "Consumables", value: properties.consumables },
        ];

      case "vehicles":
        return [
          { label: "Model", value: properties.model },
          { label: "Manufacturer", value: properties.manufacturer },
          { label: "Length", value: properties.length },
          { label: "Max Atmosphering Speed", value: properties.max_atmosphering_speed },
          { label: "Crew", value: properties.crew },
          { label: "Passengers", value: properties.passengers },
          { label: "Cargo Capacity", value: properties.cargo_capacity },
          { label: "Consumables", value: properties.consumables },
        ];

      default:
        return [];
    }
  };

  /**
   * Get image URL based on item type
   * Uses GitHub raw (safe) instead of starwars-visualguide (SSL broken)
   */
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

  const fields = getDetailFields();
  const finalFallback = makeSvgPlaceholder(typeLabel[type] || "No Image");

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ×
        </button>

        <div className="modal-body">
          <div className="modal-image">
            <img
              src={getImageUrl()}
              alt={item.name}
              onError={(e) => {
                const src = e.target.src;

                // 1) if JPG fails, try PNG
                if (src.endsWith(".jpg")) {
                  e.target.src = src.replace(".jpg", ".png");
                  return;
                }

                // 2) if PNG fails, local placeholder
                e.target.src = finalFallback;
              }}
            />
          </div>

          <div className="modal-info">
            <h2>{item.name}</h2>

            <div className="modal-details">
              {fields.map((field, index) => (
                <div key={index} className="detail-row">
                  <span className="detail-label">{field.label}:</span>
                  <span className="detail-value">{field.value || "N/A"}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailModal;
import React from 'react';
import PropTypes from 'prop-types';
import { useFavorites } from '../Context/FavoriteContext';
import '../style/ItemCard.css';
/**
 * ItemCard Component - Reusable card component for displaying individual items
 * 
 * This component displays a single Star Wars item (character, planet, species, starship, or vehicle)
 * in a card format with an image, title, and action buttons.
 * 
 * Features:
 * - Displays item image with fallback placeholder
 * - Shows item name/title
 * - "Learn More" button that opens a detailed modal
 * - Heart icon button to add/remove from favorites
 * - Responsive design with hover effects
 * - Smooth animations and transitions
 * 
 * Props:
 * @param {Object} item - The item object containing data to display
 *   @param {string} item.name - The name of the item
 *   @param {string} item.uid - Unique identifier for fetching the image
 *   @param {Object} item.properties - Object containing item details
 *   @param {string} item.url - API URL for the item
 * @param {string} type - Type of item (characters, planets, species, starships, vehicles)
 * @param {Function} onLearnMore - Callback function when "Learn More" button is clicked
 */
 const ItemCard = ({ item, type, onLearnMore }) => {
  const { addFavorite } = useFavorites();
 const getImageUrl = () => {
    const baseUrl = 'https://starwars-visualguide.com/assets/img';
    switch(type) {
      case 'characters':
        return `${baseUrl}/characters/${item.uid}.jpg`;
      case 'planets':
        return `${baseUrl}/planets/${item.uid}.jpg`;
      case 'species':
        return `${baseUrl}/species/${item.uid}.jpg`;
      case 'starships':
        return `${baseUrl}/starships/${item.uid}.jpg`;
      case 'vehicles':
        return `${baseUrl}/vehicles/${item.uid}.jpg`;
      default:
        return 'https://via.placeholder.com/300x400?text=No+Image';
    }
  };
  const handleAddFavorite = () => {
    const properties = item.properties || item;
    addFavorite({
      ...properties,
      url: item.url,
      name: item.name,
      id: item.uid,
      type: type
    });
  };
  return (
    <div className="item-card">
      <div className="card-image-container">
        <img
          src={getImageUrl()}
          alt={item.name}
          className="card-image"
          loading="lazy"
          width="300"
          height="400"
          onError={(e) => {
            // Prevent infinite loop if placeholder also fails
            if (e.target.dataset.fallback) return;
            e.target.dataset.fallback = 'true';
            // Inline SVG placeholder (data URI) avoids network request loops
            e.target.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='400'><rect width='100%25' height='100%25' fill='%23888'/><text x='50%25' y='50%25' fill='white' font-size='20' font-family='Arial' dominant-baseline='middle' text-anchor='middle'>No%20Image</text></svg>";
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
            // onClick handler calls the handleAddFavorite function
            onClick={handleAddFavorite}
            // Title attribute shows text on hover (accessibility feature)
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

ItemCard.propTypes = {
  item: PropTypes.shape({
    name: PropTypes.string,
    uid: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    properties: PropTypes.object,
    url: PropTypes.string
  }).isRequired,
  type: PropTypes.string.isRequired,
  onLearnMore: PropTypes.func.isRequired
};


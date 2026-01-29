import React, { useEffect, useState } from 'react';
// Import the ItemCard component - displays individual items in a card format
import ItemCard from '../components/ItemCard';
// Import the DetailModal component - shows detailed information in a popup
import DetailModal from '../components/DetailModal';
// Import custom CSS styles for this component
import '../style/home.css';


const Home = () => {
  const [characters, setCharacters] = useState([]);
  const [planets, setPlanets] = useState([]);
  const [species, setSpecies] = useState([]);
  const [starships, setStarships] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedType, setSelectedType] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
  
    const fetchAllData = async () => {
      try {
        setLoading(true);
        
        const baseURL = 'https://www.swapi.tech/api';

        const [charRes, planRes, specRes, shipRes, vehRes] = await Promise.all([
          fetch(`${baseURL}/people/`),
          fetch(`${baseURL}/planets/`),
          fetch(`${baseURL}/species/`),
          fetch(`${baseURL}/starships/`),
          fetch(`${baseURL}/vehicles/`)
        ]);

        const charData = await charRes.json();
        const planData = await planRes.json();
        const specData = await specRes.json();
        const shipData = await shipRes.json();
        const vehData = await vehRes.json();

        setCharacters(charData.results || []);
        setPlanets(planData.results || []);
        setSpecies(specData.results || []);
        setStarships(shipData.results || []);
        setVehicles(vehData.results || []);

        setLoading(false);
      } catch (error) {
        console.error('Error fetching data:', error);
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  /**
   * Handle opening the detail modal when user clicks "Learn More" button
   * Fetches the complete item details from SWAPI before opening the modal
   * 
   * @param {Object} item - The item object selected by the user
   * @param {string} type - The type of item (characters, planets, species, starships, vehicles)
   */
  const handleLearnMore = async (item, type) => {
    try {
      setIsModalOpen(true);
      setSelectedType(type);
      setSelectedItem({ ...item, properties: { loading: true } });

      const response = await fetch(item.url);
      const data = await response.json();
      
      const fullItem = {
        ...item,
        ...data.result,
        properties: data.result.properties
      };
      
      setSelectedItem(fullItem);
    } catch (error) {
      console.error('Error fetching item details:', error);
      setSelectedItem(item);
    }
  };

  
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedItem(null);
    setSelectedType(null);
  };

  useEffect(() => {
    const canvas = document.getElementById('starfield');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

   
    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    resizeCanvas();

    const stars = Array.from({ length: 200 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.5,
      speed: Math.random() * 0.5 + 0.1
    }));

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = 'white';

      stars.forEach(star => {
        star.y += star.speed;
        if (star.y > canvas.height) {
          star.y = 0;
          star.x = Math.random() * canvas.width;
        }

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      });

   
      requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener('resize', resizeCanvas);
    
    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []); 

  if (loading) {
    return (
      <div className="home">
        {/* Starfield canvas background */}
        <canvas id="starfield" className="starfield-canvas" />
        {/* Loading message container */}
        <div className="loading-container">
          <h2>Loading the galaxy...</h2>
        </div>
      </div>
    );
  }

  // ========================================================================
  // Render Main Content
  // ========================================================================
  
  return (
    <div className="home">
      {/* Canvas element for the animated starfield background */}
      <canvas id="starfield" className="starfield-canvas" />

      {/* Main content wrapper - provides padding and max-width */}
      <div className="content-wrapper">
        {/* Page header section with title and subtitle */}
        <header className="home-header">
          {/* Main Star Wars title */}
          <h1 className="star-wars-title">STAR WARS</h1>
          {/* Subtitle text */}
          <h2 className="subtitle">Explore the Galaxy</h2>
        </header>

        {/* Main content area containing all item sections */}
        <main className="home-main">
          
          {/* ============================================================ */}
          {/* CHARACTERS SECTION - Horizontal scrolling section */}
          {/* ============================================================ */}
          <section className="items-section" style={{ '--section-color': '#E91E63' }}>
            {/* Section title */}
            <h2>CHARACTERS</h2>
            {/* Horizontal scrolling container for character cards */}
            <div className="items-scroll-container">
              {/* Grid that scrolls horizontally */}
              <div className="items-grid">
                {/* Map through first 10 characters and create a card for each */}
                {characters.slice(0, 10).map((character) => (
                  // ItemCard component displays individual character in a card
                  <ItemCard
                    key={character.uid} // Unique identifier for React list rendering
                    item={character} // Pass the character object
                    type="characters" // Specify this is a character type
                    onLearnMore={() => handleLearnMore(character, 'characters')} // Handle learn more click
                  />
                ))}
              </div>
            </div>
          </section>

          {/* ============================================================ */}
          {/* PLANETS SECTION - Horizontal scrolling section */}
          {/* ============================================================ */}
          <section className="items-section" style={{ '--section-color': '#4A90E2' }}>
            {/* Section title */}
            <h2>PLANETS</h2>
            {/* Horizontal scrolling container for planet cards */}
            <div className="items-scroll-container">
              {/* Grid that scrolls horizontally */}
              <div className="items-grid">
                {/* Map through first 10 planets and create a card for each */}
                {planets.slice(0, 10).map((planet) => (
                  // ItemCard component displays individual planet in a card
                  <ItemCard
                    key={planet.uid} // Unique identifier for React list rendering
                    item={planet} // Pass the planet object
                    type="planets" // Specify this is a planet type
                    onLearnMore={() => handleLearnMore(planet, 'planets')} // Handle learn more click
                  />
                ))}
              </div>
            </div>
          </section>

          {/* ============================================================ */}
          {/* SPECIES SECTION - Horizontal scrolling section */}
          {/* ============================================================ */}
          <section className="items-section" style={{ '--section-color': '#8BC34A' }}>
            {/* Section title */}
            <h2>SPECIES</h2>
            {/* Horizontal scrolling container for species cards */}
            <div className="items-scroll-container">
              {/* Grid that scrolls horizontally */}
              <div className="items-grid">
                {/* Map through first 10 species and create a card for each */}
                {species.slice(0, 10).map((specie) => (
                  // ItemCard component displays individual specie in a card
                  <ItemCard
                    key={specie.uid} // Unique identifier for React list rendering
                    item={specie} // Pass the specie object
                    type="species" // Specify this is a species type
                    onLearnMore={() => handleLearnMore(specie, 'species')} // Handle learn more click
                  />
                ))}
              </div>
            </div>
          </section>

          {/* ============================================================ */}
          {/* STARSHIPS SECTION - Horizontal scrolling section */}
          {/* ============================================================ */}
          <section className="items-section" style={{ '--section-color': '#FF9800' }}>
            {/* Section title */}
            <h2>STARSHIPS</h2>
            {/* Horizontal scrolling container for starship cards */}
            <div className="items-scroll-container">
              {/* Grid that scrolls horizontally */}
              <div className="items-grid">
                {/* Map through first 10 starships and create a card for each */}
                {starships.slice(0, 10).map((starship) => (
                  // ItemCard component displays individual starship in a card
                  <ItemCard
                    key={starship.uid} // Unique identifier for React list rendering
                    item={starship} // Pass the starship object
                    type="starships" // Specify this is a starship type
                    onLearnMore={() => handleLearnMore(starship, 'starships')} // Handle learn more click
                  />
                ))}
              </div>
            </div>
          </section>

          {/* ============================================================ */}
          {/* VEHICLES SECTION - Horizontal scrolling section */}
          {/* ============================================================ */}
          <section className="items-section" style={{ '--section-color': '#9C27B0' }}>
            {/* Section title */}
            <h2>VEHICLES</h2>
            {/* Horizontal scrolling container for vehicle cards */}
            <div className="items-scroll-container">
              {/* Grid that scrolls horizontally */}
              <div className="items-grid">
                {/* Map through first 10 vehicles and create a card for each */}
                {vehicles.slice(0, 10).map((vehicle) => (
                  // ItemCard component displays individual vehicle in a card
                  <ItemCard
                    key={vehicle.uid} // Unique identifier for React list rendering
                    item={vehicle} // Pass the vehicle object
                    type="vehicles" // Specify this is a vehicle type
                    onLearnMore={() => handleLearnMore(vehicle, 'vehicles')} // Handle learn more click
                  />
                ))}
              </div>
            </div>
          </section>

        </main>
      </div>

      {/* ============================================================== */}
      {/* Detail Modal Component - Shows detailed item information */}
      {/* ============================================================== */}
      
      {/* DetailModal component displays full item information in a popup */}
      <DetailModal
        isOpen={isModalOpen} // Controls whether the modal is visible
        onClose={handleCloseModal} // Function to call when closing the modal
        item={selectedItem} // The item object to display details for
        type={selectedType} // The type of item being displayed
      />
    </div>
  );
};

// Export the Home component for use in other parts of the application
export default Home;
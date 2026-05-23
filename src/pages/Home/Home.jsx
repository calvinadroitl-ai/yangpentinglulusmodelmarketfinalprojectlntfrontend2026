import MainLayout from "../../layouts/MainLayout";
import translations from "../../data/translations";
import SearchBar from "../../components/SearchBar/SearchBar";
import Plasma from "../../components/Plasma/Plasma";
import CircularGallery from "../../components/CircularGallery/CircularGallery";
import { useApp } from "../../context/AppContext";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  const {
    savedModels,
    toggleSavedModel,
    addNotification,
    createContract,
    language,
    models,
  } = useApp();

  const t = translations[language];

  const [search, setSearch] = useState("");

  const [activeCategory, setActiveCategory] = useState("All");

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    setCurrentSlide(0);
  }, [search, activeCategory]);

  const categories = [
    "All",
    "Luxury",
    "Editorial",
    "Runway",
    "Streetwear",
    "Beauty",
  ];

  const filteredModels = models.filter((model) => {
    const matchesSearch = model.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      activeCategory === "All" || model.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  const galleryModels =
    filteredModels.length < 6 ? models.slice(0, 12) : filteredModels;

  return (
    <MainLayout>
      <div className="home">
        {/* BACKGROUND */}

        <div className="home-bg">
          <Plasma
            color="#c58b5d"
            speed={0.45}
            direction="forward"
            scale={1.1}
            opacity={1}
            mouseInteractive={true}
          />
        </div>

        {/* HERO */}

        <section className="hero">
          <motion.div
            className="hero-content"
            initial={{
              opacity: 0,
              y: 40,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1,
            }}
          >
            <p className="hero-subtitle">{t.heroSubtitle}</p>

            <h1 className="hero-title">{t.heroTitle}</h1>

            <p className="hero-description">{t.heroDescription}</p>

            <div className="hero-buttons">
              <button
                className="primary-btn"
                onClick={() => (window.location.href = "/model/1")}
              >
                {t.viewProfile}
              </button>

              <button
                className="secondary-btn"
                onClick={() => {
                  addNotification("Partnership request started");
                }}
              >
                {t.becomeAPartner}
              </button>
            </div>
          </motion.div>
        </section>

        {/* LUXURY SEARCH */}

        <section className="luxury-search-section">
          <motion.div
            className="luxury-search-content"
            initial={{
              opacity: 0,
              y: 40,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
            }}
          >
            <p className="luxury-search-subtitle">CREATIVE DISCOVERY</p>

            <h2 className="luxury-search-title">{t.luxurySearchTitle}</h2>

            <p className="luxury-search-description">
              {t.luxurySearchDescription}
            </p>
          </motion.div>
        </section>

        {/* SEARCH */}

        <section className="search-section">
          <SearchBar
            search={search}
            setSearch={setSearch}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            t={t}
          />
        </section>

        {/* GALLERY */}

        <section className="gallery-section">
          <div className="gallery-wrapper">
            <CircularGallery
              items={galleryModels.map((model) => ({
                image: model.image,

                text: model.name,
              }))}
              bend={1}
              textColor="#3b2416"
              borderRadius={0.04}
              scrollEase={0.04}
              scrollSpeed={1.5}
            />
          </div>
        </section>

        {/* SHOWCASE */}

        <section className="showcase">
          <div className="showcase-container">
            <p className="showcase-subtitle">{t.featured}</p>

            <h2 className="showcase-title">{t.exceptional}</h2>

            <div className="cards-slider">
              <div className="model-grid">
                {filteredModels

                  .slice(currentSlide * 8, currentSlide * 8 + 8)

                  .map((model) => {
                    const isSaved = savedModels.some((m) => m.id === model.id);

                    return (
                      <motion.div
                        className="model-card"
                        key={model.id}
                        initial={{
                          opacity: 0,
                          y: 30,
                        }}
                        whileInView={{
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          duration: 0.4,
                        }}
                      >
                        <img
                          src={model.image}
                          alt={model.name}
                          className="model-image"
                        />

                        <div className="model-content">
                          <div className="model-top">
                            <h3>{model.name}</h3>

                            <span className="model-tag">
                              {t.categories[model.category]}
                            </span>
                          </div>

                          <p className="model-origin">
                            {t.cities[model.origin]}
                          </p>

                          <p className="model-description">
                            {model.description}
                          </p>

                          <div className="model-buttons">
                            <button
                              className="primary-btn"
                              onClick={() => navigate(`/model/${model.id}`)}
                            >
                              {t.viewProfile}
                            </button>

                            <button
                              className={`
                                  save-btn
                                  ${isSaved ? "saved" : ""}
                                `}
                              onClick={() => toggleSavedModel(model)}
                            >
                              {isSaved ? t.saved : t.save}
                            </button>

                            <button
                              className="contract-btn"
                              onClick={() => createContract(model)}
                            >
                              {t.contract}
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
              </div>

              {/* DOTS */}

              <div className="gallery-dots">
                {Array.from({
                  length: Math.ceil(filteredModels.length / 8),
                }).map((_, index) => (
                  <button
                    key={index}
                    className={
                      currentSlide === index ? "dot active-dot" : "dot"
                    }
                    onClick={() => setCurrentSlide(index)}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}

export default Home;

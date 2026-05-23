import MainLayout from "../../layouts/MainLayout";
import { useParams } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import "./ModelDetail.css";

function ModelDetail() {
  const { models } = useApp();
  const { id } = useParams();

  // Find the actual model from the global shared state
  const baseModel = models.find((m) => m.id === parseInt(id)) || models.find((m) => m.id === id);

  if (!baseModel) {
    return (
      <MainLayout>
        <div className="model-detail-page">
          <div className="no-model-found">
            <h2>Model Portfolio Not Found</h2>
            <p>The requested model profile does not exist in our active database registry.</p>
          </div>
        </div>
      </MainLayout>
    );
  }

  // Populate dynamic realistic details based on the database model
  const model = {
    id: baseModel.id,
    name: baseModel.name,
    category: baseModel.category,
    city: baseModel.origin,
    description: baseModel.description,
    image: baseModel.image,
    email: `${baseModel.name.toLowerCase().replace(/\s+/g, "")}@modelmarket.com`,
    phone: `+33 928 221 ${100 + (parseInt(baseModel.id) % 900)}`,
    experience: `${4 + (parseInt(baseModel.id) % 8)} Years`,
    strength: `Elite ${baseModel.category.toLowerCase()} campaigns and premium editorial poses.`,
    weakness: `Slightly restricted to high-end designer concepts.`,
    instagram: `@${baseModel.name.toLowerCase().replace(/\s+/g, "")}`,
    twitter: `@${baseModel.name.toLowerCase().replace(/\s+/g, "")}_runway`
  };

  return (
    <MainLayout>
      <div className="model-detail-page">
        <div className="model-detail-container">
          <div className="model-detail-image-box">
            <img src={model.image} alt={model.name} />
          </div>

          <div className="model-detail-content">
            <span className="detail-category">{model.category}</span>

            <h1>{model.name}</h1>

            <p className="detail-city">{model.city}</p>

            <p className="detail-description">{model.description}</p>

            <div className="detail-grid">
              <div className="detail-card">
                <h4>Experience</h4>

                <p>{model.experience}</p>
              </div>

              <div className="detail-card">
                <h4>Strength</h4>

                <p>{model.strength}</p>
              </div>

              <div className="detail-card">
                <h4>Weakness</h4>

                <p>{model.weakness}</p>
              </div>
            </div>

            <div className="contact-box">
              <p>{model.email}</p>

              <p>{model.phone}</p>
            </div>

            <div className="socials">
              <p>{model.instagram}</p>

              <p>{model.twitter}</p>
            </div>

            <div className="detail-buttons">
              <button className="book-btn">Book Partnership</button>

              <button className="message-btn">Send Message</button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default ModelDetail;

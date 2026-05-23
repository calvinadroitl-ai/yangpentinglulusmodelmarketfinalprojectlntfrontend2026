import { useNavigate } from "react-router-dom";

import { useApp } from "../../../context/AppContext";

function SavedModels() {
  const navigate = useNavigate();

  const { savedModels, createContract } = useApp();

  if (savedModels.length === 0) {
    return (
      <div className="empty-saved">
        <h3>No Saved Models</h3>

        <p>Save models from the homepage to see them here.</p>
      </div>
    );
  }

  return (
    <div className="saved-models-grid">
      {savedModels.map((model) => (
        <div className="saved-model-card" key={model.id}>
          <img src={model.image} alt={model.name} />

          <div className="saved-model-content">
            <h3>{model.name}</h3>

            <p>{model.origin}</p>

            <span>{model.category}</span>

            <div className="saved-model-buttons">
              <button
                className="view-profile-btn"
                onClick={() => navigate(`/model/${model.id}`)}
              >
                View Profile
              </button>

              <button
                className="make-contract-btn"
                onClick={() => createContract(model)}
              >
                Make Contract
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default SavedModels;

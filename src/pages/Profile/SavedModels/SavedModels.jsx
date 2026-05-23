import { useApp } from "../../../context/AppContext";

import "./SavedModels.css";

function SavedModels() {
  const { savedModels } = useApp();

  return (
    <div className="saved-models">
      <h2>Saved Models</h2>

      <div className="saved-grid">
        {savedModels.length > 0 ? (
          savedModels.map((model) => (
            <div className="saved-card" key={model.id}>
              <img src={model.image} alt={model.name} />

              <div className="saved-content">
                <h3>{model.name}</h3>

                <p>{model.origin}</p>

                <span>{model.category}</span>
              </div>
            </div>
          ))
        ) : (
          <p className="empty-text">No saved models yet.</p>
        )}
      </div>
    </div>
  );
}

export default SavedModels;

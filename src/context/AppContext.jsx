import { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext();

// Load the WhatsApp JPEG images dynamically from the src/assets directory
const modelImages = Object.values(
  import.meta.glob("../assets/*.jpeg", { eager: true, import: "default" })
);

const categories = ["Luxury", "Editorial", "Runway", "Streetwear", "Beauty"];
const locations = ["Paris", "Milan", "New York", "Tokyo", "London", "Seoul"];
const modelDescriptions = [
  "Known for luxury fashion campaigns and premium runway appearances.",
  "Specialized in editorial photography and international magazines.",
  "Creative model with strong presence in modern fashion culture.",
  "Featured in high-end beauty and cosmetics collaborations.",
  "Experienced in elite catwalk and fashion week performances."
];

const maleFirstNames = [
  "Liam", "Noah", "Lucas", "James", "Oliver", "Alexander", "Ethan", "Sebastian",
  "Adrian", "Julian", "Christian", "Daniel", "Gabriel", "Mateo", "Luca", "Ryan",
  "Leo", "Kai", "Hugo", "Marcus", "Stefan", "Dante", "Tristan", "Xavier", "Raphael"
];

const femaleFirstNames = [
  "Sophia", "Emma", "Olivia", "Isabella", "Ava", "Mia", "Luna", "Charlotte",
  "Amelia", "Harper", "Evelyn", "Aria", "Scarlett", "Aurora", "Lily", "Chloe",
  "Stella", "Elena", "Clara", "Giselle", "Sienna", "Zara", "Freya", "Seraphina", "Vivienne"
];

const premiumLastNames = [
  "Laurent", "Blake", "Noir", "Vittoria", "Saint", "Monroe", "Valentino", "Hayes",
  "Knight", "Dupont", "Sinclair", "Kensington", "Sterling", "Cross", "Vanderbilt",
  "Mercer", "Kingsley", "Ashford", "Montgomery", "Fairchild", "Harrington", "Devereaux"
];

// Seed 80 models using the dynamically resolved asset images and realistic names
const initialModels = Array.from({ length: 80 }, (_, i) => {
  const imageIndex = i % modelImages.length;
  const isFemale = i % 2 === 0;
  const firstNamesList = isFemale ? femaleFirstNames : maleFirstNames;
  const fName = firstNamesList[i % firstNamesList.length];
  const lName = premiumLastNames[(i * 7) % premiumLastNames.length];
  
  return {
    id: i + 1,
    name: `${fName} ${lName}`,
    gender: isFemale ? "Female" : "Male",
    category: categories[i % categories.length],
    origin: locations[i % locations.length],
    description: modelDescriptions[i % modelDescriptions.length],
    image: modelImages[imageIndex] || `https://picsum.photos/500/700?random=${i + 1}`
  };
});

export function AppProvider({ children }) {
  const [darkMode, setDarkMode] = useState(
    JSON.parse(localStorage.getItem("darkMode")) || false,
  );

  const [language, setLanguage] = useState(
    localStorage.getItem("language") || "English",
  );

  const [savedModels, setSavedModels] = useState(
    JSON.parse(localStorage.getItem("savedModels")) || [],
  );

  const [notifications, setNotifications] = useState(
    JSON.parse(localStorage.getItem("notifications")) ?? true,
  );

  const [notificationList, setNotificationList] = useState(
    JSON.parse(localStorage.getItem("notificationList")) || [],
  );

  const [contracts, setContracts] = useState(
    JSON.parse(localStorage.getItem("contracts")) || [],
  );

  const [subscriptionPlan, setSubscriptionPlan] = useState(
    localStorage.getItem("subscriptionPlan") || "Premium Elite Plan",
  );

  // Synced models state (acts as database local storage) with auto-migration for old names/genders
  const [models, setModels] = useState(() => {
    const saved = localStorage.getItem("models");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const needsMigration = parsed.some(
          (m) => (m.name && m.name.match(/^Model \d+$/)) || !m.hasOwnProperty("gender")
        );
        if (needsMigration) {
          localStorage.setItem("models", JSON.stringify(initialModels));
          return initialModels;
        }
        return parsed;
      } catch (e) {
        return initialModels;
      }
    }
    return initialModels;
  });

  /* DARK MODE EFFECT */
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  /* LANGUAGE EFFECT */
  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  /* SAVED MODELS EFFECT */
  useEffect(() => {
    localStorage.setItem("savedModels", JSON.stringify(savedModels));
  }, [savedModels]);

  /* NOTIFICATIONS EFFECT */
  useEffect(() => {
    localStorage.setItem("notifications", JSON.stringify(notifications));
  }, [notifications]);

  /* NOTIFICATION LIST EFFECT */
  useEffect(() => {
    localStorage.setItem("notificationList", JSON.stringify(notificationList));
  }, [notificationList]);

  /* CONTRACTS EFFECT */
  useEffect(() => {
    localStorage.setItem("contracts", JSON.stringify(contracts));
  }, [contracts]);

  /* SUBSCRIPTION PLAN EFFECT */
  useEffect(() => {
    localStorage.setItem("subscriptionPlan", subscriptionPlan);
  }, [subscriptionPlan]);

  /* MODELS STATE EFFECT */
  useEffect(() => {
    localStorage.setItem("models", JSON.stringify(models));
  }, [models]);

  /* ADD NOTIFICATION */
  const addNotification = (text) => {
    if (!notifications) return;

    const newNotification = {
      id: Date.now(),
      text,
      time: new Date().toLocaleTimeString(),
    };

    setNotificationList((prev) => [newNotification, ...prev]);
  };

  /* CLEAR NOTIFICATIONS */
  const clearNotifications = () => {
    setNotificationList([]);
    localStorage.removeItem("notificationList");
  };

  /* SAVE MODEL */
  const toggleSavedModel = (model) => {
    const exists = savedModels.find((m) => m.id === model.id);

    if (exists) {
      setSavedModels(savedModels.filter((m) => m.id !== model.id));
      addNotification(`${model.name} removed from saved`);
    } else {
      setSavedModels([...savedModels, model]);
      addNotification(`${model.name} saved successfully`);
    }
  };

  /* CREATE CONTRACT */
  const createContract = (model) => {
    const newContract = {
      id: Date.now(),
      modelName: model.name,
      modelImage: model.image,
      category: model.category,
      origin: model.origin,
      status: "Pending",
      type: "Luxury Campaign",
      created: new Date().toLocaleDateString(),
    };

    setContracts((prev) => [newContract, ...prev]);
    addNotification(`${model.name} contract created`);
  };

  /* DELETE CONTRACT */
  const deleteContract = (id) => {
    const deleted = contracts.find((c) => c.id === id);
    setContracts(contracts.filter((contract) => contract.id !== id));
    addNotification(`Contract for ${deleted?.modelName || 'Model'} deleted`);
  };

  /* MODEL CRUD OPERATIONS */

  const addModel = (modelData) => {
    const nextId = models.length > 0 ? Math.max(...models.map((m) => m.id)) + 1 : 1;
    // fallback default model image if not specified
    const defaultImg = modelImages[nextId % modelImages.length] || "https://picsum.photos/500/700?random=100";
    
    const newModel = {
      id: nextId,
      name: modelData.name,
      category: modelData.category || "Luxury",
      origin: modelData.origin || "Paris",
      description: modelData.description || "Talented fashion professional.",
      image: modelData.image || defaultImg
    };

    setModels((prev) => [newModel, ...prev]);
    addNotification(`Model ${newModel.name} created successfully`);
  };

  const updateModel = (id, updatedFields) => {
    setModels((prev) =>
      prev.map((m) => (m.id === id ? { ...m, ...updatedFields } : m))
    );
    addNotification(`Model details updated`);
  };

  const deleteModel = (id) => {
    const modelToDelete = models.find((m) => m.id === id);
    setModels((prev) => prev.filter((m) => m.id !== id));
    addNotification(`Model ${modelToDelete?.name || ''} deleted`);
  };

  return (
    <AppContext.Provider
      value={{
        darkMode,
        setDarkMode,

        language,
        setLanguage,

        savedModels,
        toggleSavedModel,

        notifications,
        setNotifications,

        notificationList,
        addNotification,
        clearNotifications,

        contracts,
        setContracts,
        createContract,
        deleteContract,

        subscriptionPlan,
        setSubscriptionPlan,

        models,
        setModels,
        addModel,
        updateModel,
        deleteModel,
        modelImages
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}

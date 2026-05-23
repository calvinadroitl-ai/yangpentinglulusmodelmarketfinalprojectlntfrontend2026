import MainLayout from "../../layouts/MainLayout";
import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { useAuth } from "../../context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import {
  BarChart3,
  Users,
  User,
  Activity,
  Settings,
  Plus,
  Edit3,
  Trash2,
  Search,
  Bell,
  Globe,
  Tag,
  X,
  RefreshCw,
  Sparkles,
  UserCheck,
  CheckCircle,
  FolderOpen
} from "lucide-react";
import "./Admin.css";

// Lists of premium, realistic names for the Gender Tagger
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

function Admin() {
  const {
    models,
    addModel,
    updateModel,
    deleteModel,
    contracts,
    savedModels,
    notificationList,
    addNotification,
    setLanguage,
    language,
    darkMode,
    setDarkMode,
    notifications,
    setNotifications,
    modelImages
  } = useApp();

  const { user } = useAuth();

  // Navigation state
  const [activeTab, setActiveTab] = useState("overview");

  // Search & Filter state for Model Manager
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [locationFilter, setLocationFilter] = useState("All");

  // Search & Filter state for Gender Tagger
  const [taggerFilter, setTaggerFilter] = useState("Untagged"); // Untagged, All, Male, Female

  // Add/Edit Modals state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedModel, setSelectedModel] = useState(null);

  // Form Fields State
  const [formName, setFormName] = useState("");
  const [formCategory, setFormCategory] = useState("Luxury");
  const [formOrigin, setFormOrigin] = useState("Paris");
  const [formDesc, setFormDesc] = useState("");
  const [formImg, setFormImg] = useState("");

  // Broadcast Message State
  const [broadcastMsg, setBroadcastMsg] = useState("");

  // System Logs State (Real-time actions logger)
  const [logs, setLogs] = useState([
    { id: 1, action: "Database initialized with dynamic asset images", time: "20:00:15" },
    { id: 2, action: "Contracts verified under SSL security layer", time: "20:05:32" },
    { id: 3, action: "80 local model portfolios synced successfully", time: "20:10:48" }
  ]);

  const addLog = (action) => {
    const newLog = {
      id: Date.now(),
      action,
      time: new Date().toLocaleTimeString()
    };
    setLogs((prev) => [newLog, ...prev]);
  };

  // Open Add Modal
  const handleOpenAddModal = () => {
    setFormName("");
    setFormCategory("Luxury");
    setFormOrigin("Paris");
    setFormDesc("");
    setFormImg("");
    setIsAddModalOpen(true);
  };

  // Submit Add Form
  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!formName.trim()) return;

    addModel({
      name: formName,
      category: formCategory,
      origin: formOrigin,
      description: formDesc,
      image: formImg || null
    });

    addLog(`Model portfolio added: ${formName}`);
    setIsAddModalOpen(false);
  };

  // Open Edit Modal
  const handleOpenEditModal = (model) => {
    setSelectedModel(model);
    setFormName(model.name);
    setFormCategory(model.category);
    setFormOrigin(model.origin);
    setFormDesc(model.description);
    setFormImg(model.image);
    setIsEditModalOpen(true);
  };

  // Submit Edit Form
  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (!formName.trim() || !selectedModel) return;

    updateModel(selectedModel.id, {
      name: formName,
      category: formCategory,
      origin: formOrigin,
      description: formDesc,
      image: formImg
    });

    addLog(`Model portfolio updated: ${formName} (ID: ${selectedModel.id})`);
    setIsEditModalOpen(false);
  };

  // Handle Delete
  const handleDeleteClick = (id, name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      deleteModel(id);
      addLog(`Model portfolio deleted: ${name} (ID: ${id})`);
    }
  };

  // Broadcast Message Submit
  const handleBroadcastSubmit = (e) => {
    e.preventDefault();
    if (!broadcastMsg.trim()) return;

    addNotification(`[Admin Broadcaster]: ${broadcastMsg}`);
    addLog(`System Notification Broadcasted: "${broadcastMsg}"`);
    setBroadcastMsg("");
  };

  // Tag Gender & Auto-Name Heuristics
  const handleTagModel = (id, gender) => {
    let randomName = "";
    
    // Choose list based on gender
    const firstNamesList = gender === "Male" ? maleFirstNames : femaleFirstNames;
    
    // Random combinations
    const fName = firstNamesList[Math.floor(Math.random() * firstNamesList.length)];
    const lName = premiumLastNames[Math.floor(Math.random() * premiumLastNames.length)];
    randomName = `${fName} ${lName}`;

    // Update global context state
    updateModel(id, { gender, name: randomName });
    
    addLog(`Model ID ${id} tagged as ${gender} (${randomName})`);
    addNotification(`Tagged model ${id} as ${gender}: ${randomName}`);
  };

  // Calculate Overview Stats
  const totalModels = models.length;
  const totalContracts = contracts.length;

  const categoriesList = ["Luxury", "Editorial", "Runway", "Streetwear", "Beauty"];
  const locationsList = ["Paris", "Milan", "New York", "Tokyo", "London", "Seoul"];

  // Filter models for Manager Tab
  const filteredModels = models.filter((m) => {
    const matchesSearch = m.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          m.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "All" || m.category === categoryFilter;
    const matchesLocation = locationFilter === "All" || m.origin === locationFilter;
    return matchesSearch && matchesCategory && matchesLocation;
  });

  // Calculate Gender Tagger Progress Metrics
  const taggedModelsCount = models.filter((m) => m.gender).length;
  const untaggedModelsCount = totalModels - taggedModelsCount;
  const taggingProgressPercent = totalModels > 0 ? (taggedModelsCount / totalModels) * 100 : 0;

  // Filter models for Tagger Tab
  const taggerFilteredModels = models.filter((m) => {
    if (taggerFilter === "Untagged") return !m.gender;
    if (taggerFilter === "Male") return m.gender === "Male";
    if (taggerFilter === "Female") return m.gender === "Female";
    return true; // All
  });

  return (
    <MainLayout>
      <div className="admin-page">
        {/* SIDEBAR NAVIGATION */}
        <aside className="admin-sidebar">
          <div className="sidebar-brand">
            <Sparkles size={22} className="brand-sparkle" />
            <h2>ADMIN PORTAL</h2>
          </div>

          <nav className="sidebar-nav">
            <button
              className={activeTab === "overview" ? "nav-item active" : "nav-item"}
              onClick={() => setActiveTab("overview")}
            >
              <BarChart3 size={18} />
              <span>Overview</span>
            </button>

            <button
              className={activeTab === "manager" ? "nav-item active" : "nav-item"}
              onClick={() => setActiveTab("manager")}
            >
              <Users size={18} />
              <span>Model Registry</span>
            </button>

            <button
              className={activeTab === "tagger" ? "nav-item active" : "nav-item"}
              onClick={() => setActiveTab("tagger")}
            >
              <Tag size={18} />
              <span>Gender Tagger</span>
            </button>

            <button
              className={activeTab === "profiles" ? "nav-item active" : "nav-item"}
              onClick={() => setActiveTab("profiles")}
            >
              <UserCheck size={18} />
              <span>User Profiles</span>
            </button>

            <button
              className={activeTab === "logs" ? "nav-item active" : "nav-item"}
              onClick={() => setActiveTab("logs")}
            >
              <Activity size={18} />
              <span>Activity & Logs</span>
            </button>

            <button
              className={activeTab === "settings" ? "nav-item active" : "nav-item"}
              onClick={() => setActiveTab("settings")}
            >
              <Settings size={18} />
              <span>Settings</span>
            </button>
          </nav>
        </aside>

        {/* MAIN BODY AREA */}
        <main className="admin-main-content">
          <AnimatePresence mode="wait">
            {/* OVERVIEW TAB */}
            {activeTab === "overview" && (
              <motion.div
                key="overview-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="tab-panel"
              >
                <div className="tab-header">
                  <h1>Database Overview</h1>
                  <p>Real-time analytics and dynamic talent registry stats.</p>
                </div>

                {/* STATS ROW */}
                <div className="stats-row-premium">
                  <div className="admin-stat-card">
                    <h3>{totalModels}</h3>
                    <span>Total Models</span>
                  </div>
                  <div className="admin-stat-card">
                    <h3>{totalContracts}</h3>
                    <span>Active Contracts</span>
                  </div>
                  <div className="admin-stat-card">
                    <h3>{savedModels.length}</h3>
                    <span>User Saves</span>
                  </div>
                  <div className="admin-stat-card">
                    <h3>{taggedModelsCount} / {totalModels}</h3>
                    <span>Classified Genders</span>
                  </div>
                </div>

                {/* VISUAL CHARTS GRID */}
                <div className="charts-grid-premium">
                  {/* CHART 1: CATEGORY DISTRIBUTION */}
                  <div className="chart-container-card">
                    <h2>Models by Category</h2>
                    <div className="custom-bar-chart">
                      {categoriesList.map((cat) => {
                        const count = models.filter((m) => m.category === cat).length;
                        const percentage = totalModels > 0 ? (count / totalModels) * 100 : 0;

                        return (
                          <div className="chart-bar-row" key={cat}>
                            <span className="bar-label">{cat}</span>
                            <div className="bar-wrapper">
                              <div
                                className="bar-fill"
                                style={{ width: `${percentage}%` }}
                              ></div>
                            </div>
                            <span className="bar-value">{count} models</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* CHART 2: ORIGIN DISTRIBUTION */}
                  <div className="chart-container-card">
                    <h2>Models by Location</h2>
                    <div className="custom-bar-chart">
                      {locationsList.map((loc) => {
                        const count = models.filter((m) => m.origin === loc).length;
                        const percentage = totalModels > 0 ? (count / totalModels) * 100 : 0;

                        return (
                          <div className="chart-bar-row" key={loc}>
                            <span className="bar-label">{loc}</span>
                            <div className="bar-wrapper">
                              <div
                                className="bar-fill location-bar"
                                style={{ width: `${percentage}%` }}
                              ></div>
                            </div>
                            <span className="bar-value">{count} models</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* ACTIVE BOOKINGS PREVIEW */}
                <div className="bookings-preview-card">
                  <h2>Active Booking Log</h2>
                  {contracts.length === 0 ? (
                    <div className="empty-state-logs">No bookings logged yet.</div>
                  ) : (
                    <div className="booking-log-table-wrapper">
                      <table className="booking-log-table">
                        <thead>
                          <tr>
                            <th>Contract ID</th>
                            <th>Model</th>
                            <th>Type</th>
                            <th>Status</th>
                            <th>Date Created</th>
                          </tr>
                        </thead>
                        <tbody>
                          {contracts.slice(0, 5).map((c) => (
                            <tr key={c.id}>
                              <td>#MM-{c.id}</td>
                              <td>{c.modelName}</td>
                              <td>{c.type}</td>
                              <td>
                                <span className={`status-badge-mini ${c.status.toLowerCase()}`}>
                                  {c.status}
                                </span>
                              </td>
                              <td>{c.created}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* MODEL MANAGER TAB */}
            {activeTab === "manager" && (
              <motion.div
                key="manager-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="tab-panel"
              >
                <div className="tab-header-flex">
                  <div>
                    <h1>Model Registry Manager</h1>
                    <p>Database CRUD administration of fashion model portfolios.</p>
                  </div>
                  <button className="add-model-btn" onClick={handleOpenAddModal}>
                    <Plus size={18} />
                    <span>Add New Model</span>
                  </button>
                </div>

                {/* FILTER CARD */}
                <div className="manager-filter-card">
                  <div className="search-input-box">
                    <Search size={18} className="search-icon-m" />
                    <input
                      type="text"
                      placeholder="Search models..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>

                  <div className="filter-selects">
                    <div className="select-wrapper">
                      <Tag size={14} />
                      <select
                        value={categoryFilter}
                        onChange={(e) => setCategoryFilter(e.target.value)}
                      >
                        <option value="All">All Categories</option>
                        {categoriesList.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>

                    <div className="select-wrapper">
                      <Globe size={14} />
                      <select
                        value={locationFilter}
                        onChange={(e) => setLocationFilter(e.target.value)}
                      >
                        <option value="All">All Locations</option>
                        {locationsList.map((l) => (
                          <option key={l} value={l}>{l}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* REGISTRY TABLE */}
                <div className="registry-table-card">
                  <div className="registry-table-wrapper">
                    <table className="registry-table">
                      <thead>
                        <tr>
                          <th>Image</th>
                          <th>Name</th>
                          <th>Gender</th>
                          <th>Category</th>
                          <th>Location</th>
                          <th>Description</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredModels.map((m) => (
                          <tr key={m.id}>
                            <td>
                              <img src={m.image} alt={m.name} className="model-row-img" />
                            </td>
                            <td className="m-name-cell">{m.name}</td>
                            <td>
                              <span className={`gender-cell-badge ${m.gender ? m.gender.toLowerCase() : "untagged"}`}>
                                {m.gender || "Untagged"}
                              </span>
                            </td>
                            <td>
                              <span className="category-cell-badge">{m.category}</span>
                            </td>
                            <td>{m.origin}</td>
                            <td className="m-desc-cell">{m.description}</td>
                            <td>
                              <div className="cell-actions">
                                <button
                                  className="action-edit-btn"
                                  onClick={() => handleOpenEditModal(m)}
                                  title="Edit Model"
                                >
                                  <Edit3 size={15} />
                                </button>
                                <button
                                  className="action-delete-btn"
                                  onClick={() => handleDeleteClick(m.id, m.name)}
                                  title="Delete Model"
                                >
                                  <Trash2 size={15} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                        {filteredModels.length === 0 && (
                          <tr>
                            <td colSpan="7" className="empty-results-cell">
                              No models matching current filters.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {/* GENDER TAGGER TAB */}
            {activeTab === "tagger" && (
              <motion.div
                key="tagger-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="tab-panel"
              >
                <div className="tab-header">
                  <h1>Gender Tagger & Auto-Naming Console</h1>
                  <p>View each local photo asset, instantly tag the model's gender, and auto-generate premium realistic names!</p>
                </div>

                {/* PROGRESS BOX */}
                <div className="tagger-progress-card">
                  <div className="progress-info-row">
                    <div>
                      <h2>Tagger Progress</h2>
                      <p>{taggedModelsCount} of {totalModels} models classified</p>
                    </div>
                    <span className="progress-percentage">{Math.round(taggingProgressPercent)}% Complete</span>
                  </div>
                  <div className="progress-bar-container">
                    <div
                      className="progress-bar-fill"
                      style={{ width: `${taggingProgressPercent}%` }}
                    ></div>
                  </div>
                </div>

                {/* FILTER CONTROLS */}
                <div className="tagger-filter-controls">
                  <div className="tagger-filters">
                    <button
                      className={taggerFilter === "Untagged" ? "tag-filter-btn active" : "tag-filter-btn"}
                      onClick={() => setTaggerFilter("Untagged")}
                    >
                      Untagged Only ({untaggedModelsCount})
                    </button>
                    <button
                      className={taggerFilter === "All" ? "tag-filter-btn active" : "tag-filter-btn"}
                      onClick={() => setTaggerFilter("All")}
                    >
                      Show All ({totalModels})
                    </button>
                    <button
                      className={taggerFilter === "Male" ? "tag-filter-btn active" : "tag-filter-btn"}
                      onClick={() => setTaggerFilter("Male")}
                    >
                      Tagged Male ({models.filter((m) => m.gender === "Male").length})
                    </button>
                    <button
                      className={taggerFilter === "Female" ? "tag-filter-btn active" : "tag-filter-btn"}
                      onClick={() => setTaggerFilter("Female")}
                    >
                      Tagged Female ({models.filter((m) => m.gender === "Female").length})
                    </button>
                  </div>
                </div>

                {/* CARDS GRID */}
                <div className="tagger-cards-grid">
                  {taggerFilteredModels.map((m) => (
                    <motion.div
                      layout
                      key={m.id}
                      className={`tagger-model-card ${m.gender ? "tagged" : ""}`}
                    >
                      <div className="tagger-img-box">
                        <img src={m.image} alt="Tagger View" />
                        {m.gender && (
                          <div className="tagger-stamp">
                            <CheckCircle size={18} />
                            <span>TAGGED</span>
                          </div>
                        )}
                      </div>

                      <div className="tagger-content-box">
                        <div className="tagger-card-meta">
                          <h3>{m.name}</h3>
                          <span className="tagger-tag-category">{m.category}</span>
                        </div>

                        <div className="tagger-gender-status-line">
                          <span>Status:</span>
                          <span className={`gender-badge-inline ${m.gender ? m.gender.toLowerCase() : "untagged"}`}>
                            {m.gender || "UNCLASSIFIED"}
                          </span>
                        </div>

                        <div className="tagger-action-buttons">
                          <button
                            className="btn-tag-male"
                            onClick={() => handleTagModel(m.id, "Male")}
                          >
                            Male ♂
                          </button>
                          <button
                            className="btn-tag-female"
                            onClick={() => handleTagModel(m.id, "Female")}
                          >
                            Female ♀
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}

                  {taggerFilteredModels.length === 0 && (
                    <div className="empty-tagger-panel">
                      <FolderOpen size={48} />
                      <h3>No Models in this category</h3>
                      <p>All models in this filter have been fully classified or tagged. Try changing the filter selections above!</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* USER PROFILES TAB */}
            {activeTab === "profiles" && (
              <motion.div
                key="profiles-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="tab-panel"
              >
                <div className="tab-header">
                  <h1>Active User Profiles</h1>
                  <p>Administrate active client accounts, saves, and subscription metrics.</p>
                </div>

                <div className="users-list-grid">
                  {/* LOGGED IN USER CARD */}
                  <div className="user-profile-admin-card active-user-highlight">
                    <div className="profile-badge-active">ACTIVE USER</div>
                    <div className="u-header">
                      <img
                        src={user?.avatar || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500"}
                        alt="User"
                      />
                      <div>
                        <h2>{user?.name || "Premium Member"}</h2>
                        <p>{user?.email || "calvi@example.com"}</p>
                      </div>
                    </div>

                    <div className="u-body">
                      <div className="u-stat-row">
                        <span>Subscription Status</span>
                        <strong className="sub-premium-badge">ACTIVE ELITE</strong>
                      </div>
                      <div className="u-stat-row">
                        <span>Favorite Models</span>
                        <strong>{savedModels.length} saved</strong>
                      </div>
                      <div className="u-stat-row">
                        <span>Notifications Status</span>
                        <strong>{notifications ? "Enabled" : "Disabled"}</strong>
                      </div>
                      <div className="u-stat-row">
                        <span>Theme Preference</span>
                        <strong>{darkMode ? "Dark Mode" : "Light Mode"}</strong>
                      </div>
                    </div>
                  </div>

                  {/* MOCK AGENCY USER 1 */}
                  <div className="user-profile-admin-card">
                    <div className="u-header">
                      <img
                        src="https://picsum.photos/100/100?random=21"
                        alt="Agency 1"
                      />
                      <div>
                        <h2>Vogue Creative Studio</h2>
                        <p>vogue@booking.com</p>
                      </div>
                    </div>
                    <div className="u-body">
                      <div className="u-stat-row">
                        <span>Subscription Status</span>
                        <strong className="sub-premium-badge">ACTIVE ENTERPRISE</strong>
                      </div>
                      <div className="u-stat-row">
                        <span>Favorite Models</span>
                        <strong>24 saved</strong>
                      </div>
                      <div className="u-stat-row">
                        <span>Agency Location</span>
                        <strong>Paris, FR</strong>
                      </div>
                    </div>
                  </div>

                  {/* MOCK AGENCY USER 2 */}
                  <div className="user-profile-admin-card">
                    <div className="u-header">
                      <img
                        src="https://picsum.photos/100/100?random=22"
                        alt="Agency 2"
                      />
                      <div>
                        <h2>Elite Management NY</h2>
                        <p>booking@elitemodels.com</p>
                      </div>
                    </div>
                    <div className="u-body">
                      <div className="u-stat-row">
                        <span>Subscription Status</span>
                        <strong className="sub-premium-badge">ACTIVE ELITE</strong>
                      </div>
                      <div className="u-stat-row">
                        <span>Favorite Models</span>
                        <strong>18 saved</strong>
                      </div>
                      <div className="u-stat-row">
                        <span>Agency Location</span>
                        <strong>New York, US</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ACTIVITY & LOGS TAB */}
            {activeTab === "logs" && (
              <motion.div
                key="logs-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="tab-panel"
              >
                <div className="tab-header">
                  <h1>Activity Logger & Notification Broadcaster</h1>
                  <p>Broadcast alerts to users and monitor system state modifications.</p>
                </div>

                {/* BROADCAST SECTION */}
                <div className="broadcaster-card">
                  <h2>Broadcast System-wide Notification</h2>
                  <form onSubmit={handleBroadcastSubmit} className="broadcast-form">
                    <div className="search-input-box text-input-wrapper">
                      <Bell size={18} className="search-icon-m" />
                      <input
                        type="text"
                        placeholder="Type notification message... (e.g. New models just added in Milan!)"
                        value={broadcastMsg}
                        onChange={(e) => setBroadcastMsg(e.target.value)}
                      />
                    </div>
                    <button type="submit" className="broadcast-btn">
                      <span>Broadcast Alert</span>
                    </button>
                  </form>
                </div>

                {/* ACTIVITY LOGS SECTION */}
                <div className="logs-card">
                  <h2>Administrative Action Logs</h2>
                  <div className="logs-list-wrapper">
                    {logs.map((log) => (
                      <div key={log.id} className="log-row">
                        <span className="log-time">[{log.time}]</span>
                        <span className="log-action">{log.action}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* SETTINGS TAB */}
            {activeTab === "settings" && (
              <motion.div
                key="settings-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="tab-panel"
              >
                <div className="tab-header">
                  <h1>System Settings</h1>
                  <p>Administrate global configurations and system resets.</p>
                </div>

                <div className="settings-grid-premium">
                  {/* GROUP 1: PREFERENCES */}
                  <div className="settings-group-card">
                    <h2>Global Preferences</h2>
                    <div className="setting-control-row">
                      <div>
                        <h3>Dark Mode</h3>
                        <p>Change system visual theme dynamically</p>
                      </div>
                      <label className="switch">
                        <input
                          type="checkbox"
                          checked={darkMode}
                          onChange={() => setDarkMode(!darkMode)}
                        />
                        <span className="slider"></span>
                      </label>
                    </div>

                    <div className="setting-control-row">
                      <div>
                        <h3>Enable System Alerts</h3>
                        <p>Register notifications for key system changes</p>
                      </div>
                      <label className="switch">
                        <input
                          type="checkbox"
                          checked={notifications}
                          onChange={() => setNotifications(!notifications)}
                        />
                        <span className="slider"></span>
                      </label>
                    </div>

                    <div className="setting-control-row">
                      <div>
                        <h3>System Language</h3>
                        <p>Select active localization schema</p>
                      </div>
                      <select
                        className="settings-dropdown"
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                      >
                        <option value="English">English</option>
                        <option value="French">French</option>
                        <option value="Japanese">Japanese</option>
                        <option value="Korean">Korean</option>
                      </select>
                    </div>
                  </div>

                  {/* GROUP 2: DATABASE ADMINISTRATION */}
                  <div className="settings-group-card database-controls">
                    <h2>Database Administration</h2>
                    <p className="db-caution-text">
                      Restoring the database will wipe out any local storage CRUD overrides and reset the talent registry to the original 80 models loaded from assets.
                    </p>

                    <button
                      className="reset-db-btn"
                      onClick={() => {
                        if (window.confirm("Caution: Are you sure you want to reset the model database? All your edits, creations, and deletions will be lost.")) {
                          localStorage.removeItem("models");
                          window.location.reload();
                        }
                      }}
                    >
                      <RefreshCw size={16} />
                      <span>Restore Default Registry Database</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* MODAL: ADD MODEL */}
        <AnimatePresence>
          {isAddModalOpen && (
            <motion.div
              className="modal-backdrop-premium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddModalOpen(false)}
            >
              <motion.div
                className="admin-form-modal"
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="form-modal-header">
                  <h2>Register New Model</h2>
                  <button className="modal-close-btn-mini" onClick={() => setIsAddModalOpen(false)}>
                    <X size={18} />
                  </button>
                </div>

                <form onSubmit={handleAddSubmit} className="admin-crud-form">
                  <div className="form-group-p">
                    <label>Model Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Ava Blake"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-row-double-p">
                    <div className="form-group-p">
                      <label>Category</label>
                      <select
                        value={formCategory}
                        onChange={(e) => setFormCategory(e.target.value)}
                      >
                        {categoriesList.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group-p">
                      <label>Location</label>
                      <select
                        value={formOrigin}
                        onChange={(e) => setFormOrigin(e.target.value)}
                      >
                        {locationsList.map((l) => (
                          <option key={l} value={l}>{l}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="form-group-p">
                    <label>Description</label>
                    <textarea
                      placeholder="Enter model descriptions, campaign experience, details..."
                      rows="3"
                      value={formDesc}
                      onChange={(e) => setFormDesc(e.target.value)}
                    ></textarea>
                  </div>

                  <div className="form-group-p">
                    <label>Direct Image URL (Optional - leaves default asset image if blank)</label>
                    <input
                      type="text"
                      placeholder="https://images.unsplash.com/... or blank"
                      value={formImg}
                      onChange={(e) => setFormImg(e.target.value)}
                    />
                  </div>

                  <button type="submit" className="form-submit-btn-premium">
                    Create Model Portfolio
                  </button>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* MODAL: EDIT MODEL */}
        <AnimatePresence>
          {isEditModalOpen && (
            <motion.div
              className="modal-backdrop-premium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsEditModalOpen(false)}
            >
              <motion.div
                className="admin-form-modal"
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="form-modal-header">
                  <h2>Edit Model Portfolio</h2>
                  <button className="modal-close-btn-mini" onClick={() => setIsEditModalOpen(false)}>
                    <X size={18} />
                  </button>
                </div>

                <form onSubmit={handleEditSubmit} className="admin-crud-form">
                  <div className="form-group-p">
                    <label>Model Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Ava Blake"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-row-double-p">
                    <div className="form-group-p">
                      <label>Category</label>
                      <select
                        value={formCategory}
                        onChange={(e) => setFormCategory(e.target.value)}
                      >
                        {categoriesList.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group-p">
                      <label>Location</label>
                      <select
                        value={formOrigin}
                        onChange={(e) => setFormOrigin(e.target.value)}
                      >
                        {locationsList.map((l) => (
                          <option key={l} value={l}>{l}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="form-group-p">
                    <label>Description</label>
                    <textarea
                      placeholder="Enter model descriptions, campaign experience, details..."
                      rows="3"
                      value={formDesc}
                      onChange={(e) => setFormDesc(e.target.value)}
                    ></textarea>
                  </div>

                  <div className="form-group-p">
                    <label>Image URL</label>
                    <input
                      type="text"
                      placeholder="https://images.unsplash.com/..."
                      value={formImg}
                      onChange={(e) => setFormImg(e.target.value)}
                    />
                  </div>

                  <button type="submit" className="form-submit-btn-premium">
                    Save Modifications
                  </button>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MainLayout>
  );
}

export default Admin;

import MainLayout from "../../layouts/MainLayout";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "../../context/AppContext";
import translations from "../../data/translations";
import { ShieldCheck, FileText, CheckSquare, X } from "lucide-react";
import "./Contracts.css";

function Contracts() {
  const { contracts, deleteContract, language, models } = useApp();
  const [selectedContract, setSelectedContract] = useState(null);

  const t = translations[language];

  const dummyContracts = [
    {
      id: 1001,

      modelName: models[0]?.name || "Sophia Laurent",

      modelImage: models[0]?.image || "https://picsum.photos/500/700?random=91",

      category: models[0]?.category || "Luxury",

      origin: models[0]?.origin || "Paris",

      status: "Active",

      type: "Vogue Campaign",

      created: "12 May 2026",
    },

    {
      id: 1002,

      modelName: models[1]?.name || "Emma Noir",

      modelImage: models[1]?.image || "https://picsum.photos/500/700?random=92",

      category: models[1]?.category || "Editorial",

      origin: models[1]?.origin || "New York",

      status: "Pending",

      type: "Beauty Shoot",

      created: "18 May 2026",
    },

    {
      id: 1003,

      modelName: models[2]?.name || "Ava Sinclair",

      modelImage: models[2]?.image || "https://picsum.photos/500/700?random=93",

      category: models[2]?.category || "Runway",

      origin: models[2]?.origin || "London",

      status: "Completed",

      type: "Fashion Week",

      created: "02 April 2026",
    },
  ];

  const allContracts = [...contracts, ...dummyContracts];

  return (
    <MainLayout>
      <div className="contracts-page">
        {/* HERO */}

        <section className="contracts-hero">
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
            }}
          >
            <p className="contracts-subtitle">{t.heroSubtitle}</p>

            <h1 className="contracts-title">{t.contractsDashboard}</h1>

            <p className="contracts-description">{t.contractsDescription}</p>
          </motion.div>
        </section>

        {/* STATS */}

        <section className="stats-section">
          <div className="stats-grid">
            <div className="stat-card">
              <h2>{allContracts.length}</h2>

              <p>{t.totalContracts}</p>
            </div>

            <div className="stat-card">
              <h2>
                {allContracts.filter((c) => c.status === "Pending").length}
              </h2>

              <p>{t.pendingDeals}</p>
            </div>

            <div className="stat-card">
              <h2>
                {allContracts.filter((c) => c.status === "Active").length}
              </h2>

              <p>{t.activeDeals}</p>
            </div>

            <div className="stat-card">
              <h2>
                {allContracts.filter((c) => c.status === "Completed").length}
              </h2>

              <p>{t.completedDeals}</p>
            </div>
          </div>
        </section>

        {/* CONTRACTS */}

        <section className="contracts-list-section">
          {allContracts.length === 0 ? (
            <div className="empty-contracts">{t.noContracts}</div>
          ) : (
            <div className="contracts-list">
              {allContracts.map((contract) => (
                <motion.div
                  key={contract.id}
                  className="contract-card"
                  whileHover={{
                    y: -6,
                  }}
                >
                  <img
                    src={contract.modelImage}
                    alt={contract.modelName}
                    className="contract-image"
                  />

                  <div className="contract-content">
                    {/* TOP */}

                    <div className="contract-top">
                      <div>
                        <h3>{contract.modelName}</h3>

                        <p>{t.cities?.[contract.origin] || contract.origin}</p>
                      </div>

                      <span
                        className={`
                              status
                              ${contract.status.toLowerCase()}
                            `}
                      >
                        {t.status?.[contract.status] || contract.status}
                      </span>
                    </div>

                    {/* INFO */}

                    <div className="contract-info">
                      <div>
                        <span>{t.category}</span>

                        <h4>
                          {t.categories?.[contract.category] ||
                            contract.category}
                        </h4>
                      </div>

                      <div>
                        <span>{t.type}</span>

                        <h4>{contract.type}</h4>
                      </div>
                    </div>

                    {/* FOOTER */}

                    <div className="contract-footer">
                      <span>{contract.created}</span>

                      <div className="contract-actions">
                        <button
                          type="button"
                          className="view-btn"
                          onClick={() => setSelectedContract(contract)}
                        >
                          <span>{t.viewContract}</span>
                        </button>

                        <button
                          type="button"
                          className="delete-btn"
                          onClick={() => deleteContract(contract.id)}
                        >
                          <span>{t.delete}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>

        {/* DETAILED AGREEMENT MODAL */}
        <AnimatePresence>
          {selectedContract && (
            <motion.div
              className="modal-backdrop-premium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedContract(null)}
            >
              <motion.div
                className="contract-modal-card"
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 30 }}
                transition={{ type: "spring", damping: 25, stiffness: 250 }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* CLOSE BUTTON */}
                <button
                  className="modal-close-btn"
                  onClick={() => setSelectedContract(null)}
                >
                  <X size={20} />
                </button>

                {/* MODAL CONTAINER */}
                <div className="modal-inner-grid">
                  {/* LEFT COLUMN: VISUAL PROFILE CARD */}
                  <div className="modal-visual-sidebar">
                    <div className="sidebar-image-container">
                      <img
                        src={selectedContract.modelImage}
                        alt={selectedContract.modelName}
                      />
                    </div>
                    <div className="sidebar-meta">
                      <h2>{selectedContract.modelName}</h2>
                      <span className="sidebar-tag">{selectedContract.category}</span>
                      <p className="sidebar-origin">{selectedContract.origin}</p>
                    </div>

                    <div className="sidebar-stats-box">
                      <div className="sidebar-stat-row">
                        <span>Contract ID</span>
                        <strong>#MM-2026-{selectedContract.id}</strong>
                      </div>
                      <div className="sidebar-stat-row">
                        <span>Status</span>
                        <span className={`badge ${selectedContract.status.toLowerCase()}`}>
                          {selectedContract.status}
                        </span>
                      </div>
                      <div className="sidebar-stat-row">
                        <span>Deal Type</span>
                        <strong>{selectedContract.type}</strong>
                      </div>
                      <div className="sidebar-stat-row">
                        <span>Date Created</span>
                        <strong>{selectedContract.created}</strong>
                      </div>
                    </div>

                    <div className="escrow-badge">
                      <ShieldCheck size={18} />
                      <span>ModelMarket Escrow Protected</span>
                    </div>
                  </div>

                  {/* RIGHT COLUMN: DETAILED LEGAL CONTRACT AGREEMENT */}
                  <div className="modal-agreement-document">
                    <div className="document-header">
                      <FileText size={24} className="doc-icon" />
                      <div>
                        <h1>PREMIUM BOOKING AGREEMENT</h1>
                        <p>ModelMarket Legal Service Code: {selectedContract.id}</p>
                      </div>
                    </div>

                    <div className="document-body">
                      {/* POLICY BOX */}
                      <div className="policy-highlights-box">
                        <h3>Model Policy Overview</h3>
                        <div className="policy-highlights-grid">
                          <div className="highlight-item">
                            <span>HOURLY RATE</span>
                            <p>{selectedContract.category.toLowerCase() === "luxury" || selectedContract.category.toLowerCase() === "runway" ? "$350 / hr" : "$250 / hr"}</p>
                          </div>
                          <div className="highlight-item">
                            <span>OVERTIME (1.5x)</span>
                            <p>{selectedContract.category.toLowerCase() === "luxury" || selectedContract.category.toLowerCase() === "runway" ? "$525 / hr" : "$375 / hr"}</p>
                          </div>
                          <div className="highlight-item">
                            <span>CANCELLATION FEE</span>
                            <p>50% within 48h, 100% within 24h</p>
                          </div>
                          <div className="highlight-item">
                            <span>EXCLUSIVITY TERM</span>
                            <p>14 Days Campaign Release</p>
                          </div>
                        </div>
                      </div>

                      {/* CLAUSES */}
                      <div className="agreement-clauses">
                        <div className="clause-item">
                          <h4>Pasal 1: Lingkup Kerja & Ketentuan Profesional</h4>
                          <p>
                            Model sepakat untuk menyediakan jasa pemodelan profesional untuk <strong>{selectedContract.type}</strong>. Jam kerja standar dibatasi maksimum 8 jam per hari, mencakup 1 jam istirahat makan siang yang disediakan pihak penyewa, serta istirahat pendek 15 menit setiap 2 jam pemotretan berlangsung.
                          </p>
                        </div>

                        <div className="clause-item">
                          <h4>Pasal 2: Hak Penggunaan Gambar (Usage & Digital Rights)</h4>
                          <p>
                            Penyewa diberikan hak eksklusif penggunaan seluruh hasil dokumentasi media (digital dan cetak) untuk keperluan promosi global selama periode 12 bulan terhitung sejak tanggal rilis kampanye. Penggunaan hasil media untuk reklame papan besar (billboard) luar ruang atau iklan televisi (TVC) memerlukan addendum perjanjian tertulis sekunder.
                          </p>
                        </div>

                        <div className="clause-item">
                          <h4>Pasal 3: Skema Pembayaran & Jaminan Escrow</h4>
                          <p>
                            Pembayaran atas kontrak kerja ini dijamin oleh sistem escrow ModelMarket. Dana akan didepositkan oleh penyewa sebelum sesi pemotretan dimulai dan akan dicairkan langsung ke rekening Model atau Agensi dalam waktu maksimal 7 hari kerja setelah penyerahan hasil kerja tuntas dikonfirmasi.
                          </p>
                        </div>

                        <div className="clause-item">
                          <h4>Pasal 4: Standar Keselamatan & Etika Kerja</h4>
                          <p>
                            Kedua belah pihak wajib menjaga standar profesionalitas tinggi, bebas dari segala bentuk pelecehan, tindakan tidak aman, maupun diskriminasi. ModelMarket berhak membatalkan kontrak sepihak dan menerapkan penalti finansial penuh bagi pihak yang terbukti melanggar kode etik keselamatan kerja.
                          </p>
                        </div>
                      </div>

                      {/* SIGNATURE SECTION */}
                      <div className="signatures-section">
                        <h3>Digital Verification Signatures</h3>
                        <div className="signatures-grid">
                          <div className="sig-block">
                            <span className="sig-line-badge">SIGNED DIGITALLY</span>
                            <div className="sig-box">
                              <p className="sig-name">{selectedContract.modelName}</p>
                              <span>MODEL SIGNATURE</span>
                            </div>
                          </div>

                          <div className="sig-block">
                            <span className="sig-line-badge">SIGNED DIGITALLY</span>
                            <div className="sig-box">
                              <p className="sig-name">ModelMarket Luxe</p>
                              <span>AGENCY REPRESENTATIVE</span>
                            </div>
                          </div>
                        </div>
                        <div className="secured-footer-lock">
                          <CheckSquare size={16} />
                          <span>This agreement is legally binding under international digital booking guidelines. Verified via ModelMarket Secured Cryptography.</span>
                        </div>
                      </div>
                    </div>

                    <div className="modal-actions-bar">
                      <button
                        className="btn-print-doc"
                        onClick={() => window.print()}
                      >
                        Print / Save Agreement
                      </button>
                      <button
                        className="btn-close-agreement"
                        onClick={() => setSelectedContract(null)}
                      >
                        Close Document
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MainLayout>
  );
}

export default Contracts;

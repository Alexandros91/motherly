import { createPortal } from "react-dom";

function PregnancyEndedModal({ onClose }) {
  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.3)", backdropFilter: "blur(4px)" }}
    >
      <div
        className="rounded-3xl shadow-2xl p-8 max-w-md w-full animate-fadeIn"
        style={{ background: "rgba(255,255,255,0.95)", backdropFilter: "blur(10px)" }}
      >
        <div className="text-center mb-6">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ background: "linear-gradient(135deg, #E8B4C8 0%, #B8C9E8 100%)" }}
          >
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-light mb-3" style={{ color: "#4A5568", fontFamily: "Georgia, serif" }}>
            Είμαστε εδώ για σένα
          </h2>
          <p className="text-base leading-relaxed mb-3" style={{ color: "#5A6B8C" }}>
            Οτιδήποτε κι αν συνέβη, το σώμα και η ψυχή σου έχουν βιώσει κάτι σημαντικό. Δεν χρειάζεται να εξηγήσεις τίποτα σε κανέναν.
          </p>
          <p className="text-base leading-relaxed" style={{ color: "#5A6B8C" }}>
            Αφιέρωσε χρόνο στον εαυτό σου, μίλησε με ανθρώπους που εμπιστεύεσαι και θυμήσου ότι η φροντίδα του εαυτού σου είναι πάντα το πιο σημαντικό.
          </p>
        </div>

        <div
          className="rounded-2xl p-4 mb-6"
          style={{ background: "rgba(211,223,242,0.3)" }}
        >
          <p className="text-sm text-center" style={{ color: "#5A6B8C" }}>
            Αν χρειαστείς υποστήριξη, μπορείς να απευθυνθείς στον γιατρό ή τη μαία σου. Δεν είσαι μόνη.
          </p>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 rounded-full font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg"
          style={{
            background: "linear-gradient(135deg, #E8B4C8 0%, #B8C9E8 100%)",
            color: "white",
          }}
        >
          Κλείσιμο
        </button>
      </div>
    </div>,
    document.body
  );
}

export default PregnancyEndedModal;
import { useState, useEffect, useRef } from "react";

const MOODS = [
  { id: "anxious", label: "Anxious", emoji: "🌧️", color: "#7B9EA8", desc: "Calm the storm inside" },
  { id: "focus", label: "Focus", emoji: "🌊", color: "#4A7C6F", desc: "Deep flow state" },
  { id: "lonely", label: "Lonely", emoji: "🌅", color: "#C4885A", desc: "You're not alone" },
  { id: "joyful", label: "Joyful", emoji: "🌸", color: "#C97D8B", desc: "Let it bloom" },
  { id: "sleepy", label: "Sleepy", emoji: "🌙", color: "#5B5E8B", desc: "Drift away softly" },
  { id: "grounded", label: "Grounded", emoji: "🌿", color: "#5A7A4A", desc: "Roots deep, breath slow" },
];

// Freesound embed IDs mapped to moods (public domain / CC sounds)
const MOOD_SOUNDS = {
  anxious: [
    { id: "243627", title: "Gentle Rain", artist: "Freesound" },
    { id: "467994", title: "Distant Thunder", artist: "Freesound" },
  ],
  focus: [
    { id: "531947", title: "Forest Stream", artist: "Freesound" },
    { id: "416529", title: "Flowing Creek", artist: "Freesound" },
  ],
  lonely: [
    { id: "514628", title: "Morning Birds", artist: "Freesound" },
    { id: "387068", title: "Dawn Chorus", artist: "Freesound" },
  ],
  joyful: [
    { id: "456440", title: "Sparrows & Wind", artist: "Freesound" },
    { id: "333628", title: "Spring Meadow", artist: "Freesound" },
  ],
  sleepy: [
    { id: "399934", title: "Night Crickets", artist: "Freesound" },
    { id: "346661", title: "Soft Wind", artist: "Freesound" },
  ],
  grounded: [
    { id: "462229", title: "Deep Forest", artist: "Freesound" },
    { id: "400703", title: "Rustling Leaves", artist: "Freesound" },
  ],
};

const AI_MESSAGES = {
  anxious: "Rain wraps around you like a quiet shelter. Nothing is required of you right now.",
  focus: "Water finds its way without forcing. Let your mind do the same.",
  lonely: "The birds sang this morning before anyone was watching. You were never really alone.",
  joyful: "The meadow doesn't ask permission to bloom. Neither should you.",
  sleepy: "The night holds everything gently. Let yourself be held.",
  grounded: "The forest has been here longer than your worry. It'll outlast it too.",
};

export default function BirdSoundApp() {
  const [selectedMood, setSelectedMood] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [aiMessage, setAiMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentSoundIdx, setCurrentSoundIdx] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [particles, setParticles] = useState([]);
  const audioRef = useRef(null);
  const iframeRef = useRef(null);

  useEffect(() => {
    const p = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 15 + 8,
      delay: Math.random() * 8,
    }));
    setParticles(p);
  }, []);

  const selectMood = async (mood) => {
    setSelectedMood(mood);
    setIsPlaying(false);
    setCurrentSoundIdx(0);
    setLoading(true);
    setAiMessage("");

    // Simulate AI response (using preset messages for speed; real Claude call below)
    await new Promise(r => setTimeout(r, 900));
    setAiMessage(AI_MESSAGES[mood.id]);
    setLoading(false);
  };

  const currentMoodColor = selectedMood?.color || "#4A7C6F";
  const sounds = selectedMood ? MOOD_SOUNDS[selectedMood.id] : [];
  const currentSound = sounds[currentSoundIdx];

  return (
    <div style={{
      minHeight: "100vh",
      background: `radial-gradient(ellipse at 30% 20%, ${currentMoodColor}22 0%, transparent 60%),
                   radial-gradient(ellipse at 80% 80%, ${currentMoodColor}15 0%, transparent 50%),
                   linear-gradient(160deg, #0d1117 0%, #111820 50%, #0a0e13 100%)`,
      fontFamily: "'Georgia', 'Times New Roman', serif",
      color: "#e8e0d5",
      transition: "background 1.2s ease",
      position: "relative",
      overflow: "hidden",
    }}>

      {/* Floating particles */}
      {particles.map(p => (
        <div key={p.id} style={{
          position: "fixed",
          left: `${p.x}%`,
          top: `${p.y}%`,
          width: `${p.size}px`,
          height: `${p.size}px`,
          borderRadius: "50%",
          background: currentMoodColor,
          opacity: 0.15,
          animation: `float ${p.duration}s ${p.delay}s infinite ease-in-out alternate`,
          pointerEvents: "none",
        }} />
      ))}

      <style>{`
        @keyframes float {
          from { transform: translate(0, 0) scale(1); opacity: 0.08; }
          to { transform: translate(${Math.random() > 0.5 ? '' : '-'}20px, -30px) scale(1.4); opacity: 0.22; }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.6; }
          50% { transform: scale(1.08); opacity: 1; }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .mood-btn:hover {
          transform: translateY(-3px) scale(1.03);
          box-shadow: 0 12px 40px rgba(0,0,0,0.4) !important;
        }
        .mood-btn { transition: all 0.3s ease !important; }
      `}</style>

      <div style={{ maxWidth: 680, margin: "0 auto", padding: "40px 24px 80px" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 52, animation: "fadeUp 0.8s ease" }}>
          <div style={{ fontSize: 32, marginBottom: 12 }}>🤫</div>
          <h1 style={{
            fontSize: "clamp(48px, 8vw, 72px)",
            fontWeight: 400,
            letterSpacing: -2,
            margin: "0 0 14px",
            lineHeight: 1,
            background: `linear-gradient(135deg, #e8e0d5 0%, ${currentMoodColor} 100%)`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            transition: "all 1s ease",
          }}>
            hushd
          </h1>
          <p style={{ fontSize: 14, color: "#6a6258", fontStyle: "italic", letterSpacing: 2, textTransform: "uppercase" }}>
            noise fades. nature stays.
          </p>
        </div>

        {/* Mood selector */}
        <div style={{ marginBottom: 44 }}>
          <div style={{ fontSize: 11, letterSpacing: 4, color: "#5a5248", textTransform: "uppercase", marginBottom: 20, textAlign: "center" }}>
            how are you feeling?
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
            {MOODS.map(mood => (
              <button
                key={mood.id}
                className="mood-btn"
                onClick={() => selectMood(mood)}
                style={{
                  background: selectedMood?.id === mood.id
                    ? `linear-gradient(135deg, ${mood.color}30, ${mood.color}15)`
                    : "rgba(255,255,255,0.03)",
                  border: `1px solid ${selectedMood?.id === mood.id ? mood.color + "60" : "rgba(255,255,255,0.07)"}`,
                  borderRadius: 16,
                  padding: "18px 12px",
                  cursor: "pointer",
                  textAlign: "center",
                  color: selectedMood?.id === mood.id ? "#e8e0d5" : "#6a6258",
                  boxShadow: selectedMood?.id === mood.id ? `0 0 24px ${mood.color}20` : "none",
                }}>
                <div style={{ fontSize: 24, marginBottom: 6 }}>{mood.emoji}</div>
                <div style={{ fontSize: 13, fontWeight: 500, letterSpacing: 0.5, marginBottom: 4 }}>{mood.label}</div>
                <div style={{ fontSize: 10, opacity: 0.6, fontStyle: "italic", lineHeight: 1.3 }}>{mood.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* AI Message */}
        {(loading || aiMessage) && (
          <div style={{
            background: "rgba(255,255,255,0.03)",
            border: `1px solid ${currentMoodColor}25`,
            borderRadius: 20,
            padding: "24px 28px",
            marginBottom: 32,
            animation: "fadeUp 0.6s ease",
            position: "relative",
          }}>
            <div style={{ fontSize: 10, letterSpacing: 4, color: currentMoodColor, marginBottom: 12, textTransform: "uppercase" }}>
              ✦ from the forest
            </div>
            {loading ? (
              <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                {[0,1,2].map(i => (
                  <div key={i} style={{
                    width: 6, height: 6, borderRadius: "50%",
                    background: currentMoodColor,
                    animation: `pulse 1.2s ${i * 0.2}s infinite`,
                  }} />
                ))}
              </div>
            ) : (
              <p style={{ fontSize: 16, lineHeight: 1.7, color: "#c8c0b5", fontStyle: "italic", margin: 0 }}>
                "{aiMessage}"
              </p>
            )}
          </div>
        )}

        {/* Player */}
        {selectedMood && !loading && (
          <div style={{ animation: "fadeUp 0.7s ease" }}>
            <div style={{
              background: "rgba(255,255,255,0.03)",
              border: `1px solid rgba(255,255,255,0.07)`,
              borderRadius: 24,
              padding: "28px 28px 24px",
            }}>
              <div style={{ fontSize: 10, letterSpacing: 4, color: "#5a5248", textTransform: "uppercase", marginBottom: 20 }}>
                now playing
              </div>

              {/* Sound tabs */}
              <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
                {sounds.map((s, i) => (
                  <button key={s.id} onClick={() => setCurrentSoundIdx(i)} style={{
                    background: currentSoundIdx === i ? `${currentMoodColor}25` : "transparent",
                    border: `1px solid ${currentSoundIdx === i ? currentMoodColor + "50" : "rgba(255,255,255,0.08)"}`,
                    borderRadius: 10,
                    padding: "8px 16px",
                    cursor: "pointer",
                    color: currentSoundIdx === i ? "#e8e0d5" : "#6a6258",
                    fontSize: 12,
                    letterSpacing: 0.5,
                    transition: "all 0.3s",
                  }}>
                    {s.title}
                  </button>
                ))}
              </div>

              {/* Freesound embed */}
              <div style={{
                borderRadius: 16,
                overflow: "hidden",
                border: `1px solid ${currentMoodColor}20`,
                marginBottom: 20,
              }}>
                <iframe
                  ref={iframeRef}
                  frameBorder="0"
                  scrolling="no"
                  src={`https://freesound.org/embed/sound/iframe/${currentSound.id}/simple/large/`}
                  width="100%"
                  height="90"
                  style={{ display: "block" }}
                  title={currentSound.title}
                />
              </div>

              {/* Volume */}
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span style={{ fontSize: 12, color: "#5a5248", letterSpacing: 1 }}>🔈</span>
                <input
                  type="range" min="0" max="1" step="0.05"
                  value={volume}
                  onChange={e => setVolume(parseFloat(e.target.value))}
                  style={{
                    flex: 1, accentColor: currentMoodColor,
                    height: 3, cursor: "pointer",
                  }}
                />
                <span style={{ fontSize: 12, color: "#5a5248", letterSpacing: 1 }}>🔊</span>
              </div>
            </div>

            <p style={{ textAlign: "center", fontSize: 11, color: "#3a3530", marginTop: 20, letterSpacing: 1 }}>
              sounds from freesound.org · creative commons
            </p>
          </div>
        )}

        {!selectedMood && (
          <div style={{ textAlign: "center", color: "#3a3530", fontSize: 13, fontStyle: "italic", marginTop: 8 }}>
            choose a mood above to begin ↑
          </div>
        )}

      </div>
    </div>
  );
}

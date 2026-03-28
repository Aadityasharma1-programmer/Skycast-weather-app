import { useState, useEffect, useCallback } from "react";

const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;
const BASE = "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline";

const weatherIcons = {
    "clear-day": "☀️", "clear-night": "🌙", "partly-cloudy-day": "⛅",
    "partly-cloudy-night": "☁️", "cloudy": "☁️", "fog": "🌫️", "wind": "💨",
    "rain": "🌧️", "showers-day": "🌦️", "showers-night": "🌧️", "sleet": "🌨️",
    "snow": "❄️", "snow-showers-day": "🌨️", "snow-showers-night": "🌨️",
    "thunder-rain": "⛈️", "thunder-showers-day": "⛈️", "thunder-showers-night": "⛈️",
    "default": "🌡️"
};
const getIcon = (s) => weatherIcons[s] || weatherIcons.default;

function fmt12(unix) {
    if (!unix) return "";
    return new Date(unix * 1000).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true });
}

/* ── Animated Sky Backgrounds ── */
function SkyBackground({ icon }) {
    const isNight = icon?.includes("night") || icon === "clear-night";
    const isRain = icon?.includes("rain") || icon?.includes("showers");
    const isSnow = icon?.includes("snow") || icon === "sleet";
    const isThunder = icon?.includes("thunder");
    const isCloudy = icon === "cloudy" || icon === "fog";
    const isClear = icon === "clear-day";
    const isWind = icon === "wind";
    const isPartlyCloudy = icon?.includes("partly-cloudy");

    const stars = Array.from({ length: 60 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 60,
        size: Math.random() * 2.5 + 0.8,
        dur: Math.random() * 3 + 2,
        delay: Math.random() * 4,
    }));

    const raindrops = Array.from({ length: 80 }, (_, i) => ({
        id: i,
        x: Math.random() * 110 - 5,
        dur: Math.random() * 0.4 + 0.5,
        delay: Math.random() * 2,
        opacity: Math.random() * 0.5 + 0.3,
        height: Math.random() * 14 + 10,
    }));

    const snowflakes = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        size: Math.random() * 10 + 6,
        dur: Math.random() * 5 + 5,
        delay: Math.random() * 6,
        sway: Math.random() * 40 + 20,
    }));
    return (
        <div style={{ position: "fixed", inset: 0, zIndex: 0, overflow: "hidden" }}>
            <style>{`
        @keyframes moveClouds1 { from { transform: translateX(-120px); } to { transform: translateX(110vw); } }
        @keyframes moveClouds2 { from { transform: translateX(-200px); } to { transform: translateX(110vw); } }
        @keyframes moveClouds3 { from { transform: translateX(110vw); } to { transform: translateX(-300px); } }
        @keyframes twinkle { 0%,100% { opacity:1; transform:scale(1); } 50% { opacity:0.2; transform:scale(0.6); } }
        @keyframes rainFall { from { transform: translateY(-20px); opacity:0; } 10% { opacity:1; } to { transform: translateY(100vh); opacity:0.4; } }
        @keyframes snowFall { 
          0% { transform: translateY(-20px) translateX(0px); opacity:0; }
          10% { opacity:1; }
          50% { transform: translateY(45vh) translateX(var(--sway)); }
          90% { opacity:0.7; }
          100% { transform: translateY(100vh) translateX(0px); opacity:0; } 
        }
        @keyframes sunPulse { 0%,100% { box-shadow: 0 0 60px 20px rgba(251,191,36,0.4), 0 0 120px 60px rgba(251,191,36,0.15); } 50% { box-shadow: 0 0 80px 30px rgba(251,191,36,0.55), 0 0 160px 80px rgba(251,191,36,0.2); } }
        @keyframes sunRay { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        @keyframes moonGlow { 0%,100% { box-shadow: 0 0 40px 12px rgba(199,210,254,0.3); } 50% { box-shadow: 0 0 60px 20px rgba(199,210,254,0.5); } }
        @keyframes lightning { 0%,92%,100%{opacity:0} 93%,95%{opacity:0.9} 94%,96%{opacity:0} 97%,99%{opacity:0.7} 98%{opacity:0} }
        @keyframes fogDrift { 0%{transform:translateX(-5%);opacity:0.6} 50%{transform:translateX(5%);opacity:0.9} 100%{transform:translateX(-5%);opacity:0.6} }
        @keyframes windStreaks { 0%{transform:translateX(-100%);opacity:0} 20%{opacity:0.6} 80%{opacity:0.4} 100%{transform:translateX(110vw);opacity:0} }
        @keyframes floatCloud { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
      `}</style>

            {/* ── CLEAR DAY ── */}
            {isClear && (
                <>
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #0ea5e9 0%, #38bdf8 40%, #7dd3fc 70%, #fed7aa 100%)" }} />
                    {/* Sun rays */}
                    <div style={{ position: "absolute", top: "8%", left: "50%", transform: "translateX(-50%)", width: 220, height: 220, animation: "sunRay 18s linear infinite", opacity: 0.18 }}>
                        {Array.from({ length: 12 }, (_, i) => (
                            <div key={i} style={{ position: "absolute", top: "50%", left: "50%", width: 2, height: 110, background: "linear-gradient(to bottom, #fbbf24, transparent)", transformOrigin: "0 0", transform: `rotate(${i * 30}deg) translateX(-1px)` }} />
                        ))}
                    </div>
                    {/* Sun */}
                    <div style={{ position: "absolute", top: "10%", left: "50%", transform: "translateX(-50%)", width: 90, height: 90, borderRadius: "50%", background: "radial-gradient(circle, #fef08a 30%, #fbbf24 70%, #f97316 100%)", animation: "sunPulse 4s ease-in-out infinite" }} />
                    {/* Horizon haze */}
                    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "35%", background: "linear-gradient(to top, rgba(254,215,170,0.6), transparent)" }} />
                    {/* Clouds */}
                    <CloudGroup speed={55} top="30%" opacity={0.85} scale={1.1} delay={0} />
                    <CloudGroup speed={80} top="45%" opacity={0.65} scale={0.75} delay={-30} reverse />
                </>
            )}

            {/* ── CLEAR NIGHT ── */}
            {isNight && !isRain && !isSnow && !isThunder && (
                <>
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #020617 0%, #0f172a 40%, #1e1b4b 80%, #312e81 100%)" }} />
                    {stars.map(s => (
                        <div key={s.id} style={{
                            position: "absolute", left: `${s.x}%`, top: `${s.y}%`,
                            width: s.size, height: s.size, borderRadius: "50%", background: "#fff",
                            animation: `twinkle ${s.dur}s ${s.delay}s ease-in-out infinite`
                        }} />
                    ))}
                    {/* Moon */}
                    <div style={{ position: "absolute", top: "10%", right: "20%", width: 70, height: 70, borderRadius: "50%", background: "radial-gradient(circle at 35% 35%, #fef9c3, #e0e7ff)", animation: "moonGlow 5s ease-in-out infinite", boxShadow: "0 0 40px 12px rgba(199,210,254,0.3)" }}>
                        <div style={{ position: "absolute", top: 8, right: 8, width: 16, height: 16, borderRadius: "50%", background: "rgba(148,163,184,0.3)" }} />
                        <div style={{ position: "absolute", top: 28, right: 18, width: 10, height: 10, borderRadius: "50%", background: "rgba(148,163,184,0.25)" }} />
                    </div>
                    {/* Milky way band */}
                    <div style={{ position: "absolute", top: "15%", left: "-10%", right: "-10%", height: "30%", background: "linear-gradient(105deg, transparent 20%, rgba(99,102,241,0.08) 50%, transparent 80%)", transform: "rotate(-15deg)" }} />
                </>
            )}

            {/* ── PARTLY CLOUDY ── */}
            {isPartlyCloudy && !isNight && (
                <>
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #0284c7 0%, #38bdf8 50%, #bae6fd 100%)" }} />
                    <div style={{ position: "absolute", top: "8%", right: "15%", width: 70, height: 70, borderRadius: "50%", background: "radial-gradient(circle, #fef08a 30%, #fbbf24 100%)", animation: "sunPulse 4s ease-in-out infinite" }} />
                    <CloudGroup speed={45} top="20%" opacity={0.95} scale={1.2} delay={0} />
                    <CloudGroup speed={65} top="38%" opacity={0.80} scale={0.9} delay={-20} />
                    <CloudGroup speed={90} top="55%" opacity={0.60} scale={0.7} delay={-45} reverse />
                </>
            )}

            {/* ── CLOUDY ── */}
            {isCloudy && (
                <>
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #475569 0%, #64748b 50%, #94a3b8 100%)" }} />
                    <CloudGroup speed={40} top="10%" opacity={0.95} scale={1.4} delay={0} dark />
                    <CloudGroup speed={55} top="28%" opacity={0.90} scale={1.1} delay={-15} dark />
                    <CloudGroup speed={70} top="48%" opacity={0.80} scale={0.85} delay={-35} reverse dark />
                    {/* Fog layers */}
                    <div style={{ position: "absolute", bottom: "20%", left: 0, right: 0, height: 80, background: "rgba(148,163,184,0.35)", animation: "fogDrift 12s ease-in-out infinite", borderRadius: "50%" }} />
                    <div style={{ position: "absolute", bottom: "10%", left: 0, right: 0, height: 60, background: "rgba(148,163,184,0.25)", animation: "fogDrift 9s 3s ease-in-out infinite", borderRadius: "50%" }} />
                </>
            )}

            {/* ── RAIN ── */}
            {isRain && !isThunder && (
                <>
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #1e3a5f 0%, #1d4ed8 50%, #1e40af 100%)" }} />
                    <CloudGroup speed={35} top="2%" opacity={0.98} scale={1.5} delay={0} dark />
                    <CloudGroup speed={50} top="16%" opacity={0.92} scale={1.2} delay={-20} dark />
                    {raindrops.map(r => (
                        <div key={r.id} style={{
                            position: "absolute", left: `${r.x}%`, top: 0,
                            width: 1.5, height: r.height,
                            background: `linear-gradient(to bottom, transparent, rgba(147,197,253,${r.opacity}))`,
                            animation: `rainFall ${r.dur}s ${r.delay}s linear infinite`,
                            borderRadius: 2,
                        }} />
                    ))}
                    <div style={{ position: "absolute", inset: 0, background: "rgba(30,58,138,0.25)" }} />
                </>
            )}

            {/* ── SNOW ── */}
            {isSnow && (
                <>
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #bfdbfe 0%, #ddd6fe 40%, #e0f2fe 100%)" }} />
                    <CloudGroup speed={60} top="5%" opacity={0.9} scale={1.3} delay={0} />
                    <CloudGroup speed={80} top="22%" opacity={0.75} scale={1.0} delay={-30} reverse />
                    {snowflakes.map(s => (
                        <div key={s.id} style={{
                            position: "absolute", left: `${s.x}%`, top: 0,
                            fontSize: s.size, lineHeight: 1,
                            "--sway": `${s.sway}px`,
                            animation: `snowFall ${s.dur}s ${s.delay}s ease-in-out infinite`,
                            opacity: 0.85,
                        }}>❄</div>
                    ))}
                </>
            )}

            {/* ── THUNDER ── */}
            {isThunder && (
                <>
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #0a0a0a 0%, #1c1917 50%, #292524 100%)" }} />
                    <CloudGroup speed={30} top="0%" opacity={0.99} scale={1.6} delay={0} dark />
                    <CloudGroup speed={45} top="18%" opacity={0.95} scale={1.3} delay={-10} dark />
                    {raindrops.map(r => (
                        <div key={r.id} style={{
                            position: "absolute", left: `${r.x}%`, top: 0,
                            width: 1.5, height: r.height,
                            background: `linear-gradient(to bottom, transparent, rgba(253,224,71,${r.opacity * 0.6}))`,
                            animation: `rainFall ${r.dur * 0.7}s ${r.delay}s linear infinite`,
                        }} />
                    ))}
                    {/* Lightning */}
                    <div style={{ position: "absolute", inset: 0, background: "rgba(254,243,199,0.6)", animation: "lightning 4s ease-in-out infinite", pointerEvents: "none" }} />
                    <div style={{ position: "absolute", inset: 0, background: "rgba(254,243,199,0.4)", animation: "lightning 4s 1.5s ease-in-out infinite", pointerEvents: "none" }} />
                </>
            )}

            {/* ── WIND ── */}
            {isWind && (
                <>
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #0284c7 0%, #0ea5e9 60%, #7dd3fc 100%)" }} />
                    {Array.from({ length: 8 }, (_, i) => (
                        <div key={i} style={{
                            position: "absolute", left: 0, top: `${10 + i * 10}%`,
                            height: 2, width: `${Math.random() * 30 + 40}%`,
                            background: "rgba(255,255,255,0.4)", borderRadius: 4,
                            animation: `windStreaks ${Math.random() * 2 + 2}s ${i * 0.4}s linear infinite`,
                        }} />
                    ))}
                    <CloudGroup speed={20} top="15%" opacity={0.9} scale={1.2} delay={0} />
                    <CloudGroup speed={15} top="40%" opacity={0.8} scale={0.9} delay={-5} />
                </>
            )}

            {/* ── DEFAULT BACKGROUND ── */}
            {icon === "default" && (
                <div style={{
                    position: "absolute", inset: 0,
                    backgroundImage: "url('/default-bg.png')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    filter: "brightness(0.85)"
                }} />
            )}

            {/* Global bottom ground gradient */}
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "18%", background: "linear-gradient(to top, rgba(0,0,0,0.25), transparent)", pointerEvents: "none" }} />
        </div>
    );
}

function CloudGroup({ speed, top, opacity, scale, delay, dark, reverse }) {
    const baseColor = dark ? "rgba(71,85,105,0.95)" : "rgba(255,255,255,0.92)";
    const shadowColor = dark ? "rgba(30,41,59,0.5)" : "rgba(200,220,255,0.3)";
    const anim = reverse ? "moveClouds3" : "moveClouds1";

    return (
        <div style={{
            position: "absolute", top, left: 0, right: 0,
            animation: `${anim} ${speed}s ${delay}s linear infinite`,
            transform: `scale(${scale})`, transformOrigin: "left center",
            opacity,
        }}>
            {/* Cloud shape made of circles */}
            <div style={{ position: "relative", display: "inline-block", animation: `floatCloud ${6 + Math.random() * 4}s ease-in-out infinite` }}>
                <div style={{ position: "absolute", width: 100, height: 50, borderRadius: 50, background: baseColor, bottom: 0, left: 20, boxShadow: `0 8px 20px ${shadowColor}` }} />
                <div style={{ position: "absolute", width: 70, height: 60, borderRadius: 50, background: baseColor, bottom: 10, left: 50 }} />
                <div style={{ position: "absolute", width: 80, height: 55, borderRadius: 50, background: baseColor, bottom: 5, left: 90 }} />
                <div style={{ position: "absolute", width: 60, height: 45, borderRadius: 50, background: baseColor, bottom: 0, left: 140 }} />
                <div style={{ width: 220, height: 50, borderRadius: 25, background: baseColor }} />
            </div>
        </div>
    );
}

/* ── Theme config per icon ── */
const themes = {
    "clear-day": { t1: "#fff", t2: "rgba(255,255,255,0.82)", t3: "rgba(255,255,255,0.55)", card: "rgba(255,255,255,0.18)", border: "rgba(255,255,255,0.35)", pill: "rgba(255,255,255,0.18)", accent: "#fbbf24", btnTxt: "#78350f" },
    "clear-night": { t1: "#e0e7ff", t2: "rgba(199,210,254,0.78)", t3: "rgba(199,210,254,0.48)", card: "rgba(255,255,255,0.07)", border: "rgba(255,255,255,0.14)", pill: "rgba(255,255,255,0.09)", accent: "#818cf8", btnTxt: "#fff" },
    "partly-cloudy-day": { t1: "#fff", t2: "rgba(255,255,255,0.80)", t3: "rgba(255,255,255,0.52)", card: "rgba(255,255,255,0.18)", border: "rgba(255,255,255,0.35)", pill: "rgba(255,255,255,0.18)", accent: "#38bdf8", btnTxt: "#0c4a6e" },
    "partly-cloudy-night": { t1: "#e0e7ff", t2: "rgba(199,210,254,0.75)", t3: "rgba(199,210,254,0.45)", card: "rgba(255,255,255,0.08)", border: "rgba(255,255,255,0.15)", pill: "rgba(255,255,255,0.09)", accent: "#a5b4fc", btnTxt: "#fff" },
    "cloudy": { t1: "#fff", t2: "rgba(255,255,255,0.75)", t3: "rgba(255,255,255,0.48)", card: "rgba(255,255,255,0.14)", border: "rgba(255,255,255,0.25)", pill: "rgba(255,255,255,0.14)", accent: "#94a3b8", btnTxt: "#1e293b" },
    "fog": { t1: "#1e293b", t2: "rgba(30,41,59,0.72)", t3: "rgba(30,41,59,0.45)", card: "rgba(255,255,255,0.30)", border: "rgba(255,255,255,0.50)", pill: "rgba(0,0,0,0.07)", accent: "#64748b", btnTxt: "#fff" },
    "rain": { t1: "#dbeafe", t2: "rgba(219,234,254,0.75)", t3: "rgba(219,234,254,0.48)", card: "rgba(255,255,255,0.10)", border: "rgba(255,255,255,0.18)", pill: "rgba(255,255,255,0.10)", accent: "#60a5fa", btnTxt: "#1e3a5f" },
    "snow": { t1: "#1e3a5f", t2: "rgba(30,58,95,0.72)", t3: "rgba(30,58,95,0.45)", card: "rgba(255,255,255,0.42)", border: "rgba(255,255,255,0.65)", pill: "rgba(0,0,0,0.06)", accent: "#3b82f6", btnTxt: "#fff" },
    "thunder-rain": { t1: "#fef3c7", t2: "rgba(254,243,199,0.72)", t3: "rgba(254,243,199,0.42)", card: "rgba(255,255,255,0.06)", border: "rgba(255,255,255,0.12)", pill: "rgba(255,255,255,0.07)", accent: "#fbbf24", btnTxt: "#1c1917" },
    "wind": { t1: "#fff", t2: "rgba(255,255,255,0.75)", t3: "rgba(255,255,255,0.48)", card: "rgba(255,255,255,0.15)", border: "rgba(255,255,255,0.28)", pill: "rgba(255,255,255,0.15)", accent: "#7dd3fc", btnTxt: "#0c4a6e" },
    "default": { t1: "#fff", t2: "rgba(255,255,255,0.75)", t3: "rgba(255,255,255,0.48)", card: "rgba(255,255,255,0.14)", border: "rgba(255,255,255,0.25)", pill: "rgba(255,255,255,0.14)", accent: "#93c5fd", btnTxt: "#1e3a5f" },
};

function getTheme(icon) {
    if (themes[icon]) return themes[icon];
    for (const k of Object.keys(themes)) { if (icon?.startsWith(k)) return themes[k]; }
    return themes.default;
}

/* ── Sub-components ── */
function StatPill({ icon, label, value, th }) {
    return (
        <div style={{ background: th.pill, border: `1px solid ${th.border}`, backdropFilter: "blur(8px)" }}
            className="flex flex-col items-center gap-1 rounded-2xl px-2 py-3">
            <span className="text-lg leading-none">{icon}</span>
            <p style={{ color: th.t3, fontSize: "9px" }} className="uppercase tracking-widest font-semibold">{label}</p>
            <p style={{ color: th.t1 }} className="text-sm font-semibold">{value}</p>
        </div>
    );
}

function HourCard({ item, unit, th }) {
    const time = new Date(item.datetimeEpoch * 1000).toLocaleTimeString("en-US", { hour: "numeric", hour12: true });
    return (
        <div style={{ background: th.pill, border: `1px solid ${th.border}`, minWidth: "64px", backdropFilter: "blur(8px)" }}
            className="flex flex-col items-center gap-1.5 rounded-2xl px-3 py-3 flex-shrink-0">
            <p style={{ color: th.t3, fontSize: "10px" }} className="font-medium">{time}</p>
            <span className="text-xl leading-none">{getIcon(item.icon)}</span>
            <p style={{ color: th.t1 }} className="text-sm font-bold">{Math.round(item.temp)}°</p>
        </div>
    );
}

function DayRow({ item, unit, th }) {
    const label = new Date(item.datetime + "T12:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
    return (
        <div style={{ background: th.pill, border: `1px solid ${th.border}`, backdropFilter: "blur(8px)" }}
            className="flex items-center justify-between rounded-2xl px-4 py-3 gap-2">
            <p style={{ color: th.t2 }} className="text-sm w-28 flex-shrink-0">{label}</p>
            <span className="text-xl leading-none">{getIcon(item.icon)}</span>
            <p style={{ color: th.t3 }} className="text-xs truncate w-24 text-center">{item.conditions.split(",")[0]}</p>
            <div className="flex gap-3 flex-shrink-0">
                <span style={{ color: th.t1 }} className="text-sm font-bold">{Math.round(item.tempmax)}°</span>
                <span style={{ color: th.t3 }} className="text-sm">{Math.round(item.tempmin)}°</span>
            </div>
        </div>
    );
}

function SunBar({ sunrise, sunset, th }) {
    const now = Date.now() / 1000;
    const total = sunset - sunrise;
    const pct = Math.round((Math.min(Math.max(now - sunrise, 0), total) / total) * 100) || 0;
    return (
        <div className="flex flex-col gap-2">
            <div className="flex justify-between" style={{ color: th.t3, fontSize: "12px" }}>
                <span>🌅 {fmt12(sunrise)}</span>
                <span>🌇 {fmt12(sunset)}</span>
            </div>
            <div className="relative h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.18)" }}>
                <div className="absolute top-0 left-0 h-full rounded-full transition-all duration-700"
                    style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${th.accent}, #f97316)` }} />
            </div>
        </div>
    );
}

/* ── Main App ── */
export default function WeatherApp() {
    const [query, setQuery] = useState("");
    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [unit, setUnit] = useState("metric");
    const [tab, setTab] = useState("today");

    const fetchWeather = useCallback(async (lat, lon, locationQuery) => {
        setLoading(true); setError("");
        try {
            const loc = lat !== undefined ? `${lat},${lon}` : encodeURIComponent(locationQuery);
            const res = await fetch(`${BASE}/${loc}?unitGroup=${unit === "metric" ? "metric" : "us"}&key=${API_KEY}&contentType=json`);
            if (!res.ok) throw new Error("Location not found. Try another city.");
            setWeatherData(await res.json());
        } catch (e) {
            setError(e.message || "Something went wrong.");
            setWeatherData(null);
        } finally { setLoading(false); }
    }, [unit]);

    const handleSearch = (e) => { e.preventDefault(); if (query.trim()) fetchWeather(undefined, undefined, query.trim()); };
    const handleGPS = () => {
        if (!navigator.geolocation) return setError("Geolocation not supported.");
        navigator.geolocation.getCurrentPosition(
            ({ coords }) => fetchWeather(coords.latitude, coords.longitude),
            () => setError("Location access denied.")
        );
    };

    useEffect(() => {
        if (weatherData?.resolvedAddress) fetchWeather(undefined, undefined, weatherData.resolvedAddress);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [unit]);

    const current = weatherData?.currentConditions;
    const today = weatherData?.days?.[0];
    const iconStr = current?.icon || "default";
    const th = getTheme(iconStr);
    const unitLabel = unit === "metric" ? "°C" : "°F";
    const windUnit = unit === "metric" ? "km/h" : "mph";
    const distUnit = unit === "metric" ? "km" : "mi";

    const hourly = (() => {
        if (!weatherData) return [];
        const nowEpoch = current?.datetimeEpoch || (Date.now() / 1000);
        const combined = [...(weatherData.days[0].hours || []), ...(weatherData.days[1]?.hours || [])];
        const next = combined.filter(h => h.datetimeEpoch > nowEpoch).slice(0, 8);
        return next.length ? next : weatherData.days[0].hours.slice(0, 8);
    })();
    const forecast = weatherData?.days.slice(1, 6) || [];

    return (
        <div style={{ minHeight: "100vh", fontFamily: "'Outfit', sans-serif", position: "relative" }}>
            <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet" />

            {/* Animated sky */}
            <SkyBackground icon={iconStr} />

            {/* Blur overlay for readability */}
            <div style={{ position: "fixed", inset: 0, zIndex: 1, backdropFilter: "blur(0px)", background: "rgba(0,0,0,0.08)" }} />

            {/* Content */}
            <div style={{ position: "relative", zIndex: 2 }} className="flex items-start justify-center p-4 pt-8 min-h-screen">
                <div className="w-full max-w-lg flex flex-col gap-4">

                    {/* Header */}
                    <div className="flex items-center justify-between mb-1">
                        <div>
                            <h1 style={{ fontFamily: "'Playfair Display',serif", color: th.t1, fontSize: "30px", fontWeight: 700, letterSpacing: "-0.5px", lineHeight: 1.1, textShadow: "0 2px 12px rgba(0,0,0,0.3)" }}>
                                🌤 SkyCast
                            </h1>
                            <p style={{ color: th.t2, fontSize: "12px", marginTop: 3, textShadow: "0 1px 6px rgba(0,0,0,0.3)" }}>
                                {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
                            </p>
                        </div>
                        <button onClick={() => setUnit(u => u === "metric" ? "imperial" : "metric")}
                            style={{ color: th.t1, border: `1.5px solid ${th.border}`, background: th.pill, backdropFilter: "blur(12px)", textShadow: "0 1px 4px rgba(0,0,0,0.2)" }}
                            className="text-sm px-4 py-2 rounded-full font-semibold transition-all hover:scale-105 active:scale-95">
                            {unit === "metric" ? "°C → °F" : "°F → °C"}
                        </button>
                    </div>

                    {/* Search */}
                    <form onSubmit={handleSearch} className="flex gap-2">
                        <input type="text" value={query} onChange={e => setQuery(e.target.value)}
                            placeholder="Search any city…"
                            style={{ background: th.card, border: `1px solid ${th.border}`, color: th.t1, backdropFilter: "blur(16px)", outline: "none" }}
                            className="flex-1 rounded-2xl px-5 py-3 text-sm transition-all"
                            onFocus={e => e.target.style.borderColor = th.accent}
                            onBlur={e => e.target.style.borderColor = th.border}
                        />
                        <button type="submit"
                            style={{ background: th.accent, color: th.btnTxt, fontWeight: 700, boxShadow: `0 4px 20px ${th.accent}55` }}
                            className="px-5 py-3 rounded-2xl text-sm transition-all hover:opacity-90 active:scale-95">
                            Search
                        </button>
                        <button type="button" onClick={handleGPS}
                            style={{ background: th.pill, border: `1px solid ${th.border}`, color: th.t1, backdropFilter: "blur(12px)" }}
                            className="px-4 py-3 rounded-2xl text-sm transition-all hover:opacity-80 active:scale-95" title="Use my location">
                            📍
                        </button>
                    </form>

                    {/* Error */}
                    {error && <div className="text-sm px-4 py-3 rounded-2xl" style={{ background: "rgba(239,68,68,0.25)", border: "1px solid rgba(239,68,68,0.45)", color: "#fecaca" }}>⚠️ {error}</div>}

                    {/* Loading */}
                    {loading && <div className="text-center py-20 animate-pulse" style={{ color: th.t2, fontSize: 14 }}>Fetching weather data…</div>}

                    {/* Current Weather */}
                    {!loading && weatherData && current && (<>
                        <div style={{ background: th.card, border: `1px solid ${th.border}`, backdropFilter: "blur(24px)" }}
                            className="rounded-3xl p-6 flex flex-col gap-5">
                            <div className="flex justify-between items-start">
                                <div className="flex-1 pr-4">
                                    <h2 style={{ fontFamily: "'Playfair Display',serif", color: th.t1, fontSize: 20, fontWeight: 700, lineHeight: 1.2, textShadow: "0 2px 8px rgba(0,0,0,0.2)" }}>
                                        {weatherData.resolvedAddress}
                                    </h2>
                                    <p style={{ color: th.t2, fontSize: 13, marginTop: 4 }} className="capitalize">{current.conditions}</p>
                                </div>
                                <span style={{ fontSize: 64, lineHeight: 1, filter: "drop-shadow(0 4px 16px rgba(0,0,0,0.25))" }}>{getIcon(current.icon)}</span>
                            </div>

                            <div className="flex items-end gap-4">
                                <div style={{ fontFamily: "'Playfair Display',serif", color: th.t1, lineHeight: 1, letterSpacing: "-4px", textShadow: "0 4px 20px rgba(0,0,0,0.2)" }}>
                                    <span style={{ fontSize: 96, fontWeight: 700 }}>{Math.round(current.temp)}</span>
                                    <span style={{ fontSize: 36, fontWeight: 400, letterSpacing: 0 }}>{unitLabel}</span>
                                </div>
                                <div className="pb-3" style={{ color: th.t2, fontSize: 13, lineHeight: 1.9 }}>
                                    <p>Feels like <strong style={{ color: th.t1 }}>{Math.round(current.feelslike)}{unitLabel}</strong></p>
                                    <p>H <strong style={{ color: th.t1 }}>{Math.round(today?.tempmax || current.temp)}{unitLabel}</strong> · L <strong style={{ color: th.t1 }}>{Math.round(today?.tempmin || current.temp)}{unitLabel}</strong></p>
                                </div>
                            </div>

                            <div style={{ borderTop: `1px solid ${th.border}` }} />
                            <div className="grid grid-cols-4 gap-2">
                                <StatPill icon="💧" label="Humidity" value={`${Math.round(current.humidity)}%`} th={th} />
                                <StatPill icon="💨" label="Wind" value={`${Math.round(current.windspeed)}${windUnit}`} th={th} />
                                <StatPill icon="👁" label="Visibility" value={`${current.visibility}${distUnit}`} th={th} />
                                <StatPill icon="🔵" label="Pressure" value={`${Math.round(current.pressure)}hPa`} th={th} />
                            </div>
                            <div style={{ borderTop: `1px solid ${th.border}` }} />
                            <SunBar sunrise={current.sunriseEpoch} sunset={current.sunsetEpoch} th={th} />
                        </div>

                        {/* Tabs */}
                        <div style={{ background: th.pill, border: `1px solid ${th.border}`, backdropFilter: "blur(12px)" }} className="flex rounded-2xl p-1">
                            {["today", "forecast"].map(t => (
                                <button key={t} onClick={() => setTab(t)}
                                    style={tab === t ? { background: th.accent, color: th.btnTxt, fontWeight: 700, boxShadow: `0 2px 12px ${th.accent}44` } : { color: th.t2 }}
                                    className="flex-1 py-2 rounded-xl text-sm transition-all">
                                    {t === "today" ? "Hourly" : "5-Day Forecast"}
                                </button>
                            ))}
                        </div>

                        {tab === "today" && (
                            <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
                                {hourly.map(item => <HourCard key={item.datetimeEpoch} item={item} unit={unit} th={th} />)}
                            </div>
                        )}
                        {tab === "forecast" && (
                            <div className="flex flex-col gap-2">
                                {forecast.map(item => <DayRow key={item.datetime} item={item} unit={unit} th={th} />)}
                            </div>
                        )}
                    </>)}

                    {/* Empty state */}
                    {!loading && !weatherData && !error && (
                        <div className="text-center py-24 flex flex-col items-center gap-4">
                            <span style={{ fontSize: 72 }}>⛅</span>
                            <p style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, color: th.t1, textShadow: "0 2px 12px rgba(0,0,0,0.3)" }}>What's the weather like?</p>
                            <p style={{ fontSize: 13, color: th.t2 }}>Search a city or tap 📍 to get started</p>
                        </div>
                    )}

                    <p style={{ color: th.t3, fontSize: 11 }} className="text-center pb-4">Powered by Visual Crossing Weather</p>
                </div>
            </div>
        </div>
    );
}
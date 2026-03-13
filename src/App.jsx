import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Thermometer, Droplets, Wind, Gauge, 
  CloudRain, Compass, Sun, Moon, ShieldCheck, School 
} from 'lucide-react';

// 1. WEATHER STATUS LOGIC
const calculateWeatherStatus = (data) => {
  const rain = data.w_rain || 0;
  const wind = data.w_windSpeed || 0;
  
  let status = "Sunny";
  let color = "text-emerald-500 bg-emerald-500/10 border-emerald-500/40 shadow-emerald-500/20";

  if (rain > 0) {
    status = "Monsoon Rain";
    color = "text-blue-500 bg-blue-500/10 border-blue-500/40 shadow-blue-500/20";
  } else if (data.w_temperature > 38) {
    status = "Heat Wave";
    color = "text-orange-500 bg-orange-500/10 border-orange-500/40 shadow-orange-500/20";
  } else if (wind > 20) {
    status = "Gusty Winds";
    color = "text-amber-500 bg-amber-500/10 border-amber-500/40 shadow-amber-500/20";
  }
  
  return { status, color };
};

const getColorByValue = (type, value) => {
  const thresholds = {
    w_temperature: { warn: 38, max: 42 },
    w_windSpeed: { warn: 15, max: 30 },
    w_humidity: { warn: 70, max: 85 },
    w_pressure: { warn: 1012, max: 1018 }
  };
  const limit = thresholds[type] || { warn: 50, max: 100 };

  if (value >= limit.max) return "text-rose-500 bg-rose-500/10 border-rose-500/40 shadow-rose-500/20";
  if (value >= limit.warn) return "text-amber-500 bg-amber-500/10 border-amber-500/40 shadow-amber-500/20";
  return "text-emerald-500 bg-emerald-500/10 border-emerald-500/40 shadow-emerald-500/10";
};

const App = () => {
  const [darkMode, setDarkMode] = useState(true);
  
  // Initialize with Realistic Indian Region Stats
  const [data, setData] = useState({
    w_temperature: 32.45,
    w_humidity: 62,
    w_pressure: 1008,
    w_windSpeed: 8.5,
    w_windDirection: 180, // South
    w_rain: 0
  });

  // SIMULATOR: Realistic Indian Weather Fluctuations
  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => {
        // Temperature: Drift between 28 and 43 with small decimal changes
        let nextTemp = prev.w_temperature + (Math.random() * 0.4 - 0.2);
        if (nextTemp < 28) nextTemp = 28.5;
        if (nextTemp > 43) nextTemp = 42.8;

        return {
          w_temperature: parseFloat(nextTemp.toFixed(2)),
          // Humidity: Tropical regions are usually 50% - 85%
          w_humidity: Math.min(85, Math.max(45, prev.w_humidity + Math.floor(Math.random() * 3 - 1))),
          // Pressure: Subtle changes around 1005-1015 hPa
          w_pressure: Math.min(1015, Math.max(1002, prev.w_pressure + (Math.random() > 0.5 ? 1 : -1))),
          w_windSpeed: parseFloat(Math.min(35, Math.max(2, prev.w_windSpeed + (Math.random() * 2 - 1))).toFixed(1)),
          w_windDirection: (prev.w_windDirection + Math.floor(Math.random() * 10 - 5)) % 360,
          // Rare rain trigger (Indian Monsoon simulation)
          w_rain: Math.random() > 0.96 ? parseFloat((Math.random() * 5).toFixed(1)) : 0
        };
      });
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  const weather = calculateWeatherStatus(data);
  const theme = {
    bg: darkMode ? 'bg-[#050505] text-slate-200' : 'bg-[#f8fafc] text-slate-900',
    card: darkMode ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200 shadow-sm',
    title: darkMode ? 'text-white' : 'text-slate-900',
    textMuted: darkMode ? 'text-slate-500' : 'text-slate-400'
  };

  return (
    <div className={`min-h-screen ${theme.bg} p-4 md:p-8 transition-colors duration-500`}>
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-rose-600 rounded-2xl text-white shadow-lg shadow-rose-600/30">
              <School size={28} />
            </div>
            <div>
              <h1 className={`text-2xl md:text-3xl font-black tracking-tighter uppercase ${theme.title}`}>
                KLU <span className="text-rose-500 italic">IoT</span> WEATHER
              </h1>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse shadow-[0_0_8px_rgba(249,115,22,0.8)]" />
                <p className="text-[10px] font-mono opacity-50 uppercase tracking-widest italic">
                  Indian Region Simulation
                </p>
              </div>
            </div>
          </div>
          <button onClick={() => setDarkMode(!darkMode)} className={`p-3 rounded-2xl border transition-all ${theme.card}`}>
            {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-indigo-600" />}
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* WEATHER STATUS CARD */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            className={`md:col-span-12 lg:col-span-4 p-8 rounded-[2.5rem] border ${theme.card} ${weather.color} flex flex-col justify-between shadow-2xl transition-all duration-700`}
          >
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest opacity-70 italic">KLU Field Conditions</span>
              <h2 className="text-6xl font-black mt-4 leading-none tracking-tighter uppercase">{weather.status}</h2>
              <div className="mt-4 flex items-center gap-2">
                {data.w_rain > 0 ? <CloudRain /> : <Sun />}
                <p className="text-sm font-bold opacity-60">Andhra Pradesh Node</p>
              </div>
            </div>
          </motion.div>

          {/* MAIN HERO: TEMPERATURE */}
          <motion.div className={`md:col-span-8 lg:col-span-8 p-8 md:p-10 rounded-[2.5rem] border ${theme.card} ${getColorByValue('w_temperature', data.w_temperature)} transition-all duration-500`}>
            <span className="text-[10px] font-black uppercase tracking-widest opacity-60 italic">Live Temperature</span>
            <div className="flex items-baseline gap-4 mt-2">
              <h2 className={`text-7xl md:text-[9rem] font-black leading-none tracking-tighter ${theme.title}`}>
                {data.w_temperature}
              </h2>
              <span className="text-xl md:text-3xl font-light italic opacity-40 uppercase">°C</span>
            </div>
          </motion.div>

          {/* SECONDARY STATS */}
          <div className="md:col-span-4 grid grid-cols-1 gap-6">
            <StatCard label="Humidity" value={data.w_humidity} unit="%" type="w_humidity" icon={<Droplets/>} theme={theme} />
            <StatCard label="Atm. Pressure" value={data.w_pressure} unit="hPa" type="w_pressure" icon={<Gauge/>} theme={theme} />
          </div>

          {/* ANALYSIS SECTION */}
          <div className={`md:col-span-12 p-8 md:p-10 rounded-[2.5rem] border ${theme.card}`}>
            <h3 className="text-xs font-black tracking-[0.4em] uppercase opacity-30 mb-8 flex items-center gap-3">
              <Wind size={18}/> Meteorological Analysis
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 text-center sm:text-left">
              <WeatherValue label="Wind Speed" val={data.w_windSpeed} unit="km/h" type="w_windSpeed" theme={theme} />
              
              <div className="flex flex-col">
                <div className="flex items-center gap-4 justify-center sm:justify-start">
                    <span className={`text-5xl font-black ${theme.title}`}>{data.w_windDirection}°</span>
                    <Compass size={40} className="text-rose-500 opacity-60 transition-transform duration-700" style={{ transform: `rotate(${data.w_windDirection}deg)` }} />
                </div>
                <span className="text-[10px] font-black opacity-30 uppercase tracking-[0.2em] mt-2">Current Heading</span>
              </div>

              <WeatherValue label="Rainfall Val" val={data.w_rain} unit="mm" type="w_rain" theme={theme} />
            </div>
          </div>

        </div>
        
        <footer className="mt-12 py-8 text-center border-t border-white/5">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] opacity-30 italic">
            Developed by IOT Department | KL University
          </p>
        </footer>
      </div>
    </div>
  );
};

const StatCard = ({ label, value, unit, type, icon, theme }) => {
  const status = getColorByValue(type, value);
  return (
    <div className={`border p-6 md:p-8 rounded-[2rem] flex items-center justify-between transition-all duration-500 ${theme.card} ${status}`}>
      <div className="flex items-center gap-4">
        <div className="p-3 rounded-2xl border border-current/20">{icon}</div>
        <span className={`font-bold text-sm tracking-tight ${theme.textMuted}`}>{label}</span>
      </div>
      <div className="text-right">
        <span className={`text-2xl md:text-3xl font-black ${theme.title}`}>{value}</span>
        <span className="text-[10px] opacity-40 font-bold italic">{unit}</span>
      </div>
    </div>
  );
};

const WeatherValue = ({ label, val, unit, type, theme }) => {
  const status = getColorByValue(type, val);
  const colorOnly = status.split(' ')[0];
  return (
    <div className="flex flex-col">
      <span className={`text-5xl font-black tracking-tighter ${colorOnly}`}>{val} <span className="text-sm opacity-20">{unit}</span></span>
      <span className={`text-[10px] font-black opacity-30 uppercase tracking-[0.2em] mt-2`}>{label}</span>
    </div>
  );
};

export default App;
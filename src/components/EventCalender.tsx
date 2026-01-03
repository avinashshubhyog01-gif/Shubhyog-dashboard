import { useState, useMemo } from "react";
import { ChevronLeft, ChevronRight, Flower, Sun, CloudRain, Leaf, Wind, Snowflake, Calendar as CalIcon } from "lucide-react";

interface Festival {
  date: string;
  name: string;
  type: "National" | "Regional" | "Religious";
}

// Regional Festival Data
const FESTIVALS: Festival[] = [
  { date: "2025-01-14", name: "Makar Sankranti / Pongal", type: "Regional" },
  { date: "2025-01-26", name: "Republic Day", type: "National" },
  { date: "2025-03-14", name: "Holi", type: "Religious" },
  { date: "2025-08-15", name: "Independence Day", type: "National" },
  { date: "2025-10-20", name: "Diwali", type: "Religious" },
];

const EventCalendar = () => {
  const [current, setCurrent] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  const month = current.getMonth();
  const year = current.getFullYear();

  // --- SEASONAL THEME ENGINE ---
  const seasonTheme = useMemo(() => {
    const m = month + 1;
    if (m === 3 || m === 4) return { name: "Vasanta (Spring)", color: "text-pink-600", bg: "bg-pink-50", accent: "bg-pink-500", icon: <Flower size={20}/>, shadow: "shadow-pink-100" };
    if (m === 5 || m === 6) return { name: "Grishma (Summer)", color: "text-orange-600", bg: "bg-orange-50", accent: "bg-orange-500", icon: <Sun size={20}/>, shadow: "shadow-orange-100" };
    if (m === 7 || m === 8) return { name: "Varsha (Monsoon)", color: "text-blue-600", bg: "bg-blue-50", accent: "bg-blue-500", icon: <CloudRain size={20}/>, shadow: "shadow-blue-100" };
    if (m === 9 || m === 10) return { name: "Sharad (Autumn)", color: "text-amber-600", bg: "bg-amber-50", accent: "bg-amber-500", icon: <Leaf size={20}/>, shadow: "shadow-amber-100" };
    if (m === 11 || m === 12) return { name: "Hemanta (Pre-winter)", color: "text-emerald-600", bg: "bg-emerald-50", accent: "bg-emerald-500", icon: <Wind size={20}/>, shadow: "shadow-emerald-100" };
    return { name: "Shishira (Winter)", color: "text-cyan-600", bg: "bg-cyan-50", accent: "bg-cyan-500", icon: <Snowflake size={20}/>, shadow: "shadow-cyan-100" };
  }, [month]);

  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const formatted = (d: Date) => d.toISOString().split("T")[0];
  const today = new Date();

  return (
    <div className={`w-full max-w-md mx-auto rounded-[2.5rem] p-1 transition-all duration-700 ${seasonTheme.bg} ${seasonTheme.shadow} shadow-2xl border border-white`}>
      <div className="bg-white/80 backdrop-blur-md rounded-[2.3rem] p-6 border border-white shadow-inner">
        
        {/* Seasonal Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] mb-1 ${seasonTheme.color}`}>
              {seasonTheme.icon} {seasonTheme.name}
            </div>
            <h2 className="text-3xl font-black text-gray-900 leading-none">
              {current.toLocaleString("default", { month: "long" })}
            </h2>
          </div>
          <div className="flex gap-1">
            <button onClick={() => setCurrent(new Date(year, month - 1, 1))} className="p-3 rounded-2xl hover:bg-gray-100 transition-colors">
              <ChevronLeft size={20} className="text-gray-400" />
            </button>
            <button onClick={() => setCurrent(new Date(year, month + 1, 1))} className="p-3 rounded-2xl hover:bg-gray-100 transition-colors">
              <ChevronRight size={20} className="text-gray-400" />
            </button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 mb-4">
          {days.map((d) => (
            <div key={d} className="text-center text-[11px] font-bold text-gray-300 py-2">
              {d[0]} {/* Single letter for minimalist look */}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: firstDay }).map((_, i) => (
            <div key={`empty-${i}`} className="h-12 w-12" />
          ))}

          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const cellDate = new Date(year, month, day);
            const isToday = formatted(cellDate) === formatted(today);
            const isSelected = formatted(selectedDate) === formatted(cellDate);
            const festival = FESTIVALS.find(f => f.date === formatted(cellDate));

            return (
              <button
                key={day}
                onClick={() => setSelectedDate(cellDate)}
                className={`relative h-12 w-12 mx-auto flex flex-col items-center justify-center rounded-2xl text-sm font-bold transition-all duration-300
                  ${isSelected ? `${seasonTheme.accent} text-white shadow-lg scale-110 rotate-3` : 
                    isToday ? `${seasonTheme.color} bg-white ring-2 ring-current` : "text-gray-600 hover:bg-gray-50"}
                `}
              >
                {day}
                {festival && !isSelected && (
                  <div className={`absolute -top-1 -right-1 h-3 w-3 rounded-full border-2 border-white ${seasonTheme.accent}`} />
                )}
              </button>
            );
          })}
        </div>

        {/* Regional Footer Details */}
        <div className={`mt-8 p-5 rounded-3xl ${seasonTheme.bg} border border-white transition-all`}>
          <div className="flex items-center gap-3 mb-3">
             <div className={`p-2 rounded-xl bg-white ${seasonTheme.color}`}>
                <CalIcon size={18} />
             </div>
             <div>
               <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Selected Date</p>
               <h4 className="text-sm font-bold text-gray-800">{selectedDate.toDateString()}</h4>
             </div>
          </div>

          {/* Festival Alert */}
          {FESTIVALS.find(f => f.date === formatted(selectedDate)) ? (
            <div className={`py-2 px-3 rounded-xl bg-white/50 border border-white text-xs font-bold ${seasonTheme.color} flex items-center gap-2`}>
               <span className="animate-bounce">✨</span>
               {FESTIVALS.find(f => f.date === formatted(selectedDate))?.name}
            </div>
          ) : (
            <p className="text-[11px] text-gray-400 italic font-medium ml-1">No major regional festivals on this day</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventCalendar;
import { useState, useMemo } from "react";
import { ChevronLeft, ChevronRight, Calendar as CalIcon, Clock, MapPin } from "lucide-react";

interface Festival {
  date: string;
  name: string;
  time: string;
  category: string;
}

const MOCK_EVENTS: Festival[] = [
  { date: "2026-01-14", name: "Makar Sankranti", time: "09:00 AM", category: "Festival" },
  { date: "2026-01-26", name: "Republic Day", time: "08:00 AM", category: "National" },
  { date: "2026-03-14", name: "Holi Celebration", time: "10:30 AM", category: "Event" },
];

const EventCalendar = () => {
  // Use local time specifically
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [current, setCurrent] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState<Date>(today);

  const month = current.getMonth();
  const year = current.getFullYear();

  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  
  // Logic Fix: Get first day and total days
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Helper to compare dates without time interference
  const isSameDay = (d1: Date, d2: Date) => {
    return d1.getFullYear() === d2.getFullYear() &&
           d1.getMonth() === d2.getMonth() &&
           d1.getDate() === d2.getDate();
  };

  const selectedDayEvents = useMemo(() => {
    const formattedSelected = selectedDate.toISOString().split('T')[0];
    return MOCK_EVENTS.filter(e => e.date === formattedSelected);
  }, [selectedDate]);

  return (
    <div className="w-full max-w-sm mx-auto bg-white rounded-[2.5rem] border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden flex flex-col">
      
      {/* --- MINIMALIST HEADER --- */}
      <div className="p-7 pb-5 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900 tracking-tight">
            {current.toLocaleString("default", { month: "long" })}
          </h2>
          <p className="text-[10px] font-bold text-red-500/60 uppercase tracking-[0.2em]">{year}</p>
        </div>
        
        <div className="flex gap-2">
          <button 
            onClick={() => setCurrent(new Date(year, month - 1, 1))} 
            className="p-2 hover:bg-gray-50 rounded-xl transition-colors text-gray-400 hover:text-red-500"
          >
            <ChevronLeft size={18} />
          </button>
          <button 
            onClick={() => setCurrent(new Date(year, month + 1, 1))} 
            className="p-2 hover:bg-gray-50 rounded-xl transition-colors text-gray-400 hover:text-red-500"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* --- CALENDAR GRID --- */}
      <div className="px-5 pb-6">
        <div className="grid grid-cols-7 mb-3">
          {days.map((d) => (
            <div key={d} className="text-center text-[10px] font-black text-gray-200 uppercase">
              {d[0]}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-y-1.5">
          {/* Empty cells for start of month */}
          {Array.from({ length: firstDayOfMonth }).map((_, i) => (
            <div key={`empty-${i}`} className="h-10 w-10" />
          ))}

          {/* Actual Month Days */}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const dayNum = i + 1;
            const dateObj = new Date(year, month, dayNum);
            const isToday = isSameDay(dateObj, today);
            const isSelected = isSameDay(dateObj, selectedDate);
            const hasEvent = MOCK_EVENTS.some(e => {
                const eDate = new Date(e.date);
                return isSameDay(eDate, dateObj);
            });

            return (
              <button
                key={dayNum}
                onClick={() => setSelectedDate(dateObj)}
                className={`relative h-10 w-10 mx-auto flex items-center justify-center rounded-xl text-sm font-bold transition-all duration-200
                  ${isSelected ? "bg-red-500 text-white shadow-lg shadow-red-200 scale-105" : 
                    isToday ? "text-red-500 bg-red-50" : "text-gray-600 hover:bg-gray-50"}
                `}
              >
                {dayNum}
                {hasEvent && !isSelected && (
                  <span className="absolute bottom-1.5 h-1 w-1 bg-red-400 rounded-full" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* --- AGENDA VIEW --- */}
      <div className="bg-gray-50/50 border-t border-gray-100 p-6 flex-1">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
            <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Schedule</h3>
          </div>
          <span className="text-[10px] font-bold text-gray-400">
            {selectedDate.getDate()} {selectedDate.toLocaleString('default', { month: 'short' })}
          </span>
        </div>

        <div className="space-y-3">
          {selectedDayEvents.length > 0 ? (
            selectedDayEvents.map((event, idx) => (
              <div key={idx} className="bg-white p-3.5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-red-50 text-red-500 flex items-center justify-center shrink-0">
                  <CalIcon size={18} />
                </div>
                <div>
                  <h4 className="text-[13px] font-bold text-gray-800 leading-tight">{event.name}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="flex items-center gap-1 text-[10px] text-gray-400 font-medium">
                      <Clock size={10} /> {event.time}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-gray-200" />
                    <span className="text-[10px] font-bold text-red-400 uppercase tracking-tight">{event.category}</span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="py-8 flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center border border-gray-100 mb-2">
                 <CalIcon size={20} className="text-gray-200" />
              </div>
              <p className="text-[11px] font-bold text-gray-300 italic">Free Day — No Events</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventCalendar;
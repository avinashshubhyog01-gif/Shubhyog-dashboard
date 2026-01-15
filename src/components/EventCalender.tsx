import { useEffect, useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalIcon,
  Clock,
} from "lucide-react";
import { fetchMarriageMuhurat } from "../services/muhuratService";

/* ---------------- TYPES ---------------- */
interface Festival {
  date: string; // YYYY-MM-DD
  name: string;
  time: string;
  category: string;
}

/* ---------------- COMPONENT ---------------- */
const EventCalendar = () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [current, setCurrent] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const [selectedDate, setSelectedDate] = useState<Date>(today);
  const [events, setEvents] = useState<Festival[]>([]);
  const [loading, setLoading] = useState(false);

  const month = current.getMonth(); // 0–11
  const year = current.getFullYear();

  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  /* ---------- SAFE DATE FORMAT (IMPORTANT) ---------- */
  const formatDate = (d: Date) =>
    d.toLocaleDateString("en-CA"); // YYYY-MM-DD

  const isSameDay = (a: Date, b: Date) =>
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();

  /* ---------------- LOAD MUHURAT (DB BASED) ---------------- */
  useEffect(() => {
    let mounted = true;

    const load = async () => {
      try {
        setLoading(true);
        const res = await fetchMarriageMuhurat(month, year);
        if (mounted) {
          setEvents(res.data || []);
        }
      } catch (err) {
        console.error("Failed to load muhurat", err);
        if (mounted) setEvents([]);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    load();
    return () => {
      mounted = false;
    };
  }, [month, year]);

  /* ---------------- SELECTED DAY EVENTS ---------------- */
  const selectedDayEvents = useMemo(() => {
    return events.filter(
      (e) => e.date === formatDate(selectedDate)
    );
  }, [events, selectedDate]);

  /* ---------------- RENDER ---------------- */
  return (
    <div className="w-full max-w-sm mx-auto bg-white rounded-[2.5rem] border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden flex flex-col">
      {/* HEADER */}
      <div className="p-7 pb-5 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">
            {current.toLocaleString("default", { month: "long" })}
          </h2>
          <p className="text-[10px] font-bold text-red-500/60 uppercase">
            {year}
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setCurrent(new Date(year, month - 1, 1))}
            className="p-2 hover:bg-gray-50 rounded-xl"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => setCurrent(new Date(year, month + 1, 1))}
            className="p-2 hover:bg-gray-50 rounded-xl"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* CALENDAR */}
      <div className="px-5 pb-6">
        <div className="grid grid-cols-7 mb-3">
          {days.map((d) => (
            <div
              key={d}
              className="text-center text-[10px] font-bold text-gray-300"
            >
              {d[0]}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-y-1.5">
          {Array.from({ length: firstDayOfMonth }).map((_, i) => (
            <div key={i} />
          ))}

          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const dateObj = new Date(year, month, day);
            const isSelected = isSameDay(dateObj, selectedDate);

            const hasEvent = events.some(
              (e) => e.date === formatDate(dateObj)
            );

            return (
              <button
                key={day}
                onClick={() => setSelectedDate(dateObj)}
                className={`relative h-10 w-10 mx-auto rounded-xl font-bold text-sm
                  ${
                    isSelected
                      ? "bg-red-500 text-white"
                      : "hover:bg-gray-50 text-gray-600"
                  }`}
              >
                {day}
                {hasEvent && !isSelected && (
                  <span className="absolute bottom-1.5 h-1 w-1 bg-red-400 rounded-full" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* AGENDA */}
      <div className="bg-gray-50 border-t border-gray-100 p-6 flex-1">
        <h3 className="text-xs font-bold text-gray-400 mb-4 uppercase">
          Schedule
        </h3>

        {loading ? (
          <p className="text-xs text-gray-400 italic">Loading…</p>
        ) : selectedDayEvents.length ? (
          selectedDayEvents.map((e, i) => (
            <div
              key={i}
              className="bg-white p-3 rounded-2xl border flex gap-3 mb-3"
            >
              <div className="h-10 w-10 bg-red-50 text-red-500 rounded-xl flex items-center justify-center">
                <CalIcon size={18} />
              </div>
              <div>
                <h4 className="text-sm font-bold">{e.name}</h4>
                <div className="flex gap-2 text-xs text-gray-400 mt-1">
                  <Clock size={12} /> {e.time}
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-xs text-gray-400 italic">No events</p>
        )}
      </div>
    </div>
  );
};

export default EventCalendar;

import { useState } from "react";

type EventsType = {
  [key: string]: string[];
};

interface Props {
  date: string;
  events: EventsType;
  saveEvents: (data: EventsType) => void;
  close: () => void;
}

export default function EventModal({ date, events, saveEvents, close }: Props) {
  const [text, setText] = useState<string>("");

  const addEvent = () => {
    if (!text.trim()) return;
    const updated = { ...events };
    updated[date] = [...(updated[date] || []), text];
    saveEvents(updated);
    setText("");
  };

  const deleteEvent = (idx: number) => {
    const updated = { ...events };
    updated[date].splice(idx, 1);
    saveEvents(updated);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center">
      <div className="bg-white p-6 rounded shadow w-96">
        <h2 className="font-semibold text-lg mb-3">Events – {date}</h2>

        <input
          className="border p-2 w-full rounded"
          placeholder="Enter event..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button
          className="bg-blue-500 text-white px-3 py-1 rounded w-full mt-2"
          onClick={addEvent}
        >
          Add
        </button>

        <ul className="mt-4 space-y-1">
          {(events[date] || []).map((evt, idx) => (
            <li key={idx} className="flex justify-between bg-gray-100 p-2 rounded">
              {evt}
              <button className="text-red-500" onClick={() => deleteEvent(idx)}>
                X
              </button>
            </li>
          ))}
        </ul>

        <button className="bg-gray-300 px-3 py-1 rounded w-full mt-4" onClick={close}>
          Close
        </button>
      </div>
    </div>
  );
}

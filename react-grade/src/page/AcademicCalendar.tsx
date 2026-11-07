import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Plus,
  ArrowLeft,
  Clock,
  MapPin,
  Tag,
  Users,
  CheckCircle2,
  X,
  Filter,
  Sparkles,
  BookOpen
} from "lucide-react";
import { cn } from "../lib/utils";

interface CalendarEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  category: "Examination" | "Holiday" | "Meeting" | "Deadline" | "Extracurricular";
  audience: string;
  description?: string;
  time?: string;
}

const initialEvents: CalendarEvent[] = [
  {
    id: "1",
    title: "Patriots' Victory Day",
    date: "2026-05-05",
    category: "Holiday",
    audience: "All School",
    description: "National public holiday. School offices and classes closed.",
  },
  {
    id: "2",
    title: "Semester II Final Examination Period",
    date: "2026-05-11",
    category: "Examination",
    audience: "Grades 9 - 12",
    time: "8:30 AM - 1:00 PM",
    description: "Main comprehensive semester exams across all academic departments.",
  },
  {
    id: "3",
    title: "Parent-Teacher Academic Forum",
    date: "2026-05-20",
    category: "Meeting",
    audience: "Parents & Faculty",
    time: "2:00 PM - 5:30 PM",
    description: "Review academic progression, student welfare, and term outcomes.",
  },
  {
    id: "4",
    title: "Grade 12 University Entrance Prep Mock",
    date: "2026-05-22",
    category: "Examination",
    audience: "Grade 12 Only",
    time: "9:00 AM - 12:30 PM",
    description: "Simulated national examination testing across Natural & Social tracks.",
  },
  {
    id: "5",
    title: "Official Semester Closing & Award Ceremony",
    date: "2026-05-25",
    category: "Holiday",
    audience: "All School",
    time: "9:00 AM - 1:00 PM",
    description: "Top-achieving awards and semester report card distribution.",
  },
  {
    id: "6",
    title: "Early Registration Deadline for Next Academic Year",
    date: "2026-05-28",
    category: "Deadline",
    audience: "Prospective & Returning",
    description: "Priority enrollment window closes for returning students.",
  },
];

const categoryStyles: Record<CalendarEvent["category"], { bg: string; text: string; dot: string; border: string }> = {
  Examination: { bg: "bg-blue-50", text: "text-blue-700", dot: "bg-blue-600", border: "border-blue-200" },
  Holiday: { bg: "bg-emerald-50", text: "text-emerald-700", dot: "bg-emerald-500", border: "border-emerald-200" },
  Meeting: { bg: "bg-amber-50", text: "text-amber-700", dot: "bg-amber-500", border: "border-amber-200" },
  Deadline: { bg: "bg-rose-50", text: "text-rose-700", dot: "bg-rose-500", border: "border-rose-200" },
  Extracurricular: { bg: "bg-purple-50", text: "text-purple-700", dot: "bg-purple-500", border: "border-purple-200" },
};

export default function AcademicCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 4, 1)); // Default May 2026
  const [events, setEvents] = useState<CalendarEvent[]>(initialEvents);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDayEvents, setSelectedDayEvents] = useState<{ dayStr: string; events: CalendarEvent[] } | null>(null);

  // Fetch Live Calendar Events from MySQL Database
  useEffect(() => {
    fetch("/api/calendar/events")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const mapped = data.map((item: any) => ({
            id: item.id?.toString() || Date.now().toString(),
            title: item.title,
            date: item.startDate || item.date || "2026-05-01",
            category: (item.category || "Examination") as CalendarEvent["category"],
            audience: item.audience || "All School",
            description: item.description,
            time: item.time
          }));
          setEvents(mapped);
        }
      })
      .catch((err) => console.warn("Failed to fetch calendar events from DB:", err));
  }, []);

  // Form State
  const [newTitle, setNewTitle] = useState("");
  const [newDate, setNewDate] = useState("");
  const [newCategory, setNewCategory] = useState<CalendarEvent["category"]>("Examination");
  const [newAudience, setNewAudience] = useState("All School");
  const [newTime, setNewTime] = useState("");
  const [newDescription, setNewDescription] = useState("");

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay(); // 0 is Sunday

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date(2026, 4, 1));
  };

  const formatDateStr = (day: number) => {
    const m = String(month + 1).padStart(2, "0");
    const d = String(day).padStart(2, "0");
    return `${year}-${m}-${d}`;
  };

  const getEventsForDay = (day: number) => {
    const dateStr = formatDateStr(day);
    return events.filter(e => {
      const matchDate = e.date === dateStr;
      const matchCategory = selectedCategory === "All" || e.category === selectedCategory;
      return matchDate && matchCategory;
    });
  };

  const handleOpenAddModal = (initialDateStr?: string) => {
    if (initialDateStr) {
      setNewDate(initialDateStr);
    } else {
      setNewDate(formatDateStr(1));
    }
    setNewTitle("");
    setNewCategory("Examination");
    setNewAudience("All School");
    setNewTime("");
    setNewDescription("");
    setIsModalOpen(true);
  };

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDate) return;

    const newEv: CalendarEvent = {
      id: Date.now().toString(),
      title: newTitle,
      date: newDate,
      category: newCategory,
      audience: newAudience,
      time: newTime || undefined,
      description: newDescription || undefined,
    };

    fetch("/api/calendar/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: newTitle,
        startDate: newDate,
        endDate: newDate,
        description: newDescription || `${newCategory} for ${newAudience}`,
        location: "Main Campus",
        organizerId: "admin-1"
      })
    })
      .then((res) => res.json())
      .then((saved) => {
        if (saved && saved.id) {
          newEv.id = saved.id.toString();
        }
      })
      .catch((err) => console.warn("Failed to persist event to DB:", err));

    setEvents(prev => [...prev, newEv]);
    setIsModalOpen(false);
  };

  // Monthly filtered events for upcoming list
  const currentMonthEvents = events.filter(e => {
    const evDate = new Date(e.date);
    return evDate.getFullYear() === year && evDate.getMonth() === month;
  }).sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div className="space-y-6">
      {/* Top Breadcrumb */}
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
        <Link to="/dashboard" className="hover:text-blue-600 transition-colors">
          Dashboard
        </Link>
        <ChevronRight size={14} className="text-slate-400" />
        <span className="text-blue-600 font-bold">Academic Calendar</span>
      </div>

      {/* Header & Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200/80 text-xs font-bold uppercase tracking-wider mb-2">
            <CalendarIcon size={13} />
            <span>Annual Academic Schedule</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
            School Calendar & Key Milestones
          </h1>
          <p className="text-slate-500 font-medium text-xs sm:text-sm mt-1 max-w-2xl leading-relaxed">
            Track official term timelines, national examination windows, parent-teacher forums,
            public holidays, and critical administrative deadlines across the 2026/27 academic year.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold self-start md:self-auto">
          <Sparkles size={14} className="text-blue-600" />
          <span>Active Term: Semester II • 2026/27</span>
        </div>
      </div>

      {/* Month Navigation & Action Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-slate-50 border border-slate-200 rounded-xl p-1 shadow-xs">
            <button 
              type="button" 
              onClick={prevMonth}
              title="Previous month" 
              className="p-2 hover:bg-slate-200/70 rounded-lg text-slate-600 transition-colors cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
            <span className="px-4 py-1.5 text-sm font-black text-slate-900 select-none">
              {monthNames[month]} {year}
            </span>
            <button 
              type="button" 
              onClick={nextMonth}
              title="Next month" 
              className="p-2 hover:bg-slate-200/70 rounded-lg text-slate-600 transition-colors cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <button 
            type="button" 
            onClick={goToToday}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors cursor-pointer"
          >
            Today
          </button>
        </div>

        <button
          type="button"
          onClick={() => handleOpenAddModal()}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-md shadow-blue-500/20 active:scale-95 transition-all cursor-pointer"
        >
          <Plus size={16} />
          Add Event
        </button>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1 mr-1">
          <Filter size={14} /> Filter:
        </span>
        {["All", "Examination", "Holiday", "Meeting", "Deadline", "Extracurricular"].map(cat => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap",
                isActive
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
              )}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Main Grid: Calendar + Sidebar Highlights */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Calendar View */}
        <div className="lg:col-span-3 bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 overflow-hidden">
          {/* Day of Week Headers */}
          <div className="grid grid-cols-7 gap-2 mb-2">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
              <div key={day} className="text-center py-2 text-xs font-black uppercase text-slate-400 tracking-wider">
                {day}
              </div>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-2">
            {/* Empty Offset Days */}
            {Array.from({ length: firstDayOfWeek }).map((_, i) => (
              <div key={`empty-${i}`} className="min-h-[105px] bg-slate-50/50 rounded-2xl border border-dashed border-slate-200/60 p-2 opacity-40" />
            ))}

            {/* Days in Month */}
            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(day => {
              const dayEvents = getEventsForDay(day);
              const isToday = day === 15 && month === 4 && year === 2026; // Example current day anchor
              const dayStr = formatDateStr(day);

              return (
                <div
                  key={day}
                  onClick={() => {
                    if (dayEvents.length > 0) {
                      setSelectedDayEvents({ dayStr, events: dayEvents });
                    } else {
                      handleOpenAddModal(dayStr);
                    }
                  }}
                  className={cn(
                    "min-h-[105px] p-2.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between group",
                    isToday
                      ? "border-blue-400 bg-blue-50/40 shadow-sm"
                      : "border-slate-200/80 bg-white hover:border-blue-300 hover:bg-slate-50/60"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className={cn(
                      "text-xs font-black w-6 h-6 rounded-full flex items-center justify-center transition-colors",
                      isToday
                        ? "bg-blue-600 text-white"
                        : "text-slate-800 group-hover:text-blue-600"
                    )}>
                      {day}
                    </span>
                    {dayEvents.length > 0 && (
                      <span className="text-[10px] font-bold text-slate-400">
                        {dayEvents.length} ev
                      </span>
                    )}
                  </div>

                  {/* Day Events Preview Chips */}
                  <div className="space-y-1 mt-1.5 flex-1">
                    {dayEvents.slice(0, 2).map(ev => {
                      const style = categoryStyles[ev.category] || categoryStyles.Examination;
                      return (
                        <div
                          key={ev.id}
                          className={cn(
                            "px-1.5 py-1 rounded-lg text-[10px] font-bold truncate leading-tight border",
                            style.bg,
                            style.text,
                            style.border
                          )}
                          title={`${ev.title} (${ev.category})`}
                        >
                          {ev.title}
                        </div>
                      );
                    })}
                    {dayEvents.length > 2 && (
                      <div className="text-[9px] font-bold text-slate-400 pl-1">
                        +{dayEvents.length - 2} more
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sidebar: Month Highlights & Agenda */}
        <div className="space-y-4">
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6">
            <h2 className="text-base font-black text-slate-900 tracking-tight flex items-center gap-2 mb-4">
              <Sparkles size={18} className="text-blue-600" />
              <span>{monthNames[month]} Schedule</span>
            </h2>

            {currentMonthEvents.length === 0 ? (
              <p className="text-xs text-slate-400 py-6 text-center">No events scheduled for this month.</p>
            ) : (
              <div className="space-y-3 max-h-[580px] overflow-y-auto pr-1">
                {currentMonthEvents.map(ev => {
                  const style = categoryStyles[ev.category] || categoryStyles.Examination;
                  const dateObj = new Date(ev.date);
                  const dayNum = dateObj.getDate();

                  return (
                    <div
                      key={ev.id}
                      className="p-3.5 rounded-2xl border border-slate-100 hover:border-slate-200 bg-slate-50/60 transition-all space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className={cn(
                          "px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider border",
                          style.bg,
                          style.text,
                          style.border
                        )}>
                          {ev.category}
                        </span>
                        <span className="text-xs font-black text-slate-900">
                          {monthNames[month].slice(0, 3)} {dayNum}
                        </span>
                      </div>
                      <h4 className="text-xs font-black text-slate-900 leading-snug">{ev.title}</h4>
                      {ev.description && (
                        <p className="text-[11px] text-slate-500 font-medium line-clamp-2">{ev.description}</p>
                      )}
                      <div className="flex items-center gap-3 pt-1 text-[10px] text-slate-400 font-semibold">
                        <span className="flex items-center gap-1">
                          <Users size={12} /> {ev.audience}
                        </span>
                        {ev.time && (
                          <span className="flex items-center gap-1">
                            <Clock size={12} /> {ev.time}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Day Details Modal */}
      {selectedDayEvents && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-lg w-full rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-100 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-black text-slate-900">Events on {selectedDayEvents.dayStr}</h3>
                <p className="text-xs text-slate-500 font-medium">Detailed schedule for this date</p>
              </div>
              <button
                onClick={() => setSelectedDayEvents(null)}
                className="p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-3 max-h-[360px] overflow-y-auto">
              {selectedDayEvents.events.map(ev => {
                const style = categoryStyles[ev.category] || categoryStyles.Examination;
                return (
                  <div key={ev.id} className="p-4 rounded-2xl border border-slate-200/80 bg-slate-50 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className={cn("px-2 py-0.5 rounded-md text-[10px] font-black uppercase border", style.bg, style.text, style.border)}>
                        {ev.category}
                      </span>
                      {ev.time && (
                        <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                          <Clock size={12} /> {ev.time}
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-black text-slate-900">{ev.title}</h4>
                    {ev.description && <p className="text-xs text-slate-600">{ev.description}</p>}
                    <p className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
                      <Users size={12} /> Target: {ev.audience}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  const targetDay = selectedDayEvents.dayStr;
                  setSelectedDayEvents(null);
                  handleOpenAddModal(targetDay);
                }}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl py-3 font-bold text-sm shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-2"
              >
                <Plus size={16} /> Add Another Event
              </button>
              <button
                type="button"
                onClick={() => setSelectedDayEvents(null)}
                className="px-5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl text-sm font-bold transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Event Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-lg w-full rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-100 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                  <CalendarIcon size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900">Add Academic Event</h3>
                  <p className="text-xs text-slate-500 font-medium">Publish a new milestone to the institutional calendar</p>
                </div>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateEvent} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Event Title *</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Mid-Semester Examinations"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-semibold focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Event Date *</label>
                  <input
                    type="date"
                    required
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-semibold focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Category *</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-semibold focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                  >
                    <option value="Examination">Examination</option>
                    <option value="Holiday">Holiday</option>
                    <option value="Meeting">Meeting</option>
                    <option value="Deadline">Deadline</option>
                    <option value="Extracurricular">Extracurricular</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Target Audience</label>
                  <input
                    type="text"
                    value={newAudience}
                    onChange={(e) => setNewAudience(e.target.value)}
                    placeholder="e.g. All Students, Grade 12"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-semibold focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Time (Optional)</label>
                  <input
                    type="text"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    placeholder="e.g. 9:00 AM - 12:00 PM"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-semibold focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Description</label>
                <textarea
                  rows={3}
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Additional event details, guidelines, or venue..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-semibold focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all resize-none"
                />
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl py-3.5 font-bold text-sm shadow-md shadow-blue-500/20 active:scale-95 transition-all"
                >
                  Publish Event
                </button>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl text-sm font-bold transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

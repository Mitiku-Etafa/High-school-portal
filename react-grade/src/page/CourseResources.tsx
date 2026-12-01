import React, { useEffect, useState } from "react";
import { Book, FileText, Video, Download, ExternalLink, Search, Plus, X, Check } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { cn } from "../lib/utils";

interface Resource {
  id?: number;
  title: string;
  category: "Natural Sciences" | "Mathematics" | "Languages & Literature" | "Social Sciences";
  type: "PDF" | "DOCX" | "MP4" | "LINK";
  size: string;
  color: "indigo" | "emerald" | "amber";
  url?: string;
}

const mapDbResource = (r: any): Resource => {
  const typeMap: Record<string, Resource["type"]> = {
    pdf: "PDF",
    video: "MP4",
    link: "LINK",
    document: "DOCX",
  };
  const upperType = typeMap[String(r.type || "").toLowerCase()] || "PDF";
  const colorMap: Record<Resource["type"], Resource["color"]> = {
    PDF: "amber",
    MP4: "emerald",
    DOCX: "indigo",
    LINK: "indigo",
  };
  const validCategories: Resource["category"][] = [
    "Natural Sciences",
    "Mathematics",
    "Languages & Literature",
    "Social Sciences",
  ];
  const category = validCategories.includes(r.courseId) ? r.courseId : "Natural Sciences";
  return {
    id: r.id,
    title: r.title || "Untitled Resource",
    category,
    type: upperType,
    size: r.uploadedAt || "DB Record",
    color: colorMap[upperType],
    url: r.url,
  };
};

export default function CourseResources() {
  const { user, role } = useAuth();
  const [activeCategory, setActiveCategory] = useState<string>("All Subjects");
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState<"Natural Sciences" | "Mathematics" | "Languages & Literature" | "Social Sciences">("Natural Sciences");
  const [newType, setNewType] = useState<"PDF" | "DOCX" | "MP4" | "LINK">("PDF");
  const [newSize, setNewSize] = useState("1.5 MB");
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  useEffect(() => {
    const loadResources = async () => {
      try {
        const res = await fetch("/api/resources");
        if (res.ok) {
          const data = await res.json();
          setResources(Array.isArray(data) ? data.map(mapDbResource) : []);
        } else {
          setResources([]);
        }
      } catch (err) {
        console.error("Failed to fetch resources:", err);
        setResources([]);
      } finally {
        setLoading(false);
      }
    };
    loadResources();
  }, []);

  const handleUploadResource = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus("saving");
    const dbTypeMap: Record<Resource["type"], string> = {
      PDF: "pdf",
      MP4: "video",
      DOCX: "document",
      LINK: "link",
    };

    try {
      const res = await fetch("/api/resources", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courseId: newCategory,
          teacherId: user?.id || "teacher",
          title: newTitle,
          type: dbTypeMap[newType],
          url: "#",
          uploadedAt: newType === "LINK" ? "LINK" : newSize,
        }),
      });
      if (res.ok) {
        const created = await res.json();
        setResources(prev => [mapDbResource(created), ...prev]);
        setSubmitStatus("success");
        setTimeout(() => {
          setIsModalOpen(false);
          setNewTitle("");
          setSubmitStatus(null);
        }, 800);
      } else {
        setSubmitStatus(null);
      }
    } catch (err) {
      console.error("Failed to upload resource:", err);
      setSubmitStatus(null);
    }
  };

  const handleDownload = (title: string) => {
    alert(`Starting download for: ${title}`);
  };

  const categories = [
    { label: "All Subjects", count: resources.length },
    { label: "Natural Sciences", count: resources.filter(r => r.category === "Natural Sciences").length },
    { label: "Mathematics", count: resources.filter(r => r.category === "Mathematics").length },
    { label: "Languages & Literature", count: resources.filter(r => r.category === "Languages & Literature").length },
    { label: "Social Sciences", count: resources.filter(r => r.category === "Social Sciences").length }
  ];

  const filteredResources = resources.filter(r => {
    if (activeCategory === "All Subjects") return true;
    return r.category === activeCategory;
  });

  const getIcon = (type: string) => {
    switch (type) {
      case "PDF": return <Book />;
      case "MP4": return <Video />;
      case "LINK": return <ExternalLink />;
      default: return <FileText />;
    }
  };

  const isTeacher = role === "teacher";

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tightest flex items-center gap-3">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">Academic Resources</span>
          </h1>
          <p className="text-slate-500 font-medium text-sm">Learning Assets</p>
        </div>
        {isTeacher && (
          <button 
            onClick={() => {
              setSubmitStatus(null);
              setIsModalOpen(true);
            }}
            className="bg-indigo-600 text-white px-8 py-3.5 rounded-2xl font-bold text-sm tracking-tight flex items-center gap-2 shadow-xl shadow-indigo-100 hover:bg-indigo-700 active:scale-95 transition-all"
          >
            <Plus size={20} /> Upload Resource
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Navigation Sidebar */}
        <div className="col-span-1 space-y-6">
          <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm">
            <h3 className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-6">Subject Directory</h3>
            <div className="space-y-2">
              {categories.map(cat => (
                <button 
                  key={cat.label}
                  onClick={() => setActiveCategory(cat.label)}
                  className={cn(
                    "w-full flex items-center justify-between p-4 rounded-2xl text-xs font-bold transition-all",
                    activeCategory === cat.label 
                      ? "bg-indigo-50 text-indigo-600 shadow-sm" 
                      : "text-slate-500 hover:bg-slate-50"
                  )}
                >
                  <span>{cat.label}</span>
                  <span className={cn(
                    "px-2.5 py-0.5 rounded-full text-[10px]",
                    activeCategory === cat.label ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-400"
                  )}>
                    {cat.count}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Resources list container */}
        <div className="md:col-span-2 space-y-8">
          <div className="bg-slate-900 p-8 rounded-[40px] text-white overflow-hidden relative group">
            <div className="absolute right-0 top-0 w-64 h-64 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-400 mb-2">Featured Material</p>
              <h3 className="text-2xl font-black tracking-tight mb-4 max-w-sm italic underline decoration-indigo-500/50">Grade 12 Higher Education Entrance Exam Guide (2026 Edition)</h3>
              <div className="flex gap-4">
                <button 
                  onClick={() => handleDownload("Grade 12 Higher Education Entrance Exam Guide")}
                  className="bg-white text-slate-900 px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest hover:scale-105 transition-all"
                >
                  Download PDF
                </button>
                <button 
                  onClick={() => alert("Opening Online Viewer...")}
                  className="px-6 py-2.5 border border-white/20 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-white/10"
                >
                  View Online
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredResources.map((res, i) => (
              <ResourceCard 
                key={i}
                icon={getIcon(res.type)} 
                title={res.title} 
                type={res.type} 
                size={res.size} 
                color={res.color} 
                onClick={() => handleDownload(res.title)}
              />
            ))}
            {filteredResources.length === 0 && (
              <div className="col-span-2 p-12 bg-white rounded-3xl border border-dashed border-slate-200 text-center text-slate-400 italic">
                No learning resources in this category yet.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Upload Resource Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-lg shadow-2xl overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Upload Learning Resource</h3>
                <p className="text-sm text-slate-500 mt-1">Make materials available to students</p>
              </div>
              <button
              title="modal"
               onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-xl transition-all">
                <X size={20} className="text-slate-500" />
              </button>
            </div>

            <form onSubmit={handleUploadResource} className="p-8 space-y-6">
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Resource Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm font-medium"
                  placeholder="e.g. Week 4 Homework Hints"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Category Subject</label>
                  <select
                    aria-label="Select resource category"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm font-medium"
                  >
                    <option value="Natural Sciences">Natural Sciences</option>
                    <option value="Mathematics">Mathematics</option>
                    <option value="Languages & Literature">Languages & Literature</option>
                    <option value="Social Sciences">Social Sciences</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Resource Format</label>
                  <select
                    aria-label="Select resource format"
                    value={newType}
                    onChange={(e) => setNewType(e.target.value as any)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm font-medium"
                  >
                    <option value="PDF">Portable Document (PDF)</option>
                    <option value="DOCX">Microsoft Word (DOCX)</option>
                    <option value="MP4">Video Tutorial (MP4)</option>
                    <option value="LINK">External Website Link</option>
                  </select>
                </div>
              </div>

              {newType !== "LINK" && (
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">File Size</label>
                  <input
                    type="text"
                    required
                    value={newSize}
                    onChange={(e) => setNewSize(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm font-medium"
                    placeholder="e.g. 2.4 MB"
                  />
                </div>
              )}

              <div className="flex gap-4 pt-4 border-t border-slate-50">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition-all text-xs uppercase tracking-widest"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitStatus === "saving" || submitStatus === "success"}
                  className="flex-1 py-3 rounded-xl bg-indigo-600 text-white font-black hover:bg-indigo-700 active:scale-95 transition-all text-xs uppercase tracking-widest flex items-center justify-center gap-2"
                >
                  {submitStatus === "saving" ? "Uploading..." : submitStatus === "success" ? "Uploaded!" : "Upload Material"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

interface ResourceCardProps {
  icon: React.ReactElement;
  title: string;
  type: string;
  size: string;
  color: "indigo" | "emerald" | "amber";
  onClick: () => void;
}

function ResourceCard({ icon, title, type, size, color, onClick }: ResourceCardProps) {
  const colors: any = {
    indigo: "bg-indigo-50 text-indigo-600",
    emerald: "bg-emerald-50 text-emerald-600",
    amber: "bg-amber-50 text-amber-600",
  };
  return (
    <div 
      onClick={onClick}
      className="bg-white p-6 rounded-[32px] border border-slate-200 shadow-sm flex items-center gap-5 group hover:border-indigo-100 hover:shadow-lg hover:shadow-indigo-50 transition-all cursor-pointer"
    >
      <div className={cn(
        "w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110",
        colors[color]
      )}>
        {icon}
      </div>
      <div className="space-y-1">
        <p className="text-sm font-black text-slate-800 tracking-tight leading-tight group-hover:text-indigo-600 transition-colors">
          {title}
        </p>
        <div className="flex items-center gap-2">
          <span className="text-[9px] font-black uppercase text-slate-400">{type}</span>
          <div className="w-1 h-1 bg-slate-200 rounded-full" />
          <span className="text-[9px] font-bold text-slate-400 uppercase">{size}</span>
        </div>
      </div>
    </div>
  );
}

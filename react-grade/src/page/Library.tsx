import React, { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Library as LibraryIcon,
  Search,
  Book,
  Clock,
  Star,
  ChevronRight,
  ArrowLeft,
  Download,
  BookOpen,
  CheckCircle2,
  Bookmark,
  X,
  FileText,
  Filter,
  Sparkles,
  RotateCcw
} from "lucide-react";
import { cn } from "../lib/utils";
import { useAuth } from "../context/AuthContext";

interface BookData {
  id: string;
  title: string;
  author: string;
  category: "Mathematics" | "Science" | "Social Studies" | "Languages" | "Technology";
  grade: number;
  rating: number;
  edition: string;
  pages: number;
  isAvailable: boolean;
  isBorrowedByMe?: boolean;
  dueDate?: string;
  description: string;
  chapters: string[];
}

const BOOKS_DATABASE: BookData[] = [
  {
    id: "bk-1",
    title: "Grade 10 Mathematics Textbook",
    author: "Federal Ministry of Education (MOE)",
    category: "Mathematics",
    grade: 10,
    rating: 4.9,
    edition: "2024 Revised Edition",
    pages: 284,
    isAvailable: true,
    isBorrowedByMe: true,
    dueDate: "Nov 12, 2026",
    description: "Official Ethiopian curriculum textbook covering quadratic equations, relations & functions, trigonometry, and coordinate geometry.",
    chapters: ["Unit 1: Relations & Functions", "Unit 2: Polynomial Functions", "Unit 3: Exponential & Logarithmic Functions", "Unit 4: Trigonometry", "Unit 5: Plane Geometry"]
  },
  {
    id: "bk-2",
    title: "Grade 10 General Physics & Practical Lab",
    author: "Science Curriculum Department",
    category: "Science",
    grade: 10,
    rating: 4.8,
    edition: "National Edition",
    pages: 312,
    isAvailable: true,
    description: "Comprehensive guide to Newtonian mechanics, vectors, dynamics, thermal physics, and laboratory experiment protocols.",
    chapters: ["Unit 1: Motion in Two Dimensions", "Unit 2: Forces & Newton's Laws", "Unit 3: Work, Energy & Power", "Unit 4: Simple Machines", "Unit 5: Waves & Sound"]
  },
  {
    id: "bk-3",
    title: "Grade 10 Cell Biology & Genetics",
    author: "Department of Biological Sciences",
    category: "Science",
    grade: 10,
    rating: 5.0,
    edition: "2nd Edition",
    pages: 260,
    isAvailable: true,
    description: "In-depth study of cell structure, mitosis, meiosis, Mendel's laws of inheritance, and human physiological systems.",
    chapters: ["Unit 1: Cellular Organization", "Unit 2: Cell Division & Mitosis", "Unit 3: Mendelian Genetics", "Unit 4: Human Reproduction", "Unit 5: Ecosystem Dynamics"]
  },
  {
    id: "bk-4",
    title: "Grade 10 Chemistry (Bonding & Reactions)",
    author: "National Curriculum Board",
    category: "Science",
    grade: 10,
    rating: 4.7,
    edition: "2025 Edition",
    pages: 295,
    isAvailable: true,
    description: "Covers periodic classification, chemical bonding, stoichiometry, and acid-base reactions with complete practice questions.",
    chapters: ["Unit 1: Periodic Table & Electron Configurations", "Unit 2: Chemical Bonding", "Unit 3: Stoichiometric Calculations", "Unit 4: Acids, Bases & Salts", "Unit 5: Energy Changes"]
  },
  {
    id: "bk-5",
    title: "Grade 10 Ethiopian & African History",
    author: "Historical Society of Ethiopia",
    category: "Social Studies",
    grade: 10,
    rating: 4.9,
    edition: "MOE Standard",
    pages: 240,
    isAvailable: true,
    isBorrowedByMe: true,
    dueDate: "Nov 18, 2026",
    description: "Explores the medieval history of Ethiopia, 19th-century state building, the Battle of Adwa, and Pan-African movements.",
    chapters: ["Unit 1: Peoples & States of Ethiopia", "Unit 2: State Building in 19th Century", "Unit 3: The Victory of Adwa", "Unit 4: Modernization of Ethiopia", "Unit 5: Africa in the World Wars"]
  },
  {
    id: "bk-6",
    title: "English for Ethiopian High Schools (Grade 10)",
    author: "English Language Teachers Association",
    category: "Languages",
    grade: 10,
    rating: 4.6,
    edition: "4th Printing",
    pages: 210,
    isAvailable: true,
    description: "Enhances grammar mastery, reading comprehension, essay composition, speech rhetoric, and academic vocabulary.",
    chapters: ["Unit 1: Cultural Identity", "Unit 2: Environmental Protection", "Unit 3: Science & Innovations", "Unit 4: Formal Writing", "Unit 5: Literature & Poetry"]
  },
  {
    id: "bk-7",
    title: "Grade 11 Preparatory Physics (Natural Science)",
    author: "University Science Consortium",
    category: "Science",
    grade: 11,
    rating: 4.9,
    edition: "Preparatory Series",
    pages: 360,
    isAvailable: true,
    description: "Advanced mechanics, rotational dynamics, thermodynamics, fluid statics, and vector calculus applications for Grade 11 matriculation.",
    chapters: ["Unit 1: Kinematics & Vectors", "Unit 2: Dynamics & Circular Motion", "Unit 3: Rotational Equilibrium", "Unit 4: Fluid Mechanics", "Unit 5: Thermal Physics"]
  },
  {
    id: "bk-8",
    title: "Computer Science & IT Applications",
    author: "Tech Education Board",
    category: "Technology",
    grade: 10,
    rating: 4.8,
    edition: "Digital Edition",
    pages: 220,
    isAvailable: true,
    description: "Introduction to computer algorithms, Python programming fundamentals, database concepts, and internet networking essentials.",
    chapters: ["Unit 1: Computer Architecture", "Unit 2: Algorithms & Flowcharts", "Unit 3: Python Fundamentals", "Unit 4: Databases & SQL", "Unit 5: Cybersecurity"]
  }
];

export default function Library() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [books, setBooks] = useState<BookData[]>(BOOKS_DATABASE);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedGrade, setSelectedGrade] = useState<string>("All");
  const [selectedBook, setSelectedBook] = useState<BookData | null>(null);
  const [isMyBooksOpen, setIsMyBooksOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Filtered books catalog
  const filteredBooks = useMemo(() => {
    return books.filter((b) => {
      const matchesSearch =
        b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "All" || b.category === selectedCategory;
      const matchesGrade = selectedGrade === "All" || b.grade.toString() === selectedGrade;
      return matchesSearch && matchesCategory && matchesGrade;
    });
  }, [books, searchQuery, selectedCategory, selectedGrade]);

  const myBorrowedBooks = useMemo(() => {
    return books.filter((b) => b.isBorrowedByMe);
  }, [books]);

  const handleToggleBorrow = (bookId: string) => {
    setBooks((prev) =>
      prev.map((b) => {
        if (b.id === bookId) {
          const newStatus = !b.isBorrowedByMe;
          showToast(newStatus ? `"${b.title}" added to your borrowed books! Due in 14 days.` : `"${b.title}" successfully returned to the school library.`);
          return {
            ...b,
            isBorrowedByMe: newStatus,
            dueDate: newStatus ? "Nov 14, 2026" : undefined
          };
        }
        return b;
      })
    );
    if (selectedBook && selectedBook.id === bookId) {
      setSelectedBook((prev) =>
        prev
          ? {
              ...prev,
              isBorrowedByMe: !prev.isBorrowedByMe,
              dueDate: !prev.isBorrowedByMe ? "Nov 14, 2026" : undefined
            }
          : null
      );
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto p-4 sm:p-6 md:p-8 font-sans">
      {/* 1. HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <button
            onClick={() => navigate("/dashboard")}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-indigo-600 transition mb-2 cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>Back to Student Dashboard</span>
          </button>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-500/20">
              <LibraryIcon size={22} />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Digital Study Resources & E-Library
              </h1>
              <p className="text-slate-500 font-medium text-xs sm:text-sm mt-0.5">
                Official Ethiopian MOE Textbooks, Reference Guides & Course Syllabi
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsMyBooksOpen(true)}
            className="px-4 py-2.5 rounded-2xl border border-slate-200 hover:border-slate-300 bg-white font-bold text-xs text-slate-700 transition flex items-center gap-2 shadow-2xs hover:bg-slate-50 active:scale-95 cursor-pointer"
          >
            <Bookmark size={15} className="text-indigo-600" />
            <span>My Borrowed Books ({myBorrowedBooks.length})</span>
          </button>
        </div>
      </div>

      {/* Toast Alert */}
      {toastMessage && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-between animate-fadeIn">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-emerald-600" />
            <span>{toastMessage}</span>
          </div>
          <button onClick={() => setToastMessage(null)} className="text-emerald-600 font-bold">✕</button>
        </div>
      )}

      {/* 2. HERO SEARCH BANNER */}
      <div className="bg-slate-950 p-7 sm:p-9 rounded-3xl text-white flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden shadow-xl border border-slate-800">
        <div className="absolute right-0 top-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-4 flex-1 relative z-10 w-full">
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 text-xs font-bold uppercase tracking-wider">
            <Sparkles size={12} className="text-amber-400" />
            <span>Over 850 Curated High School Resources</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
            Find Official Textbooks & Reading Materials
          </h2>

          <div className="relative max-w-xl">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Search by subject, title, or author..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/10 border border-white/15 rounded-2xl pl-11 pr-4 py-3 text-sm font-medium focus:ring-2 focus:ring-indigo-400 outline-none transition text-white placeholder-slate-400"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 shrink-0 relative z-10 w-full md:w-auto">
          <div className="bg-white/10 p-4 rounded-2xl border border-white/10 text-center">
            <p className="text-[10px] font-black uppercase text-indigo-300 tracking-wider">Textbooks</p>
            <p className="text-2xl font-black text-white mt-0.5">450+</p>
          </div>
          <div className="bg-white/10 p-4 rounded-2xl border border-white/10 text-center">
            <p className="text-[10px] font-black uppercase text-emerald-300 tracking-wider">Lab Guides</p>
            <p className="text-2xl font-black text-white mt-0.5">120</p>
          </div>
        </div>
      </div>

      {/* 3. FILTER TABS */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Category Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 text-xs font-bold">
          {["All", "Mathematics", "Science", "Social Studies", "Languages", "Technology"].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "px-3.5 py-1.5 rounded-xl transition cursor-pointer whitespace-nowrap",
                selectedCategory === cat
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grade Filter */}
        <div className="flex items-center gap-1.5 self-start sm:self-auto text-xs font-bold">
          <span className="text-slate-400 uppercase tracking-wider text-[11px] mr-1">Grade:</span>
          {["All", "9", "10", "11", "12"].map((g) => (
            <button
              key={g}
              onClick={() => setSelectedGrade(g)}
              className={cn(
                "px-2.5 py-1 rounded-xl transition cursor-pointer",
                selectedGrade === g
                  ? "bg-slate-900 text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              )}
            >
              {g === "All" ? "All" : `G${g}`}
            </button>
          ))}
        </div>
      </div>

      {/* 4. BOOKS GRID */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-black uppercase text-slate-500 tracking-wider">
            Available Library Catalog ({filteredBooks.length} titles)
          </h3>
          <span className="text-xs text-indigo-600 font-bold">Grade 9–12 MOE Approved</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredBooks.map((book) => (
            <div
              key={book.id}
              onClick={() => setSelectedBook(book)}
              className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-indigo-200 transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  {/* Book Cover Icon */}
                  <div className="w-16 h-20 bg-gradient-to-tr from-slate-100 to-indigo-50 border border-slate-200 rounded-2xl flex flex-col items-center justify-center text-center p-2 shadow-inner group-hover:scale-105 transition-transform shrink-0">
                    <BookOpen size={20} className="text-indigo-600 mb-1" />
                    <span className="text-[9px] font-black uppercase text-slate-600 line-clamp-1">G{book.grade}</span>
                  </div>

                  <div className="flex items-center gap-1 bg-amber-50 text-amber-700 px-2.5 py-1 rounded-xl border border-amber-200 text-xs font-bold">
                    <Star size={12} fill="currentColor" />
                    <span>{book.rating}</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-wider text-indigo-600 block">
                    {book.category} • Grade {book.grade}
                  </span>
                  <h4 className="text-base font-black text-slate-900 group-hover:text-indigo-600 transition-colors leading-snug">
                    {book.title}
                  </h4>
                  <p className="text-xs text-slate-500 font-medium">by {book.author}</p>
                </div>

                <p className="text-xs text-slate-500 line-clamp-2 mt-3 leading-relaxed">
                  {book.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="font-bold text-emerald-600 flex items-center gap-1">
                  <CheckCircle2 size={13} />
                  <span>{book.isBorrowedByMe ? "Borrowed" : "Available"}</span>
                </span>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedBook(book);
                  }}
                  className="font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 transition"
                >
                  <span>Preview & Read</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          ))}

          {filteredBooks.length === 0 && (
            <div className="col-span-full py-16 bg-white rounded-3xl border border-slate-200 text-center">
              <BookOpen size={40} className="mx-auto text-slate-300 mb-2" />
              <h4 className="text-sm font-bold text-slate-700">No books found</h4>
              <p className="text-xs text-slate-400 mt-1">Try switching categories or clearing search keywords.</p>
            </div>
          )}
        </div>
      </div>

      {/* 5. MODAL: BOOK DETAILS & ONLINE READER */}
      {selectedBook && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden border border-slate-100 animate-fadeIn">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold">
                  <BookOpen size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900 tracking-tight">{selectedBook.title}</h3>
                  <p className="text-xs text-slate-500">{selectedBook.author} • {selectedBook.edition}</p>
                </div>
              </div>

              <button
                onClick={() => setSelectedBook(null)}
                className="p-1.5 hover:bg-slate-200/60 rounded-xl transition cursor-pointer"
              >
                <X size={18} className="text-slate-500" />
              </button>
            </div>

            <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto font-sans">
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 bg-slate-50 rounded-2xl text-center">
                  <span className="text-[10px] font-bold uppercase text-slate-400 block">Grade Level</span>
                  <span className="text-sm font-black text-slate-800">Grade {selectedBook.grade}</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-2xl text-center">
                  <span className="text-[10px] font-bold uppercase text-slate-400 block">Total Pages</span>
                  <span className="text-sm font-black text-slate-800">{selectedBook.pages} Pages</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-2xl text-center">
                  <span className="text-[10px] font-bold uppercase text-slate-400 block">Status</span>
                  <span className="text-sm font-black text-emerald-600">
                    {selectedBook.isBorrowedByMe ? "In My Bag" : "In Stock"}
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Overview</h4>
                <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  {selectedBook.description}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Curriculum Units Covered</h4>
                <div className="space-y-1.5">
                  {selectedBook.chapters.map((ch, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl border border-slate-100 flex items-center justify-between text-xs font-medium text-slate-700 bg-white"
                    >
                      <span className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center font-bold text-[10px] text-slate-500">
                          {idx + 1}
                        </span>
                        <span>{ch}</span>
                      </span>
                      <span className="text-[10px] font-bold text-indigo-600">PDF Ready</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-5 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
              <button
                onClick={() => handleToggleBorrow(selectedBook.id)}
                className={cn(
                  "px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition cursor-pointer",
                  selectedBook.isBorrowedByMe
                    ? "bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100"
                    : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs"
                )}
              >
                <Bookmark size={14} />
                <span>{selectedBook.isBorrowedByMe ? "Return to Library" : "Borrow This Book"}</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => showToast(`Opening PDF reader for "${selectedBook.title}"...`)}
                  className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs transition cursor-pointer"
                >
                  <Download size={14} />
                  <span>Download Full PDF</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 6. DRAWER/MODAL: MY BORROWED BOOKS */}
      {isMyBooksOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden border border-slate-100 animate-fadeIn">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
              <div className="flex items-center gap-2.5">
                <Bookmark size={20} className="text-indigo-600" />
                <h3 className="text-lg font-black text-slate-900 tracking-tight">My Borrowed Books</h3>
              </div>
              <button
                onClick={() => setIsMyBooksOpen(false)}
                className="p-1.5 hover:bg-slate-200/60 rounded-xl transition cursor-pointer"
              >
                <X size={18} className="text-slate-500" />
              </button>
            </div>

            <div className="p-6 space-y-3 max-h-[60vh] overflow-y-auto">
              {myBorrowedBooks.length > 0 ? (
                myBorrowedBooks.map((b) => (
                  <div
                    key={b.id}
                    className="p-4 rounded-2xl border border-slate-200/80 flex items-center justify-between gap-3 bg-white"
                  >
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">{b.title}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">by {b.author}</p>
                      <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md mt-1.5 inline-block">
                        Due: {b.dueDate}
                      </span>
                    </div>

                    <button
                      onClick={() => handleToggleBorrow(b.id)}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 hover:border-rose-200 hover:bg-rose-50 text-rose-600 font-bold text-xs transition cursor-pointer"
                    >
                      Return Book
                    </button>
                  </div>
                ))
              ) : (
                <div className="py-10 text-center text-slate-500">
                  <BookOpen size={36} className="mx-auto text-slate-300 mb-2" />
                  <p className="text-xs font-bold">You currently have no borrowed books.</p>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex justify-end">
              <button
                onClick={() => setIsMyBooksOpen(false)}
                className="px-5 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  CheckCircle2,
  XCircle,
  Calendar,
  Clock,
  User,
  AlertCircle,
  DollarSign,
  Eye,
  X,
  ArrowLeft
} from "lucide-react";
import { cn } from "../lib/utils";

interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  category: string;
  totalCopies: number;
  availableCopies: number;
  location: string;
}

interface Checkout {
  id: string;
  bookId: string;
  bookTitle: string;
  studentName: string;
  gradeLevel: number;
  checkoutDate: string;
  dueDate: string;
  returnDate?: string;
  status: "checked-out" | "returned" | "overdue";
  fine: number;
}

const initialBooks: Book[] = [
  { id: "1", title: "Ethiopian History", author: "Dr. Alemu Tekle", isbn: "978-1-234-56789-0", category: "History", totalCopies: 10, availableCopies: 8, location: "Section A-01" },
  { id: "2", title: "Advanced Mathematics", author: "Prof. Bekele Mekonnen", isbn: "978-0-987-65432-1", category: "Mathematics", totalCopies: 15, availableCopies: 12, location: "Section B-05" },
  { id: "3", title: "Introduction to Biology", author: "Dr. Tigist Alemu", isbn: "978-1-111-22222-2", category: "Science", totalCopies: 8, availableCopies: 5, location: "Section C-03" },
  { id: "4", title: "English Literature", author: "Ms. Almaz Bekele", isbn: "978-2-222-33333-3", category: "Literature", totalCopies: 12, availableCopies: 10, location: "Section D-07" },
  { id: "5", title: "Civics and Ethics", author: "Mr. Daniel Solomon", isbn: "978-3-333-44444-4", category: "Civics", totalCopies: 20, availableCopies: 18, location: "Section E-02" }
];

const initialCheckouts: Checkout[] = [
  { id: "1", bookId: "1", bookTitle: "Ethiopian History", studentName: "Abebe Mekonnen", gradeLevel: 10, checkoutDate: "2025-05-10", dueDate: "2025-05-24", status: "checked-out", fine: 0 },
  { id: "2", bookId: "2", bookTitle: "Advanced Mathematics", studentName: "Helen Tesfaye", gradeLevel: 11, checkoutDate: "2025-05-01", dueDate: "2025-05-15", returnDate: "2025-05-14", status: "returned", fine: 0 },
  { id: "3", bookId: "3", bookTitle: "Introduction to Biology", studentName: "Solomon Haile", gradeLevel: 9, checkoutDate: "2025-04-20", dueDate: "2025-05-04", status: "overdue", fine: 25 },
  { id: "4", bookId: "4", bookTitle: "English Literature", studentName: "Tigist Bekele", gradeLevel: 12, checkoutDate: "2025-05-08", dueDate: "2025-05-22", status: "checked-out", fine: 0 }
];

const categories = ["All", "History", "Mathematics", "Science", "Literature", "Civics", "Reference"];
const checkoutStatuses = ["All", "checked-out", "returned", "overdue"];

type ViewMode = "books" | "checkouts";

export default function EnhancedLibraryManagement() {
  const [books, setBooks] = useState<Book[]>(initialBooks);
  const [checkouts, setCheckouts] = useState<Checkout[]>(initialCheckouts);
  const [viewMode, setViewMode] = useState<ViewMode>("books");
  const [viewingBook, setViewingBook] = useState<Book | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("All");
  const [filterCheckoutStatus, setFilterCheckoutStatus] = useState<string>("All");

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) || book.author.toLowerCase().includes(searchQuery.toLowerCase()) || book.isbn.includes(searchQuery);
    const matchesCategory = filterCategory === "All" || book.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const filteredCheckouts = checkouts.filter(checkout => {
    const matchesSearch = checkout.studentName.toLowerCase().includes(searchQuery.toLowerCase()) || checkout.bookTitle.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterCheckoutStatus === "All" || checkout.status === filterCheckoutStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch(status) {
      case "checked-out":
        return <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-blue-100 text-blue-700 flex items-center gap-1"><Clock size={12} /> Checked Out</span>;
      case "returned":
        return <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-emerald-100 text-emerald-700 flex items-center gap-1"><CheckCircle2 size={12} /> Returned</span>;
      case "overdue":
        return <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-red-100 text-red-700 flex items-center gap-1"><AlertCircle size={12} /> Overdue</span>;
      default:
        return null;
    }
  };

  const getAvailabilityColor = (available: number, total: number) => {
    const percentage = (available / total) * 100;
    if (percentage >= 50) return "text-emerald-600 bg-emerald-50";
    if (percentage >= 25) return "text-amber-600 bg-amber-50";
    return "text-red-600 bg-red-50";
  };

  const getFineColor = (fine: number) => {
    if (fine > 0) return "text-red-600";
    return "text-slate-400";
  };

  const totalBooks = books.length;
  const totalCheckouts = checkouts.filter(c => c.status === "checked-out").length;
  const totalOverdue = checkouts.filter(c => c.status === "overdue").length;
  const totalFines = checkouts.reduce((sum, c) => sum + c.fine, 0);

  const isOverdue = (dueDate: string) => {
    return new Date(dueDate) < new Date();
  };

  const calculateFine = (dueDate: string, returnDate?: string) => {
    const due = new Date(dueDate);
    const returned = returnDate ? new Date(returnDate) : new Date();
    const diffTime = Math.max(0, returned.getTime() - due.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays * 5;
  };

  const returnBook = (checkoutId: string) => {
    const today = new Date().toISOString().split('T')[0];
    setCheckouts(checkouts.map(c => {
      if (c.id === checkoutId && c.status !== "returned") {
        const fine = calculateFine(c.dueDate, today);
        return { ...c, status: "returned", returnDate: today, fine };
      }
      return c;
    }));
  };

  return (
    <div className="space-y-6">
      {/* Back to Hub Breadcrumb */}
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
        <Link to="/dashboard/admin/operations" className="hover:text-blue-600 transition-colors inline-flex items-center gap-1.5">
          <ArrowLeft size={14} />
          <span>Back to Operations Hub</span>
        </Link>
      </div>

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
            <BookOpen className="text-blue-600" />
            <span>Library Management</span>
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">Manage books, checkouts, returns, and fines</p>
        </div>
        <button 
          className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold text-sm tracking-tight flex items-center gap-2 shadow-md shadow-blue-500/20 hover:bg-blue-700 active:scale-95 transition-all"
        >
          <Plus size={18} />
          Add Book
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-indigo-50 to-white p-6 rounded-[28px] border border-indigo-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center">
              <BookOpen size={24} className="text-indigo-600" />
            </div>
            <div>
              <p className="text-2xl font-black text-indigo-700">{totalBooks}</p>
              <p className="text-xs font-bold text-indigo-600">Total Books</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-[28px] border border-blue-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
              <Clock size={24} className="text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-black text-blue-700">{totalCheckouts}</p>
              <p className="text-xs font-bold text-blue-600">Checked Out</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-50 to-white p-6 rounded-[28px] border border-red-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center">
              <AlertCircle size={24} className="text-red-600" />
            </div>
            <div>
              <p className="text-2xl font-black text-red-700">{totalOverdue}</p>
              <p className="text-xs font-bold text-red-600">Overdue</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-amber-50 to-white p-6 rounded-[28px] border border-amber-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center">
              <DollarSign size={24} className="text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-black text-amber-700">{totalFines} ETB</p>
              <p className="text-xs font-bold text-amber-600">Total Fines</p>
            </div>
          </div>
        </div>
      </div>

      {/* View Mode Switch */}
      <div className="bg-white p-2 rounded-[28px] border border-slate-200 shadow-sm inline-flex">
        <button
          onClick={() => setViewMode("books")}
          className={`px-6 py-3 rounded-2xl text-sm font-bold flex items-center gap-2 transition-all ${
            viewMode === "books" 
              ? "bg-indigo-600 text-white shadow-md" 
              : "text-slate-600 hover:bg-slate-50"
          }`}
        >
          <BookOpen size={16} />
          Books
        </button>
        <button
          onClick={() => setViewMode("checkouts")}
          className={`px-6 py-3 rounded-2xl text-sm font-bold flex items-center gap-2 transition-all ${
            viewMode === "checkouts" 
              ? "bg-indigo-600 text-white shadow-md" 
              : "text-slate-600 hover:bg-slate-50"
          }`}
        >
          <Clock size={16} />
          Checkouts
        </button>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-6 rounded-[28px] border border-slate-200 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder={viewMode === "books" ? "Search book title, author, or ISBN..." : "Search student name or book title..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm font-medium"
            />
          </div>
          
          <div className="flex gap-3 flex-wrap">
            <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl">
              <Filter size={14} className="text-slate-500" />
              {viewMode === "books" ? (
                <select
                  aria-label="Filter by book category"
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="bg-transparent text-sm font-medium text-slate-700 outline-none cursor-pointer"
                >
                  {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              ) : (
                <select
                  aria-label="Filter by checkout status"
                  value={filterCheckoutStatus}
                  onChange={(e) => setFilterCheckoutStatus(e.target.value)}
                  className="bg-transparent text-sm font-medium text-slate-700 outline-none cursor-pointer"
                >
                  {checkoutStatuses.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Books View */}
      {viewMode === "books" && (
        <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Book</th>
                  <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Category</th>
                  <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Available</th>
                  <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Location</th>
                  <th className="text-right px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredBooks.map((book) => (
                  <tr key={book.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-14 bg-amber-100 rounded-lg flex items-center justify-center shrink-0">
                          <BookOpen size={18} className="text-amber-700" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{book.title}</p>
                          <p className="text-xs text-slate-500">{book.author}</p>
                          <p className="text-xs text-slate-400 mt-0.5">ISBN: {book.isbn}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-center">
                      <span className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-black">
                        {book.category}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-center">
                      <span className={cn("inline-flex items-center justify-center w-20 h-12 rounded-2xl font-black", getAvailabilityColor(book.availableCopies, book.totalCopies))}>
                        {book.availableCopies}/{book.totalCopies}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-center">
                      <span className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-medium">
                        {book.location}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          aria-label="View book details"
                          onClick={() => setViewingBook(book)}
                          className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-600 hover:text-indigo-600"
                        >
                          <Eye size={18} />
                        </button>
                        <button 
                          aria-label="Edit book"
                          className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-600 hover:text-indigo-600"
                        >
                          <Edit size={18} />
                        </button>
                        <button 
                          aria-label="Delete book"
                          className="p-2 hover:bg-red-50 rounded-lg transition-colors text-slate-600 hover:text-red-600"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredBooks.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-8 py-16 text-center text-slate-400">
                      No books found matching your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Checkouts View */}
      {viewMode === "checkouts" && (
        <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Student</th>
                  <th className="text-left px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Book</th>
                  <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Checkout</th>
                  <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Due</th>
                  <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Status</th>
                  <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Fine</th>
                  <th className="text-right px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredCheckouts.map((checkout) => (
                  <tr key={checkout.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
                          <User size={18} className="text-indigo-600" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{checkout.studentName}</p>
                          <p className="text-xs text-slate-500">Grade {checkout.gradeLevel}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-10 bg-amber-100 rounded flex items-center justify-center shrink-0">
                          <BookOpen size={14} className="text-amber-700" />
                        </div>
                        <p className="font-medium text-slate-700">{checkout.bookTitle}</p>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-center">
                      <div className="inline-flex items-center gap-2 text-slate-700">
                        <Calendar size={14} className="text-slate-400" />
                        <span className="font-medium">{checkout.checkoutDate}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-center">
                      <div className={cn(
                        "inline-flex items-center gap-2",
                        isOverdue(checkout.dueDate) && checkout.status !== "returned" ? "text-red-700" : "text-slate-700"
                      )}>
                        <Calendar size={14} className={cn(
                          isOverdue(checkout.dueDate) && checkout.status !== "returned" ? "text-red-500" : "text-slate-400"
                        )} />
                        <span className="font-medium">{checkout.dueDate}</span>
                        {isOverdue(checkout.dueDate) && checkout.status !== "returned" && (
                          <AlertCircle size={14} className="text-red-500" />
                        )}
                      </div>
                    </td>
                    <td className="px-8 py-5 text-center">
                      {getStatusBadge(checkout.status)}
                    </td>
                    <td className="px-8 py-5 text-center">
                      <span className={cn("font-black text-lg", getFineColor(checkout.fine))}>
                        {checkout.fine > 0 ? `${checkout.fine} ETB` : "-"}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {checkout.status === "checked-out" || checkout.status === "overdue" ? (
                          <button 
                            aria-label="Return book"
                            onClick={() => returnBook(checkout.id)}
                            className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-sm font-bold hover:bg-emerald-700 transition-colors flex items-center gap-2"
                          >
                            <CheckCircle2 size={16} />
                            Return
                          </button>
                        ) : (
                          <span className="text-slate-400 text-sm font-medium">Returned</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredCheckouts.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-8 py-16 text-center text-slate-400">
                      No checkouts found matching your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* View Book Details Modal */}
      {viewingBook && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-2xl shadow-2xl overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Book Details</h3>
                <p className="text-sm text-slate-500 mt-1">{viewingBook.title}</p>
              </div>
              <button 
                aria-label="Close details"
                onClick={() => setViewingBook(null)} 
                className="p-2 hover:bg-slate-100 rounded-xl transition-all"
              >
                <X size={20} className="text-slate-500" />
              </button>
            </div>

            <div className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <p className="text-xs font-black uppercase text-slate-400 mb-1">Author</p>
                  <p className="text-lg font-black text-slate-800">{viewingBook.author}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <p className="text-xs font-black uppercase text-slate-400 mb-1">ISBN</p>
                  <p className="text-lg font-black text-slate-800">{viewingBook.isbn}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <p className="text-xs font-black uppercase text-slate-400 mb-1">Category</p>
                  <p className="text-lg font-black text-slate-800">{viewingBook.category}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <p className="text-xs font-black uppercase text-slate-400 mb-1">Copies</p>
                  <div className={cn("inline-flex items-center justify-center w-full h-12 rounded-xl font-black text-lg", getAvailabilityColor(viewingBook.availableCopies, viewingBook.totalCopies))}>
                    {viewingBook.availableCopies}/{viewingBook.totalCopies}
                  </div>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <p className="text-xs font-black uppercase text-slate-400 mb-1">Location</p>
                  <p className="text-lg font-black text-slate-800">{viewingBook.location}</p>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl">
                <p className="text-xs font-black uppercase text-slate-400 mb-2">Availability</p>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-black text-slate-700">{viewingBook.availableCopies} of {viewingBook.totalCopies} available</span>
                </div>
                <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-emerald-500 transition-all"
                    style={{ width: `${(viewingBook.availableCopies / viewingBook.totalCopies) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="p-8 border-t border-slate-100 flex gap-4 justify-end">
              <button
                onClick={() => setViewingBook(null)}
                className="px-6 py-3 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition-all"
              >
                Close
              </button>
              <button
                className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition-all flex items-center gap-2"
              >
                <Edit size={18} />
                Edit Book
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

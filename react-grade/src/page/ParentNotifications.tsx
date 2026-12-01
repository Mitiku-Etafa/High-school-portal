import React, { useEffect, useState } from "react";
import { Bell, Award, MessageSquare } from "lucide-react";
import { useAuth } from "../context/AuthContext";

interface NotificationRow {
  id: number | string;
  title: string;
  message: string;
  createdAt?: string;
}

export default function ParentNotifications() {
  const { user } = useAuth();
  const token = localStorage.getItem("token");
  const [items, setItems] = useState<NotificationRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadNotifications = async () => {
      if (!user?.id) {
        setLoading(false);
        return;
      }
      try {
        const headers: HeadersInit = token ? { Authorization: `Bearer ${token}` } : {};
        const [notifRes, annRes] = await Promise.all([
          fetch(`/api/notifications/user/${user.id}`, { headers }),
          fetch(`/api/announcements/user/${user.id}/parent`, { headers }),
        ]);

        const notifData = notifRes.ok ? await notifRes.json() : [];
        const annData = annRes.ok ? await annRes.json() : [];

        const combined: NotificationRow[] = [
          ...(Array.isArray(notifData)
            ? notifData.map((n: any) => ({
                id: `notif-${n.id}`,
                title: n.title || "Notification",
                message: n.message || "",
                createdAt: n.createdAt,
              }))
            : []),
          ...(Array.isArray(annData)
            ? annData.map((a: any) => ({
                id: `ann-${a.id}`,
                title: a.title || "School Announcement",
                message: a.content || "",
                createdAt: a.createdAt || a.publishDate,
              }))
            : []),
        ];
        setItems(combined);
      } catch (err) {
        console.error("Failed to fetch parent notifications:", err);
        setItems([]);
      } finally {
        setLoading(false);
      }
    };
    loadNotifications();
  }, [user?.id, token]);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tightest flex items-center gap-3">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">Guardian Alerts</span>
          </h1>
          <p className="text-slate-500 font-medium text-sm">Institutional Updates ({items.length})</p>
        </div>
      </div>

      {loading ? (
        <div className="p-10 text-center text-slate-500 text-sm font-semibold">Loading guardian updates...</div>
      ) : items.length === 0 ? (
        <div className="bg-white p-12 rounded-[32px] border border-slate-200 text-center space-y-2">
          <Bell size={28} className="mx-auto text-slate-400" />
          <h3 className="text-lg font-black text-slate-900">No Notifications Yet</h3>
          <p className="text-sm text-slate-500">There are currently no notifications or parent announcements in the database.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <NotificationItem
              key={item.id}
              icon={String(item.id).startsWith("ann-") ? <MessageSquare /> : <Award />}
              title={item.title}
              desc={item.message}
              time={item.createdAt ? new Date(item.createdAt).toLocaleDateString() : "Recent"}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function NotificationItem({ icon, title, desc, time }: any) {
  return (
    <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm flex items-start gap-8 group hover:border-indigo-100 transition-all cursor-pointer">
      <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
        {React.cloneElement(icon, { size: 24 })}
      </div>
      <div className="flex-1 space-y-1">
        <div className="flex justify-between items-center">
          <h4 className="text-lg font-black text-slate-900 tracking-tight">{title}</h4>
          <span className="text-[9px] font-black uppercase text-slate-400">{time}</span>
        </div>
        <p className="text-sm font-medium text-slate-500 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}

"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useSession } from "@/lib/auth/client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loading01Icon as Loader2, Cancel01Icon as X } from "hugeicons-react";
import { DashboardOverview } from "./DashboardOverview";

interface Monitor {
  id: number;
  name: string;
  url: string;
  status: string; // 'UP' | 'DOWN' | 'UNKNOWN' | 'PENDING'
  lastChecked: string | null;
  createdAt: string;
  isActive: boolean;
  interval: number;
  responseTime: number;
  uptimePercent: number;
}

export function Dashboard() {
  const { status } = useSession();
  const router = useRouter();

  const [monitors, setMonitors] = useState<Monitor[]>([]);
  const [loadingMonitors, setLoadingMonitors] = useState(true);
  const [checkingId, setCheckingId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [togglingId, setTogglingId] = useState<number | null>(null);

  // Add Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newMonitorName, setNewMonitorName] = useState("");
  const [newMonitorUrl, setNewMonitorUrl] = useState("");
  const [newMonitorInterval, setNewMonitorInterval] = useState(5);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Edit Modal State
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingMonitor, setEditingMonitor] = useState<Monitor | null>(null);
  const [editMonitorName, setEditMonitorName] = useState("");
  const [editMonitorUrl, setEditMonitorUrl] = useState("");
  const [editMonitorInterval, setEditMonitorInterval] = useState(5);
  const [isUpdating, setIsUpdating] = useState(false);

  // Protect route
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/dashboard");
    }
  }, [status, router]);

  // Fetch monitors
  const fetchMonitors = useCallback(async () => {
    try {
      const res = await fetch("/api/monitors");
      if (!res.ok) {
        if (res.status === 401) {
          router.push("/login");
          return;
        }
        let errorMsg = "Failed to fetch monitors";
        try {
          const errData = await res.json();
          if (errData.details) errorMsg += `: ${errData.details}`;
        } catch {}
        throw new Error(errorMsg);
      }
      const data = await res.json();
      setMonitors(data.monitors || []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load monitors.");
    } finally {
      setLoadingMonitors(false);
    }
  }, [router]);

  useEffect(() => {
    if (status === "authenticated") {
      fetchMonitors();

      // Auto-refresh every 30 seconds
      const interval = setInterval(() => {
        fetchMonitors();
      }, 30000);

      return () => clearInterval(interval);
    }
  }, [status, fetchMonitors]);

  // Create Monitor
  const handleCreateMonitor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMonitorName.trim() || !newMonitorUrl.trim()) {
      toast.error("Please provide both name and URL.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/monitors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newMonitorName,
          url: newMonitorUrl,
          interval: newMonitorInterval,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to create monitor.");
        return;
      }

      toast.success("Monitor added successfully!");
      setNewMonitorName("");
      setNewMonitorUrl("");
      setNewMonitorInterval(5);
      setIsAddModalOpen(false);
      fetchMonitors();
    } catch (err) {
      console.error(err);
      toast.error("An error occurred while creating monitor.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Open Edit Modal
  const openEditModal = (monitor: Monitor) => {
    setEditingMonitor(monitor);
    setEditMonitorName(monitor.name);
    setEditMonitorUrl(monitor.url);
    setEditMonitorInterval(Math.max(5, monitor.interval || 5));
    setIsEditModalOpen(true);
  };

  // Update Monitor
  const handleEditMonitor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMonitor) return;

    if (!editMonitorName.trim() || !editMonitorUrl.trim()) {
      toast.error("Please provide both name and URL.");
      return;
    }

    setIsUpdating(true);
    try {
      const res = await fetch(`/api/monitors/${editingMonitor.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: editMonitorName,
          url: editMonitorUrl,
          interval: editMonitorInterval,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to update monitor.");
        return;
      }

      toast.success("Monitor updated successfully!");
      setIsEditModalOpen(false);
      setEditingMonitor(null);
      fetchMonitors();
    } catch (err) {
      console.error(err);
      toast.error("An error occurred while updating monitor.");
    } finally {
      setIsUpdating(false);
    }
  };

  // Re-check single monitor status
  const handleCheckMonitor = async (id: number) => {
    setCheckingId(id);
    try {
      const res = await fetch("/api/cron/check", { method: "POST" });
      const data = await res.json();
      if (res.ok) {
        toast.success(`Check triggered manually`);
        fetchMonitors();
      } else {
        toast.error(data.error || "Failed to ping monitor.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Error pinging monitor.");
    } finally {
      setCheckingId(null);
    }
  };

  // Toggle Active Status
  const handleToggleActive = async (monitor: Monitor) => {
    setTogglingId(monitor.id);
    try {
      const res = await fetch(`/api/monitors/${monitor.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          isActive: !monitor.isActive,
        }),
      });

      if (res.ok) {
        toast.success(monitor.isActive ? "Monitor paused" : "Monitor resumed");
        fetchMonitors();
      } else {
        const data = await res.json();
        toast.error(data.error || "Failed to toggle monitor.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Error toggling monitor.");
    } finally {
      setTogglingId(null);
    }
  };

  // Delete monitor
  const handleDeleteMonitor = async (id: number, name: string) => {
    if (!confirm(`Are you sure you want to delete "${name}"?`)) return;

    setDeletingId(id);
    try {
      const res = await fetch(`/api/monitors/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        toast.success(`Monitor "${name}" deleted.`);
        setMonitors((prev) => prev.filter((m) => m.id !== id));
      } else {
        const data = await res.json();
        toast.error(data.error || "Failed to delete monitor.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Error deleting monitor.");
    } finally {
      setDeletingId(null);
    }
  };

  if (
    status === "loading" ||
    (status === "unauthenticated" && loadingMonitors)
  ) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-7 w-7 animate-spin text-[#163300]" />
          <span className="text-sm text-[#5D5F5D]">Loading dashboard…</span>
        </div>
      </div>
    );
  }

  return (
    <>
      <DashboardOverview
        monitors={monitors}
        loading={loadingMonitors}
        checkingId={checkingId}
        deletingId={deletingId}
        togglingId={togglingId}
        onAdd={() => setIsAddModalOpen(true)}
        onRefresh={fetchMonitors}
        onCheck={handleCheckMonitor}
        onToggle={handleToggleActive}
        onEdit={openEditModal}
        onDelete={handleDeleteMonitor}
      />

      {/* Add Monitor Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="glass-panel w-full max-w-md p-6 rounded-2xl border border-[#D5E1D3] shadow-2xl relative">
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-4 right-4 text-[#56705D] hover:text-[#163300] p-1 rounded-lg hover:bg-[#EDF5EA]"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-[#163300] mb-1">
              Add New Monitor
            </h3>
            <p className="text-xs text-[#56705D] mb-6">
              Configure a target URL for automated 24/7 uptime monitoring.
            </p>

            <form onSubmit={handleCreateMonitor} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#35573F] mb-1.5">
                  Monitor Name
                </label>
                <input
                  type="text"
                  value={newMonitorName}
                  onChange={(e) => setNewMonitorName(e.target.value)}
                  placeholder="e.g. Primary API Gateway"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D5E1D3] text-[#163300] text-sm focus:border-[#163300] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#35573F] mb-1.5">
                  Target URL
                </label>
                <input
                  type="url"
                  value={newMonitorUrl}
                  onChange={(e) => setNewMonitorUrl(e.target.value)}
                  placeholder="https://api.example.com/health"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D5E1D3] text-[#163300] text-sm focus:border-[#163300] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#35573F] mb-1.5">
                  Check Interval
                </label>
                <select
                  value={newMonitorInterval}
                  onChange={(e) =>
                    setNewMonitorInterval(Number(e.target.value))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D5E1D3] text-[#163300] text-sm focus:border-[#163300] outline-none"
                >
                  <option value={1} disabled>Every 1 minute (unavailable)</option>
                  <option value={5}>Every 5 minutes</option>
                  <option value={10}>Every 10 minutes</option>
                  <option value={30}>Every 30 minutes</option>
                  <option value={60}>Every 60 minutes</option>
                </select>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white border border-[#D5E1D3] text-[#35573F] hover:bg-[#EDF5EA] text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2 rounded-xl bg-[#9FE870] hover:bg-[#8EE260] text-[#163300] text-xs font-bold transition-all cursor-pointer flex items-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <span>Create Monitor</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Monitor Modal */}
      {isEditModalOpen && editingMonitor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="glass-panel w-full max-w-md p-6 rounded-2xl border border-[#D5E1D3] shadow-2xl relative">
            <button
              onClick={() => {
                setIsEditModalOpen(false);
                setEditingMonitor(null);
              }}
              className="absolute top-4 right-4 text-[#56705D] hover:text-[#163300] p-1 rounded-lg hover:bg-[#EDF5EA]"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-[#163300] mb-1">Edit Monitor</h3>
            <p className="text-xs text-[#56705D] mb-6">
              Update configuration for {editingMonitor.name}.
            </p>

            <form onSubmit={handleEditMonitor} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#35573F] mb-1.5">
                  Monitor Name
                </label>
                <input
                  type="text"
                  value={editMonitorName}
                  onChange={(e) => setEditMonitorName(e.target.value)}
                  placeholder="e.g. Primary API Gateway"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D5E1D3] text-[#163300] text-sm focus:border-[#163300] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#35573F] mb-1.5">
                  Target URL
                </label>
                <input
                  type="url"
                  value={editMonitorUrl}
                  onChange={(e) => setEditMonitorUrl(e.target.value)}
                  placeholder="https://api.example.com/health"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D5E1D3] text-[#163300] text-sm focus:border-[#163300] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#35573F] mb-1.5">
                  Check Interval
                </label>
                <select
                  value={editMonitorInterval}
                  onChange={(e) =>
                    setEditMonitorInterval(Number(e.target.value))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D5E1D3] text-[#163300] text-sm focus:border-[#163300] outline-none"
                >
                  <option value={1} disabled>Every 1 minute (unavailable)</option>
                  <option value={5}>Every 5 minutes</option>
                  <option value={10}>Every 10 minutes</option>
                  <option value={30}>Every 30 minutes</option>
                  <option value={60}>Every 60 minutes</option>
                </select>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsEditModalOpen(false);
                    setEditingMonitor(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-white border border-[#D5E1D3] text-[#35573F] hover:bg-[#EDF5EA] text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUpdating}
                  className="px-5 py-2 rounded-xl bg-[#9FE870] hover:bg-[#8EE260] text-[#163300] text-xs font-bold transition-all cursor-pointer flex items-center gap-2 disabled:opacity-50"
                >
                  {isUpdating ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Updating...</span>
                    </>
                  ) : (
                    <span>Save Changes</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

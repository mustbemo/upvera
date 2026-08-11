"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import {
  Delete02Icon as Trash,
  LinkSquare01Icon as ExternalLink,
  Loading01Icon as Loader,
  Notification01Icon as Bell,
  SentIcon as Send,
} from "hugeicons-react";

const getErrorMessage = (error: unknown, fallback: string) =>
  error instanceof Error ? error.message : fallback;

export default function TelegramSettings() {
  const [chatId, setChatId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [connecting, setConnecting] = useState(false);
  const [testing, setTesting] = useState(false);
  const [disconnecting, setDisconnecting] = useState(false);
  const [polling, setPolling] = useState(false);

  const fetchProfile = useCallback(async (isPolling = false) => {
    try {
      if (!isPolling) setLoading(true);
      const response = await fetch("/api/user/profile");
      if (response.ok) {
        const payload = await response.json();
        const currentChatId = payload?.user?.telegramChatId || null;
        setChatId(currentChatId);
        if (isPolling && currentChatId) {
          setPolling(false);
          toast.success("Telegram alerts connected.");
        }
      }
    } catch (error) {
      console.error("Failed to fetch profile", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    if (polling && !chatId) interval = setInterval(() => fetchProfile(true), 3000);
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [polling, chatId, fetchProfile]);

  useEffect(() => {
    const handleFocus = () => {
      if (polling && !chatId) fetchProfile(true);
    };
    window.addEventListener("focus", handleFocus);
    return () => window.removeEventListener("focus", handleFocus);
  }, [polling, chatId, fetchProfile]);

  const handleConnect = async () => {
    try {
      setConnecting(true);
      const response = await fetch("/api/telegram/connect");
      if (!response.ok) throw new Error("Failed to get connection link");
      const payload = await response.json();
      if (payload.link) {
        window.open(payload.link, "_blank");
        setPolling(true);
        toast.info("Waiting for Telegram connection.");
      }
    } catch (error) {
      toast.error(getErrorMessage(error, "Failed to start Telegram connection"));
    } finally {
      setConnecting(false);
    }
  };

  const handleTestAlert = async () => {
    try {
      setTesting(true);
      const response = await fetch("/api/telegram/test", { method: "POST" });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Failed to send test alert");
      toast.success(payload.message || "Test notification sent.");
    } catch (error) {
      toast.error(getErrorMessage(error, "Failed to send test alert"));
    } finally {
      setTesting(false);
    }
  };

  const handleDisconnect = async () => {
    if (!confirm("Disconnect Telegram alerts?")) return;
    try {
      setDisconnecting(true);
      const response = await fetch("/api/user/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ telegramChatId: "" }),
      });
      if (!response.ok) throw new Error("Failed to disconnect Telegram");
      setChatId(null);
      toast.success("Telegram disconnected.");
    } catch (error) {
      toast.error(getErrorMessage(error, "Failed to disconnect Telegram"));
    } finally {
      setDisconnecting(false);
    }
  };

  if (loading && !chatId) {
    return <div className="flex min-h-[260px] items-center justify-center rounded-[28px] bg-[#F2F4F2]"><Loader className="h-6 w-6 animate-spin text-[#163300]" /></div>;
  }

  const isConnected = Boolean(chatId);

  return (
    <section className="rounded-[28px] bg-[#F2F4F2] p-6 sm:p-7">
      <div className="flex items-start justify-between gap-5">
        <div>
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#163300]"><Send className="h-5 w-5" /></span>
          <h2 className="mt-6 text-[22px] font-semibold tracking-[-0.025em]">Telegram alerts</h2>
          <p className="mt-2 max-w-md text-sm leading-6 text-[#5D5F5D]">Get a message when a service goes down and when it recovers.</p>
        </div>
        <span className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${isConnected ? "bg-[#9FE870] text-[#163300]" : "bg-white text-[#5D5F5D]"}`}>{isConnected ? "Connected" : "Not connected"}</span>
      </div>

      {isConnected ? (
        <div className="mt-8 border-t border-[#D8DAD8] pt-6">
          <p className="text-xs text-[#5D5F5D]">Connected chat</p>
          <p className="mt-1 text-base font-semibold">••••{chatId?.slice(-4)}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button onClick={handleTestAlert} disabled={testing} className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#9FE870] px-5 text-sm font-semibold text-[#163300] transition hover:bg-[#8EE260] disabled:opacity-50">{testing ? <Loader className="h-4 w-4 animate-spin" /> : <Bell className="h-4 w-4" />} Send test</button>
            <button onClick={handleDisconnect} disabled={disconnecting} className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#8F1D18] transition hover:bg-[#FFF4F3] disabled:opacity-50">{disconnecting ? <Loader className="h-4 w-4 animate-spin" /> : <Trash className="h-4 w-4" />} Disconnect</button>
          </div>
        </div>
      ) : (
        <div className="mt-8 border-t border-[#D8DAD8] pt-6">
          <p className="text-sm text-[#5D5F5D]">Open the Upvera bot and follow the connection prompt.</p>
          {polling && <p className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#163300]"><Loader className="h-4 w-4 animate-spin" /> Waiting for the bot…</p>}
          <button onClick={handleConnect} disabled={connecting || polling} className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#9FE870] px-5 text-sm font-semibold text-[#163300] transition hover:bg-[#8EE260] disabled:opacity-50">{connecting ? <Loader className="h-4 w-4 animate-spin" /> : <ExternalLink className="h-4 w-4" />} Connect Telegram</button>
        </div>
      )}
    </section>
  );
}

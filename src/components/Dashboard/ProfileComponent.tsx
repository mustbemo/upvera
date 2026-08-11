"use client";

import { ChangeEvent, useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  AlertCircleIcon as AlertCircle,
  Camera01Icon as Camera,
  CheckmarkCircle02Icon as Check,
  Copy01Icon as Copy,
  Delete02Icon as Trash,
  Edit02Icon as Edit,
  Loading01Icon as Loader,
  RefreshIcon as Refresh,
  FloppyDiskIcon as Save,
} from "hugeicons-react";
import { signOut, useSession } from "@/lib/auth/client";
import TelegramSettings from "./TelegramSettings";

interface UserProfile {
  id: string;
  name: string | null;
  email: string | null;
  image: string | null;
  telegramChatId: string | null;
  createdAt: string;
  updatedAt: string;
}

interface ProfileUpdatePayload {
  name?: string;
  telegramChatId?: string;
  image?: string;
}

const getErrorMessage = (error: unknown, fallback: string) =>
  error instanceof Error ? error.message : fallback;

const formatDate = (value?: string, includeTime = false) => {
  if (!value) return "Not available";
  return new Date(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    ...(includeTime ? { hour: "2-digit", minute: "2-digit" } : {}),
  });
};

const getInitials = (name?: string | null, email?: string | null) => {
  const source = name?.trim() || email?.trim() || "Upvera";
  const parts = source.split(/\s+/);
  return parts.length > 1
    ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
    : source.slice(0, 2).toUpperCase();
};

export default function ProfileComponent() {
  const { status, update } = useSession();
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editForm, setEditForm] = useState({ name: "", telegramChatId: "", image: "" });

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login?callbackUrl=/dashboard/profile");
  }, [status, router]);

  const fetchProfile = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) setRefreshing(true);
      else setLoading(true);
      setError(null);
      const response = await fetch("/api/user/profile");
      if (!response.ok) {
        if (response.status === 401) {
          router.push("/login");
          return;
        }
        throw new Error("Failed to load profile");
      }
      const payload = await response.json();
      if (!payload.user) throw new Error(payload.error || "Profile data is unavailable");
      setProfile(payload.user);
      setEditForm({
        name: payload.user.name || "",
        telegramChatId: payload.user.telegramChatId || "",
        image: "",
      });
      if (isRefresh) toast.success("Profile refreshed.");
    } catch (fetchError) {
      console.error(fetchError);
      setError(getErrorMessage(fetchError, "Profile data is unavailable"));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [router]);

  useEffect(() => {
    if (status === "authenticated") fetchProfile();
  }, [status, fetchProfile]);

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5MB.");
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => setEditForm((current) => ({ ...current, image: reader.result as string }));
    reader.readAsDataURL(file);
  };

  const cancelEditing = () => {
    setIsEditing(false);
    setEditForm({
      name: profile?.name || "",
      telegramChatId: profile?.telegramChatId || "",
      image: "",
    });
  };

  const handleUpdate = async () => {
    try {
      setIsUpdating(true);
      const payload: ProfileUpdatePayload = {};
      if (editForm.name !== (profile?.name || "")) payload.name = editForm.name;
      if (editForm.telegramChatId !== (profile?.telegramChatId || "")) payload.telegramChatId = editForm.telegramChatId;
      if (editForm.image) payload.image = editForm.image;
      if (!Object.keys(payload).length) {
        cancelEditing();
        toast.info("No changes to save.");
        return;
      }

      const response = await fetch("/api/user/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Profile update failed");
      await update({ name: result.user.name, image: result.user.image });
      setIsEditing(false);
      toast.success("Profile updated.");
      await fetchProfile();
    } catch (updateError) {
      toast.error(getErrorMessage(updateError, "Profile update failed"));
    } finally {
      setIsUpdating(false);
    }
  };

  const copyId = async () => {
    if (!profile?.id) return;
    await navigator.clipboard.writeText(profile.id);
    setCopiedId(true);
    toast.success("Account ID copied.");
    setTimeout(() => setCopiedId(false), 2000);
  };

  const confirmDelete = async () => {
    try {
      setIsDeleting(true);
      const response = await fetch("/api/user/profile", { method: "DELETE" });
      if (!response.ok) {
        const payload = await response.json();
        throw new Error(payload.error || "Account deletion failed");
      }
      toast.success("Account deleted.");
      await signOut({ callbackUrl: "/" });
    } catch (deleteError) {
      toast.error(getErrorMessage(deleteError, "Account deletion failed"));
      setIsDeleting(false);
      setShowDeleteModal(false);
    }
  };

  if (status === "loading" || loading) {
    return (
      <div className="wise-dashboard-container w-full animate-pulse pb-20">
        <div className="h-10 w-40 rounded-full bg-[#F2F4F2]" />
        <div className="mt-12 h-44 rounded-[28px] bg-[#F2F4F2]" />
        <div className="mt-8 grid gap-6 lg:grid-cols-2"><div className="h-80 rounded-[28px] bg-[#F2F4F2]" /><div className="h-80 rounded-[28px] bg-[#F2F4F2]" /></div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="wise-dashboard-container w-full pb-20">
        <div className="flex min-h-[320px] max-w-xl flex-col items-start justify-center rounded-[28px] bg-[#FFF4F3] p-8 text-[#8F1D18]">
          <AlertCircle className="h-9 w-9" />
          <h1 className="mt-6 text-[28px] font-semibold tracking-[-0.04em]">Profile could not be loaded</h1>
          <p className="mt-2 text-sm">{error || "Profile data is unavailable."}</p>
          <button onClick={() => fetchProfile()} className="mt-7 inline-flex h-11 items-center gap-2 rounded-full bg-[#163300] px-5 text-sm font-semibold text-white"><Refresh className="h-4 w-4" /> Try again</button>
        </div>
      </div>
    );
  }

  const visibleImage = editForm.image || profile.image;

  return (
    <main className="min-h-full bg-white text-[#0E0F0C]">
      <div className="wise-dashboard-container w-full pb-20">
        <header className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-[32px] font-semibold leading-tight tracking-[-0.04em]">Profile</h1>
            <p className="mt-2 text-[15px] text-[#5D5F5D]">Manage your identity and notification settings.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {isEditing ? (
              <>
                <button onClick={cancelEditing} disabled={isUpdating} className="h-12 rounded-full bg-[#F2F4F2] px-5 text-[15px] font-semibold text-[#163300]">Cancel</button>
                <button onClick={handleUpdate} disabled={isUpdating} className="inline-flex h-12 items-center gap-2 rounded-full bg-[#9FE870] px-5 text-[15px] font-semibold text-[#163300] transition hover:bg-[#8EE260] disabled:opacity-50">{isUpdating ? <Loader className="h-5 w-5 animate-spin" /> : <Save className="h-5 w-5" />} Save changes</button>
              </>
            ) : (
              <>
                <button onClick={() => fetchProfile(true)} disabled={refreshing} aria-label="Refresh profile" className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F2F4F2] text-[#163300] disabled:opacity-50"><Refresh className={`h-5 w-5 ${refreshing ? "animate-spin" : ""}`} /></button>
                <button onClick={() => setIsEditing(true)} className="inline-flex h-12 items-center gap-2 rounded-full bg-[#9FE870] px-5 text-[15px] font-semibold text-[#163300] transition hover:bg-[#8EE260]"><Edit className="h-5 w-5" /> Edit profile</button>
              </>
            )}
          </div>
        </header>

        <section className="mt-12 flex flex-col gap-7 border-b border-[#D8DAD8] pb-10 sm:flex-row sm:items-center">
          <div className="group relative h-24 w-24 shrink-0 overflow-hidden rounded-full bg-[#9FE870] text-[#163300]">
            {visibleImage ? (
              // Profile URLs are user-controlled. A native image keeps the fetch in
              // the browser instead of proxying an arbitrary host through Vercel.
              // eslint-disable-next-line @next/next/no-img-element
              <img src={visibleImage} alt={profile.name || "Profile"} className="h-full w-full object-cover" />
            ) : <span className="flex h-full w-full items-center justify-center text-[28px] font-semibold">{getInitials(profile.name, profile.email)}</span>}
            {isEditing && <label className="absolute inset-0 flex cursor-pointer items-center justify-center bg-[#163300]/75 text-white opacity-0 transition group-hover:opacity-100"><Camera className="h-6 w-6" /><span className="sr-only">Upload profile image</span><input type="file" accept="image/*" className="hidden" onChange={handleImageChange} /></label>}
          </div>
          <div className="min-w-0">
            <h2 className="truncate text-[30px] font-semibold tracking-[-0.04em]">{profile.name || "Upvera user"}</h2>
            <p className="mt-1 truncate text-[15px] text-[#5D5F5D]">{profile.email || "No email attached"}</p>
            <button onClick={copyId} className="mt-4 inline-flex max-w-full items-center gap-2 rounded-full bg-[#F2F4F2] px-3.5 py-2 text-xs font-medium text-[#163300]"><span className="truncate">ID {profile.id}</span>{copiedId ? <Check className="h-4 w-4 shrink-0" /> : <Copy className="h-4 w-4 shrink-0" />}</button>
          </div>
        </section>

        <section className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-[28px] bg-[#F2F4F2] p-6 sm:p-7">
            <h2 className="text-[22px] font-semibold tracking-[-0.025em]">Personal details</h2>
            <p className="mt-2 text-sm text-[#5D5F5D]">The information shown across your workspace.</p>
            <div className="mt-8 divide-y divide-[#D8DAD8]">
              <div className="py-5 first:pt-0"><label htmlFor="profile-name" className="text-xs text-[#5D5F5D]">Full name</label>{isEditing ? <input id="profile-name" value={editForm.name} onChange={(event) => setEditForm((current) => ({ ...current, name: event.target.value }))} className="mt-2 h-12 w-full rounded-[12px] border border-[#8B8D8B] bg-white px-4 text-base outline-none focus:border-[#163300] focus:ring-1 focus:ring-[#163300]" /> : <p className="mt-1 font-semibold">{profile.name || "Not provided"}</p>}</div>
              <div className="py-5"><p className="text-xs text-[#5D5F5D]">Email address</p><p className="mt-1 break-all font-semibold">{profile.email || "Not provided"}</p></div>
              <div className="py-5"><p className="text-xs text-[#5D5F5D]">Authentication</p><p className="mt-1 font-semibold">Neon Auth</p><p className="mt-1 text-xs text-[#5D5F5D]">Email/password or GitHub</p></div>
              <div className="pt-5"><p className="text-xs text-[#5D5F5D]">Member since</p><p className="mt-1 font-semibold">{formatDate(profile.createdAt)}</p></div>
            </div>
          </div>
          <TelegramSettings />
        </section>

        <section className="mt-14">
          <h2 className="text-[22px] font-semibold tracking-[-0.025em]">Account activity</h2>
          <div className="mt-6 grid border-y border-[#D8DAD8] sm:grid-cols-2">
            <div className="py-6 sm:pr-8"><p className="text-sm text-[#5D5F5D]">Created</p><p className="mt-2 font-semibold">{formatDate(profile.createdAt, true)}</p></div>
            <div className="border-t border-[#D8DAD8] py-6 sm:border-l sm:border-t-0 sm:pl-8"><p className="text-sm text-[#5D5F5D]">Last updated</p><p className="mt-2 font-semibold">{formatDate(profile.updatedAt, true)}</p></div>
          </div>
        </section>

        <section className="mt-14 border-t border-[#F2B8B5] pt-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div><h2 className="text-[20px] font-semibold text-[#8F1D18]">Delete account</h2><p className="mt-2 max-w-xl text-sm leading-6 text-[#5D5F5D]">Permanently remove your Upvera workspace, monitors, and incident history.</p></div>
            <button onClick={() => setShowDeleteModal(true)} disabled={isDeleting} className="inline-flex h-11 w-fit items-center gap-2 rounded-full bg-[#FFF4F3] px-5 text-sm font-semibold text-[#8F1D18] disabled:opacity-50"><Trash className="h-4 w-4" /> Delete account</button>
          </div>
        </section>
      </div>

      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
          <div role="dialog" aria-modal="true" aria-labelledby="delete-account-title" className="w-full max-w-md rounded-[28px] bg-white p-7">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FFF4F3] text-[#8F1D18]"><AlertCircle className="h-6 w-6" /></span>
            <h2 id="delete-account-title" className="mt-6 text-[24px] font-semibold tracking-[-0.03em]">Delete your account?</h2>
            <p className="mt-3 text-sm leading-6 text-[#5D5F5D]">This permanently deletes your monitors and incident data. This action cannot be undone.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-end"><button onClick={() => setShowDeleteModal(false)} disabled={isDeleting} className="h-11 rounded-full bg-[#F2F4F2] px-5 text-sm font-semibold text-[#163300]">Cancel</button><button onClick={confirmDelete} disabled={isDeleting} className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#D92D20] px-5 text-sm font-semibold text-white disabled:opacity-50">{isDeleting ? <Loader className="h-4 w-4 animate-spin" /> : <Trash className="h-4 w-4" />} Delete permanently</button></div>
          </div>
        </div>
      )}
    </main>
  );
}

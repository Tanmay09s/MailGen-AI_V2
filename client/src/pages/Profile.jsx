import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import api from "../utils/api";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import FormField from "../components/FormField";
import {
  UserIcon,
  LockClosedIcon,
  SunIcon,
  MoonIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/outline";

const Profile = () => {
  const { user, login, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const saveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await api.put("/auth/profile", {
        name,
        theme,
        currentPassword: currentPassword || undefined,
        newPassword: newPassword || undefined,
      });
      login({ ...user, name: data.name, token: localStorage.getItem("token") });
      setCurrentPassword("");
      setNewPassword("");
      toast.success("Profile updated");
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
    } finally {
      setSaving(false);
    }
  };

  const deleteAccount = async () => {
    setDeleting(true);
    try {
      await api.delete("/auth/profile");
      toast.success("Account deleted");
      logout();
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Delete failed");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-display text-2xl font-semibold">Profile & settings</h1>
      <p className="mt-1 text-sm" style={{ color: "var(--ink-faint)" }}>
        Manage your account, appearance, and security.
      </p>

      {/* Account */}
      <form onSubmit={saveProfile} className="surface mt-6 space-y-5 p-6">
        <h2 className="text-sm font-semibold" style={{ color: "var(--ink-soft)" }}>Account</h2>
        <FormField label="Full name" icon={UserIcon} value={name} onChange={(e) => setName(e.target.value)} />
        <FormField label="Email" icon={UserIcon} value={user?.email || ""} disabled />

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Current password"
            icon={LockClosedIcon}
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Only if changing password"
          />
          <FormField
            label="New password"
            icon={LockClosedIcon}
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Leave blank to keep current"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="rounded-full px-6 py-2.5 text-sm font-semibold transition-transform hover:scale-[1.02] disabled:opacity-60"
          style={{ background: "var(--airmail)", color: "var(--airmail-ink)" }}
        >
          {saving ? "Saving…" : "Save changes"}
        </button>
      </form>

      {/* Appearance */}
      <div className="surface mt-6 p-6">
        <h2 className="text-sm font-semibold" style={{ color: "var(--ink-soft)" }}>Appearance</h2>
        <div className="mt-4 flex gap-3">
          <button
            onClick={() => setTheme("light")}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border py-3 text-sm font-medium"
            style={{ borderColor: theme === "light" ? "var(--airmail)" : "var(--line)", color: theme === "light" ? "var(--airmail)" : "var(--ink-soft)" }}
          >
            <SunIcon className="h-4 w-4" /> Light
          </button>
          <button
            onClick={() => setTheme("dark")}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border py-3 text-sm font-medium"
            style={{ borderColor: theme === "dark" ? "var(--airmail)" : "var(--line)", color: theme === "dark" ? "var(--airmail)" : "var(--ink-soft)" }}
          >
            <MoonIcon className="h-4 w-4" /> Dark
          </button>
        </div>
      </div>

      {/* Danger zone */}
      <div className="mt-6 rounded-[20px] p-6" style={{ border: "1px solid var(--stamp)" }}>
        <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--stamp)" }}>
          <ExclamationTriangleIcon className="h-4 w-4" /> Danger zone
        </div>
        <p className="mt-2 text-sm" style={{ color: "var(--ink-faint)" }}>
          Deleting your account permanently removes your profile and campaign history. This can't be undone.
        </p>

        {confirmDelete ? (
          <div className="mt-4 flex gap-3">
            <button
              onClick={deleteAccount}
              disabled={deleting}
              className="rounded-full px-5 py-2 text-sm font-semibold text-white disabled:opacity-60"
              style={{ background: "var(--stamp)" }}
            >
              {deleting ? "Deleting…" : "Yes, delete permanently"}
            </button>
            <button
              onClick={() => setConfirmDelete(false)}
              className="rounded-full px-5 py-2 text-sm font-medium"
              style={{ border: "1px solid var(--line)", color: "var(--ink-soft)" }}
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            onClick={() => setConfirmDelete(true)}
            className="mt-4 rounded-full px-5 py-2 text-sm font-semibold"
            style={{ border: "1px solid var(--stamp)", color: "var(--stamp)" }}
          >
            Delete account
          </button>
        )}
      </div>
    </div>
  );
};

export default Profile;

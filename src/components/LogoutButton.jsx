"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleLogout() {
    setLoading(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/auth/logout", { method: "POST" });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not log out");
      }

      router.refresh();
    } catch (error) {
      console.error("Logout Error:", error);
      setErrorMessage("Logout failed. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        type="button"
        onClick={handleLogout}
        disabled={loading}
        className="nav-login logout-button"
      >
        {loading ? "Logging out..." : "Logout"}
      </button>
      {errorMessage && (
        <p role="alert" className="text-xs text-red-300">
          {errorMessage}
        </p>
      )}
    </div>
  );
}

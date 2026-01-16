"use client";

import { useState } from "react";

interface SubmitButtonProps {
  selectedIds: Set<number>;
  matchingIds: Set<number>;
}

export default function SubmitButton({ selectedIds, matchingIds }: SubmitButtonProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  // Sadece filtreye uyan ve seçili olan ID'leri al
  const validSelectedIds = Array.from(selectedIds).filter((id) => matchingIds.has(id));

  const handleSubmit = async () => {
    if (validSelectedIds.length === 0) {
      setStatus("error");
      setMessage("Filtreye uyan seçili müşteri yok");
      setTimeout(() => setStatus("idle"), 2000);
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/selected-ids", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ids: validSelectedIds
        })
      });

      const data = await response.json();

      if (response.ok) {
        setStatus("success");
        setMessage(`${validSelectedIds.length} müşteri ID'si başarıyla gönderildi`);
        console.log("API Yanıtı:", data);
      } else {
        setStatus("error");
        setMessage(data.error || "Gönderim başarısız");
      }
    } catch (error) {
      setStatus("error");
      setMessage("Ağ hatası oluştu");
      console.error("Hata:", error);
    }

    setTimeout(() => {
      setStatus("idle");
      setMessage("");
    }, 3000);
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <div className="mb-3">
        <h3 className="text-base font-semibold">Seçilen Müşteriler</h3>
        <p className="text-sm text-gray-600">
          {selectedIds.size} seçildi, {validSelectedIds.length} filtreye uygun
        </p>
      </div>

      <button
        onClick={handleSubmit}
        disabled={status === "loading" || validSelectedIds.length === 0}
        className={`
          w-full px-4 py-2.5 rounded-md font-semibold transition-all text-sm
          ${
            status === "loading" || validSelectedIds.length === 0
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }
          ${status === "success" ? "bg-green-600" : ""}
          ${status === "error" ? "bg-red-600" : ""}
          text-white
        `}
      >
        {status === "loading" && "Gönderiliyor..."}
        {status === "success" && "✓ Gönderildi"}
        {status === "error" && "✗ Hata"}
        {status === "idle" && "Seçili ID'leri Gönder"}
      </button>

      {message && (
        <div
          className={`mt-2 p-2 rounded text-xs ${
            status === "success" ? "bg-green-100 text-green-800" : status === "error" ? "bg-red-100 text-red-800" : ""
          }`}
        >
          {message}
        </div>
      )}
    </div>
  );
}

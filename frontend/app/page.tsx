"use client";

import { useState } from "react";
import axios from "axios";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) {
      alert("Pilih gambar terlebih dahulu");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:8000/predict",
        formData
      );

      setResult(res.data);
    } catch (error) {
      console.error(error);
      alert("Upload gagal");
    }

    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-100 to-green-200 flex justify-center items-center p-6">

      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl p-8">

        <h1 className="text-5xl font-bold text-center text-emerald-700">
          🦋 Lens Arthropoda
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-8">
          Deep Learning + Gemini AI
        </p>

        {/* Upload Area */}
        <div className="border-2 border-dashed border-emerald-400 rounded-2xl p-8 text-center">

          <label
            htmlFor="upload"
            className="cursor-pointer bg-emerald-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-emerald-700"
          >
            Pilih Gambar
          </label>

          <input
            id="upload"
            type="file"
            className="hidden"
            onChange={(e) =>
              setFile(e.target.files?.[0] || null)
            }
          />

          {file && (
            <>
              <p className="mt-4 text-gray-600">
                {file.name}
              </p>

              <img
                src={URL.createObjectURL(file)}
                alt="preview"
                className="mx-auto mt-4 w-72 rounded-xl shadow-lg"
              />
            </>
          )}
        </div>

        <div className="text-center mt-6">
          <button
            onClick={handleUpload}
            className="bg-green-600 hover:bg-green-700 text-white px-10 py-3 rounded-xl font-bold"
          >
            {loading ? "Analyzing..." : "Analyze Insect"}
          </button>
        </div>

        {result && (
          <div className="mt-8 space-y-6">

            {/* Prediksi Utama */}
            <div className="bg-green-50 border rounded-2xl p-5">

              <h2 className="text-2xl font-bold text-green-700 mb-3">
                Hasil Prediksi Utama
              </h2>

              <p className="text-xl">
                {result.prediction}
              </p>

              <p className="text-gray-600">
                Confidence: {result.confidence}%
              </p>
            </div>

            {/* Top 3 */}
            <div className="bg-white border rounded-2xl p-5">

              <h2 className="text-2xl font-bold mb-4">
                Top Prediction
              </h2>

              <div className="grid grid-cols-3 gap-4">

                {result.top_predictions?.map(
                  (item: any, index: number) => (
                    <div
                      key={index}
                      className="bg-emerald-50 rounded-xl p-4 text-center border"
                    >
                      <p className="font-semibold">
                        {item.name}
                      </p>

                      <p className="text-emerald-700 font-bold">
                        {item.confidence}%
                      </p>
                    </div>
                  )
                )}
              </div>

            </div>

            {/* Insight */}
            <div className="bg-gray-50 border rounded-2xl p-5">

              <h2 className="text-2xl font-bold mb-4">
                Informasi Spesies (AI Insight)
              </h2>

              <div className="whitespace-pre-line text-gray-700 leading-8">
                {result.insight}
              </div>

            </div>

          </div>
        )}
      </div>

    </main>
  );
}
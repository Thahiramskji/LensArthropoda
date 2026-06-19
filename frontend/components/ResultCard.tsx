interface ResultProps {
    prediction: string
    confidence: number
    insight: string
  }
  
  export default function ResultCard({
    prediction,
    confidence,
    insight
  }: ResultProps) {
    return (
      <div className="mt-6 rounded-xl border p-6 shadow">
        <h2 className="text-2xl font-bold">
          Hasil Identifikasi
        </h2>
  
        <p className="mt-3">
          <strong>Serangga:</strong> {prediction}
        </p>
  
        <p>
          <strong>Confidence:</strong> {confidence}%
        </p>
  
        <div className="mt-4 whitespace-pre-wrap">
          {insight}
        </div>
      </div>
    )
  }
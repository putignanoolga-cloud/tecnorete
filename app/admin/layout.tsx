export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-8">
      <div className="max-w-lg w-full text-center">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center mx-auto mb-6">
          <span className="text-white font-bold text-2xl">C</span>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-3">Area Admin</h1>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-6 text-left">
          <p className="text-amber-800 font-semibold mb-2">⚠️ Database non configurato</p>
          <p className="text-amber-700 text-sm">
            Per accedere all&apos;area admin è necessario collegare un database PostgreSQL.
            Questa operazione verrà eseguita nella fase successiva del progetto.
          </p>
        </div>
        <a href="/" className="inline-block text-sm text-indigo-600 hover:underline">← Torna al sito</a>
      </div>
    </div>
  );
}

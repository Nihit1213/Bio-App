"use client";

interface NotesDisplayProps {
  title: string | null;
  unitName: string | null;
  html: string;
  loading: boolean;
  error: string | null;
}

export default function NotesDisplay({ title, unitName, html, loading, error }: NotesDisplayProps) {
  return (
    <div className="flex-1 flex flex-col">
      {/* Header */}
      <div className="border-b border-border bg-gradient-to-r from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 px-8 py-6">
        {title && unitName ? (
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{unitName}</p>
            <h2 className="text-3xl font-bold text-foreground mt-1">{title}</h2>
          </div>
        ) : (
          <div>
            <h2 className="text-3xl font-bold text-gray-400 dark:text-gray-600">
              Select a chapter to get started
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
              Click on any chapter from the sidebar to generate AI-powered study notes.
            </p>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-8">
        {!title ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">📚</div>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Choose a chapter to begin learning
              </p>
            </div>
          </div>
        ) : loading ? (
          <div className="flex flex-col items-center justify-center h-64">
            <div className="spinner mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Generating study notes...</p>
          </div>
        ) : error ? (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6">
            <h3 className="font-semibold text-red-900 dark:text-red-200 mb-2">Error</h3>
            <p className="text-red-800 dark:text-red-300">{error}</p>
          </div>
        ) : (
          <div
            className="notes-content max-w-4xl mx-auto text-lg"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        )}
      </div>
    </div>
  );
}

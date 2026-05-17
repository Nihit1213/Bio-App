"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";

interface Chapter {
  id: string;
  title: string;
}

interface Unit {
  id: string;
  name: string;
  chapters: Chapter[];
}

interface SidebarProps {
  units: Unit[];
  onChapterSelect: (title: string, unitName: string) => void;
  selectedChapterId: string | null;
}

export default function Sidebar({ units, onChapterSelect, selectedChapterId }: SidebarProps) {
  const [expandedUnits, setExpandedUnits] = useState<Set<string>>(new Set(["unit-1"]));

  const toggleUnit = (unitId: string) => {
    const newExpanded = new Set(expandedUnits);
    if (newExpanded.has(unitId)) {
      newExpanded.delete(unitId);
    } else {
      newExpanded.add(unitId);
    }
    setExpandedUnits(newExpanded);
  };

  return (
    <aside className="w-64 bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 border-r border-border overflow-y-auto h-screen">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-accent mb-2">Study Notes</h1>
        <p className="text-sm text-gray-600 dark:text-gray-400">Biology & Bioinformatics</p>
      </div>

      <nav className="px-4 py-2">
        {units.map((unit) => (
          <div key={unit.id} className="mb-4">
            <button
              onClick={() => toggleUnit(unit.id)}
              className="w-full flex items-center justify-between px-4 py-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              <span className="font-semibold text-sm text-foreground">{unit.name}</span>
              {expandedUnits.has(unit.id) ? (
                <ChevronDown size={18} className="text-accent" />
              ) : (
                <ChevronRight size={18} className="text-gray-500" />
              )}
            </button>

            {expandedUnits.has(unit.id) && (
              <div className="ml-2 mt-2 space-y-1">
                {unit.chapters.map((chapter) => (
                  <button
                    key={chapter.id}
                    onClick={() => onChapterSelect(chapter.title, unit.name)}
                    className={`w-full text-left px-4 py-2 rounded-lg text-sm transition-colors ${
                      selectedChapterId === chapter.id
                        ? "bg-accent text-white font-medium"
                        : "text-foreground hover:bg-slate-200 dark:hover:bg-slate-700"
                    }`}
                  >
                    {chapter.title}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
}

"use client";

import { useState, useCallback } from "react";
import Sidebar from "./components/Sidebar";
import NotesDisplay from "./components/NotesDisplay";

interface Chapter {
  id: string;
  title: string;
}

interface Unit {
  id: string;
  name: string;
  chapters: Chapter[];
}

const STUDY_DATA: Unit[] = [
  {
    id: "unit-1",
    name: "Unit 1 — Cell & Evolution",
    chapters: [
      { id: "1-1", title: "Cell Theory" },
      { id: "1-2", title: "Whittaker's Kingdom Classification" },
      { id: "1-3", title: "Cell Organelles and Functions" },
      { id: "1-4", title: "Homeostasis" },
      { id: "1-5", title: "Replication and Cell Division" },
      { id: "1-6", title: "Tissue Differentiation" },
      { id: "1-7", title: "Stem Cells and Applications" },
      { id: "1-8", title: "Genetic Algorithms" },
    ],
  },
  {
    id: "unit-2",
    name: "Unit 2 — Basics in Biochemistry",
    chapters: [
      { id: "2-1", title: "Carbohydrates" },
      { id: "2-2", title: "Lipids" },
      { id: "2-3", title: "Proteins" },
      { id: "2-4", title: "Enzymes" },
      { id: "2-5", title: "DNA and RNA" },
      { id: "2-6", title: "Hormones" },
      { id: "2-7", title: "Human Genome Project" },
      { id: "2-8", title: "Genomics" },
      { id: "2-9", title: "Sequence Databases" },
      { id: "2-10", title: "BLAST Tool" },
    ],
  },
  {
    id: "unit-3",
    name: "Unit 3 — Structural Biology",
    chapters: [
      { id: "3-1", title: "Protein Synthesis" },
      { id: "3-2", title: "Secondary Structure of Proteins" },
      { id: "3-3", title: "Protein Structure and Function" },
      { id: "3-4", title: "Structural Databases" },
      { id: "3-5", title: "Protein Visualization Tools" },
      { id: "3-6", title: "Secondary Structure Prediction Algorithms" },
    ],
  },
  {
    id: "unit-4",
    name: "Unit 4 — Neurobiology",
    chapters: [
      { id: "4-1", title: "Basics of Neurons" },
      { id: "4-2", title: "Glial Cells" },
      { id: "4-3", title: "Brain and Its Parts" },
      { id: "4-4", title: "Artificial Neural Networks (ANN)" },
      { id: "4-5", title: "Biological vs Artificial Neural Networks" },
      { id: "4-6", title: "ANN, Machine Learning & Data Mining in Biology" },
    ],
  },
  {
    id: "unit-5",
    name: "Unit 5 — Immunobiology",
    chapters: [
      { id: "5-1", title: "Elements of the Immune System" },
      { id: "5-2", title: "Types of Immune Response" },
      { id: "5-3", title: "Active and Passive Immunity" },
      { id: "5-4", title: "Immunoinformatics" },
      { id: "5-5", title: "Epitope Prediction Tools" },
    ],
  },
];

export default function Home() {
  const [selectedTitle, setSelectedTitle] = useState<string | null>(null);
  const [selectedUnitName, setSelectedUnitName] = useState<string | null>(null);
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);
  const [html, setHtml] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChapterSelect = useCallback(
    async (title: string, unitName: string) => {
      setSelectedTitle(title);
      setSelectedUnitName(unitName);
      setError(null);
      setLoading(true);
      setHtml("");

      // Find chapter ID for sidebar highlighting
      for (const unit of STUDY_DATA) {
        if (unit.name === unitName) {
          const chapter = unit.chapters.find((ch) => ch.title === title);
          if (chapter) {
            setSelectedChapterId(chapter.id);
          }
          break;
        }
      }

      try {
        const response = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title, unitName }),
        });

        if (!response.ok) {
          throw new Error("Failed to generate notes");
        }

        const data = await response.json();
        setHtml(data.html);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "An error occurred while generating notes"
        );
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return (
    <div className="flex h-screen bg-background text-foreground">
      <Sidebar
        units={STUDY_DATA}
        onChapterSelect={handleChapterSelect}
        selectedChapterId={selectedChapterId}
      />
      <NotesDisplay
        title={selectedTitle}
        unitName={selectedUnitName}
        html={html}
        loading={loading}
        error={error}
      />
    </div>
  );
}

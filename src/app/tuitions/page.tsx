"use client";
import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Search,
  SlidersHorizontal,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
} from "lucide-react";
import { api } from "@/lib/api";
import type { Tuition, ApiResult } from "@/lib/types";
import TuitionCard from "@/components/tuition-card";
export default function TuitionsPage() {
  const params = useSearchParams();
  const [items, setItems] = useState<Tuition[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(params.get("search") || "");
  const [subject, setSubject] = useState(params.get("subject") || "");
  const [level, setLevel] = useState("");
  const [mode, setMode] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const load = useCallback(async () => {
    setLoading(true);
    try {
      const q = new URLSearchParams({ page: String(page), limit: "9" });
      if (search) q.set("search", search);
      if (subject) q.set("subject", subject);
      if (level) q.set("classLevel", level);
      if (mode) q.set("mode", mode);
      const r = await api<ApiResult<Tuition[]>>(
        `/api/tuitions?${q}`,
        {},
        false,
      );
      setItems(r.data || []);
      setPages(r.pagination?.pages || 1);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [search, subject, level, mode, page]);
  useEffect(() => {
    const t = setTimeout(() => {
      void load();
    }, 250);
    return () => clearTimeout(t);
  }, [load]);
  return (
    <div className="page-shell">
      <div className="shell">
        <div className="page-intro">
          <span className="kicker">THE RIGHT SUPPORT IS OUT THERE</span>
          <h1>
            Find a tuition that
            <br />
            <em>fits your future.</em>
          </h1>
          <p>
            Explore approved learning opportunities from tutors across
            Bangladesh.
          </p>
        </div>
        <div className="browse-toolbar">
          <div className="search-box">
            <Search size={19} />
            <input
              value={search}
              onChange={(e) => {
                setPage(1);
                setSearch(e.target.value);
              }}
              placeholder="Search by tuition title or subject..."
            />
          </div>
          <div className="filter-control">
            <SlidersHorizontal size={17} />
            <select
              value={subject}
              onChange={(e) => {
                setPage(1);
                setSubject(e.target.value);
              }}
            >
              <option value="">All subjects</option>
              {[
                "Mathematics",
                "Physics",
                "Science",
                "English",
                "IELTS",
                "Programming",
                "Chemistry",
                "Accounting",
                "General",
              ].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </div>
          <div className="filter-control">
            <select
              value={level}
              onChange={(e) => {
                setPage(1);
                setLevel(e.target.value);
              }}
            >
              <option value="">All class levels</option>
              {[
                "Class 5",
                "Class 6-8",
                "Class 8",
                "Class 9-10",
                "Class 11-12",
                "Admission",
                "Beginner",
                "IELTS",
              ].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </div>
          <div className="filter-control">
            <select
              value={mode}
              onChange={(e) => {
                setPage(1);
                setMode(e.target.value);
              }}
            >
              <option value="">All modes</option>
              <option>Online</option>
              <option>Offline</option>
            </select>
          </div>
          <button
            className="reset-filter"
            onClick={() => {
              setSearch("");
              setSubject("");
              setLevel("");
              setMode("");
              setPage(1);
            }}
          >
            <RotateCcw size={15} /> Reset
          </button>
        </div>
        <div className="results-line">
          <span>
            {loading
              ? "Finding opportunities…"
              : `${items.length} opportunities on this page`}
          </span>
          <span>Curated for your next step</span>
        </div>
        {loading ? (
          <div className="tuition-grid">
            {[1, 2, 3, 4, 5, 6].map((x) => (
              <div className="skeleton-card" key={x} />
            ))}
          </div>
        ) : items.length ? (
          <div className="tuition-grid">
            {items.map((x) => (
              <TuitionCard key={x._id} item={x} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Search size={30} />
            <h3>No matching tuitions yet</h3>
            <p>
              Try another subject or clear a filter to see more opportunities.
            </p>
            <button
              className="button button-dark"
              onClick={() => {
                setSearch("");
                setSubject("");
                setLevel("");
                setMode("");
              }}
            >
              Clear filters
            </button>
          </div>
        )}
        <div className="pagination">
          <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
            <ArrowLeft size={16} /> Previous
          </button>
          <span>
            Page <b>{page}</b> of {pages}
          </span>
          <button
            disabled={page >= pages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

import { useCallback, useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import api from "../utils/api";
import {
  MagnifyingGlassIcon,
  ClipboardDocumentIcon,
  TrashIcon,
  CalendarDaysIcon,
  DocumentTextIcon,
  StarIcon as StarOutline,
  ArchiveBoxIcon,
  DocumentDuplicateIcon,
} from "@heroicons/react/24/outline";
import { StarIcon as StarSolid } from "@heroicons/react/24/solid";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "favorites", label: "Favorites" },
  { key: "archived", label: "Archived" },
];

const History = () => {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState("");

  const fetchHistory = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/ai/history", { params: { search, sort, filter, limit: 50 } });
      setItems(data.items);
      setTotal(data.total);
      setSelected((prev) => data.items.find((i) => i._id === prev?._id) || data.items[0] || null);
    } catch {
      toast.error("Unable to load history");
    } finally {
      setLoading(false);
    }
  }, [search, sort, filter]);

  useEffect(() => {
    const t = setTimeout(fetchHistory, 250); // debounce search
    return () => clearTimeout(t);
  }, [fetchHistory]);

  const deleteItem = async (id) => {
    try {
      await api.delete(`/ai/history/${id}`);
      toast.success("Deleted");
      const updated = items.filter((i) => i._id !== id);
      setItems(updated);
      if (selected?._id === id) setSelected(updated[0] || null);
    } catch {
      toast.error("Delete failed");
    }
  };

  const toggleFavorite = async (item) => {
    try {
      const { data } = await api.patch(`/ai/history/${item._id}/favorite`);
      setItems((prev) => prev.map((i) => (i._id === item._id ? data : i)));
      if (selected?._id === item._id) setSelected(data);
    } catch {
      toast.error("Couldn't update favorite");
    }
  };

  const toggleArchive = async (item) => {
    try {
      await api.patch(`/ai/history/${item._id}/archive`);
      toast.success(item.archived ? "Restored" : "Archived");
      fetchHistory();
    } catch {
      toast.error("Couldn't update");
    }
  };

  const duplicate = async (item) => {
    try {
      await api.post(`/ai/history/${item._id}/duplicate`);
      toast.success("Campaign duplicated");
      fetchHistory();
    } catch {
      toast.error("Duplicate failed");
    }
  };

  const copyText = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    toast.success("Copied!");
    setTimeout(() => setCopied(""), 1500);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* LEFT — list */}
      <div className="lg:col-span-4">
        <div className="surface">
          <div className="p-5" style={{ borderBottom: "1px solid var(--line)" }}>
            <h2 className="font-display text-lg font-semibold">History</h2>
            <p className="text-xs" style={{ color: "var(--ink-faint)" }}>{total} campaigns</p>

            <div className="relative mt-4">
              <MagnifyingGlassIcon className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2" style={{ color: "var(--ink-faint)" }} />
              <input
                type="text"
                placeholder="Search subject or prompt…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border py-2.5 pl-10 pr-3 text-sm outline-none"
                style={{ background: "var(--paper)", borderColor: "var(--line)", color: "var(--ink)" }}
              />
            </div>

            <div className="mt-3 flex items-center justify-between gap-2">
              <div className="flex gap-1.5">
                {FILTERS.map((f) => (
                  <button
                    key={f.key}
                    onClick={() => setFilter(f.key)}
                    className="rounded-full px-3 py-1 text-xs font-medium"
                    style={{
                      background: filter === f.key ? "var(--airmail)" : "transparent",
                      color: filter === f.key ? "var(--airmail-ink)" : "var(--ink-soft)",
                      border: filter === f.key ? "none" : "1px solid var(--line)",
                    }}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="rounded-full border px-2 py-1 text-xs"
                style={{ borderColor: "var(--line)", color: "var(--ink-soft)", background: "transparent" }}
              >
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
              </select>
            </div>
          </div>

          <div className="max-h-[600px] overflow-y-auto">
            {loading ? (
              <div className="space-y-3 p-5">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="h-20 animate-pulse rounded-xl" style={{ background: "var(--paper)" }} />
                ))}
              </div>
            ) : items.length === 0 ? (
              <div className="p-10 text-center">
                <DocumentTextIcon className="mx-auto h-10 w-10" style={{ color: "var(--line)" }} />
                <p className="mt-3 text-sm" style={{ color: "var(--ink-faint)" }}>No campaigns found</p>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item._id}
                  onClick={() => setSelected(item)}
                  className="cursor-pointer p-4 transition"
                  style={{
                    borderBottom: "1px solid var(--line)",
                    background: selected?._id === item._id ? "var(--paper)" : "transparent",
                  }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="line-clamp-1 text-sm font-semibold">{item.subject}</h3>
                    <button onClick={(e) => { e.stopPropagation(); toggleFavorite(item); }} aria-label="Toggle favorite">
                      {item.favorite ? (
                        <StarSolid className="h-4 w-4 shrink-0" style={{ color: "var(--stamp)" }} />
                      ) : (
                        <StarOutline className="h-4 w-4 shrink-0" style={{ color: "var(--ink-faint)" }} />
                      )}
                    </button>
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-xs" style={{ color: "var(--ink-faint)" }}>{item.prompt}</p>
                  <div className="mt-2.5 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-[11px]" style={{ color: "var(--ink-faint)" }}>
                      <CalendarDaysIcon className="h-3.5 w-3.5" />
                      {new Date(item.createdAt).toLocaleDateString()}
                    </div>
                    <div className="flex gap-1">
                      <button onClick={(e) => { e.stopPropagation(); duplicate(item); }} className="rounded-lg p-1.5 hover:opacity-70" style={{ color: "var(--ink-faint)" }} aria-label="Duplicate">
                        <DocumentDuplicateIcon className="h-3.5 w-3.5" />
                      </button>
                      <button onClick={(e) => { e.stopPropagation(); toggleArchive(item); }} className="rounded-lg p-1.5 hover:opacity-70" style={{ color: "var(--ink-faint)" }} aria-label="Archive">
                        <ArchiveBoxIcon className="h-3.5 w-3.5" />
                      </button>
                      <button onClick={(e) => { e.stopPropagation(); deleteItem(item._id); }} className="rounded-lg p-1.5 hover:opacity-70" style={{ color: "var(--stamp)" }} aria-label="Delete">
                        <TrashIcon className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* RIGHT — detail */}
      <div className="lg:col-span-8">
        {selected ? (
          <div className="surface">
            <div className="p-6" style={{ borderBottom: "1px solid var(--line)" }}>
              <h2 className="font-display text-lg font-semibold">Campaign details</h2>
              <p className="mt-1 text-xs" style={{ color: "var(--ink-faint)" }}>
                Created {new Date(selected.createdAt).toLocaleString()}
                {selected.tone && ` · ${selected.tone} tone`}
              </p>
            </div>
            <div className="space-y-4 p-6">
              {[
                ["Subject line", selected.subject, "subject"],
                ["Cold email", selected.emailBody, "email"],
                ["LinkedIn DM", selected.linkedInDM, "linkedin"],
                ["Follow-up email", selected.followUpEmail, "followup"],
              ].map(([label, content, type]) => (
                <div key={type} className="rounded-xl p-5" style={{ background: "var(--paper)" }}>
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-sm font-semibold">{label}</h3>
                    <button onClick={() => copyText(content, type)} className="rounded-lg p-1.5" style={{ color: "var(--ink-faint)" }}>
                      <ClipboardDocumentIcon className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="whitespace-pre-wrap text-sm leading-relaxed" style={{ color: "var(--ink-soft)" }}>{content}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="surface flex h-full min-h-[500px] items-center justify-center" style={{ borderStyle: "dashed" }}>
            <div className="text-center">
              <DocumentTextIcon className="mx-auto h-12 w-12" style={{ color: "var(--line)" }} />
              <h2 className="font-display mt-4 text-lg font-semibold">Select a campaign</h2>
              <p className="mt-2 text-sm" style={{ color: "var(--ink-faint)" }}>Choose one from the left to view it here.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default History;

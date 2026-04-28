import { useState } from "react";
import { useListApplications, useUpdateApplicationStatus } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { getListApplicationsQueryKey } from "@workspace/api-client-react";

const PATHWAY_LABELS: Record<string, string> = {
  "calm-focus": "Calm Focus",
  "high-gear": "High Gear",
  "sleep-easy": "Sleep Easy",
};

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-yellow-500/10 text-yellow-400 border border-yellow-500/30",
  approved: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30",
  rejected: "bg-red-500/10 text-red-400 border border-red-500/30",
};

function ScorePip({ label, value }: { label: string; value: number }) {
  const pct = (value / 10) * 100;
  const color = value >= 7 ? "#10b981" : value >= 4 ? "#C9A96E" : "#ef4444";
  return (
    <div className="flex flex-col items-center gap-1 min-w-[40px]">
      <span className="text-white/40 text-[9px] uppercase tracking-wider">{label}</span>
      <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2" style={{ borderColor: color, color }}>
        {value}
      </div>
      <div className="w-8 h-1 bg-white/10 rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}

function ApplicationRow({ app, onStatusChange }: {
  app: ReturnType<typeof useListApplications>["data"] extends Array<infer T> ? T : never;
  onStatusChange: (id: number, status: "approved" | "rejected" | "pending") => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <tr
        className="border-b border-white/5 hover:bg-white/[0.02] cursor-pointer transition-colors"
        onClick={() => setExpanded((v) => !v)}
      >
        <td className="px-4 py-3 whitespace-nowrap">
          <div className="font-medium text-white">{app.firstName} {app.lastName}</div>
          <div className="text-white/40 text-xs">{app.email}</div>
        </td>
        <td className="px-4 py-3 text-white/60 text-sm hidden md:table-cell">{app.country}</td>
        <td className="px-4 py-3 hidden lg:table-cell">
          <div className="flex flex-wrap gap-1">
            {app.pathwayInterest.map((p) => (
              <span key={p} className="bg-primary/10 text-primary border border-primary/20 text-[10px] px-2 py-0.5 rounded-sm uppercase tracking-wide">
                {PATHWAY_LABELS[p] ?? p}
              </span>
            ))}
          </div>
        </td>
        <td className="px-4 py-3 hidden xl:table-cell">
          <div className="flex gap-2">
            <ScorePip label="Str" value={app.stressScore} />
            <ScorePip label="Foc" value={app.focusScore} />
            <ScorePip label="Mem" value={app.memoryScore} />
            <ScorePip label="Fat" value={app.mentalFatigueScore} />
            <ScorePip label="Slp" value={app.sleepScore} />
          </div>
        </td>
        <td className="px-4 py-3 text-white/40 text-xs hidden md:table-cell whitespace-nowrap">
          {new Date(app.submittedAt).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" })}
        </td>
        <td className="px-4 py-3">
          <span className={`text-xs px-2 py-1 rounded-sm ${STATUS_COLORS[app.status]}`}>
            {app.status}
          </span>
        </td>
        <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
          <div className="flex gap-2">
            {app.status !== "approved" && (
              <button
                onClick={() => onStatusChange(app.id, "approved")}
                className="text-[11px] px-3 py-1 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-sm transition-colors uppercase tracking-wide"
              >
                Approve
              </button>
            )}
            {app.status !== "rejected" && (
              <button
                onClick={() => onStatusChange(app.id, "rejected")}
                className="text-[11px] px-3 py-1 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 rounded-sm transition-colors uppercase tracking-wide"
              >
                Reject
              </button>
            )}
            {app.status !== "pending" && (
              <button
                onClick={() => onStatusChange(app.id, "pending")}
                className="text-[11px] px-3 py-1 bg-white/5 hover:bg-white/10 text-white/50 border border-white/10 rounded-sm transition-colors uppercase tracking-wide"
              >
                Pending
              </button>
            )}
          </div>
        </td>
      </tr>
      {expanded && (
        <tr className="bg-white/[0.02] border-b border-white/5">
          <td colSpan={7} className="px-6 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-sm">
              <div>
                <p className="text-white/30 uppercase text-[10px] tracking-widest mb-1">Role / Context</p>
                <p className="text-white/80">{app.roleDescription}</p>
              </div>
              <div>
                <p className="text-white/30 uppercase text-[10px] tracking-widest mb-1">Wants Help With</p>
                <ul className="text-white/80 list-disc list-inside space-y-0.5">
                  {app.wantHelpWith.map((g, i) => <li key={i}>{g}</li>)}
                </ul>
              </div>
              <div>
                <p className="text-white/30 uppercase text-[10px] tracking-widest mb-1">Pathway Fit Reason</p>
                <p className="text-white/80">{app.pathwayFitReason}</p>
              </div>
              <div>
                <p className="text-white/30 uppercase text-[10px] tracking-widest mb-1">Desired Change (Week 3)</p>
                <p className="text-white/80">{app.desiredChange}</p>
              </div>
              <div>
                <p className="text-white/30 uppercase text-[10px] tracking-widest mb-1">Motivation Type</p>
                <p className="text-white/80">{app.motivationType}</p>
              </div>
              <div>
                <p className="text-white/30 uppercase text-[10px] tracking-widest mb-1">Monthly Spend</p>
                <p className="text-white/80">{app.monthlySpend}</p>
              </div>
              <div>
                <p className="text-white/30 uppercase text-[10px] tracking-widest mb-1">Continuation Likelihood</p>
                <p className="text-white/80">{app.continuationLikelihood}</p>
              </div>
              <div>
                <p className="text-white/30 uppercase text-[10px] tracking-widest mb-1">Health Notes</p>
                <p className="text-white/80">
                  Meds: {app.takesPrescriptionMeds ? `Yes${app.prescriptionMedsList ? ` — ${app.prescriptionMedsList}` : ""}` : "No"}<br />
                  Conditions: {app.hasHealthConditions ? `Yes${app.healthConditionsDetails ? ` — ${app.healthConditionsDetails}` : ""}` : "No"}<br />
                  Pregnant/BF: {app.isPregnantOrBreastfeeding ? "Yes" : "No"}
                </p>
              </div>
              <div>
                <p className="text-white/30 uppercase text-[10px] tracking-widest mb-1">Commitment</p>
                <p className="text-white/80">
                  Can do check-ins: {app.canDoCheckIns ? "Yes" : "No"}<br />
                  Mobile: {app.mobile}
                </p>
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}

export default function AdminPage() {
  const { data: applications = [], isLoading, isError } = useListApplications();
  const queryClient = useQueryClient();
  const updateStatus = useUpdateApplicationStatus({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListApplicationsQueryKey() });
      },
    },
  });

  const [pathwayFilter, setPathwayFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [search, setSearch] = useState("");

  const allPathways = Array.from(
    new Set(applications.flatMap((a) => a.pathwayInterest))
  );

  const filtered = applications.filter((a) => {
    const matchesPathway = pathwayFilter === "all" || a.pathwayInterest.includes(pathwayFilter);
    const matchesStatus = statusFilter === "all" || a.status === statusFilter;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      `${a.firstName} ${a.lastName} ${a.email}`.toLowerCase().includes(q);
    return matchesPathway && matchesStatus && matchesSearch;
  });

  const counts = {
    total: applications.length,
    pending: applications.filter((a) => a.status === "pending").length,
    approved: applications.filter((a) => a.status === "approved").length,
    rejected: applications.filter((a) => a.status === "rejected").length,
  };

  function handleStatusChange(id: number, status: "approved" | "rejected" | "pending") {
    updateStatus.mutate({ id, data: { status } });
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      <header className="border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <a href="/" className="text-white/40 hover:text-white/60 text-sm transition-colors">← Landing Page</a>
          <span className="text-white/20">|</span>
          <span className="font-serif text-lg text-primary">Golden Synergy</span>
          <span className="text-white/30 text-sm">Admin</span>
        </div>
        <div className="text-white/30 text-sm">{counts.total} applications</div>
      </header>

      <div className="px-6 py-6 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total", value: counts.total, color: "text-white" },
            { label: "Pending", value: counts.pending, color: "text-yellow-400" },
            { label: "Approved", value: counts.approved, color: "text-emerald-400" },
            { label: "Rejected", value: counts.rejected, color: "text-red-400" },
          ].map(({ label, value, color }) => (
            <div key={label} className="bg-white/[0.03] border border-white/10 rounded-sm p-4">
              <p className="text-white/40 text-xs uppercase tracking-widest mb-1">{label}</p>
              <p className={`text-3xl font-bold ${color}`}>{value}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 mb-6">
          <input
            type="text"
            placeholder="Search name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-white/5 border border-white/10 text-white text-sm px-3 py-2 rounded-sm focus:outline-none focus:border-primary/50 placeholder-white/30 min-w-[220px]"
          />

          <select
            value={pathwayFilter}
            onChange={(e) => setPathwayFilter(e.target.value)}
            className="bg-white/5 border border-white/10 text-white text-sm px-3 py-2 rounded-sm focus:outline-none focus:border-primary/50"
          >
            <option value="all">All Pathways</option>
            {allPathways.map((p) => (
              <option key={p} value={p}>{PATHWAY_LABELS[p] ?? p}</option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-white/5 border border-white/10 text-white text-sm px-3 py-2 rounded-sm focus:outline-none focus:border-primary/50"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        {isLoading && (
          <div className="text-center py-20 text-white/30">Loading applications...</div>
        )}
        {isError && (
          <div className="text-center py-20 text-red-400">Failed to load applications.</div>
        )}
        {!isLoading && !isError && filtered.length === 0 && (
          <div className="text-center py-20 text-white/30">No applications match your filters.</div>
        )}
        {!isLoading && !isError && filtered.length > 0 && (
          <div className="overflow-x-auto rounded-sm border border-white/10">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.02]">
                  <th className="text-left px-4 py-3 text-white/40 uppercase text-[10px] tracking-widest font-normal">Applicant</th>
                  <th className="text-left px-4 py-3 text-white/40 uppercase text-[10px] tracking-widest font-normal hidden md:table-cell">Country</th>
                  <th className="text-left px-4 py-3 text-white/40 uppercase text-[10px] tracking-widest font-normal hidden lg:table-cell">Pathways</th>
                  <th className="text-left px-4 py-3 text-white/40 uppercase text-[10px] tracking-widest font-normal hidden xl:table-cell">Scores</th>
                  <th className="text-left px-4 py-3 text-white/40 uppercase text-[10px] tracking-widest font-normal hidden md:table-cell">Date</th>
                  <th className="text-left px-4 py-3 text-white/40 uppercase text-[10px] tracking-widest font-normal">Status</th>
                  <th className="text-left px-4 py-3 text-white/40 uppercase text-[10px] tracking-widest font-normal">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((app) => (
                  <ApplicationRow key={app.id} app={app} onStatusChange={handleStatusChange} />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import { useState, useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  LineChart,
  Line,
} from "recharts";
import {
  Server,
  Monitor,
  Activity,
  Filter,
  ChevronDown,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  Cpu,
  HardDrive,
  MemoryStick,
  TrendingUp,
} from "lucide-react";

interface Host {
  id: string;
  name: string;
  os: string;
  osVersion: string;
  monitoringMode: string;
  status: string;
  cpuUsage: number;
  memoryUsage: number;
  diskUsage: number;
  hostGroup: string;
  cloudProvider: string;
}

const hostsData: Host[] = [
  { id: "HOST-001", name: "prod-web-01", os: "Linux", osVersion: "Ubuntu 22.04", monitoringMode: "Full-Stack", status: "Healthy", cpuUsage: 45, memoryUsage: 62, diskUsage: 55, hostGroup: "Web Servers", cloudProvider: "AWS" },
  { id: "HOST-002", name: "prod-web-02", os: "Linux", osVersion: "Ubuntu 22.04", monitoringMode: "Full-Stack", status: "Healthy", cpuUsage: 38, memoryUsage: 58, diskUsage: 48, hostGroup: "Web Servers", cloudProvider: "AWS" },
  { id: "HOST-003", name: "prod-db-01", os: "Linux", osVersion: "RHEL 9.2", monitoringMode: "Full-Stack", status: "Warning", cpuUsage: 78, memoryUsage: 85, diskUsage: 72, hostGroup: "Database", cloudProvider: "AWS" },
  { id: "HOST-004", name: "prod-db-02", os: "Linux", osVersion: "RHEL 9.2", monitoringMode: "Full-Stack", status: "Healthy", cpuUsage: 52, memoryUsage: 71, diskUsage: 65, hostGroup: "Database", cloudProvider: "AWS" },
  { id: "HOST-005", name: "prod-app-01", os: "Windows", osVersion: "Server 2022", monitoringMode: "Full-Stack", status: "Healthy", cpuUsage: 35, memoryUsage: 48, diskUsage: 42, hostGroup: "App Servers", cloudProvider: "Azure" },
  { id: "HOST-006", name: "prod-app-02", os: "Windows", osVersion: "Server 2022", monitoringMode: "Full-Stack", status: "Critical", cpuUsage: 95, memoryUsage: 92, diskUsage: 88, hostGroup: "App Servers", cloudProvider: "Azure" },
  { id: "HOST-007", name: "prod-app-03", os: "Windows", osVersion: "Server 2019", monitoringMode: "Infrastructure", status: "Healthy", cpuUsage: 28, memoryUsage: 45, diskUsage: 38, hostGroup: "App Servers", cloudProvider: "Azure" },
  { id: "HOST-008", name: "prod-k8s-node-01", os: "Linux", osVersion: "Ubuntu 20.04", monitoringMode: "Full-Stack", status: "Healthy", cpuUsage: 62, memoryUsage: 68, diskUsage: 45, hostGroup: "Kubernetes", cloudProvider: "GCP" },
  { id: "HOST-009", name: "prod-k8s-node-02", os: "Linux", osVersion: "Ubuntu 20.04", monitoringMode: "Full-Stack", status: "Healthy", cpuUsage: 55, memoryUsage: 63, diskUsage: 42, hostGroup: "Kubernetes", cloudProvider: "GCP" },
  { id: "HOST-010", name: "prod-k8s-node-03", os: "Linux", osVersion: "Ubuntu 20.04", monitoringMode: "Cloud Infrastructure", status: "Warning", cpuUsage: 72, memoryUsage: 79, diskUsage: 68, hostGroup: "Kubernetes", cloudProvider: "GCP" },
  { id: "HOST-011", name: "staging-web-01", os: "Linux", osVersion: "Amazon Linux 2", monitoringMode: "Infrastructure", status: "Healthy", cpuUsage: 22, memoryUsage: 35, diskUsage: 28, hostGroup: "Staging", cloudProvider: "AWS" },
  { id: "HOST-012", name: "staging-db-01", os: "Linux", osVersion: "Amazon Linux 2", monitoringMode: "Infrastructure", status: "Healthy", cpuUsage: 30, memoryUsage: 42, diskUsage: 35, hostGroup: "Staging", cloudProvider: "AWS" },
  { id: "HOST-013", name: "dev-server-01", os: "Windows", osVersion: "Server 2022", monitoringMode: "Cloud Infrastructure", status: "Healthy", cpuUsage: 15, memoryUsage: 28, diskUsage: 22, hostGroup: "Development", cloudProvider: "Azure" },
  { id: "HOST-014", name: "prod-cache-01", os: "Linux", osVersion: "RHEL 8.8", monitoringMode: "Full-Stack", status: "Healthy", cpuUsage: 42, memoryUsage: 55, diskUsage: 32, hostGroup: "Cache", cloudProvider: "AWS" },
  { id: "HOST-015", name: "prod-cache-02", os: "Linux", osVersion: "RHEL 8.8", monitoringMode: "Full-Stack", status: "Healthy", cpuUsage: 38, memoryUsage: 52, diskUsage: 30, hostGroup: "Cache", cloudProvider: "AWS" },
  { id: "HOST-016", name: "prod-lb-01", os: "Linux", osVersion: "Ubuntu 22.04", monitoringMode: "Infrastructure", status: "Healthy", cpuUsage: 18, memoryUsage: 32, diskUsage: 20, hostGroup: "Load Balancers", cloudProvider: "AWS" },
  { id: "HOST-017", name: "prod-lb-02", os: "Linux", osVersion: "Ubuntu 22.04", monitoringMode: "Infrastructure", status: "Healthy", cpuUsage: 20, memoryUsage: 30, diskUsage: 18, hostGroup: "Load Balancers", cloudProvider: "AWS" },
  { id: "HOST-018", name: "prod-monitor-01", os: "Linux", osVersion: "CentOS 8", monitoringMode: "Full-Stack", status: "Healthy", cpuUsage: 48, memoryUsage: 60, diskUsage: 55, hostGroup: "Monitoring", cloudProvider: "AWS" },
  { id: "HOST-019", name: "prod-ci-01", os: "Linux", osVersion: "Ubuntu 22.04", monitoringMode: "Cloud Infrastructure", status: "Healthy", cpuUsage: 65, memoryUsage: 70, diskUsage: 62, hostGroup: "CI/CD", cloudProvider: "GCP" },
  { id: "HOST-020", name: "prod-api-gw-01", os: "Linux", osVersion: "Amazon Linux 2", monitoringMode: "Full-Stack", status: "Warning", cpuUsage: 75, memoryUsage: 80, diskUsage: 58, hostGroup: "API Gateway", cloudProvider: "AWS" },
  { id: "HOST-021", name: "prod-msg-01", os: "Linux", osVersion: "RHEL 9.2", monitoringMode: "Full-Stack", status: "Healthy", cpuUsage: 55, memoryUsage: 65, diskUsage: 48, hostGroup: "Messaging", cloudProvider: "AWS" },
  { id: "HOST-022", name: "prod-search-01", os: "Linux", osVersion: "Ubuntu 20.04", monitoringMode: "Infrastructure", status: "Healthy", cpuUsage: 60, memoryUsage: 72, diskUsage: 55, hostGroup: "Search", cloudProvider: "AWS" },
  { id: "HOST-023", name: "prod-ml-01", os: "Linux", osVersion: "Ubuntu 22.04", monitoringMode: "Cloud Infrastructure", status: "Healthy", cpuUsage: 82, memoryUsage: 78, diskUsage: 45, hostGroup: "ML Services", cloudProvider: "GCP" },
  { id: "HOST-024", name: "prod-storage-01", os: "Windows", osVersion: "Server 2019", monitoringMode: "Infrastructure", status: "Healthy", cpuUsage: 25, memoryUsage: 40, diskUsage: 75, hostGroup: "Storage", cloudProvider: "Azure" },
  { id: "HOST-025", name: "prod-backup-01", os: "Linux", osVersion: "CentOS 8", monitoringMode: "Cloud Infrastructure", status: "Healthy", cpuUsage: 12, memoryUsage: 25, diskUsage: 82, hostGroup: "Backup", cloudProvider: "AWS" },
];

const trendData = [
  { month: "Sep", hosts: 18, healthy: 15, warning: 2, critical: 1 },
  { month: "Oct", hosts: 20, healthy: 17, warning: 2, critical: 1 },
  { month: "Nov", hosts: 21, healthy: 18, warning: 2, critical: 1 },
  { month: "Dec", hosts: 22, healthy: 19, warning: 2, critical: 1 },
  { month: "Jan", hosts: 24, healthy: 20, warning: 3, critical: 1 },
  { month: "Feb", hosts: 25, healthy: 21, warning: 3, critical: 1 },
];

const DYNATRACE_COLORS = {
  green: "#2ab06f",
  yellow: "#f5d30f",
  red: "#dc3545",
  blue: "#1496ff",
  purple: "#7c38bc",
  teal: "#00b4d8",
  orange: "#fd7e14",
  darkBg: "#1b1b3a",
  cardBg: "#232346",
  sidebarBg: "#14142b",
  textPrimary: "#ffffff",
  textSecondary: "#b0b0cc",
  border: "#2e2e5a",
};

const PIE_COLORS = ["#1496ff", "#2ab06f", "#7c38bc", "#fd7e14", "#00b4d8", "#f5d30f"];

export default function Home() {
  const [monitoringModeFilter, setMonitoringModeFilter] = useState("All");
  const [osFilter, setOsFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [hostGroupFilter, setHostGroupFilter] = useState("All");
  const [cloudProviderFilter, setCloudProviderFilter] = useState("All");
  const [showFilters, setShowFilters] = useState(true);

  const monitoringModes = ["All", ...Array.from(new Set(hostsData.map((h) => h.monitoringMode)))];
  const osOptions = ["All", ...Array.from(new Set(hostsData.map((h) => h.os)))];
  const statusOptions = ["All", ...Array.from(new Set(hostsData.map((h) => h.status)))];
  const hostGroupOptions = ["All", ...Array.from(new Set(hostsData.map((h) => h.hostGroup)))];
  const cloudProviderOptions = ["All", ...Array.from(new Set(hostsData.map((h) => h.cloudProvider)))];

  const filteredHosts = useMemo(() => {
    return hostsData.filter((host) => {
      if (monitoringModeFilter !== "All" && host.monitoringMode !== monitoringModeFilter) return false;
      if (osFilter !== "All" && host.os !== osFilter) return false;
      if (statusFilter !== "All" && host.status !== statusFilter) return false;
      if (hostGroupFilter !== "All" && host.hostGroup !== hostGroupFilter) return false;
      if (cloudProviderFilter !== "All" && host.cloudProvider !== cloudProviderFilter) return false;
      return true;
    });
  }, [monitoringModeFilter, osFilter, statusFilter, hostGroupFilter, cloudProviderFilter]);

  const healthyCount = filteredHosts.filter((h) => h.status === "Healthy").length;
  const warningCount = filteredHosts.filter((h) => h.status === "Warning").length;
  const criticalCount = filteredHosts.filter((h) => h.status === "Critical").length;

  const osDist = useMemo(() => {
    const counts: Record<string, number> = {};
    filteredHosts.forEach((h) => {
      counts[h.os] = (counts[h.os] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [filteredHosts]);

  const modeDist = useMemo(() => {
    const counts: Record<string, number> = {};
    filteredHosts.forEach((h) => {
      counts[h.monitoringMode] = (counts[h.monitoringMode] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [filteredHosts]);

  const hostGroupDist = useMemo(() => {
    const counts: Record<string, number> = {};
    filteredHosts.forEach((h) => {
      counts[h.hostGroup] = (counts[h.hostGroup] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [filteredHosts]);

  const avgCpu = filteredHosts.length > 0 ? Math.round(filteredHosts.reduce((a, b) => a + b.cpuUsage, 0) / filteredHosts.length) : 0;
  const avgMemory = filteredHosts.length > 0 ? Math.round(filteredHosts.reduce((a, b) => a + b.memoryUsage, 0) / filteredHosts.length) : 0;
  const avgDisk = filteredHosts.length > 0 ? Math.round(filteredHosts.reduce((a, b) => a + b.diskUsage, 0) / filteredHosts.length) : 0;

  const clearFilters = () => {
    setMonitoringModeFilter("All");
    setOsFilter("All");
    setStatusFilter("All");
    setHostGroupFilter("All");
    setCloudProviderFilter("All");
  };

  const activeFilterCount = [monitoringModeFilter, osFilter, statusFilter, hostGroupFilter, cloudProviderFilter].filter((f) => f !== "All").length;

  return (
    <div className="min-h-screen" style={{ background: DYNATRACE_COLORS.darkBg, color: DYNATRACE_COLORS.textPrimary }}>
      <header className="flex items-center justify-between px-6 py-4" style={{ background: DYNATRACE_COLORS.sidebarBg, borderBottom: `1px solid ${DYNATRACE_COLORS.border}` }}>
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg" style={{ background: `linear-gradient(135deg, ${DYNATRACE_COLORS.blue}, ${DYNATRACE_COLORS.purple})` }}>
            <Monitor size={22} color="#fff" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">Dynatrace Executive Dashboard</h1>
            <p className="text-xs" style={{ color: DYNATRACE_COLORS.textSecondary }}>Host Monitoring Overview</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm" style={{ color: DYNATRACE_COLORS.textSecondary }}>
            <Clock size={14} />
            <span>Last updated: {new Date().toLocaleString()}</span>
          </div>
          <div className="px-3 py-1 rounded-full text-xs font-semibold" style={{ background: DYNATRACE_COLORS.green, color: "#fff" }}>
            LIVE
          </div>
        </div>
      </header>

      <div className="p-6">
        <div className="mb-6 rounded-xl p-4" style={{ background: DYNATRACE_COLORS.cardBg, border: `1px solid ${DYNATRACE_COLORS.border}` }}>
          <div className="flex items-center justify-between mb-3">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 text-sm font-semibold cursor-pointer"
              style={{ color: DYNATRACE_COLORS.blue }}
            >
              <Filter size={16} />
              Filters {activeFilterCount > 0 && <span className="px-2 py-0.5 rounded-full text-xs" style={{ background: DYNATRACE_COLORS.blue, color: "#fff" }}>{activeFilterCount}</span>}
              <ChevronDown size={14} className={`transition-transform ${showFilters ? "rotate-180" : ""}`} />
            </button>
            {activeFilterCount > 0 && (
              <button onClick={clearFilters} className="text-xs cursor-pointer px-3 py-1 rounded-lg" style={{ color: DYNATRACE_COLORS.red, border: `1px solid ${DYNATRACE_COLORS.red}` }}>
                Clear All
              </button>
            )}
          </div>

          {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
              <FilterDropdown label="Monitoring Mode" value={monitoringModeFilter} options={monitoringModes} onChange={setMonitoringModeFilter} />
              <FilterDropdown label="Operating System" value={osFilter} options={osOptions} onChange={setOsFilter} />
              <FilterDropdown label="Health Status" value={statusFilter} options={statusOptions} onChange={setStatusFilter} />
              <FilterDropdown label="Host Group" value={hostGroupFilter} options={hostGroupOptions} onChange={setHostGroupFilter} />
              <FilterDropdown label="Cloud Provider" value={cloudProviderFilter} options={cloudProviderOptions} onChange={setCloudProviderFilter} />
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-6">
          <MetricCard icon={<Server size={20} />} label="Total Hosts" value={filteredHosts.length} color={DYNATRACE_COLORS.blue} />
          <MetricCard icon={<CheckCircle size={20} />} label="Healthy" value={healthyCount} color={DYNATRACE_COLORS.green} />
          <MetricCard icon={<AlertTriangle size={20} />} label="Warning" value={warningCount} color={DYNATRACE_COLORS.yellow} />
          <MetricCard icon={<XCircle size={20} />} label="Critical" value={criticalCount} color={DYNATRACE_COLORS.red} />
          <MetricCard icon={<Cpu size={20} />} label="Avg CPU" value={`${avgCpu}%`} color={avgCpu > 70 ? DYNATRACE_COLORS.yellow : DYNATRACE_COLORS.teal} />
          <MetricCard icon={<MemoryStick size={20} />} label="Avg Memory" value={`${avgMemory}%`} color={avgMemory > 70 ? DYNATRACE_COLORS.yellow : DYNATRACE_COLORS.purple} />
          <MetricCard icon={<HardDrive size={20} />} label="Avg Disk" value={`${avgDisk}%`} color={avgDisk > 70 ? DYNATRACE_COLORS.yellow : DYNATRACE_COLORS.orange} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <ChartCard title="Hosts by Operating System">
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={osDist} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={4} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                  {osDist.map((_, idx) => (
                    <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: DYNATRACE_COLORS.cardBg, border: `1px solid ${DYNATRACE_COLORS.border}`, borderRadius: 8, color: "#fff" }} />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Hosts by Monitoring Mode">
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={modeDist} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={4} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                  {modeDist.map((_, idx) => (
                    <Cell key={idx} fill={PIE_COLORS[(idx + 2) % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: DYNATRACE_COLORS.cardBg, border: `1px solid ${DYNATRACE_COLORS.border}`, borderRadius: 8, color: "#fff" }} />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Hosts by Host Group">
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={hostGroupDist} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={DYNATRACE_COLORS.border} />
                <XAxis type="number" tick={{ fill: DYNATRACE_COLORS.textSecondary, fontSize: 12 }} />
                <YAxis dataKey="name" type="category" tick={{ fill: DYNATRACE_COLORS.textSecondary, fontSize: 11 }} width={90} />
                <Tooltip contentStyle={{ background: DYNATRACE_COLORS.cardBg, border: `1px solid ${DYNATRACE_COLORS.border}`, borderRadius: 8, color: "#fff" }} />
                <Bar dataKey="value" fill={DYNATRACE_COLORS.blue} radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <ChartCard title="Host Count Trend (6 Months)">
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke={DYNATRACE_COLORS.border} />
                <XAxis dataKey="month" tick={{ fill: DYNATRACE_COLORS.textSecondary, fontSize: 12 }} />
                <YAxis tick={{ fill: DYNATRACE_COLORS.textSecondary, fontSize: 12 }} />
                <Tooltip contentStyle={{ background: DYNATRACE_COLORS.cardBg, border: `1px solid ${DYNATRACE_COLORS.border}`, borderRadius: 8, color: "#fff" }} />
                <Legend />
                <Line type="monotone" dataKey="hosts" stroke={DYNATRACE_COLORS.blue} strokeWidth={2} dot={{ fill: DYNATRACE_COLORS.blue }} name="Total Hosts" />
                <Line type="monotone" dataKey="healthy" stroke={DYNATRACE_COLORS.green} strokeWidth={2} dot={{ fill: DYNATRACE_COLORS.green }} name="Healthy" />
                <Line type="monotone" dataKey="warning" stroke={DYNATRACE_COLORS.yellow} strokeWidth={2} dot={{ fill: DYNATRACE_COLORS.yellow }} name="Warning" />
                <Line type="monotone" dataKey="critical" stroke={DYNATRACE_COLORS.red} strokeWidth={2} dot={{ fill: DYNATRACE_COLORS.red }} name="Critical" />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Resource Utilization by Host">
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={filteredHosts.slice(0, 10)} margin={{ bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={DYNATRACE_COLORS.border} />
                <XAxis dataKey="name" tick={{ fill: DYNATRACE_COLORS.textSecondary, fontSize: 10 }} angle={-35} textAnchor="end" height={60} />
                <YAxis tick={{ fill: DYNATRACE_COLORS.textSecondary, fontSize: 12 }} domain={[0, 100]} />
                <Tooltip contentStyle={{ background: DYNATRACE_COLORS.cardBg, border: `1px solid ${DYNATRACE_COLORS.border}`, borderRadius: 8, color: "#fff" }} />
                <Legend />
                <Bar dataKey="cpuUsage" fill={DYNATRACE_COLORS.teal} name="CPU %" radius={[2, 2, 0, 0]} />
                <Bar dataKey="memoryUsage" fill={DYNATRACE_COLORS.purple} name="Memory %" radius={[2, 2, 0, 0]} />
                <Bar dataKey="diskUsage" fill={DYNATRACE_COLORS.orange} name="Disk %" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        <div className="rounded-xl overflow-hidden" style={{ background: DYNATRACE_COLORS.cardBg, border: `1px solid ${DYNATRACE_COLORS.border}` }}>
          <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: `1px solid ${DYNATRACE_COLORS.border}` }}>
            <div className="flex items-center gap-2">
              <Activity size={18} style={{ color: DYNATRACE_COLORS.blue }} />
              <h3 className="text-sm font-semibold">Host Inventory</h3>
            </div>
            <span className="text-xs" style={{ color: DYNATRACE_COLORS.textSecondary }}>
              Showing {filteredHosts.length} of {hostsData.length} hosts
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: DYNATRACE_COLORS.sidebarBg }}>
                  <th className="px-4 py-3 text-left font-semibold text-xs uppercase tracking-wider" style={{ color: DYNATRACE_COLORS.textSecondary }}>Host ID</th>
                  <th className="px-4 py-3 text-left font-semibold text-xs uppercase tracking-wider" style={{ color: DYNATRACE_COLORS.textSecondary }}>Name</th>
                  <th className="px-4 py-3 text-left font-semibold text-xs uppercase tracking-wider" style={{ color: DYNATRACE_COLORS.textSecondary }}>OS</th>
                  <th className="px-4 py-3 text-left font-semibold text-xs uppercase tracking-wider" style={{ color: DYNATRACE_COLORS.textSecondary }}>OS Version</th>
                  <th className="px-4 py-3 text-left font-semibold text-xs uppercase tracking-wider" style={{ color: DYNATRACE_COLORS.textSecondary }}>Monitoring Mode</th>
                  <th className="px-4 py-3 text-left font-semibold text-xs uppercase tracking-wider" style={{ color: DYNATRACE_COLORS.textSecondary }}>Status</th>
                  <th className="px-4 py-3 text-left font-semibold text-xs uppercase tracking-wider" style={{ color: DYNATRACE_COLORS.textSecondary }}>CPU</th>
                  <th className="px-4 py-3 text-left font-semibold text-xs uppercase tracking-wider" style={{ color: DYNATRACE_COLORS.textSecondary }}>Memory</th>
                  <th className="px-4 py-3 text-left font-semibold text-xs uppercase tracking-wider" style={{ color: DYNATRACE_COLORS.textSecondary }}>Disk</th>
                  <th className="px-4 py-3 text-left font-semibold text-xs uppercase tracking-wider" style={{ color: DYNATRACE_COLORS.textSecondary }}>Host Group</th>
                  <th className="px-4 py-3 text-left font-semibold text-xs uppercase tracking-wider" style={{ color: DYNATRACE_COLORS.textSecondary }}>Cloud</th>
                </tr>
              </thead>
              <tbody>
                {filteredHosts.map((host, idx) => (
                  <tr key={host.id} className="transition-colors" style={{ borderBottom: `1px solid ${DYNATRACE_COLORS.border}`, background: idx % 2 === 0 ? "transparent" : "rgba(255,255,255,0.02)" }} onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(20,150,255,0.08)")} onMouseLeave={(e) => (e.currentTarget.style.background = idx % 2 === 0 ? "transparent" : "rgba(255,255,255,0.02)")}>
                    <td className="px-4 py-3 font-mono text-xs" style={{ color: DYNATRACE_COLORS.blue }}>{host.id}</td>
                    <td className="px-4 py-3 font-medium">{host.name}</td>
                    <td className="px-4 py-3">{host.os}</td>
                    <td className="px-4 py-3 text-xs" style={{ color: DYNATRACE_COLORS.textSecondary }}>{host.osVersion}</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 rounded text-xs font-medium" style={{ background: host.monitoringMode === "Full-Stack" ? "rgba(20,150,255,0.15)" : host.monitoringMode === "Infrastructure" ? "rgba(42,176,111,0.15)" : "rgba(124,56,188,0.15)", color: host.monitoringMode === "Full-Stack" ? DYNATRACE_COLORS.blue : host.monitoringMode === "Infrastructure" ? DYNATRACE_COLORS.green : DYNATRACE_COLORS.purple }}>
                        {host.monitoringMode}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={host.status} />
                    </td>
                    <td className="px-4 py-3">
                      <UsageBar value={host.cpuUsage} />
                    </td>
                    <td className="px-4 py-3">
                      <UsageBar value={host.memoryUsage} />
                    </td>
                    <td className="px-4 py-3">
                      <UsageBar value={host.diskUsage} />
                    </td>
                    <td className="px-4 py-3 text-xs" style={{ color: DYNATRACE_COLORS.textSecondary }}>{host.hostGroup}</td>
                    <td className="px-4 py-3 text-xs font-medium">{host.cloudProvider}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <footer className="mt-8 text-center text-xs py-4" style={{ color: DYNATRACE_COLORS.textSecondary }}>
          <div className="flex items-center justify-center gap-2">
            <TrendingUp size={14} />
            <span>Dynatrace Executive Dashboard Prototype — Data is simulated for demonstration purposes</span>
          </div>
        </footer>
      </div>
    </div>
  );
}

function FilterDropdown({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="block text-xs font-medium mb-1" style={{ color: DYNATRACE_COLORS.textSecondary }}>{label}</label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none rounded-lg px-3 py-2 text-sm cursor-pointer focus:outline-none focus:ring-2"
          style={{ background: DYNATRACE_COLORS.sidebarBg, color: DYNATRACE_COLORS.textPrimary, border: `1px solid ${DYNATRACE_COLORS.border}` }}
        >
          {options.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
        <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: DYNATRACE_COLORS.textSecondary }} />
      </div>
    </div>
  );
}

function MetricCard({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: number | string; color: string }) {
  return (
    <div className="rounded-xl p-4 flex flex-col gap-2 transition-all hover:scale-105" style={{ background: DYNATRACE_COLORS.cardBg, border: `1px solid ${DYNATRACE_COLORS.border}` }}>
      <div className="flex items-center gap-2">
        <div className="p-1.5 rounded-lg" style={{ background: `${color}20`, color }}>
          {icon}
        </div>
        <span className="text-xs font-medium" style={{ color: DYNATRACE_COLORS.textSecondary }}>{label}</span>
      </div>
      <span className="text-2xl font-bold" style={{ color }}>{value}</span>
    </div>
  );
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl p-5" style={{ background: DYNATRACE_COLORS.cardBg, border: `1px solid ${DYNATRACE_COLORS.border}` }}>
      <h3 className="text-sm font-semibold mb-4">{title}</h3>
      {children}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const config: Record<string, { bg: string; color: string; icon: React.ReactNode }> = {
    Healthy: { bg: "rgba(42,176,111,0.15)", color: DYNATRACE_COLORS.green, icon: <CheckCircle size={12} /> },
    Warning: { bg: "rgba(245,211,15,0.15)", color: DYNATRACE_COLORS.yellow, icon: <AlertTriangle size={12} /> },
    Critical: { bg: "rgba(220,53,69,0.15)", color: DYNATRACE_COLORS.red, icon: <XCircle size={12} /> },
  };
  const c = config[status] || config.Healthy;
  return (
    <span className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium" style={{ background: c.bg, color: c.color }}>
      {c.icon} {status}
    </span>
  );
}

function UsageBar({ value }: { value: number }) {
  const color = value > 80 ? DYNATRACE_COLORS.red : value > 60 ? DYNATRACE_COLORS.yellow : DYNATRACE_COLORS.green;
  return (
    <div className="flex items-center gap-2">
      <div className="w-16 h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.1)" }}>
        <div className="h-full rounded-full transition-all" style={{ width: `${value}%`, background: color }} />
      </div>
      <span className="text-xs font-mono" style={{ color }}>{value}%</span>
    </div>
  );
}

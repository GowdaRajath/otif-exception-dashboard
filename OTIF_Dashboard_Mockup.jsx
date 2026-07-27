import React, { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Package, Truck, AlertTriangle, CheckCircle2, Clock, Filter, ChevronDown } from 'lucide-react';

const CATEGORY_STYLES = {
  'Late Dispatch': 'bg-orange-100 text-orange-800 border-orange-200',
  'Carrier Delay': 'bg-amber-100 text-amber-800 border-amber-200',
  'Short Shipment': 'bg-red-100 text-red-800 border-red-200',
  'Wrong SKU': 'bg-red-100 text-red-800 border-red-200',
  'Damaged in Transit': 'bg-rose-100 text-rose-800 border-rose-200',
  'Vendor Stockout': 'bg-purple-100 text-purple-800 border-purple-200',
};

const STATUS_STYLES = {
  'New': 'bg-slate-100 text-slate-700',
  'In Review': 'bg-blue-100 text-blue-700',
  'Assigned': 'bg-indigo-100 text-indigo-700',
  'Resolved': 'bg-emerald-100 text-emerald-700',
  'Closed': 'bg-gray-100 text-gray-500',
};

const TEAM_BY_CATEGORY = {
  'Late Dispatch': 'Warehouse Ops',
  'Short Shipment': 'Warehouse Ops',
  'Wrong SKU': 'Warehouse Ops',
  'Carrier Delay': 'Logistics / 3PL',
  'Damaged in Transit': 'Logistics / 3PL',
  'Vendor Stockout': 'Procurement',
};

const EXCEPTIONS = [
  { id: 'ORD-40231', customer: 'Reliance Retail', category: 'Late Dispatch', flagged: '2h ago', status: 'New' },
  { id: 'ORD-40219', customer: 'BigBasket', category: 'Short Shipment', flagged: '4h ago', status: 'In Review' },
  { id: 'ORD-40204', customer: 'Nykaa', category: 'Vendor Stockout', flagged: '6h ago', status: 'Assigned' },
  { id: 'ORD-40197', customer: 'Zepto', category: 'Wrong SKU', flagged: '9h ago', status: 'New' },
  { id: 'ORD-40188', customer: 'DMart', category: 'Carrier Delay', flagged: '11h ago', status: 'In Review' },
  { id: 'ORD-40176', customer: 'Flipkart', category: 'Damaged in Transit', flagged: '14h ago', status: 'Assigned' },
  { id: 'ORD-40165', customer: 'Reliance Retail', category: 'Late Dispatch', flagged: '18h ago', status: 'Resolved' },
  { id: 'ORD-40152', customer: 'Blinkit', category: 'Short Shipment', flagged: '22h ago', status: 'Resolved' },
];

const ROLLUP_DATA = [
  { category: 'Late Dispatch', count: 14 },
  { category: 'Carrier Delay', count: 9 },
  { category: 'Short Shipment', count: 11 },
  { category: 'Wrong SKU', count: 6 },
  { category: 'Damaged', count: 5 },
  { category: 'Vendor Stockout', count: 8 },
];

const VENDOR_DATA = [
  { vendor: 'Vendor A - Packaging Co', exceptions: 3 },
  { vendor: 'Vendor B - ColdChain Ltd', exceptions: 5 },
  { vendor: 'Vendor C - RapidFreight', exceptions: 12, flagged: true },
  { vendor: 'Vendor D - MetroSupply', exceptions: 4 },
];

function Pill({ label, styleMap }) {
  return (
    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium border ${styleMap[label] || 'bg-gray-100 text-gray-700 border-gray-200'}`}>
      {label}
    </span>
  );
}

function AnalystQueue() {
  const [categoryFilter, setCategoryFilter] = useState('All');
  const categories = ['All', ...Object.keys(CATEGORY_STYLES)];

  const filtered = useMemo(() => {
    if (categoryFilter === 'All') return EXCEPTIONS;
    return EXCEPTIONS.filter(e => e.category === categoryFilter);
  }, [categoryFilter]);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">Exception queue</h2>
          <p className="text-sm text-slate-500">Last 24 hours &middot; {filtered.length} exceptions</p>
        </div>
        <div className="flex items-center gap-2">
          <Filter size={16} className="text-slate-400" />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="text-sm border border-slate-200 rounded-md px-2 py-1.5 text-slate-700 bg-white"
          >
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div className="border border-slate-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-left">
              <th className="px-4 py-2.5 font-medium">Order ID</th>
              <th className="px-4 py-2.5 font-medium">Customer</th>
              <th className="px-4 py-2.5 font-medium">Root cause</th>
              <th className="px-4 py-2.5 font-medium">Flagged</th>
              <th className="px-4 py-2.5 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((e, i) => (
              <tr key={e.id} className={i !== filtered.length - 1 ? 'border-b border-slate-100' : ''}>
                <td className="px-4 py-3 font-mono text-xs text-slate-700">{e.id}</td>
                <td className="px-4 py-3 text-slate-700">{e.customer}</td>
                <td className="px-4 py-3"><Pill label={e.category} styleMap={CATEGORY_STYLES} /></td>
                <td className="px-4 py-3 text-slate-500 flex items-center gap-1.5"><Clock size={13} />{e.flagged}</td>
                <td className="px-4 py-3"><Pill label={e.status} styleMap={STATUS_STYLES} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ManagerRollup() {
  const totalExceptions = ROLLUP_DATA.reduce((s, d) => s + d.count, 0);
  const resolvedPct = 62;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-slate-800">Weekly rollup</h2>
        <p className="text-sm text-slate-500">Trends across categories and vendors</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
          <p className="text-xs text-slate-500 mb-1">Total exceptions</p>
          <p className="text-2xl font-semibold text-slate-800">{totalExceptions}</p>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
          <p className="text-xs text-slate-500 mb-1">Resolved this week</p>
          <p className="text-2xl font-semibold text-emerald-700">{resolvedPct}%</p>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
          <p className="text-xs text-slate-500 mb-1">Avg. time to resolve</p>
          <p className="text-2xl font-semibold text-slate-800">1.8d</p>
        </div>
      </div>

      <div>
        <p className="text-sm font-medium text-slate-700 mb-2">Exceptions by category</p>
        <div className="border border-slate-200 rounded-lg p-4" style={{ height: 220 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={ROLLUP_DATA} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="category" tick={{ fontSize: 11, fill: '#64748b' }} angle={-15} textAnchor="end" height={50} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} allowDecimals={false} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }} />
              <Bar dataKey="count" fill="#0f6e56" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div>
        <p className="text-sm font-medium text-slate-700 mb-2">Exceptions by vendor</p>
        <div className="border border-slate-200 rounded-lg divide-y divide-slate-100">
          {VENDOR_DATA.sort((a, b) => b.exceptions - a.exceptions).map(v => (
            <div key={v.vendor} className="flex items-center justify-between px-4 py-2.5">
              <span className="text-sm text-slate-700 flex items-center gap-2">
                {v.vendor}
                {v.flagged && <AlertTriangle size={14} className="text-amber-600" />}
              </span>
              <span className={`text-sm font-medium ${v.flagged ? 'text-amber-700' : 'text-slate-500'}`}>{v.exceptions}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CoordinatorQueue() {
  const myQueue = EXCEPTIONS.filter(e => TEAM_BY_CATEGORY[e.category] === 'Warehouse Ops' && e.status !== 'Closed');

  return (
    <div>
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-slate-800">My queue &middot; Warehouse Ops</h2>
        <p className="text-sm text-slate-500">{myQueue.length} exceptions assigned to your team</p>
      </div>

      <div className="space-y-3">
        {myQueue.map(e => (
          <div key={e.id} className="border border-slate-200 rounded-lg p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center">
                <Package size={16} className="text-slate-500" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-800">{e.id} &middot; {e.customer}</p>
                <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                  <Pill label={e.category} styleMap={CATEGORY_STYLES} />
                  <span className="ml-1">Flagged {e.flagged}</span>
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Pill label={e.status} styleMap={STATUS_STYLES} />
              <button className="text-xs border border-slate-200 rounded-md px-3 py-1.5 text-slate-600 hover:bg-slate-50">
                Update
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function OTIFDashboard() {
  const [tab, setTab] = useState('analyst');

  const tabs = [
    { key: 'analyst', label: 'Analyst queue', icon: AlertTriangle },
    { key: 'manager', label: 'Manager rollup', icon: Truck },
    { key: 'coordinator', label: 'My queue', icon: CheckCircle2 },
  ];

  return (
    <div className="max-w-4xl mx-auto bg-white min-h-screen font-sans">
      <div className="border-b border-slate-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-md bg-slate-800 flex items-center justify-center">
            <Package size={16} className="text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800 leading-tight">OTIF exception dashboard</p>
            <p className="text-xs text-slate-400 leading-tight">Supply chain operations</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-xs font-medium text-slate-600">RG</div>
        </div>
      </div>

      <div className="px-6 pt-3 flex gap-1 border-b border-slate-200">
        {tabs.map(t => {
          const Icon = t.icon;
          const active = tab === t.key;
          return (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-t-md border-b-2 transition-colors ${
                active ? 'border-slate-800 text-slate-800' : 'border-transparent text-slate-400 hover:text-slate-600'
              }`}
            >
              <Icon size={14} />
              {t.label}
            </button>
          );
        })}
      </div>

      <div className="p-6">
        {tab === 'analyst' && <AnalystQueue />}
        {tab === 'manager' && <ManagerRollup />}
        {tab === 'coordinator' && <CoordinatorQueue />}
      </div>
    </div>
  );
}

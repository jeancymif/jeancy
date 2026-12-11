import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
} from 'recharts';

const dailyData = [
  { name: 'Lun', visitors: 120 },
  { name: 'Mar', visitors: 150 },
  { name: 'Mer', visitors: 180 },
  { name: 'Jeu', visitors: 130 },
  { name: 'Ven', visitors: 200 },
  { name: 'Sam', visitors: 250 },
  { name: 'Dim', visitors: 220 },
];

const monthlyData = [
  { name: 'Jan', visitors: 3000 },
  { name: 'Fév', visitors: 3500 },
  { name: 'Mar', visitors: 4000 },
  { name: 'Avr', visitors: 3800 },
  { name: 'Mai', visitors: 4500 },
];

const yearlyData = [
  { name: '2023', visitors: 40000 },
  { name: '2024', visitors: 55000 },
  { name: '2025', visitors: 70000 },
];

const tooltipStyle = {
  backgroundColor: '#141418',
  border: '1px solid rgba(255,255,255,0.12)',
  borderRadius: '12px',
  color: '#F4F4F2',
  fontSize: '12px',
};

export default function Statistics() {
  return (
    <div className="max-w-[1440px] mx-auto space-y-10">
      <div className="border-b border-white/10 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-mono text-[#F97316] block mb-2">Analytics</span>
          <h1 className="font-futuristic text-3xl md:text-4xl uppercase text-[#F4F4F2]">
            Statistiques des Visiteurs
          </h1>
        </div>
        <div className="flex items-center gap-6 text-xs font-mono tabular-nums text-[#F4F4F2]/70">
          <span>Semaine : 1 250</span>
          <span>Année : 70 000</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-[#141418] border border-white/10 p-6 rounded-2xl">
          <h2 className="text-base font-display font-bold text-[#F4F4F2] mb-1">Visiteurs par Jour</h2>
          <p className="text-xs font-mono text-[#F4F4F2]/50 mb-6">7 derniers jours</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                <XAxis dataKey="name" stroke="#888" fontSize={12} />
                <YAxis stroke="#888" fontSize={12} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="visitors" fill="#F97316" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#141418] border border-white/10 p-6 rounded-2xl">
          <h2 className="text-base font-display font-bold text-[#F4F4F2] mb-1">Visiteurs par Mois</h2>
          <p className="text-xs font-mono text-[#F4F4F2]/50 mb-6">Progression mensuelle</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                <XAxis dataKey="name" stroke="#888" fontSize={12} />
                <YAxis stroke="#888" fontSize={12} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="visitors" stroke="#F4F4F2" fill="#F4F4F2" fillOpacity={0.14} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#141418] border border-white/10 p-6 rounded-2xl">
          <h2 className="text-base font-display font-bold text-[#F4F4F2] mb-1">Visiteurs par Année</h2>
          <p className="text-xs font-mono text-[#F4F4F2]/50 mb-6">Tendance annuelle</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={yearlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                <XAxis dataKey="name" stroke="#888" fontSize={12} />
                <YAxis stroke="#888" fontSize={12} />
                <Tooltip contentStyle={tooltipStyle} />
                <Line type="monotone" dataKey="visitors" stroke="#F97316" strokeWidth={2} dot={{ fill: '#F97316' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

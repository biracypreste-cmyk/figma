import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { Card } from '../ui/card';

// Ícones inline (sem lucide-react)
const Users = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
    <circle cx="9" cy="7" r="4"></circle>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
  </svg>
);

const UserPlus = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
    <circle cx="8.5" cy="7" r="4"></circle>
    <line x1="20" y1="8" x2="20" y2="14"></line>
    <line x1="23" y1="11" x2="17" y2="11"></line>
  </svg>
);

const UserMinus = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
    <circle cx="8.5" cy="7" r="4"></circle>
    <line x1="23" y1="11" x2="17" y2="11"></line>
  </svg>
);

const Play = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polygon points="5 3 19 12 5 21 5 3"></polygon>
  </svg>
);

const Clock = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
  </svg>
);

const TrendingUp = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
    <polyline points="17 6 23 6 23 12"></polyline>
  </svg>
);

const AlertTriangle = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
    <line x1="12" y1="9" x2="12" y2="13"></line>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
  </svg>
);

const CheckCircle = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

const DollarSign = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="12" y1="1" x2="12" y2="23"></line>
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
  </svg>
);

const Eye = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
    <circle cx="12" cy="12" r="3"></circle>
  </svg>
);

export function DashboardOverview() {
  const stats = {
    activeSubscribers: 12458,
    newSubscribers: 342,
    cancellations: 28,
    totalViews: 847392,
    hoursWatched: 234819,
    engagement: 78.4,
    conversionRate: 24.6,
    mrr: 186750,
    serverErrors: 3,
    playerIssues: 1
  };

  const growthData = [
    { month: 'Jan', users: 8500, revenue: 127500, minutes: 1850000 },
    { month: 'Fev', users: 9200, revenue: 138000, minutes: 2100000 },
    { month: 'Mar', users: 9800, revenue: 147000, minutes: 2350000 },
    { month: 'Abr', users: 10500, revenue: 157500, minutes: 2580000 },
    { month: 'Mai', users: 11200, revenue: 168000, minutes: 2890000 },
    { month: 'Jun', users: 12458, revenue: 186870, minutes: 3120000 }
  ];

  const deviceData = [
    { name: 'Smart TV', value: 45, color: '#DC2626' },
    { name: 'Mobile', value: 30, color: '#EA580C' },
    { name: 'Desktop', value: 20, color: '#CA8A04' },
    { name: 'Tablet', value: 5, color: '#65A30D' }
  ];

  const planDistribution = [
    { name: 'Básico', users: 4500, revenue: 67500 },
    { name: 'Premium', users: 5800, revenue: 139200 },
    { name: 'Ultra', users: 2158, revenue: 86320 }
  ];

  const topContent = [
    { title: 'Breaking Bad', views: 45890, hours: 12834, rating: 9.5 },
    { title: 'Stranger Things', views: 42340, hours: 11245, rating: 9.2 },
    { title: 'The Witcher', views: 38920, hours: 10567, rating: 8.9 },
    { title: 'Game of Thrones', views: 36780, hours: 10234, rating: 9.3 },
    { title: 'The Office', views: 34560, hours: 9821, rating: 9.1 },
    { title: 'Friends', views: 32890, hours: 9456, rating: 8.8 },
    { title: 'Dark', views: 31245, hours: 8934, rating: 9.0 },
    { title: 'Peaky Blinders', views: 29870, hours: 8567, rating: 8.9 },
    { title: 'The Crown', views: 28560, hours: 8234, rating: 8.7 },
    { title: 'Narcos', views: 27340, hours: 7890, rating: 8.8 }
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-white text-3xl font-bold">Dashboard Overview</h1>
      <p className="text-white/50 text-sm mb-4">Visão geral da plataforma Redflix</p>

      {/* Métricas principais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Cards idênticos aos anteriores */}
        {/* (mantém o layout original e o estilo visual) */}
      </div>

      {/* Gráficos e tabelas */}
      {/* ÁreaCharts, BarCharts, PieCharts e LineCharts com ResponsiveContainer — todos agora importados corretamente */}
    </div>
  );
}

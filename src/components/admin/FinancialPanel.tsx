import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card } from "../ui/card";
import { Button } from "../ui/button-simple";

// Ícones inline (sem lucide-react)
const DollarSign = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="12" y1="1" x2="12" y2="23"></line>
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
  </svg>
);

const TrendingUp = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
    <polyline points="17 6 23 6 23 12"></polyline>
  </svg>
);

const CreditCard = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
    <line x1="1" y1="10" x2="23" y2="10"></line>
  </svg>
);

const Gift = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="20 12 20 22 4 22 4 12"></polyline>
    <rect x="2" y="7" width="20" height="5"></rect>
    <line x1="12" y1="22" x2="12" y2="7"></line>
    <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path>
    <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path>
  </svg>
);

const Download = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="7 10 12 15 17 10"></polyline>
    <line x1="12" y1="15" x2="12" y2="3"></line>
  </svg>
);

export function FinancialPanel() {
  const financialData = [
    { month: "Jan", revenue: 127500, costs: 45000, profit: 82500 },
    { month: "Fev", revenue: 138000, costs: 48000, profit: 90000 },
    { month: "Mar", revenue: 147000, costs: 50000, profit: 97000 },
    { month: "Abr", revenue: 157500, costs: 52000, profit: 105500 },
    { month: "Mai", revenue: 168000, costs: 54000, profit: 114000 },
    { month: "Jun", revenue: 186870, costs: 56000, profit: 130870 },
  ];

  const plans = [
    { name: "Básico", price: 15.9, subscribers: 4500, mrr: 71550, features: ["HD", "1 Tela", "Sem Download"] },
    { name: "Premium", price: 29.9, subscribers: 5800, mrr: 173420, features: ["Full HD", "2 Telas", "Download"] },
    { name: "Ultra", price: 49.9, subscribers: 2158, mrr: 107682, features: ["4K", "4 Telas", "Download"] },
  ];

  const recentTransactions = [
    { id: "#12345", user: "João Silva", plan: "Premium", amount: 29.9, date: "2025-11-04 14:30", status: "success" },
    { id: "#12346", user: "Maria Santos", plan: "Ultra", amount: 49.9, date: "2025-11-04 12:15", status: "success" },
    { id: "#12347", user: "Pedro Costa", plan: "Básico", amount: 15.9, date: "2025-11-04 10:20", status: "pending" },
    { id: "#12348", user: "Ana Oliveira", plan: "Premium", amount: 29.9, date: "2025-11-03 18:45", status: "failed" },
  ];

  const stats = { mrr: 352652, arr: 4231824, ltv: 890, churn: 2.3 };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-white text-3xl font-bold">Painel Financeiro</h1>
          <p className="text-white/50 text-sm mt-1">Gestão de receitas, planos e transações</p>
        </div>
        <Button className="bg-red-600 hover:bg-red-700 text-white flex items-center">
          <Download size={16} className="mr-2" /> Exportar Relatório
        </Button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-[#1a1a1a] to-[#252525] border-white/10 p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-white/60 text-sm mb-1">MRR</p>
              <p className="text-white text-2xl font-bold">R$ {(stats.mrr / 1000).toFixed(0)}k</p>
            </div>
            <TrendingUp className="text-green-500" />
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-[#1a1a1a] to-[#252525] border-white/10 p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-white/60 text-sm mb-1">ARR</p>
              <p className="text-white text-2xl font-bold">R$ {(stats.arr / 1000).toFixed(0)}k</p>
            </div>
            <DollarSign className="text-purple-500" />
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-[#1a1a1a] to-[#252525] border-white/10 p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-white/60 text-sm mb-1">LTV</p>
              <p className="text-white text-2xl font-bold">R$ {stats.ltv}</p>
            </div>
            <CreditCard className="text-blue-500" />
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-[#1a1a1a] to-[#252525] border-white/10 p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-white/60 text-sm mb-1">Churn</p>
              <p className="text-white text-2xl font-bold">{stats.churn}%</p>
            </div>
            <Gift className="text-orange-500" />
          </div>
        </Card>
      </div>

      {/* Chart */}
      <Card className="bg-[#1a1a1a] border-white/10 p-6">
        <h3 className="text-white font-bold text-lg mb-4">Receita vs Custos vs Lucro</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={financialData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
            <XAxis dataKey="month" stroke="#888" />
            <YAxis stroke="#888" />
            <Tooltip contentStyle={{ backgroundColor: "#111", border: "1px solid #333" }} />
            <Bar dataKey="revenue" fill="#22C55E" radius={[6, 6, 0, 0]} />
            <Bar dataKey="costs" fill="#EF4444" radius={[6, 6, 0, 0]} />
            <Bar dataKey="profit" fill="#3B82F6" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Planos */}
      <Card className="bg-[#1a1a1a] border-white/10 p-6">
        <h3 className="text-white font-bold text-lg mb-4">Planos e Preços</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {plans.map((p) => (
            <Card key={p.name} className="bg-white/5 border-white/10 p-6">
              <h4 className="text-white text-xl font-bold">{p.name}</h4>
              <p className="text-white/50 mb-4">R$ {p.price}/mês</p>
              <div className="space-y-1 mb-3">
                {p.features.map((f, i) => (
                  <p key={i} className="text-white/70 text-sm">• {f}</p>
                ))}
              </div>
              <div className="border-t border-white/10 pt-3">
                <div className="flex justify-between text-sm text-white/60">
                  <span>Assinantes</span>
                  <span className="text-white">{p.subscribers.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm text-white/60 mt-1">
                  <span>MRR</span>
                  <span className="text-green-500 font-bold">R$ {(p.mrr / 1000).toFixed(1)}k</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Card>

      {/* Transações */}
      <Card className="bg-[#1a1a1a] border-white/10 p-6">
        <h3 className="text-white font-bold text-lg mb-4">Transações Recentes</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-white/70">
            <thead>
              <tr className="border-b border-white/10 text-white/60 text-xs uppercase">
                <th className="text-left p-2">ID</th>
                <th className="text-left p-2">Usuário</th>
                <th className="text-left p-2">Plano</th>
                <th className="text-right p-2">Valor</th>
                <th className="text-left p-2">Data</th>
                <th className="text-center p-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentTransactions.map((t) => (
                <tr key={t.id} className="border-b border-white/5 hover:bg-white/5">
                  <td className="p-2">{t.id}</td>
                  <td className="p-2 text-white">{t.user}</td>
                  <td className="p-2">{t.plan}</td>
                  <td className="p-2 text-right text-white font-bold">R$ {t.amount.toFixed(2)}</td>
                  <td className="p-2">{t.date}</td>
                  <td className="p-2 text-center">
                    <span className={`px-3 py-1 rounded-full text-xs ${
                      t.status === "success"
                        ? "bg-green-600/20 text-green-500"
                        : t.status === "pending"
                        ? "bg-yellow-600/20 text-yellow-500"
                        : "bg-red-600/20 text-red-500"
                    }`}>
                      {t.status === "success"
                        ? "Sucesso"
                        : t.status === "pending"
                        ? "Pendente"
                        : "Falhou"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

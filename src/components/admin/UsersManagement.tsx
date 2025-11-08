import { useState } from 'react';
import { Card } from '../ui/card';
import { Input } from '../ui/input';
import { Button } from '../ui/button-simple';
import { Badge } from '../ui/badge-simple';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select-simple';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu-simple';

// ======================== ÍCONES INLINE ========================
const Icon = {
  Users: (props: any) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  Search: (props: any) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  ),
  Filter: (props: any) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
    </svg>
  ),
  Download: (props: any) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  ),
  Bell: (props: any) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  ),
  Mail: (props: any) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  ),
  Ban: (props: any) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <circle cx="12" cy="12" r="10" />
      <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
    </svg>
  ),
  CheckCircle: (props: any) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  ),
  Clock: (props: any) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  Dollar: (props: any) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  ),
  More: (props: any) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <circle cx="12" cy="12" r="1" />
      <circle cx="12" cy="5" r="1" />
      <circle cx="12" cy="19" r="1" />
    </svg>
  ),
  Monitor: (props: any) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  ),
};

// ======================== TIPOS ========================
type UserStatus = 'active' | 'trial' | 'suspended' | 'cancelled';

interface User {
  id: string;
  name: string;
  email: string;
  status: UserStatus;
  plan: string;
  mrr: number;
  joinDate: string;
  lastLogin: string;
  devices: number;
  totalSpent: number;
}

// ======================== COMPONENTE PRINCIPAL ========================
export function UsersManagement() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const users: User[] = [
    { id: '1', name: 'João Silva', email: 'joao@email.com', status: 'active', plan: 'Premium', mrr: 29.9, joinDate: '2024-01-15', lastLogin: '2024-11-03', devices: 3, totalSpent: 179.4 },
    { id: '2', name: 'Maria Santos', email: 'maria@email.com', status: 'trial', plan: 'Ultra', mrr: 0, joinDate: '2024-10-01', lastLogin: '2024-11-05', devices: 2, totalSpent: 0 },
    { id: '3', name: 'Carlos Oliveira', email: 'carlos@email.com', status: 'suspended', plan: 'Básico', mrr: 0, joinDate: '2023-09-11', lastLogin: '2024-09-12', devices: 1, totalSpent: 239.7 },
  ];

  const stats = { total: 12458, active: 10234, trial: 1892, suspended: 332 };

  const getStatusBadge = (status: UserStatus) => {
    const map: Record<UserStatus, string> = {
      active: 'bg-green-600/20 text-green-500 border-green-600/30',
      trial: 'bg-blue-600/20 text-blue-500 border-blue-600/30',
      suspended: 'bg-red-600/20 text-red-500 border-red-600/30',
      cancelled: 'bg-gray-600/20 text-gray-500 border-gray-600/30',
    };
    return <Badge className={`${map[status]} border capitalize`}>{status}</Badge>;
  };

  const filtered = users.filter(u => (statusFilter === 'all' || u.status === statusFilter) && (u.name.toLowerCase().includes(searchQuery.toLowerCase()) || u.email.toLowerCase().includes(searchQuery.toLowerCase())));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-white text-[32px] font-bold">Gerenciamento de Usuários</h1>
          <p className="text-white/50 text-[14px]">{stats.total.toLocaleString()} usuários cadastrados</p>
        </div>
        <div className="flex gap-3">
          <Button className="bg-white/10 text-white border-white/20"><Icon.Mail size={16} className="mr-2" />E-mail</Button>
          <Button className="bg-white/10 text-white border-white/20"><Icon.Bell size={16} className="mr-2" />Push</Button>
          <Button className="bg-red-600 text-white"><Icon.Download size={16} className="mr-2" />Exportar</Button>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-[#1a1a1a] p-6 border-white/10 flex items-center gap-3">
          <Icon.Users size={22} className="text-purple-600" />
          <div><p className="text-white/60 text-sm">Total</p><p className="text-white text-lg">{stats.total}</p></div>
        </Card>
        <Card className="bg-[#1a1a1a] p-6 border-white/10 flex items-center gap-3">
          <Icon.CheckCircle size={22} className="text-green-600" />
          <div><p className="text-white/60 text-sm">Ativos</p><p className="text-white text-lg">{stats.active}</p></div>
        </Card>
        <Card className="bg-[#1a1a1a] p-6 border-white/10 flex items-center gap-3">
          <Icon.Clock size={22} className="text-blue-600" />
          <div><p className="text-white/60 text-sm">Trial</p><p className="text-white text-lg">{stats.trial}</p></div>
        </Card>
        <Card className="bg-[#1a1a1a] p-6 border-white/10 flex items-center gap-3">
          <Icon.Ban size={22} className="text-red-600" />
          <div><p className="text-white/60 text-sm">Suspensos</p><p className="text-white text-lg">{stats.suspended}</p></div>
        </Card>
      </div>

      {/* Filtros */}
      <Card className="bg-[#1a1a1a] border-white/10 p-4 flex gap-4 items-center">
        <div className="flex-1 relative">
          <Icon.Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={18} />
          <Input className="pl-10 bg-white/5 border-white/10 text-white" placeholder="Buscar..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[200px] bg-white/5 border-white/10 text-white">
            <Icon.Filter size={16} className="mr-2" />
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="active">Ativos</SelectItem>
            <SelectItem value="trial">Trial</SelectItem>
            <SelectItem value="suspended">Suspensos</SelectItem>
            <SelectItem value="cancelled">Cancelados</SelectItem>
          </SelectContent>
        </Select>
      </Card>

      {/* Tabela */}
      <Card className="bg-[#1a1a1a] border-white/10 overflow-x-auto">
        <table className="w-full text-white">
          <thead>
            <tr className="border-b border-white/10">
              <th className="py-3 px-4 text-left text-white/60 text-[12px]">Usuário</th>
              <th className="py-3 px-4 text-left text-white/60 text-[12px]">Status</th>
              <th className="py-3 px-4 text-left text-white/60 text-[12px]">Plano</th>
              <th className="py-3 px-4 text-right text-white/60 text-[12px]">MRR</th>
              <th className="py-3 px-4 text-left text-white/60 text-[12px]">Último Login</th>
              <th className="py-3 px-4 text-center text-white/60 text-[12px]">Dispositivos</th>
              <th className="py-3 px-4 text-right text-white/60 text-[12px]">Total</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((u) => (
              <tr key={u.id} className="border-b border-white/5 hover:bg-white/5 transition">
                <td className="px-4 py-3"><p className="text-[14px]">{u.name}</p><p className="text-[12px] text-white/50">{u.email}</p></td>
                <td className="px-4 py-3">{getStatusBadge(u.status)}</td>
                <td className="px-4 py-3">{u.plan}</td>
                <td className="px-4 py-3 text-right">R$ {u.mrr.toFixed(2)}</td>
                <td className="px-4 py-3 text-white/70">{u.lastLogin}</td>
                <td className="px-4 py-3 text-center flex justify-center items-center gap-1"><Icon.Monitor size={14} className="text-white/50" />{u.devices}</td>
                <td className="px-4 py-3 text-right flex justify-end gap-1 items-center text-green-500"><Icon.Dollar size={14} />{u.totalSpent.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Paginação */}
      <div className="flex items-center justify-between text-white/60 text-sm">
        <p>Mostrando {filtered.length} de {stats.total}</p>
        <div className="flex gap-2">
          <Button className="bg-white/10 border-white/10 text-white hover:bg-white/20">Anterior</Button>
          <Button className="bg-white/10 border-white/10 text-white hover:bg-white/20">Próximo</Button>
        </div>
      </div>
    </div>
  );
}

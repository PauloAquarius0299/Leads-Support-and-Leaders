"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Search, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockTickets } from "@/mocks";
import type { TicketStatus, TicketPriority } from "@/types";

export default function SupportTickets() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<TicketStatus | "All">("All");
  const [priorityFilter, setPriorityFilter] = useState<TicketPriority | "All">("All");

  const filteredTickets = mockTickets.filter(ticket => {
    const matchesSearch = ticket.title.toLowerCase().includes(search.toLowerCase()) ||
      ticket.number.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "All" || ticket.status === statusFilter;
    const matchesPriority = priorityFilter === "All" || ticket.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-card-foreground">Chamados</h1>
          <p className="text-muted-foreground">Gerenciar seus chamados</p>
        </div>
        <Button asChild>
          <Link href="/support/tickets/new">
            <Plus className="w-4 h-4 mr-2" />
            Novo Chamado
          </Link>
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Pesquisar chamados..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="h-10 px-3 rounded-md border border-border bg-card text-card-foreground"
            >
              <option value="All">Todos os Status</option>
              <option value="Chamado criado">Chamado criado</option>
              <option value="Visualizado pelo DEV">Visualizado pelo DEV</option>
              <option value="Em atendimento">Em atendimento</option>
              <option value="Aguardando usuário">Aguardando usuário</option>
              <option value="Em desenvolvimento">Em desenvolvimento</option>
              <option value="Em testes">Em testes</option>
              <option value="Finalizado">Finalizado</option>
              <option value="Cancelado">Cancelado</option>
            </select>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value as any)}
              className="h-10 px-3 rounded-md border border-border bg-card text-card-foreground"
            >
              <option value="All">Todas as Prioridades</option>
              <option value="Baixa">Baixa</option>
              <option value="Normal">Normal</option>
              <option value="Alta">Alta</option>
              <option value="Urgente">Urgente</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Tickets Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-secondary">
                <tr>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Número</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Título</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Categoria</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Prioridade</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Criado em</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredTickets.map(ticket => (
                  <tr key={ticket.id} className="hover:bg-secondary">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-card-foreground">{ticket.number}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">{ticket.title}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">{ticket.category}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        ticket.status === "Finalizado" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" :
                        ticket.status === "Cancelado" ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400" :
                        ticket.status === "Em atendimento" ? "bg-primary/10 text-primary" :
                        "bg-secondary text-muted-foreground"
                      }`}>
                        {ticket.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        ticket.priority === "Urgente" ? "bg-red-500/10 text-red-500" :
                        ticket.priority === "Alta" ? "bg-orange-500/10 text-orange-500" :
                        ticket.priority === "Normal" ? "bg-primary/10 text-primary" :
                        "bg-green-500/10 text-green-500"
                      }`}>
                        {ticket.priority}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                      {new Date(ticket.createdAt).toLocaleDateString("pt-BR")}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Button asChild variant="ghost" size="sm">
                        <Link href={`/support/tickets/${ticket.id}`}>
                          <Eye className="w-4 h-4 mr-2" />
                          Visualizar
                        </Link>
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
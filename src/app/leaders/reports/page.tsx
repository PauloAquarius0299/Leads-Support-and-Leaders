"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { mockTickets, mockUsers } from "@/mocks";
import { Download, BarChart3, PieChart, TrendingUp, Users, FileText, Calendar } from "lucide-react";

export default function LeadersReports() {
  const [startDate, setStartDate] = useState(
    new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]
  );
  const [endDate, setEndDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const reportButtons = [
    { label: "Ponto", icon: FileText },
    { label: "Salários", icon: FileText },
    { label: "Informações Pessoais", icon: FileText },
    { label: "Colaboradores", icon: Users },
    { label: "Chamados", icon: BarChart3 },
    { label: "Produtividade", icon: TrendingUp },
    { label: "Banco de Horas", icon: FileText },
    { label: "Tipos de Chamados por Colaborador", icon: PieChart },
  ];

  // Filter tickets by date range
  const filteredTickets = mockTickets.filter(ticket => {
    const ticketDate = new Date(ticket.createdAt);
    return (
      ticketDate >= new Date(startDate) &&
      ticketDate <= new Date(endDate)
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-card-foreground">Relatórios</h1>
          <p className="text-muted-foreground mt-2">Analytics e relatórios</p>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            <Input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>
          <div className="text-muted-foreground">até</div>
          <div className="flex items-center gap-2">
            <Input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Total de Chamados</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-card-foreground">
              {filteredTickets.length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Chamados Finalizados</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-500">
              {filteredTickets.filter(t => t.status === "Finalizado").length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Tempo Médio de Resolução</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary">24h</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">SLA</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-500">95%</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-card-foreground">Exportar Relatórios</h3>
          <div className="grid grid-cols-2 gap-3">
            {reportButtons.map((btn, idx) => (
              <Button key={idx} variant="secondary" className="justify-start">
                <btn.icon className="w-4 h-4 mr-2" />
                {btn.label}
              </Button>
            ))}
          </div>
        </div>
      </div>

        <div className="text-center py-8">
        <p className="text-muted-foreground">Página em desenvolvimento</p>
      </div>
    </div>
  );
}

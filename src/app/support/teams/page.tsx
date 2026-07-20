"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockTickets, mockTeams, mockUsers } from "@/mocks";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import {
  AlertTriangle,
  Briefcase,
  CheckCircle,
  Clock,
  Mail,
  MapPin,
  Phone,
  Shield,
  Tag,
  User,
  Users,
} from "lucide-react";

export default function SupportTeams() {
  // Current user is Paulo Cesar (id 1), team LeadSale
  const currentUser = mockUsers[0];
  const userTeam = mockTeams.find(t => t.name === currentUser.team);
  const teamTickets = mockTickets.filter(t => t.createdBy.team === currentUser.team);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Urgente": return "bg-red-500/10 text-red-500";
      case "Alta": return "bg-orange-500/10 text-orange-500";
      case "Média": return "bg-yellow-500/10 text-yellow-500";
      case "Baixa": return "bg-green-500/10 text-green-500";
      default: return "bg-secondary text-muted-foreground";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Finalizado": return "bg-accent text-card-foreground";
      case "Cancelado": return "bg-destructive/10 text-destructive";
      case "Em atendimento": return "bg-primary/10 text-primary";
      case "Em desenvolvimento": return "bg-secondary text-card-foreground";
      case "Em testes": return "bg-secondary text-card-foreground";
      case "Aguardando usuário": return "bg-secondary text-muted-foreground";
      default: return "bg-secondary text-muted-foreground";
    }
  };

  const teamMembers = userTeam?.members ?? [];
  const openTicketsCount = teamTickets.filter(
    (ticket) => !["Finalizado", "Cancelado"].includes(ticket.status)
  ).length;
  const activeMembersCount = teamMembers.filter((member) => member.status === "Ativo").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-card-foreground">Equipe {userTeam?.name}</h1>
        <p className="text-muted-foreground mt-2">
          Visualize os chamados abertos pelo time e os dados dos colaboradores da equipe.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total de Chamados</CardTitle>
            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
              <Tag className="w-4 h-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-card-foreground">{teamTickets.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Em Andamento</CardTitle>
            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
              <Clock className="w-4 h-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-card-foreground">
              {teamTickets.filter(t => !["Finalizado", "Cancelado"].includes(t.status)).length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Finalizados</CardTitle>
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <CheckCircle className="w-4 h-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-card-foreground">
              {teamTickets.filter(t => t.status === "Finalizado").length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Urgentes</CardTitle>
            <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-card-foreground">
              {teamTickets.filter(t => t.priority === "Urgente").length}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Visão dos Colaboradores</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Informações rápidas de todos os membros da equipe.
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="grid grid-cols-2 gap-3 md:col-span-1">
                <div className="rounded-xl border border-border bg-secondary p-4">
                  <p className="text-xs text-muted-foreground">Membros</p>
                  <p className="mt-2 text-2xl font-bold text-card-foreground">
                    {teamMembers.length}
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-secondary p-4">
                  <p className="text-xs text-muted-foreground">Ativos</p>
                  <p className="mt-2 text-2xl font-bold text-card-foreground">
                    {activeMembersCount}
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-secondary p-4 col-span-2">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                      <Shield className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Responsável pela equipe</p>
                      <p className="font-semibold text-card-foreground">
                        {userTeam?.manager.name ?? "Não definido"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="md:col-span-2 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {teamMembers.map((member) => {
                  const memberTickets = teamTickets.filter(
                    (ticket) => ticket.createdBy.id === member.id
                  );

                  return (
                    <div
                      key={member.id}
                      className="rounded-xl border border-border bg-card p-4 shadow-lg"
                    >
                      <div className="flex items-start gap-3">
                        {member.avatar ? (
                          <img
                            src={member.avatar}
                            alt={member.name}
                            className="h-12 w-12 rounded-full object-cover border border-border"
                          />
                        ) : (
                          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-black font-semibold">
                            {member.name.charAt(0)}
                          </div>
                        )}

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="font-semibold text-card-foreground">{member.name}</p>
                            <Badge className="bg-secondary text-card-foreground">
                              {member.status}
                            </Badge>
                          </div>

                          <div className="mt-2 space-y-2 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                              <Briefcase className="h-4 w-4 text-primary" />
                              <span>{member.role}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Mail className="h-4 w-4 text-primary" />
                              <span className="truncate">{member.email}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Phone className="h-4 w-4 text-primary" />
                              <span>{member.phone}</span>
                            </div>
                          </div>

                          <div className="mt-4 grid grid-cols-2 gap-2">
                            <div className="rounded-lg bg-secondary p-3">
                              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <Tag className="h-3.5 w-3.5" />
                                Chamados
                              </div>
                              <p className="mt-1 text-lg font-semibold text-card-foreground">
                                {memberTickets.length}
                              </p>
                            </div>
                            <div className="rounded-lg bg-secondary p-3">
                              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <Users className="h-3.5 w-3.5" />
                                Equipe
                              </div>
                              <p className="mt-1 text-sm font-semibold text-card-foreground">
                                {member.team}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle>Chamados do Time</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Chamados abertos pelos colaboradores da equipe {userTeam?.name}.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge className="bg-primary/10 text-primary">
                {openTicketsCount} em andamento
              </Badge>
              <Badge className="bg-secondary text-card-foreground">
                {teamTickets.length} chamados no total
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {teamTickets.map((ticket) => (
              <Card key={ticket.id} className="hover:border-primary/50 transition-colors">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <span className="text-sm font-mono text-muted-foreground">
                          {ticket.number}
                        </span>
                        <Badge className={getPriorityColor(ticket.priority)}>
                          {ticket.priority}
                        </Badge>
                        <Badge className={getStatusColor(ticket.status)}>{ticket.status}</Badge>
                      </div>
                      <h3 className="text-lg font-semibold text-card-foreground mb-2">
                        {ticket.title}
                      </h3>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          <span>{ticket.office}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Tag className="w-4 h-4" />
                          <span>{ticket.category}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          <span>{ticket.assignedTo?.name || "Não atribuído"}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <span>
                            {format(new Date(ticket.createdAt), "dd/MM/yyyy HH:mm", {
                              locale: ptBR,
                            })}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {teamTickets.length === 0 && (
              <Card>
                <CardContent className="p-12 text-center">
                  <div className="text-6xl mb-4">📋</div>
                  <h3 className="text-lg font-semibold text-card-foreground mb-2">
                    Nenhum chamado na equipe
                  </h3>
                  <p className="text-muted-foreground">
                    Não há chamados abertos para a equipe {userTeam?.name}.
                  </p>
                </CardContent>
              </Card>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

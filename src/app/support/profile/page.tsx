"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockUsers, mockTickets } from "@/mocks";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { User, Mail, Phone, Building, Office, Calendar, Clock, Tag, CheckCircle, AlertTriangle } from "lucide-react";

export default function SupportProfile() {
  const currentUser = mockUsers[0];
  const userTickets = mockTickets.filter(t => t.createdBy.id === currentUser.id);

  const openTickets = userTickets.filter(t => !["Finalizado", "Cancelado"].includes(t.status));
  const closedTickets = userTickets.filter(t => t.status === "Finalizado");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-card-foreground">Meu Perfil</h1>
        <p className="text-muted-foreground mt-2">Informações pessoais e estatísticas</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardContent className="p-8 text-center">
              {currentUser.avatar ? (
                <img 
                  src={currentUser.avatar} 
                  alt={currentUser.name} 
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
              ) : (
                <div className="w-32 h-32 bg-gradient-to-br from-primary to-yellow-300 rounded-full mx-auto mb-4 flex items-center justify-center text-primary-foreground text-4xl font-bold">
                  {currentUser.name.charAt(0)}
                </div>
              )}
              <h2 className="text-2xl font-bold text-card-foreground mb-2">{currentUser.name}</h2>
              <Badge className="mb-4 bg-primary/10 text-primary">{currentUser.role}</Badge>
              <p className="text-muted-foreground mb-6">{currentUser.team}</p>
              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-2">
                <Mail className="w-4 h-4" />
                <span>{currentUser.email}</span>
              </div>
              {currentUser.phone && (
                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-2">
                  <Phone className="w-4 h-4" />
                  <span>{currentUser.phone}</span>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Estatísticas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-secondary rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Tag className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Chamados Abertos</p>
                  </div>
                </div>
                <p className="text-2xl font-bold text-card-foreground">{openTickets.length}</p>
              </div>
              <div className="flex items-center justify-between p-4 bg-secondary rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Chamados Finalizados</p>
                  </div>
                </div>
                <p className="text-2xl font-bold text-card-foreground">{closedTickets.length}</p>
              </div>
              <div className="flex items-center justify-between p-4 bg-secondary rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Tempo Médio de Resposta</p>
                  </div>
                </div>
                <p className="text-2xl font-bold text-card-foreground">4h</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Informações Pessoais</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Nome Completo</p>
                  <p className="text-card-foreground">{currentUser.name}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">E-mail</p>
                  <p className="text-card-foreground">{currentUser.email}</p>
                </div>
                {currentUser.phone && (
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Telefone</p>
                    <p className="text-card-foreground">{currentUser.phone}</p>
                  </div>
                )}
                {currentUser.cpf && (
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">CPF</p>
                    <p className="text-card-foreground">{currentUser.cpf}</p>
                  </div>
                )}
                {currentUser.address && (
                  <div className="md:col-span-2">
                    <p className="text-sm font-medium text-muted-foreground mb-1">Endereço</p>
                    <p className="text-card-foreground">{currentUser.address}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Informações Profissionais</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Cargo</p>
                  <p className="text-card-foreground">{currentUser.role}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Equipe</p>
                  <p className="text-card-foreground">{currentUser.team}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Building className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Escritório</p>
                    <p className="text-card-foreground">LeadSale</p>
                  </div>
                </div>
                {currentUser.admissionDate && (
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">Data de Admissão</p>
                      <p className="text-card-foreground">
                        {format(new Date(currentUser.admissionDate), "dd/MM/yyyy", { locale: ptBR })}
                      </p>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Último Acesso</p>
                    <p className="text-card-foreground">
                      {format(new Date(currentUser.lastAccess), "dd/MM/yyyy HH:mm", { locale: ptBR })}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

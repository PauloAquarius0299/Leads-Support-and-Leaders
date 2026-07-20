"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { mockUsers, mockTickets } from "@/mocks";
import { User, Mail, Phone, Calendar, Clock, Edit, CheckCircle, Tag } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

export default function LeadersProfile() {
  const currentUser = mockUsers.find(u => u.role === "Desenvolvedor") || mockUsers[1];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-card-foreground">Meu Perfil</h1>
        <p className="text-muted-foreground mt-2">Perfil do desenvolvedor</p>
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
              <p className="text-muted-foreground mb-6">{currentUser.role} • {currentUser.team}</p>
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
                    <p className="text-xs font-medium text-muted-foreground">Chamados Atribuídos</p>
                  </div>
                </div>
                <p className="text-2xl font-bold text-card-foreground">
                  {mockTickets.filter(t => t.assignedTo?.id === currentUser.id).length}
                </p>
              </div>
              <div className="flex items-center justify-between p-4 bg-secondary rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">Chamados Finalizados</p>
                  </div>
                </div>
                <p className="text-2xl font-bold text-green-500">
                  {mockTickets.filter(t => t.assignedTo?.id === currentUser.id && t.status === "Finalizado").length}
                </p>
              </div>
              <div className="flex items-center justify-between p-4 bg-secondary rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">Tempo Médio de Resposta</p>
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
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Nome</label>
                <Input value={currentUser.name} />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">E-mail</label>
                <Input value={currentUser.email} />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Telefone</label>
                <Input value={currentUser.phone} />
              </div>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Edit className="w-4 h-4 mr-2" />
                Salvar Alterações
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="text-center py-8">
        <p className="text-muted-foreground">Página em desenvolvimento</p>
      </div>
    </div>
  );
}

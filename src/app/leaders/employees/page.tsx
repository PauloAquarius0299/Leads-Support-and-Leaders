"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { mockUsers, mockTickets } from "@/mocks";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { 
  Search, 
  Plus, 
  User, 
  Mail, 
  Phone, 
  Building, 
  Calendar, 
  Clock,
  Tag,
  CheckCircle,
  Eye,
  Edit,
  Trash2
} from "lucide-react";

export default function LeadersEmployees() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState<typeof mockUsers[0] | null>(null);

  const filteredUsers = mockUsers.filter(user => 
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.team.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-card-foreground">Colaboradores</h1>
          <p className="text-muted-foreground mt-2">Gerenciar todos os colaboradores do sistema</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Novo Colaborador
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Buscar colaborador..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-3">
          {filteredUsers.map(user => {
            const userTickets = mockTickets.filter(t => t.createdBy.id === user.id);
            const openTickets = userTickets.filter(t => !["Finalizado", "Cancelado"].includes(t.status)).length;
            const closedTickets = userTickets.filter(t => t.status === "Finalizado").length;
            
            return (
              <Card 
                key={user.id} 
                className={`cursor-pointer hover:border-primary/50 transition-all ${
                  selectedEmployee?.id === user.id ? "border-primary" : ""
                }`}
                onClick={() => setSelectedEmployee(user)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    {user.avatar ? (
                      <img 
                        src={user.avatar} 
                        alt={user.name} 
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-gradient-to-br from-primary to-yellow-300 rounded-full flex items-center justify-center text-primary-foreground font-semibold">
                        {user.name.charAt(0)}
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-semibold text-card-foreground truncate">{user.name}</h4>
                        <Badge className={
                          user.status === "Ativo" 
                            ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" 
                            : "bg-secondary text-muted-foreground"
                        }>
                          {user.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground truncate">{user.role}</p>
                      <p className="text-xs text-muted-foreground truncate">{user.team}</p>
                      <div className="flex items-center gap-4 mt-3">
                        <div className="text-xs">
                          <span className="font-semibold text-card-foreground">{openTickets}</span>
                          <span className="text-muted-foreground"> abertos</span>
                        </div>
                        <div className="text-xs">
                          <span className="font-semibold text-card-foreground">{closedTickets}</span>
                          <span className="text-muted-foreground"> fechados</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="lg:col-span-2">
          {selectedEmployee ? (
            <div className="space-y-6">
              <Card>
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-6">
                      {selectedEmployee.avatar ? (
                        <img 
                          src={selectedEmployee.avatar} 
                          alt={selectedEmployee.name} 
                          className="w-24 h-24 rounded-full object-cover"
                        />
                      ) : (
                        <div className="w-24 h-24 bg-gradient-to-br from-primary to-yellow-300 rounded-full flex items-center justify-center text-primary-foreground text-4xl font-bold">
                          {selectedEmployee.name.charAt(0)}
                        </div>
                      )}
                      <div>
                        <h2 className="text-2xl font-bold text-card-foreground">{selectedEmployee.name}</h2>
                        <p className="text-muted-foreground">{selectedEmployee.role} • {selectedEmployee.team}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="icon">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="text-red-600 dark:text-red-400">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Informações Pessoais</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex items-center gap-3">
                          <Mail className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <p className="text-xs font-medium text-muted-foreground">E-mail</p>
                            <p className="text-card-foreground">{selectedEmployee.email}</p>
                          </div>
                        </div>
                        {selectedEmployee.phone && (
                          <div className="flex items-center gap-3">
                            <Phone className="w-4 h-4 text-muted-foreground" />
                            <div>
                              <p className="text-xs font-medium text-muted-foreground">Telefone</p>
                              <p className="text-card-foreground">{selectedEmployee.phone}</p>
                            </div>
                          </div>
                        )}
                        {selectedEmployee.cpf && (
                          <div className="flex items-center gap-3">
                            <User className="w-4 h-4 text-muted-foreground" />
                            <div>
                              <p className="text-xs font-medium text-muted-foreground">CPF</p>
                              <p className="text-card-foreground">{selectedEmployee.cpf}</p>
                            </div>
                          </div>
                        )}
                        {selectedEmployee.address && (
                          <div className="flex items-center gap-3">
                            <Building className="w-4 h-4 text-muted-foreground" />
                            <div>
                              <p className="text-xs font-medium text-muted-foreground">Endereço</p>
                              <p className="text-card-foreground">{selectedEmployee.address}</p>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Informações Profissionais</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex items-center gap-3">
                          <Building className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <p className="text-xs font-medium text-muted-foreground">Equipe</p>
                            <p className="text-card-foreground">{selectedEmployee.team}</p>
                          </div>
                        </div>
                        {selectedEmployee.admissionDate && (
                          <div className="flex items-center gap-3">
                            <Calendar className="w-4 h-4 text-muted-foreground" />
                            <div>
                              <p className="text-xs font-medium text-muted-foreground">Data de Admissão</p>
                              <p className="text-card-foreground">
                                {format(new Date(selectedEmployee.admissionDate), "dd/MM/yyyy", { locale: ptBR })}
                              </p>
                            </div>
                          </div>
                        )}
                        <div className="flex items-center gap-3">
                          <Clock className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <p className="text-xs font-medium text-muted-foreground">Último Acesso</p>
                            <p className="text-card-foreground">
                              {format(new Date(selectedEmployee.lastAccess), "dd/MM/yyyy HH:mm", { locale: ptBR })}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Estatísticas</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-secondary rounded-xl text-center">
                    <p className="text-3xl font-bold text-card-foreground mb-1">
                      {mockTickets.filter(t => t.createdBy.id === selectedEmployee.id).length}
                    </p>
                    <p className="text-xs text-muted-foreground">Total de Chamados</p>
                  </div>
                  <div className="p-4 bg-secondary rounded-xl text-center">
                    <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mb-1">
                      {mockTickets.filter(t => t.createdBy.id === selectedEmployee.id && t.status === "Finalizado").length}
                    </p>
                    <p className="text-xs text-muted-foreground">Chamados Finalizados</p>
                  </div>
                  <div className="p-4 bg-secondary rounded-xl text-center">
                    <p className="text-3xl font-bold text-primary mb-1">6h</p>
                    <p className="text-xs text-muted-foreground">Tempo Médio de Resposta</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <div className="text-6xl mb-4">👥</div>
                <h3 className="text-lg font-semibold text-card-foreground mb-2">Selecione um colaborador</h3>
                <p className="text-muted-foreground">Clique em um colaborador na lista para ver os detalhes.</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

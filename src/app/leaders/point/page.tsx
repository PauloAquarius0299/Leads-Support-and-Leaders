"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { mockPointRecords, mockUsers } from "@/mocks";
import { Clock, Calendar, Filter, Download, User } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

export default function LeadersPoint() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-card-foreground">Ponto</h1>
          <p className="text-muted-foreground mt-2">Gerenciar registros de ponto</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <Download className="w-4 h-4 mr-2" />
          Exportar Relatório
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Colaboradores</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {mockUsers.map(user => (
              <div key={user.id} className="flex items-center justify-between p-4 bg-secondary rounded-xl">
                <div className="flex items-center gap-3">
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-10 h-10 bg-gradient-to-br from-primary to-yellow-300 rounded-full flex items-center justify-center text-primary-foreground text-lg font-bold">
                      {user.name.charAt(0)}
                    </div>
                  )}
                  <div>
                    <p className="font-medium text-card-foreground">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-card-foreground">8h</p>
                  <p className="text-xs text-muted-foreground">Hoje</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Registros de Hoje</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {mockPointRecords.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).map(record => (
              <div key={record.id} className="flex items-center justify-between p-4 bg-secondary rounded-xl">
                <div className="flex items-center gap-3">
                  {record.user && record.user.avatar ? (
                    <img
                      src={record.user.avatar}
                      alt={record.user.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-10 h-10 bg-gradient-to-br from-primary to-yellow-300 rounded-full flex items-center justify-center text-primary-foreground text-lg font-bold">
                      {record.user ? record.user.name.charAt(0) : "?"}
                    </div>
                  )}
                  <div>
                    <p className="font-medium text-card-foreground">{record.user?.name}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3 inline mr-1" />
                        {format(new Date(record.timestamp), "dd/MM/yyyy", { locale: ptBR })}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        <Clock className="w-3 h-3 inline mr-1" />
                        {format(new Date(record.timestamp), "HH:mm", { locale: ptBR })}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    record.type === "Entrada" ? "bg-green-500/10 text-green-500" :
                    record.type === "Saída" ? "bg-red-500/10 text-red-500" :
                    "bg-primary/10 text-primary"
                  }`}>
                    {record.type}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="text-center py-8">
        <p className="text-muted-foreground">Página em desenvolvimento</p>
      </div>
    </div>
  );
}

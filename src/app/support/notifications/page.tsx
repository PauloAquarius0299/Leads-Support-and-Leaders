"use client";

import { Card, CardContent } from "@/components/ui/card";
import { mockActivityLogs, mockUsers } from "@/mocks";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Eye, HandCoins, MessageSquare, CheckCircle, AlertTriangle, Clock } from "lucide-react";

export default function SupportNotifications() {
  // Sort activity logs by timestamp (newest first)
  const sortedLogs = [...mockActivityLogs].sort((a, b) => 
    new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  const getActionIcon = (action: string) => {
    if (action.includes("visualizado")) return <Eye className="w-5 h-5 text-primary" />;
    if (action.includes("assumido")) return <HandCoins className="w-5 h-5 text-emerald-500" />;
    if (action.includes("comentário")) return <MessageSquare className="w-5 h-5 text-purple-500" />;
    if (action.includes("finalizado")) return <CheckCircle className="w-5 h-5 text-green-500" />;
    if (action.includes("testes")) return <AlertTriangle className="w-5 h-5 text-amber-500" />;
    return <Clock className="w-5 h-5 text-muted-foreground" />;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-card-foreground">Histórico de Atividades</h1>
        <p className="text-muted-foreground mt-2">Todas as ações realizadas no sistema</p>
      </div>

      <div className="space-y-4">
        {sortedLogs.map(log => (
          <Card key={log.id}>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                    {getActionIcon(log.action)}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-semibold text-card-foreground">
                      {log.performedBy.name}
                    </p>
                    <span className="text-sm text-muted-foreground">
                      {format(new Date(log.timestamp), "dd/MM/yyyy HH:mm", { locale: ptBR })}
                    </span>
                  </div>
                  <p className="text-muted-foreground mb-2">
                    {log.action}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {log.description}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {sortedLogs.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-lg font-semibold text-card-foreground mb-2">Nenhuma atividade</h3>
              <p className="text-muted-foreground">Não há atividades registradas no sistema.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

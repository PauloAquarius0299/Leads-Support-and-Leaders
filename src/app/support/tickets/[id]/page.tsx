"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { mockTickets, mockUsers } from "@/mocks";
import { Send } from "lucide-react";

export default function TicketDetails() {
  const { id } = useParams();
  const router = useRouter();
  const ticket = mockTickets.find(t => t.id === id);
  const [message, setMessage] = useState("");

  if (!ticket) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <h2 className="text-xl font-bold text-card-foreground">Chamado não encontrado</h2>
        <Button onClick={() => router.back()} className="mt-4">Voltar</Button>
      </div>
    );
  }

  const handleSendMessage = () => {
    if (message.trim()) {
      console.log("Sending message:", message);
      setMessage("");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={() => router.back()}>
          ← Voltar
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-card-foreground">{ticket.title}</h1>
          <p className="text-muted-foreground">{ticket.number} • {ticket.category}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Ticket Info */}
          <Card>
            <CardHeader>
              <CardTitle>Detalhes do Chamado</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Status</Label>
                  <p className="font-medium text-card-foreground">{ticket.status}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Prioridade</Label>
                  <p className="font-medium text-card-foreground">{ticket.priority}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Criado em</Label>
                  <p className="font-medium text-card-foreground">
                    {new Date(ticket.createdAt).toLocaleDateString("pt-BR")}
                  </p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Responsável</Label>
                  <p className="font-medium text-card-foreground">
                    {ticket.assignedTo?.name || "Não atribuído"}
                  </p>
                </div>
              </div>

              <div>
                <Label className="text-muted-foreground">Descrição</Label>
                <p className="text-muted-foreground mt-1">{ticket.description}</p>
              </div>
            </CardContent>
          </Card>

          {/* Messages */}
          <Card>
            <CardHeader>
              <CardTitle>Mensagens</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="min-h-[420px] space-y-4">
                {ticket.messages.map(msg => (
                  <div key={msg.id} className={`flex gap-4 ${msg.sentBy.id === mockUsers[0].id ? "justify-end" : "justify-start"}`}>
                    <div className={`flex gap-3 max-w-[85%] ${msg.sentBy.id === mockUsers[0].id ? "flex-row-reverse" : "flex-row"}`}>
                      <div className="w-10 h-10 bg-gradient-to-br from-primary to-yellow-300 rounded-full flex items-center justify-center text-primary-foreground font-semibold flex-shrink-0">
                        {msg.sentBy.name.charAt(0)}
                      </div>
                      <div className={`rounded-2xl px-4 py-3 ${
                        msg.sentBy.id === mockUsers[0].id ? "bg-primary text-primary-foreground" : "bg-secondary text-card-foreground"
                      }`}>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-sm">{msg.sentBy.name}</span>
                          <span className="text-xs opacity-70">
                            {new Date(msg.sentAt).toLocaleTimeString("pt-BR")}
                          </span>
                        </div>
                        <p>{msg.content}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <Input
                  placeholder="Digite sua mensagem..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                  className="flex-1"
                />
                <Button onClick={handleSendMessage}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Escritório</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{ticket.office}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Criado por</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-yellow-300 rounded-full flex items-center justify-center text-primary-foreground font-semibold">
                  {ticket.createdBy.name.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-card-foreground">{ticket.createdBy.name}</p>
                  <p className="text-sm text-muted-foreground">{ticket.createdBy.email}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Histórico</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {ticket.history.map(item => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <div className="flex flex-col gap-1">
                      <span className="font-medium text-card-foreground">{item.action}</span>
                      <span className="text-xs text-muted-foreground">
                        {new Date(item.timestamp).toLocaleString("pt-BR")}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">{item.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">por {item.performedBy.name}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

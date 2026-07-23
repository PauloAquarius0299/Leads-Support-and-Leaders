"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { mockTickets, mockUsers } from "@/mocks";
import { format, differenceInHours } from "date-fns";
import { ptBR } from "date-fns/locale";
import { 
  Clock, 
  User, 
  MapPin, 
  Tag, 
  ChevronRight,
  MessageSquare,
  History,
  Search,
  Send,
  Paperclip,
  Sparkles
} from "lucide-react";

const priorityOrder = { "Urgente": 0, "Alta": 1, "Média": 2, "Baixa": 3 };
const categoryColumns = Array.from(new Set(mockTickets.map((ticket) => ticket.category))).map(
  (category) => ({
    id: category,
    label: category,
    color: "bg-primary/10 text-primary",
  })
);

export default function LeadersTickets() {
  const [selectedTicket, setSelectedTicket] = useState<typeof mockTickets[0] | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [priorityFilter, setPriorityFilter] = useState<string[]>(["Urgente", "Alta", "Média", "Baixa"]);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [replyMessage, setReplyMessage] = useState("");

  // Update time on client only
  useEffect(() => {
    setCurrentTime(new Date());
  }, []);

  // Current dev (Maria Santos - id 2)
  const currentDev = mockUsers[1];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Urgente": return "bg-red-500/10 text-red-500";
      case "Alta": return "bg-orange-500/10 text-orange-500";
      case "Média": return "bg-yellow-500/10 text-yellow-500";
      case "Baixa": return "bg-green-500/10 text-green-500";
      default: return "bg-secondary text-muted-foreground";
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case "Urgente": return "🔴";
      case "Alta": return "🟠";
      case "Média": return "🟡";
      case "Baixa": return "🟢";
      default: return "⚪";
    }
  };

  const getPriorityBg = (priority: string) => {
    switch (priority) {
      case "Urgente": return "border-l-4 border-l-red-500";
      case "Alta": return "border-l-4 border-l-orange-500";
      case "Média": return "border-l-4 border-l-yellow-500";
      case "Baixa": return "border-l-4 border-l-green-500";
      default: return "";
    }
  };

  const togglePriorityFilter = (priority: string) => {
    setPriorityFilter(prev =>
      prev.includes(priority)
        ? prev.filter(p => p !== priority)
        : [...prev, priority]
    );
  };

  const filteredTickets = mockTickets.filter(ticket => {
    const matchesSearch = 
      ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.createdBy.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPriority = priorityFilter.includes(ticket.priority);
    return matchesSearch && matchesPriority;
  });

  // Sort tickets by priority (urgent first)
  const sortTickets = (tickets: typeof mockTickets) => {
    return [...tickets].sort((a, b) => priorityOrder[a.priority as keyof typeof priorityOrder] - priorityOrder[b.priority as keyof typeof priorityOrder]);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-card-foreground">Chamados</h1>
          <p className="text-muted-foreground mt-2">
            Visualização por categoria para facilitar triagem, contexto e priorização do desenvolvimento.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="text-sm text-muted-foreground">
            Priorizar:
          </div>
          {Object.keys(priorityOrder).map(priority => (
            <Button
              key={priority}
              variant={priorityFilter.includes(priority as keyof typeof priorityOrder) ? "default" : "secondary"}
              size="sm"
              onClick={() => togglePriorityFilter(priority)}
            >
              {getPriorityIcon(priority as keyof typeof priorityOrder)} {priority}
            </Button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por número, título ou usuário..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4">
        {categoryColumns.map(column => {
          const columnTickets = sortTickets(filteredTickets.filter(t => t.category === column.id));
          return (
            <div key={column.id} className="min-w-[320px] w-[320px]">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-card-foreground">{column.label}</h3>
                  <Badge className={column.color}>{columnTickets.length}</Badge>
                </div>
              </div>
              <div className="space-y-3">
                {columnTickets.map(ticket => {
                  // Only calculate hours on client
                  const hoursSinceCreation = typeof window !== 'undefined' 
                    ? differenceInHours(currentTime, new Date(ticket.createdAt))
                    : 0;
                  const isAssignedToCurrentDev = ticket.assignedTo?.id === currentDev.id;
                  
                  return (
                    <Card 
                      key={ticket.id} 
                      className={`cursor-pointer hover:border-primary/50 transition-all ${
                        selectedTicket?.id === ticket.id ? "border-primary shadow-md" : ""
                      } ${getPriorityBg(ticket.priority)} ${
                        ticket.priority === "Urgente" ? "shadow-[0_0_15px_rgba(239,68,68,0.3)]" : 
                        ticket.priority === "Alta" ? "shadow-[0_0_10px_rgba(249,115,22,0.2)]" : ""
                      }`}
                      onClick={() => setSelectedTicket(ticket)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <span className="text-xs font-mono text-muted-foreground">{ticket.number}</span>
                          <div className="flex items-center gap-1">
                            {isAssignedToCurrentDev && (
                              <Badge className="bg-primary/10 text-primary text-[10px]">
                                <User className="w-3 h-3 mr-1" /> Meu
                              </Badge>
                            )}
                            <span className="text-lg">{getPriorityIcon(ticket.priority)}</span>
                          </div>
                        </div>
                        <h4 className="font-semibold text-card-foreground mb-3 line-clamp-2">{ticket.title}</h4>
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <User className="w-3 h-3" />
                            <span>{ticket.createdBy.name}</span>
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <MapPin className="w-3 h-3" />
                            <span>{ticket.office}</span>
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Tag className="w-3 h-3" />
                            <span>{ticket.category}</span>
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            <span>{format(new Date(ticket.createdAt), "dd/MM HH:mm", { locale: ptBR })}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-3 h-3 text-orange-500" />
                            <span className={`text-xs font-medium ${
                              ticket.priority === "Urgente" && hoursSinceCreation > 4 ? "text-red-500" : 
                              ticket.priority === "Alta" && hoursSinceCreation > 8 ? "text-orange-500" : 
                              "text-muted-foreground"
                            }`}>
                              {hoursSinceCreation}h atrás
                            </span>
                          </div>
                        </div>
                        {ticket.assignedTo && (
                          <div className="mt-3 pt-3 border-t border-border flex items-center gap-2">
                            <div className="w-5 h-5 bg-gradient-to-br from-primary to-yellow-300 rounded-full flex items-center justify-center text-primary-foreground text-[10px] font-semibold">
                              {ticket.assignedTo.name.charAt(0)}
                            </div>
                            <span className="text-xs text-muted-foreground">{ticket.assignedTo.name}</span>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}

                {columnTickets.length === 0 && (
                  <Card>
                    <CardContent className="p-8 text-center">
                      <p className="text-sm text-muted-foreground">Nenhum chamado</p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {selectedTicket && (
        <div className="fixed inset-y-0 right-0 w-full max-w-2xl bg-card border-l border-border shadow-2xl z-50 overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-card-foreground">Detalhes do Chamado</h2>
              <Button variant="ghost" size="icon" onClick={() => setSelectedTicket(null)}>
                <ChevronRight className="w-6 h-6 rotate-180" />
              </Button>
            </div>

            <div className="space-y-6">
              <div>
                <p className="text-xs font-mono text-muted-foreground mb-1">{selectedTicket.number}</p>
                <h3 className="text-xl font-semibold text-card-foreground mb-3">{selectedTicket.title}</h3>
                <div className="flex flex-wrap gap-2">
                  <Badge className={getPriorityColor(selectedTicket.priority)}>{getPriorityIcon(selectedTicket.priority)} {selectedTicket.priority}</Badge>
                  <Badge className="bg-primary/10 text-primary">{selectedTicket.category}</Badge>
                  <Badge className="bg-secondary text-muted-foreground">{selectedTicket.office}</Badge>
                </div>
              </div>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Descrição</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{selectedTicket.description}</p>
                </CardContent>
              </Card>

              <div className="grid grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Criado Por</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="font-semibold text-card-foreground">{selectedTicket.createdBy.name}</p>
                    <p className="text-sm text-muted-foreground">{selectedTicket.createdBy.email}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Responsável</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {selectedTicket.assignedTo ? (
                      <>
                        <p className="font-semibold text-card-foreground">{selectedTicket.assignedTo.name}</p>
                        <p className="text-sm text-muted-foreground">{selectedTicket.assignedTo.email}</p>
                      </>
                    ) : (
                      <p className="text-muted-foreground">Não atribuído</p>
                    )}
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    Mensagens ({selectedTicket.messages.length})
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {selectedTicket.messages.map(message => (
                    <div key={message.id} className="p-4 bg-secondary rounded-xl">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-semibold text-card-foreground">{message.sentBy.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {format(new Date(message.sentAt), "dd/MM HH:mm", { locale: ptBR })}
                        </p>
                      </div>
                      <p className="text-muted-foreground">{message.content}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Send className="w-4 h-4" />
                    Responder Colaborador
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="rounded-xl border border-border bg-secondary p-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-black font-semibold">
                        {currentDev.name.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-card-foreground">{currentDev.name}</p>
                        <p className="text-sm text-muted-foreground">
                          Envie uma atualização clara para o colaborador sobre o andamento do chamado.
                        </p>
                      </div>
                    </div>
                  </div>

                  <textarea
                    value={replyMessage}
                    onChange={(e) => setReplyMessage(e.target.value)}
                    placeholder="Ex.: Olá! Já identifiquei a causa do problema e estou finalizando o ajuste para validação."
                    className="min-h-[140px] w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-card-foreground outline-none ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
                  />

                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-secondary text-card-foreground">Resposta pública</Badge>
                    <Badge className="bg-primary/10 text-primary">
                      <Sparkles className="mr-1 h-3 w-3" />
                      Histórico será atualizado
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <Button variant="secondary" className="gap-2">
                      <Paperclip className="h-4 w-4" />
                      Anexar arquivo
                    </Button>
                    <Button className="bg-primary text-black hover:bg-primary/90">
                      <Send className="mr-2 h-4 w-4" />
                      Enviar resposta
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <History className="w-4 h-4" />
                    Histórico
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {selectedTicket.history.map(item => (
                    <div key={item.id} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-semibold text-card-foreground">{item.action}</p>
                          <p className="text-xs text-muted-foreground">
                            {format(new Date(item.timestamp), "dd/MM HH:mm", { locale: ptBR })}
                          </p>
                        </div>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

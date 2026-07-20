export type TicketStatus =
  | "Chamado criado"
  | "Visualizado pelo DEV"
  | "Em atendimento"
  | "Aguardando usuário"
  | "Em desenvolvimento"
  | "Em testes"
  | "Finalizado"
  | "Cancelado";

export type TicketPriority = "Baixa" | "Normal" | "Alta" | "Urgente";

export type TicketCategory =
  | "Suporte"
  | "Personalização"
  | "Problema Técnico"
  | "Nova Funcionalidade"
  | "Financeiro"
  | "Infraestrutura"
  | "Outro";

export type Office =
  | "DM9"
  | "Aliança"
  | "VikTech"
  | "LeadSale"
  | "Comercial"
  | "Financeiro"
  | "Operações"
  | "RH"
  | "Outro";

export type UserRole = "Colaborador" | "Desenvolvedor" | "Gestor" | "Administrador";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  team: string;
  avatar?: string;
  phone?: string;
  cpf?: string;
  address?: string;
  salary?: number;
  admissionDate?: string;
  status: "Ativo" | "Inativo";
  lastAccess: string;
}

export interface Team {
  id: string;
  name: string;
  manager: User;
  members: User[];
}

export interface Ticket {
  id: string;
  number: string;
  title: string;
  category: TicketCategory;
  office: Office;
  status: TicketStatus;
  priority: TicketPriority;
  description: string;
  attachments?: string[];
  createdAt: string;
  updatedAt: string;
  createdBy: User;
  assignedTo?: User;
  messages: TicketMessage[];
  history: TicketHistoryItem[];
}

export interface TicketMessage {
  id: string;
  content: string;
  sentBy: User;
  sentAt: string;
  attachments?: string[];
  isInternal?: boolean;
}

export interface TicketHistoryItem {
  id: string;
  action: string;
  description: string;
  timestamp: string;
  performedBy: User;
}

export interface PointRecord {
  id: string;
  userId: string;
  date: string;
  entryTime: string;
  lunchStart?: string;
  lunchEnd?: string;
  exitTime?: string;
  totalHours: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  read: boolean;
  createdAt: string;
  userId: string;
}
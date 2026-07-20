"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Bell,
  Briefcase,
  ChevronRight,
  FileText,
  Palette,
  Save,
  Shield,
  Users,
  X,
} from "lucide-react";

const settingsSections = [
  {
    label: "Colaboradores",
    icon: Users,
    description: "Edite dados gerais dos usuários, status, vínculo com equipe e acesso ao portal.",
    fields: ["Nome completo", "E-mail corporativo", "Equipe", "Escritório", "Status"],
  },
  {
    label: "Cargos",
    icon: Briefcase,
    description: "Gerencie cargos internos, nível hierárquico e permissões vinculadas à função.",
    fields: ["Nome do cargo", "Nível", "Descrição", "Permissão padrão"],
  },
  {
    label: "Categorias",
    icon: FileText,
    description: "Organize as categorias usadas na abertura e triagem dos chamados.",
    fields: ["Nome da categoria", "Área responsável", "SLA padrão", "Status"],
  },
  {
    label: "Escritórios",
    icon: FileText,
    description: "Defina os escritórios disponíveis para os colaboradores e relatórios.",
    fields: ["Nome do escritório", "Cidade", "Responsável", "Status"],
  },
  {
    label: "Prioridades",
    icon: FileText,
    description: "Ajuste regras visuais e operacionais para priorização dos chamados.",
    fields: ["Nome da prioridade", "Tempo alvo", "Cor indicativa", "Ordem de exibição"],
  },
  {
    label: "Status",
    icon: FileText,
    description: "Configure as etapas do fluxo dos chamados e sua apresentação na plataforma.",
    fields: ["Nome do status", "Grupo", "Cor visual", "Permite resposta"],
  },
  {
    label: "Equipes",
    icon: Users,
    description: "Gerencie times, gestores responsáveis e distribuição operacional.",
    fields: ["Nome da equipe", "Gestor", "Área", "Status"],
  },
  {
    label: "Permissões",
    icon: Shield,
    description: "Controle acessos administrativos, visualização e ações permitidas.",
    fields: ["Perfil", "Escopo", "Tipo de acesso", "Observações"],
  },
  {
    label: "Notificações",
    icon: Bell,
    description: "Defina gatilhos, canais e frequência das notificações do sistema.",
    fields: ["Canal padrão", "Evento", "Responsável", "Ativo"],
  },
  {
    label: "Aparência",
    icon: Palette,
    description: "Personalize preferências visuais e identidade apresentada na plataforma.",
    fields: ["Tema padrão", "Logo", "Cor de destaque", "Layout"],
  },
];

export default function LeadersSettings() {
  const [selectedSection, setSelectedSection] = useState<(typeof settingsSections)[number] | null>(
    null
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-card-foreground">Configurações</h1>
        <p className="text-muted-foreground mt-2">Gerenciar configurações do sistema</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {settingsSections.map((section) => (
          <Card
            key={section.label}
            className="cursor-pointer hover:border-primary/50 transition-all"
            onClick={() => setSelectedSection(section)}
          >
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <section.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold text-card-foreground">{section.label}</h3>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                    {section.description}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center py-8">
        <p className="text-muted-foreground">Selecione um card para editar as configurações.</p>
      </div>

      {selectedSection && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm">
          <Card className="w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <CardHeader className="border-b border-border">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <selectedSection.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle>{selectedSection.label}</CardTitle>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {selectedSection.description}
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setSelectedSection(null)}>
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </CardHeader>

            <CardContent className="space-y-6 p-6">
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-primary/10 text-primary">Edição visual</Badge>
                <Badge className="bg-secondary text-card-foreground">Dados mockados</Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedSection.fields.map((field, index) => (
                  <div key={field} className={index === selectedSection.fields.length - 1 ? "md:col-span-2" : ""}>
                    <Label className="text-muted-foreground">{field}</Label>
                    <Input
                      className="mt-2"
                      defaultValue={`${field} - exemplo`}
                      placeholder={`Editar ${field.toLowerCase()}`}
                    />
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-border bg-secondary p-4">
                <Label className="text-muted-foreground">Observações internas</Label>
                <textarea
                  className="mt-2 min-h-[120px] w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-card-foreground outline-none ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
                  defaultValue={`Ajustes visuais de ${selectedSection.label.toLowerCase()} para futura integração com API.`}
                />
              </div>

              <div className="flex items-center justify-end gap-3">
                <Button variant="secondary" onClick={() => setSelectedSection(null)}>
                  Cancelar
                </Button>
                <Button className="bg-primary text-black hover:bg-primary/90">
                  <Save className="mr-2 h-4 w-4" />
                  Salvar alterações
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { categories, offices, priorities } from "@/mocks";
import { toast } from "sonner";

const ticketSchema = z.object({
  title: z.string().min(5, "Título deve ter pelo menos 5 caracteres"),
  category: z.enum(["Suporte", "Personalização", "Problema Técnico", "Nova Funcionalidade", "Financeiro", "Infraestrutura", "Outro"]),
  office: z.enum(["DM9", "Aliança", "VikTech", "LeadSale", "Comercial", "Financeiro", "Operações", "RH", "Outro"]),
  priority: z.enum(["Baixa", "Normal", "Alta", "Urgente"]),
  description: z.string().min(10, "Descrição deve ter pelo menos 10 caracteres"),
});

type TicketFormData = z.infer<typeof ticketSchema>;

export default function NewTicket() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TicketFormData>({
    resolver: zodResolver(ticketSchema),
  });

  const onSubmit = (data: TicketFormData) => {
    console.log("Ticket data:", data);
    toast.success("Chamado criado com sucesso!");
    setTimeout(() => {
      router.push("/support/tickets");
    }, 1000);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <Button variant="ghost" onClick={() => router.back()} className="mb-4">
          ← Voltar
        </Button>
        <h1 className="text-3xl font-bold text-card-foreground">Novo Chamado</h1>
        <p className="text-muted-foreground">Abra um novo chamado para suporte</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Dados do Chamado</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Título</Label>
              <Input id="title" placeholder="Digite o título do chamado" {...register("title")} />
              {errors.title && <p className="text-sm text-red-500">{errors.title.message}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="category">Categoria</Label>
                <select
                  id="category"
                  className="h-10 w-full px-3 rounded-md border border-border bg-card text-card-foreground"
                  {...register("category")}
                >
                  {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
                {errors.category && <p className="text-sm text-red-500">{errors.category.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="office">Escritório</Label>
                <select
                  id="office"
                  className="h-10 w-full px-3 rounded-md border border-border bg-card text-card-foreground"
                  {...register("office")}
                >
                  {offices.map(off => <option key={off} value={off}>{off}</option>)}
                </select>
                {errors.office && <p className="text-sm text-red-500">{errors.office.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="priority">Prioridade</Label>
                <select
                  id="priority"
                  className="h-10 w-full px-3 rounded-md border border-border bg-card text-card-foreground"
                  {...register("priority")}
                >
                  {priorities.map(prio => <option key={prio} value={prio}>{prio}</option>)}
                </select>
                {errors.priority && <p className="text-sm text-red-500">{errors.priority.message}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Descrição</Label>
              <textarea
                id="description"
                rows={6}
                placeholder="Descreva detalhadamente o problema ou solicitação"
                className="w-full px-3 py-2 rounded-md border border-border bg-card text-card-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                {...register("description")}
              />
              {errors.description && <p className="text-sm text-red-500">{errors.description.message}</p>}
            </div>

            <div className="space-y-2">
              <Label>Anexos</Label>
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                <p className="text-muted-foreground">Arraste e solte arquivos aqui ou clique para selecionar</p>
              </div>
            </div>

            <div className="flex gap-4">
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Abrindo..." : "Abrir Chamado"}
              </Button>
              <Button type="button" variant="ghost" onClick={() => router.back()}>
                Cancelar
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
"use client";


import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { mockPointRecords, mockUsers } from "@/mocks";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Clock, CheckCircle, PlayCircle, PauseCircle, Calendar, BarChart3, History } from "lucide-react";

export default function SupportPoint() {
  const currentUser = mockUsers[0];
  const userRecords = mockPointRecords.filter((record) => {
    if ("userId" in record) {
      return record.userId === currentUser.id;
    }

    return "user" in record && record.user?.id === currentUser.id;
  });
  const todayRecord = userRecords.find((record) => {
    if ("date" in record) {
      return record.date === new Date().toISOString().split("T")[0];
    }

    return "timestamp" in record && record.timestamp.startsWith(new Date().toISOString().split("T")[0]);
  });
  const [pendingStep, setPendingStep] = useState<number | null>(null);

  const [currentStep, setCurrentStep] = useState(
    !todayRecord ? 0 :
    !("lunchStart" in todayRecord) || !todayRecord.lunchStart ? 1 :
    !("lunchEnd" in todayRecord) || !todayRecord.lunchEnd ? 2 :
    !("exitTime" in todayRecord) || !todayRecord.exitTime ? 3 : 4
  );

  const getRecordTime = (record: unknown, field: "entryTime" | "lunchStart" | "lunchEnd" | "exitTime"): string | undefined => {
    if (record && typeof record === "object" && field in record) {
      const value = (record as Record<string, unknown>)[field];
      return typeof value === "string" ? value : undefined;
    }

    return undefined;
  };

  const getTotalHours = (record: unknown): number => {
    if (record && typeof record === "object" && "totalHours" in record) {
      const value = (record as Record<string, unknown>).totalHours;
      return typeof value === "number" ? value : 0;
    }

    return 0;
  };

  const todayTotalHours = getTotalHours(todayRecord);

  const steps: { label: string; time?: string }[] = [
    { label: "Entrada", time: getRecordTime(todayRecord, "entryTime") },
    { label: "Início Almoço", time: getRecordTime(todayRecord, "lunchStart") },
    { label: "Fim Almoço", time: getRecordTime(todayRecord, "lunchEnd") },
    { label: "Saída", time: getRecordTime(todayRecord, "exitTime") },
  ];

  const handleStepClick = (step: number) => {
    if (step === currentStep) {
      setPendingStep(step);
    }
  };

  const confirmStep = () => {
    if (pendingStep !== null) {
      setCurrentStep(pendingStep + 1);
      setPendingStep(null);
    }
  };

  const totalHoursWorked = userRecords.reduce((sum, r) => {
    if ("totalHours" in r && typeof r.totalHours === "number") {
      return sum + r.totalHours;
    }

    return sum;
  }, 0);
  const bankOfHours = totalHoursWorked - (userRecords.length * 8); // Assuming 8h/day

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-card-foreground">Meu Ponto</h1>
        <p className="text-muted-foreground mt-2">Registro de ponto e histórico</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Horas Hoje</CardTitle>
            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
              <Clock className="w-4 h-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-card-foreground">{todayTotalHours || 0}h</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Horas Restantes</CardTitle>
            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
              <PlayCircle className="w-4 h-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-card-foreground">{Math.max(0, 8 - (todayTotalHours || 0))}h</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Banco de Horas</CardTitle>
            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-4 h-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className={`text-3xl font-bold ${bankOfHours >= 0 ? "text-primary" : "text-destructive"}`}>
              {bankOfHours >= 0 ? "+" : ""}{bankOfHours.toFixed(1)}h
            </div>
          </CardContent>
        </Card>
      </div>

      {pendingStep !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Tem certeza?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Deseja confirmar o registro de <span className="font-medium text-card-foreground">{steps[pendingStep].label}</span>?
              </p>
              <div className="flex justify-end gap-3">
                <Button variant="secondary" onClick={() => setPendingStep(null)}>
                  Cancelar
                </Button>
                <Button className="bg-primary text-black hover:bg-primary/90" onClick={confirmStep}>
                  Sim
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Registro de Hoje - {format(new Date(), "dd/MM/yyyy", { locale: ptBR })}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex-1 w-full">
              <div className="flex items-center justify-between gap-4">
                {steps.map((step, index) => (
                  <div key={index} className="flex flex-col items-center gap-2">
                    <Button
                      variant={index < currentStep ? "default" : index === currentStep ? "default" : "secondary"}
                      size="icon"
                      className={`w-12 h-12 rounded-full ${
                        index < currentStep 
                          ? "bg-primary hover:bg-primary/90 text-black" 
                          : index === currentStep 
                            ? "bg-primary hover:bg-primary/90 text-black" 
                            : "bg-secondary"
                      }`}
                      disabled={index !== currentStep}
                      onClick={() => handleStepClick(index)}
                    >
                      {index < currentStep ? (
                        <CheckCircle className="w-6 h-6" />
                      ) : index === currentStep ? (
                        <PlayCircle className="w-6 h-6" />
                      ) : (
                        <PauseCircle className="w-6 h-6" />
                      )}
                    </Button>
                    <p className="text-sm font-medium text-card-foreground">{step.label}</p>
                    {step.time && (
                      <p className="text-sm text-muted-foreground">{step.time}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1 w-full">
              <div className="p-6 bg-secondary rounded-xl">
                <h3 className="text-lg font-semibold text-card-foreground mb-4">Status Atual</h3>
                <div className="space-y-2">
                  {steps.map((step, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">{step.label}</span>
                      {step.time ? (
                        <Badge className="bg-primary/10 text-primary">{step.time}</Badge>
                      ) : (
                        <Badge className="bg-secondary text-muted-foreground">Pendente</Badge>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="w-5 h-5" />
            Histórico de Ponto
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...userRecords].reverse().map(record => (
              <div key={record.id} className="flex items-center justify-between p-4 bg-secondary rounded-xl">
                <div>
                  <p className="font-semibold text-card-foreground">
                    {format(new Date(("date" in record ? record.date : record.timestamp) as string | number | Date), "dd/MM/yyyy", { locale: ptBR })}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {"entryTime" in record
                      ? `${getRecordTime(record, "entryTime")} - ${getRecordTime(record, "exitTime") || "---"} • Almoço: ${getRecordTime(record, "lunchStart") || "---"} - ${getRecordTime(record, "lunchEnd") || "---"}`
                      : `${"type" in record ? record.type : "Registro"} • ${format(new Date(record.timestamp), "HH:mm", { locale: ptBR })}`}
                  </p>
                </div>
                <Badge className="bg-primary/10 text-primary">
                  {"totalHours" in record && typeof record.totalHours === "number"
                    ? `${record.totalHours}h`
                    : "Registrado"}
                </Badge>
              </div>
            ))}

            {userRecords.length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📅</div>
                <h3 className="text-lg font-semibold text-card-foreground mb-2">Nenhum registro</h3>
                <p className="text-muted-foreground">Não há registros de ponto encontrados.</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

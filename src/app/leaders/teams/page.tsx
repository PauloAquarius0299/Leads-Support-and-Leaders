"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { mockTeams, mockUsers } from "@/mocks";
import { Search, Plus, Users, Edit, Trash2 } from "lucide-react";

export default function LeadersTeams() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-card-foreground">Equipes</h1>
          <p className="text-muted-foreground mt-2">Gerenciar equipes</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <Plus className="w-4 h-4 mr-2" />
          Nova Equipe
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockTeams.map(team => (
        <Card key={team.id}>
          <CardHeader className="flex flex-row items-start justify-between">
            <CardTitle className="text-lg font-semibold text-card-foreground">
              {team.name}
            </CardTitle>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon">
                <Edit className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" className="text-red-500">
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              <Users className="w-4 h-4 inline mr-2" />
              {team.members.length} colaboradores
            </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {team.members.slice(0, 3).map(member => (
                <div key={member.id} className="text-xs bg-secondary text-card-foreground px-3 py-1 rounded-full">
                  {member.name}
                </div>
              ))}
              {team.members.length > 3 && (
                <div className="text-xs bg-muted text-muted-foreground px-3 py-1 rounded-full">
                  +{team.members.length - 3}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>

    <div className="text-center py-8">
        <p className="text-muted-foreground">Página em desenvolvimento</p>
      </div>
    </div>
  );
}

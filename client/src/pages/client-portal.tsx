import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Calendar, Clock, FileText, Mail, Phone, User, Search, ChevronRight } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import type { Case, CaseUpdate } from "@shared/schema";
import { Link } from "wouter";

export default function ClientPortal() {
  const [clientEmail, setClientEmail] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const { data: cases, isLoading, refetch } = useQuery<Case[]>({
    queryKey: ["/api/cases/client", clientEmail],
    enabled: hasSearched && clientEmail.length > 0,
  });

  const handleSearch = () => {
    if (clientEmail.trim()) {
      setHasSearched(true);
      refetch();
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Em análise":
        return "bg-[hsl(var(--light-gold))]/20 text-[hsl(var(--dark-brown))] border-[hsl(var(--light-gold))]/30";
      case "Em andamento":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Concluído":
        return "bg-green-100 text-green-800 border-green-200";
      case "Pausado":
        return "bg-gray-100 text-gray-800 border-gray-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Alta":
        return "bg-red-100 text-red-800 border-red-200";
      case "Média":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "Baixa":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[hsl(var(--cream))] via-[hsl(var(--soft-beige))] to-[hsl(var(--warm-brown))]/10">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[hsl(var(--dark-brown))] mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Portal do Cliente
          </h1>
          <p className="text-lg text-[hsl(var(--dark-brown))]/80">
            Acompanhe o andamento dos seus casos jurídicos
          </p>
        </div>

        {/* Search Section */}
        <Card className="max-w-2xl mx-auto mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Search className="mr-2 h-5 w-5" />
              Acesso aos Casos
            </CardTitle>
            <CardDescription>
              Digite seu e-mail para visualizar seus casos
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <div className="flex-1">
                <Label htmlFor="email">E-mail</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
              </div>
              <div className="flex items-end">
                <Button onClick={handleSearch} disabled={!clientEmail.trim()}>
                  Buscar Casos
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Cases List */}
        {isLoading && (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[hsl(var(--warm-brown))]"></div>
            <p className="mt-2 text-[hsl(var(--dark-brown))]/60">Carregando casos...</p>
          </div>
        )}

        {hasSearched && !isLoading && cases && cases.length === 0 && (
          <Card className="max-w-2xl mx-auto">
            <CardContent className="text-center py-8">
              <Mail className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Nenhum caso encontrado
              </h3>
              <p className="text-gray-600">
                Não foram encontrados casos para o e-mail informado.
              </p>
            </CardContent>
          </Card>
        )}

        {cases && cases.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cases.map((caseItem: Case) => (
              <Card key={caseItem.id} className="card-elegant hover:shadow-lg transition-all duration-300 group cursor-pointer">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-2">{caseItem.title}</CardTitle>
                      <div className="flex gap-2 flex-wrap">
                        <Badge className={getStatusColor(caseItem.status)}>
                          {caseItem.status}
                        </Badge>
                        <Badge className={getPriorityColor(caseItem.priority)}>
                          {caseItem.priority}
                        </Badge>
                      </div>
                    </div>
                    <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-[hsl(var(--warm-brown))] transition-colors" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center text-sm text-[hsl(var(--dark-brown))]/70">
                      <FileText className="mr-2 h-4 w-4" />
                      {caseItem.caseType}
                    </div>
                    <div className="flex items-center text-sm text-[hsl(var(--dark-brown))]/70">
                      <Calendar className="mr-2 h-4 w-4" />
                      Iniciado em {format(new Date(caseItem.startDate), "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
                    </div>
                    {caseItem.expectedEndDate && (
                      <div className="flex items-center text-sm text-[hsl(var(--dark-brown))]/70">
                        <Clock className="mr-2 h-4 w-4" />
                        Previsão: {format(new Date(caseItem.expectedEndDate), "dd/MM/yyyy", { locale: ptBR })}
                      </div>
                    )}
                  </div>
                  <Separator className="my-4" />
                  <p className="text-sm text-[hsl(var(--dark-brown))]/80 line-clamp-3">
                    {caseItem.description}
                  </p>
                  <div className="mt-4">
                    <Link href={`/portal/case/${caseItem.id}`}>
                      <Button variant="outline" size="sm" className="w-full group-hover:bg-[hsl(var(--soft-beige))] transition-colors">
                        Ver Detalhes
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Back to Home */}
        <div className="text-center mt-12">
          <Link href="/">
            <Button variant="outline">
              Voltar ao Site
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
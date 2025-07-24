import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  FileText, 
  Mail, 
  Phone, 
  User, 
  CheckCircle, 
  AlertCircle,
  Info,
  FileCheck
} from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import type { Case, CaseUpdate } from "@shared/schema";

export default function CaseDetails() {
  const { id } = useParams();
  const caseId = id ? parseInt(id) : 0;

  const { data: caseData, isLoading: caseLoading } = useQuery<Case>({
    queryKey: ["/api/cases", caseId],
    enabled: caseId > 0,
  });

  const { data: updates, isLoading: updatesLoading } = useQuery<CaseUpdate[]>({
    queryKey: ["/api/case-updates", caseId],
    enabled: caseId > 0,
  });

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

  const getUpdateTypeIcon = (type: string) => {
    switch (type) {
      case "Documento":
        return <FileCheck className="h-4 w-4" />;
      case "Prazo":
        return <Clock className="h-4 w-4" />;
      case "Audiência":
        return <Calendar className="h-4 w-4" />;
      default:
        return <Info className="h-4 w-4" />;
    }
  };

  const getUpdateTypeColor = (type: string) => {
    switch (type) {
      case "Documento":
        return "text-blue-600 bg-blue-50";
      case "Prazo":
        return "text-orange-600 bg-orange-50";
      case "Audiência":
        return "text-purple-600 bg-purple-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  if (caseLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[hsl(var(--cream))] via-[hsl(var(--soft-beige))] to-[hsl(var(--warm-brown))]/10 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[hsl(var(--warm-brown))]"></div>
          <p className="mt-2 text-[hsl(var(--dark-brown))]/60">Carregando caso...</p>
        </div>
      </div>
    );
  }

  if (!caseData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[hsl(var(--cream))] via-[hsl(var(--soft-beige))] to-[hsl(var(--warm-brown))]/10 flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="text-center py-8">
            <AlertCircle className="mx-auto h-12 w-12 text-red-400 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Caso não encontrado
            </h3>
            <p className="text-gray-600 mb-4">
              O caso solicitado não foi encontrado.
            </p>
            <Link href="/portal">
              <Button>Voltar ao Portal</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[hsl(var(--cream))] via-[hsl(var(--soft-beige))] to-[hsl(var(--warm-brown))]/10">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center mb-8">
          <Link href="/portal">
            <Button variant="outline" size="sm" className="mr-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-[hsl(var(--dark-brown))]" style={{ fontFamily: 'Playfair Display, serif' }}>
              {caseData.title}
            </h1>
            <p className="text-[hsl(var(--dark-brown))]/60">
              Caso #{caseData.id} • {caseData.caseType}
            </p>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Case Information */}
          <div className="lg:col-span-2 space-y-6">
            {/* Status and Priority */}
            <Card>
              <CardHeader>
                <CardTitle>Status do Caso</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4 flex-wrap">
                  <Badge className={getStatusColor(caseData.status)} variant="outline">
                    {caseData.status}
                  </Badge>
                  <Badge className={getPriorityColor(caseData.priority)} variant="outline">
                    Prioridade {caseData.priority}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle>Descrição do Caso</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[hsl(var(--dark-brown))]/80 leading-relaxed">
                  {caseData.description}
                </p>
              </CardContent>
            </Card>

            {/* Timeline and Updates */}
            <Card>
              <CardHeader>
                <CardTitle>Atualizações do Caso</CardTitle>
                <CardDescription>
                  Histórico de movimentações e atualizações
                </CardDescription>
              </CardHeader>
              <CardContent>
                {updatesLoading ? (
                  <div className="text-center py-4">
                    <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-[hsl(var(--warm-brown))]"></div>
                  </div>
                ) : updates && updates.length > 0 ? (
                  <div className="space-y-4">
                    {updates.map((update: CaseUpdate, index: number) => (
                      <div key={update.id} className="flex gap-4">
                        <div className="flex-shrink-0">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getUpdateTypeColor(update.type)}`}>
                            {getUpdateTypeIcon(update.type)}
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h4 className="text-sm font-semibold text-[hsl(var(--dark-brown))]">
                              {update.title}
                            </h4>
                            <Badge variant="outline">
                              {update.type}
                            </Badge>
                          </div>
                          <p className="text-sm text-[hsl(var(--dark-brown))]/70 mt-1">
                            {update.description}
                          </p>
                          <p className="text-xs text-[hsl(var(--dark-brown))]/50 mt-2">
                            {format(new Date(update.createdAt), "dd 'de' MMMM 'de' yyyy 'às' HH:mm", { locale: ptBR })}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <FileText className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                    <p className="text-gray-600">Nenhuma atualização ainda</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Client Information */}
            <Card>
              <CardHeader>
                <CardTitle>Informações do Cliente</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center">
                  <User className="mr-3 h-4 w-4 text-[hsl(var(--warm-brown))]" />
                  <span className="text-sm">{caseData.clientName}</span>
                </div>
                <div className="flex items-center">
                  <Mail className="mr-3 h-4 w-4 text-[hsl(var(--warm-brown))]" />
                  <span className="text-sm">{caseData.clientEmail}</span>
                </div>
                {caseData.clientPhone && (
                  <div className="flex items-center">
                    <Phone className="mr-3 h-4 w-4 text-[hsl(var(--warm-brown))]" />
                    <span className="text-sm">{caseData.clientPhone}</span>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Timeline */}
            <Card>
              <CardHeader>
                <CardTitle>Cronograma</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center">
                  <Calendar className="mr-3 h-4 w-4 text-[hsl(var(--warm-brown))]" />
                  <div>
                    <p className="text-sm font-medium">Data de Início</p>
                    <p className="text-xs text-[hsl(var(--dark-brown))]/60">
                      {format(new Date(caseData.startDate), "dd/MM/yyyy", { locale: ptBR })}
                    </p>
                  </div>
                </div>
                {caseData.expectedEndDate && (
                  <div className="flex items-center">
                    <Clock className="mr-3 h-4 w-4 text-[hsl(var(--warm-brown))]" />
                    <div>
                      <p className="text-sm font-medium">Previsão de Conclusão</p>
                      <p className="text-xs text-[hsl(var(--dark-brown))]/60">
                        {format(new Date(caseData.expectedEndDate), "dd/MM/yyyy", { locale: ptBR })}
                      </p>
                    </div>
                  </div>
                )}
                {caseData.actualEndDate && (
                  <div className="flex items-center">
                    <CheckCircle className="mr-3 h-4 w-4 text-green-600" />
                    <div>
                      <p className="text-sm font-medium">Data de Conclusão</p>
                      <p className="text-xs text-[hsl(var(--dark-brown))]/60">
                        {format(new Date(caseData.actualEndDate), "dd/MM/yyyy", { locale: ptBR })}
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Contact */}
            <Card>
              <CardHeader>
                <CardTitle>Precisa de Ajuda?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-[hsl(var(--dark-brown))]/70 mb-4">
                  Entre em contato para dúvidas sobre seu caso.
                </p>
                <Button className="w-full" variant="outline">
                  <Phone className="mr-2 h-4 w-4" />
                  Entrar em Contato
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
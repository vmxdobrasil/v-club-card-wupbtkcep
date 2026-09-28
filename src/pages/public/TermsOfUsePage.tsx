import { Link } from 'react-router-dom'
import { BrandLogo } from '@/components/landing/BrandLogo'
import { FileText, ArrowLeft, Mail, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function TermsOfUsePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <BrandLogo />
          </Link>
          <Button asChild variant="ghost" size="sm">
            <Link to="/" className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" /> Voltar ao Início
            </Link>
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 md:p-12 space-y-8">
          <div className="flex items-center gap-3 text-blue-600 font-medium">
            <FileText className="w-6 h-6" />
            <span>Condições Gerais de Contratação</span>
          </div>

          <div className="border-b pb-6 space-y-2">
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Termos de Uso
            </h1>
            <p className="text-slate-500 text-sm">
              Última atualização: {new Date().toLocaleDateString('pt-BR')} | Plataforma V CLUB CARD
            </p>
          </div>

          <section className="space-y-4 text-slate-700 leading-relaxed text-sm md:text-base">
            <h2 className="text-xl font-bold text-slate-900">1. Objeto e Aceitação</h2>
            <p>
              Estes Termos de Uso regulam o acesso e a utilização dos serviços oferecidos pela{' '}
              <strong>V CLUB CARD</strong>, incluindo a emissão, utilização e administração de
              cartões private label e co-branded (físicos e virtuais), painéis de gestão para
              empresas e estabelecimentos parceiros credenciados, e serviços de cobrança integrada.
            </p>
            <p>
              Ao acessar, cadastrar-se ou utilizar qualquer funcionalidade do aplicativo ou portal V
              CLUB CARD, o usuário (titular, empresa ou lojista) declara ter lido, compreendido e
              aceitado expressamente os presentes Termos.
            </p>
          </section>

          <section className="space-y-4 text-slate-700 leading-relaxed text-sm md:text-base">
            <h2 className="text-xl font-bold text-slate-900">
              2. Cadastro e Responsabilidades do Usuário
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                O usuário compromete-se a fornecer informações verdadeiras, completas e atualizadas
                no momento do cadastro (nome/razão social, CPF/CNPJ, e-mail, telefone e endereço).
              </li>
              <li>
                As credenciais de login, senhas e códigos de autenticação são estritamente pessoais
                e intransferíveis. O titular é o único responsável pela guarda e confidencialidade
                de sua senha.
              </li>
              <li>
                Qualquer suspeita de uso indevido, perda ou extravio do cartão deve ser comunicada
                de imediato através dos canais oficiais de suporte para bloqueio preventivo.
              </li>
            </ul>
          </section>

          <section className="space-y-4 text-slate-700 leading-relaxed text-sm md:text-base">
            <h2 className="text-xl font-bold text-slate-900">
              3. Utilização do Cartão e Meios de Pagamento
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Cartão Private Label / Co-Branded:</strong> Destinado à realização de
                compras na rede credenciada e estabelecimentos conveniados, conforme o limite de
                crédito atribuído pela empresa emissora.
              </li>
              <li>
                <strong>Cartão Virtual:</strong> Ferramenta adicional gerada no aplicativo para
                garantir maior segurança em transações remotas e compras digitais.
              </li>
              <li>
                <strong>Liquidação Financeira (Asaas):</strong> As cobranças de faturas, boletos e
                chaves PIX são processadas de forma segura e transparente por parceiros autorizados
                pelo Banco Central do Brasil.
              </li>
            </ul>
          </section>

          <section className="space-y-4 text-slate-700 leading-relaxed text-sm md:text-base">
            <h2 className="text-xl font-bold text-slate-900">4. Práticas Proibidas</h2>
            <p>É expressamente vedado ao usuário:</p>
            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              {[
                'Uso de dados de terceiros sem autorização prévia;',
                'Tentativas de engenharia reversa ou violação do código do app;',
                'Fraude, estelionato ou lavagem de capitais;',
                'Compartilhamento de senhas de acesso bancário;',
                'Comercialização não autorizada de benefícios;',
                'Manipulação indevida de saldos ou limites.',
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2 bg-slate-100 p-3 rounded-lg text-xs md:text-sm"
                >
                  <CheckCircle2 className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4 text-slate-700 leading-relaxed text-sm md:text-base">
            <h2 className="text-xl font-bold text-slate-900">5. Modificações dos Termos</h2>
            <p>
              A V CLUB CARD reserva-se o direito de atualizar ou alterar estes termos periodicamente
              para refletir melhorias técnicas, adequações jurídicas ou novas funcionalidades. As
              atualizações serão notificadas com antecedência no aplicativo ou por e-mail.
            </p>
          </section>

          <section className="space-y-4 text-slate-700 leading-relaxed text-sm md:text-base bg-slate-50 p-6 rounded-xl border border-slate-200">
            <h2 className="text-xl font-bold text-slate-900">6. Canal de Atendimento e Foro</h2>
            <p>
              Dúvidas, reclamações ou solicitações relacionadas a estes Termos de Uso podem ser
              enviadas para:
            </p>
            <div className="space-y-2 text-slate-800 font-medium">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-600" />
                <span>suporte@vclubcard.com.br</span>
              </div>
              <p className="text-xs text-slate-500 pt-2">
                Estes termos são regidos pelas leis da República Federativa do Brasil.
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

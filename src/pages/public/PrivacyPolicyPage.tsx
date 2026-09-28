import { Link } from 'react-router-dom'
import { BrandLogo } from '@/components/landing/BrandLogo'
import { ShieldCheck, ArrowLeft, Mail, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function PrivacyPolicyPage() {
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
          <div className="flex items-center gap-3 text-emerald-600 font-medium">
            <ShieldCheck className="w-6 h-6" />
            <span>Transparência e Segurança LGPD</span>
          </div>

          <div className="border-b pb-6 space-y-2">
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Política de Privacidade
            </h1>
            <p className="text-slate-500 text-sm">
              Última atualização: {new Date().toLocaleDateString('pt-BR')} | V CLUB CARD Soluções em
              Meios de Pagamento
            </p>
          </div>

          <section className="space-y-4 text-slate-700 leading-relaxed text-sm md:text-base">
            <h2 className="text-xl font-bold text-slate-900">1. Introdução e Compromisso</h2>
            <p>
              A <strong>V CLUB CARD</strong> está comprometida com a proteção e sigilo da
              privacidade dos dados de todos os usuários, empresas parceiras, credenciadas e
              titulares de cartões. Esta Política de Privacidade descreve de forma clara e
              transparente como coletamos, tratamos, armazenamos e protegemos as suas informações em
              conformidade estrita com a{' '}
              <strong>Lei Geral de Proteção de Dados (Lei nº 13.709/2018 - LGPD)</strong> e as
              normas vigentes do Sistema Financeiro Nacional.
            </p>
          </section>

          <section className="space-y-4 text-slate-700 leading-relaxed text-sm md:text-base">
            <h2 className="text-xl font-bold text-slate-900">2. Dados Pessoais Coletados</h2>
            <p>
              Para a prestação segura dos nossos serviços de emissão de cartão private
              label/co-branded e gestão de pagamentos, coletamos apenas os dados estritamente
              necessários:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Dados Cadastrais e de Identificação:</strong> Nome completo, data de
                nascimento, CPF, documento de identificação (RG/CNH), endereço residencial/comercial
                completo, CEP, número de telefone e e-mail.
              </li>
              <li>
                <strong>Dados Empresariais (quando aplicável):</strong> Razão social, nome fantasia,
                CNPJ, endereço da sede, ramo de atividade e dados do representante legal.
              </li>
              <li>
                <strong>Dados Financeiros e de Transações:</strong> Histórico de compras com o
                cartão V CLUB CARD, valores transacionados, limite atribuído e disponível, faturas,
                comprovantes de pagamento (PIX, boleto ou cartão) e dados processados pelo gateway
                Asaas para liquidação financeira.
              </li>
              <li>
                <strong>Dados Técnicos e de Navegação:</strong> Informações de dispositivo móvel,
                sistema operacional, endereço IP, registros de data e hora de acesso para
                autenticação segura e auditoria contra fraudes.
              </li>
            </ul>
          </section>

          <section className="space-y-4 text-slate-700 leading-relaxed text-sm md:text-base">
            <h2 className="text-xl font-bold text-slate-900">
              3. Finalidade do Tratamento dos Dados
            </h2>
            <p>Os dados coletados são utilizados exclusivamente para:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                Emissão, validação, gestão e entrega dos cartões físicos e cartões virtuais V CLUB
                CARD;
              </li>
              <li>
                Processamento seguro de pagamentos e liquidação de recebíveis via integração
                financeira Asaas;
              </li>
              <li>
                Análise de risco, combate a fraudes e conformidade com as diretrizes regulatórias e
                bancárias;
              </li>
              <li>
                Atendimento ao titular, suporte técnico, recuperação de senha e comunicados
                essenciais sobre a conta e faturas;
              </li>
              <li>
                Personalização do catálogo de produtos e benefícios concedidos pela rede de lojas
                parceiras.
              </li>
            </ul>
          </section>

          <section className="space-y-4 text-slate-700 leading-relaxed text-sm md:text-base">
            <h2 className="text-xl font-bold text-slate-900">
              4. Compartilhamento Seguro de Informações
            </h2>
            <p>
              A <strong>V CLUB CARD não vende, não aluga e não comercializa</strong> dados pessoais
              a terceiros. O compartilhamento ocorre única e exclusivamente quando necessário com:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                Instituições financeiras e processadoras de pagamento parceiras (como Asaas Gestão
                Financeira) para liquidação de cobranças;
              </li>
              <li>
                Bureaus de crédito e serviços de prevenção à fraude estritamente autorizados por
                lei;
              </li>
              <li>
                Autoridades judiciais, fiscais ou regulatórias competentes mediante obrigação legal
                ou ordem expressa.
              </li>
            </ul>
          </section>

          <section className="space-y-4 text-slate-700 leading-relaxed text-sm md:text-base">
            <h2 className="text-xl font-bold text-slate-900">5. Segurança e Retenção dos Dados</h2>
            <p>
              Adotamos elevados padrões de cibersegurança: criptografia de ponta a ponta em trânsito
              (TLS 1.3 / HTTPS) e repouso, políticas de controle de acesso restrito baseadas em
              privilégios mínimos, registros auditáveis de log e proteções robustas contra acessos
              não autorizados. Os dados são mantidos pelo período necessário para cumprimento de
              exigências contratuais, legais e regulatórias do Banco Central e Receita Federal.
            </p>
          </section>

          <section className="space-y-4 text-slate-700 leading-relaxed text-sm md:text-base">
            <h2 className="text-xl font-bold text-slate-900">6. Direitos do Titular (LGPD)</h2>
            <p>
              Conforme o art. 18 da LGPD, você possui o direito de confirmar a existência de
              tratamento, acessar seus dados, corrigir dados incompletos ou desatualizados,
              solicitar a anonimização, bloqueio ou eliminação de dados dispensáveis e revogar seu
              consentimento quando cabível.
            </p>
          </section>

          <section className="space-y-4 text-slate-700 leading-relaxed text-sm md:text-base bg-slate-50 p-6 rounded-xl border border-slate-200">
            <h2 className="text-xl font-bold text-slate-900">
              7. Encarregado de Dados (DPO) e Contato
            </h2>
            <p>
              Para exercer seus direitos de privacidade ou esclarecer dúvidas sobre esta política,
              fale diretamente com a nossa equipe de privacidade:
            </p>
            <div className="space-y-2 text-slate-800 font-medium">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-600" />
                <span>E-mail: privacidade@vclubcard.com.br / suporte@vclubcard.com.br</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-600" />
                <span>Central de Atendimento: 0800 123 4567</span>
              </div>
              <p className="text-xs text-slate-500 pt-2">
                V CLUB CARD Soluções em Meios de Pagamento Ltda. — Todos os direitos reservados.
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

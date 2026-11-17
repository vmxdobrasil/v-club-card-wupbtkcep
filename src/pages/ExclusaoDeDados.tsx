import { Link } from 'react-router-dom'
import { ArrowLeft, Mail, Phone, Trash2, ShieldCheck } from 'lucide-react'

export default function ExclusaoDeDados() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="mx-auto max-w-3xl px-6 py-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> Início
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          V Club Card
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">
          Exclusão de conta e dados pessoais
        </h1>
        <p className="mt-3 text-muted-foreground">
          Você pode solicitar a exclusão dos seus dados a qualquer momento, sem custo e sem
          justificar, conforme a LGPD (Lei nº 13.709/2018).
        </p>

        <div className="mt-10 space-y-4">
          <div className="rounded-lg border p-6">
            <div className="flex items-start gap-4">
              <Mail className="mt-1 h-6 w-6 shrink-0 text-primary" />
              <div>
                <h2 className="font-semibold">Opção 1 — Por e-mail</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Escreva para <strong>contato@vclubcard.com.br</strong> com o assunto{' '}
                  <strong>"Excluir meus dados"</strong>, informando o CPF ou o e-mail vinculado ao
                  seu cartão.
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Prazo de resposta: até 15 dias.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-lg border p-6">
            <div className="flex items-start gap-4">
              <Phone className="mt-1 h-6 w-6 shrink-0 text-primary" />
              <div>
                <h2 className="font-semibold">Opção 2 — Pelo estabelecimento</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Se você é titular de cartão, pode pedir a exclusão diretamente na loja ou empresa
                  onde fez o cadastro. O parceiro encaminha a solicitação para nós.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-lg border bg-muted/30 p-6">
          <div className="flex items-start gap-4">
            <Trash2 className="mt-1 h-6 w-6 shrink-0 text-muted-foreground" />
            <div>
              <h2 className="font-semibold">O que é apagado</h2>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                <li>Dados cadastrais: nome, CPF, e-mail, telefone, endereço</li>
                <li>Histórico de compras e uso do cartão no aplicativo</li>
                <li>Preferências e configurações da conta</li>
              </ul>
              <p className="mt-3 text-sm text-muted-foreground">
                <strong>Exceção legal:</strong> registros de transações financeiras são mantidos por
                5 anos, conforme exigência fiscal (art. 173 do CTN) e do Banco Central. Esses dados
                ficam com acesso restrito e não são usados para qualquer outra finalidade.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-lg border border-primary/20 bg-primary/5 p-6">
          <div className="flex items-start gap-4">
            <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-primary" />
            <div>
              <h2 className="font-semibold">Seus outros direitos</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Além da exclusão, você pode solicitar confirmação, acesso, correção e portabilidade
                dos seus dados, pelo mesmo canal.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 text-sm text-muted-foreground">
          <p>
            Entenda como tratamos seus dados na{' '}
            <Link to="/politica-de-privacidade" className="text-primary underline">
              Política de Privacidade
            </Link>{' '}
            e nos{' '}
            <Link to="/termos-de-uso" className="text-primary underline">
              Termos de Uso
            </Link>
            .
          </p>
        </div>
      </main>
    </div>
  )
}

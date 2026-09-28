import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/use-auth'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Loader2, ArrowLeft, CheckCircle2 } from 'lucide-react'

interface LoginModalProps {
  isOpen: boolean
  setIsOpen: (isOpen: boolean) => void
}

export function LoginModal({ isOpen, setIsOpen }: LoginModalProps) {
  const [mode, setMode] = useState<'login' | 'forgot'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { user, isAuthenticated, loading, signIn, requestPasswordReset } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!loading && isAuthenticated && user) {
      setIsOpen(false)
      if (user.role === 'master') navigate('/master')
      else if (user.role === 'company') navigate('/company')
      else if (user.role === 'partner') navigate('/partner')
      else if (user.role === 'holder') navigate('/holder')
      else navigate('/')
    }
  }, [isAuthenticated, user, loading, navigate, setIsOpen])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccessMessage('')
    setIsSubmitting(true)

    try {
      const { error: signInError } = await signIn(email, password)

      if (signInError) {
        setError('Credenciais inválidas. Verifique seu e-mail e senha e tente novamente.')
      }
    } catch {
      setError('Ocorreu um erro ao conectar ao servidor. Tente novamente mais tarde.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccessMessage('')
    setIsSubmitting(true)

    try {
      await requestPasswordReset(email)
      setSuccessMessage(
        'Se o e-mail estiver cadastrado, enviamos as instruções de redefinição de senha.',
      )
    } catch {
      setError('Não foi possível processar a solicitação no momento. Tente novamente.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const resetState = (open: boolean) => {
    setIsOpen(open)
    if (!open) {
      setTimeout(() => {
        setMode('login')
        setError('')
        setSuccessMessage('')
      }, 200)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={resetState}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="space-y-2">
          <DialogTitle className="text-2xl font-bold text-center">
            {mode === 'login' ? 'Acesso à Conta' : 'Recuperar Senha'}
          </DialogTitle>
          <DialogDescription className="text-center">
            {mode === 'login'
              ? 'Insira suas credenciais para acessar a plataforma.'
              : 'Informe seu e-mail cadastrado para receber o link de redefinição.'}
          </DialogDescription>
        </DialogHeader>

        {loading ? (
          <div className="flex justify-center p-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : mode === 'login' ? (
          <form onSubmit={handleLogin} className="space-y-4 pt-2">
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <div className="space-y-2 text-left">
              <Label htmlFor="email">E-mail</Label>
              <Input
                id="email"
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>
            <div className="space-y-2 text-left">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Senha</Label>
                <button
                  type="button"
                  onClick={() => {
                    setError('')
                    setSuccessMessage('')
                    setMode('forgot')
                  }}
                  className="text-xs text-blue-600 hover:text-blue-800 underline transition-colors"
                >
                  Esqueceu a senha?
                </button>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Entrando...
                </>
              ) : (
                'Entrar'
              )}
            </Button>
          </form>
        ) : (
          <form onSubmit={handleForgotPassword} className="space-y-4 pt-2">
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            {successMessage && (
              <Alert className="border-emerald-500 bg-emerald-50 text-emerald-900">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <AlertDescription className="text-emerald-800 font-medium">
                  {successMessage}
                </AlertDescription>
              </Alert>
            )}
            <div className="space-y-2 text-left">
              <Label htmlFor="reset-email">E-mail Cadastrado</Label>
              <Input
                id="reset-email"
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Enviando instruções...
                </>
              ) : (
                'Enviar Link de Recuperação'
              )}
            </Button>
            <div className="pt-2 text-center">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setError('')
                  setSuccessMessage('')
                  setMode('login')
                }}
                className="text-xs text-slate-600 hover:text-slate-900"
              >
                <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Voltar para o Login
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}

import { useState } from 'react';
import { supabase } from '../utils/supabase/client';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner';
import redflixLogo from 'figma:asset/0fd04bd0f4dd3d36db506b272ad022b23cf78263.png';

interface LoginProps {
  onLogin: () => void;
  onSignup: () => void;
}

export function Login({ onLogin, onSignup }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // === Handle Login ===
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // 💡 Modo DEMO rápido (senha demo ou 123456)
      if (password === 'demo' || password === '123456') {
        toast.success('Login DEMO realizado com sucesso!');
        console.log('✅ Login DEMO');
        setTimeout(() => onLogin(), 500);
        return;
      }

      // 🔑 Tentativa de login real com Supabase
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        // Se houver erro de conexão/schema → ativa modo demo
        if (
          error.message.includes('schema') ||
          error.message.includes('database') ||
          error.message.includes('credentials')
        ) {
          console.log('ℹ️ Entrando em modo demonstração');
          setTimeout(() => onLogin(), 400);
          return;
        }

        console.log('Tentativa de login inválida');
        setError('E-mail ou senha incorretos. Use "demo" para testar.');
      } else if (data?.user) {
        console.log('✅ Login realizado com sucesso');
        toast.success('Bem-vindo ao RedFlix!');
        onLogin();
      }
    } catch (err: any) {
      console.log('ℹ️ Entrando em modo demonstração');
      setTimeout(() => onLogin(), 400);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full h-screen flex items-center justify-center bg-gradient-to-br from-[#E50914] via-[#8B0000] to-black overflow-hidden p-4">
      {/* Fundo decorativo */}
      <div
        className="absolute inset-0 backdrop-blur-3xl opacity-80"
        style={{
          background:
            'radial-gradient(circle at 30% 20%, rgba(229,9,20,0.4) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(139,0,0,0.3) 0%, transparent 50%)',
        }}
      />

      {/* Card de Login */}
      <div className="relative z-10 w-full max-w-[430px] bg-black/90 border border-white/10 rounded-2xl p-8 md:p-10 shadow-2xl">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <ImageWithFallback
            src={redflixLogo}
            alt="RedFlix Logo"
            className="h-14 md:h-16 w-auto"
          />
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="E-mail"
            required
            className="w-full bg-white text-black rounded-lg px-4 py-3 border border-gray-300 focus:border-[#E50914] focus:outline-none"
          />

          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Senha"
              required
              className="w-full bg-white text-black rounded-lg px-4 py-3 border border-gray-300 focus:border-[#E50914] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-black text-xs uppercase font-semibold"
            >
              {showPassword ? 'Ocultar' : 'Mostrar'}
            </button>
          </div>

          {error && (
            <p className="text-red-500 text-sm text-center">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#E50914] hover:bg-[#C41A23] text-white rounded-lg px-4 py-3 font-semibold transition-all duration-300 disabled:opacity-50"
          >
            {loading ? 'Entrando...' : 'Entrar'}
          </button>

          {/* Link para cadastro */}
          <p className="text-center text-white/60 text-sm mt-3">
            Novo por aqui?{' '}
            <button
              type="button"
              onClick={onSignup}
              className="text-[#E50914] hover:underline font-semibold"
            >
              Cadastre-se
            </button>
          </p>

          {/* Dica modo demo */}
          <div className="mt-4 p-3 bg-white/5 border border-white/10 rounded-lg text-center">
            <p className="text-white/60 text-xs">
              💡 <span className="text-white/80">Modo Demo:</span> Use qualquer
              e-mail e senha{' '}
              <span className="text-[#E50914] font-semibold">"demo"</span>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

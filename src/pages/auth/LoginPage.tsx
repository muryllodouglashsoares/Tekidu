import { useId, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FirebaseError } from "firebase/app";
import { useAuth } from "@/contexts/AuthContext";
import { resolveLoginKey } from "@/services/users/userService";
import { AlertCircle, ArrowLeft, Eye, EyeOff, Moon, ShieldCheck, Sun } from "lucide-react";
import { BrandLockup } from "@/components/ui/BrandMark";
import { useTheme } from "@/contexts/ThemeContext";

// Mapeia códigos de erro do Firebase Auth para mensagens em português,
// sem revelar se o problema foi o e-mail ou a senha (boa prática de
// segurança: não confirmar se um e-mail existe na base).
function mapAuthError(error: unknown): string {
  if (error instanceof FirebaseError) {
    switch (error.code) {
      case "auth/invalid-credential":
      case "auth/user-not-found":
      case "auth/wrong-password":
        return "E-mail ou senha incorretos.";
      case "auth/too-many-requests":
        return "Muitas tentativas. Aguarde um momento e tente novamente.";
      case "auth/invalid-email":
        return "Informe um e-mail válido.";
      default:
        return "Não foi possível entrar. Tente novamente.";
    }
  }
  return "Não foi possível entrar. Tente novamente.";
}

type LoginMode = "normal" | "firstAccess";

// ── Peças visuais locais ────────────────────────────────────────────────
// O Login tem formas próprias (raio de 8px, campos altos, rótulo acima)
// que divergem dos `Input`/`Button` do app interno (cantos de 16px /
// pílula); por isso os campos e o botão ficam aqui, sem tocar nos
// componentes compartilhados.
const FIELD_CLS =
  "h-[52px] w-full rounded-lg border border-ink-500 bg-surface px-3.5 text-base text-ink900 " +
  "placeholder:text-ink-400 transition-colors focus:border-ink-700 focus:outline-none focus:ring-2 focus:ring-ink-700/30 " +
  "disabled:cursor-not-allowed disabled:opacity-60 lg:h-12";

interface FieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: "text" | "email" | "password";
  autoComplete?: string;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  inputMode?: "text" | "email";
  suffix?: ReactNode;
}

function Field({ label, value, onChange, type = "text", suffix, ...rest }: FieldProps) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink900">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${FIELD_CLS} ${suffix ? "pr-12" : ""}`}
          {...rest}
        />
        {suffix}
      </div>
    </div>
  );
}

function PasswordField({ label, value, onChange, ...rest }: Omit<FieldProps, "type" | "suffix">) {
  const [visible, setVisible] = useState(false);
  return (
    <Field
      label={label}
      value={value}
      onChange={onChange}
      type={visible ? "text" : "password"}
      suffix={
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Ocultar senha" : "Mostrar senha"}
          aria-pressed={visible}
          className="absolute right-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-md text-ink-600 transition-colors hover:text-ink900"
        >
          {visible ? <EyeOff className="h-5 w-5" aria-hidden="true" /> : <Eye className="h-5 w-5" aria-hidden="true" />}
        </button>
      }
      {...rest}
    />
  );
}

function SubmitButton({ loading, children }: { loading: boolean; children: ReactNode }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="inline-flex h-[52px] w-full items-center justify-center gap-2.5 rounded-lg bg-ink-700 text-base font-semibold text-white transition-colors hover:bg-ink-800 active:bg-ink-900 disabled:cursor-not-allowed disabled:opacity-70 dark:text-paper"
    >
      {loading && (
        <span
          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          aria-hidden="true"
        />
      )}
      {children}
    </button>
  );
}

function ErrorBanner({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-2.5 rounded-lg border border-danger-500/40 bg-danger-50 px-3.5 py-3 text-sm text-danger-600"
    >
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}

const TABS: { mode: LoginMode; label: string }[] = [
  { mode: "normal", label: "Entrar" },
  { mode: "firstAccess", label: "Primeiro acesso" },
];

export function LoginPage() {
  const { signIn } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const [mode, setMode] = useState<LoginMode>("normal");

  // Modo normal (uso já estabelecido: e-mail + senha definitiva).
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Modo primeiro acesso: matrícula (aluno) ou chave
  // de 8 caracteres (professor) + a senha temporária recebida por
  // e-mail. O Firebase Authentication só autentica por e-mail, então
  // primeiro resolvemos "identificador → e-mail" via `resolveLoginKey`
  // (leitura anônima e estreita de `loginKeys/{loginKey}` — ver
  // `firestore.rules`) e só então chamamos `signIn`.
  const [loginKeyInput, setLoginKeyInput] = useState("");
  const [tempPassword, setTempPassword] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const redirectTo = (location.state as { from?: Location })?.from?.pathname ?? "/dashboard";

  function switchMode(next: LoginMode) {
    setMode(next);
    setError(null);
  }

  async function handleNormalSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await signIn(email, password);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(mapAuthError(err));
    } finally {
      setLoading(false);
    }
  }

  async function handleFirstAccessSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    const key = loginKeyInput.trim();
    if (!key || !tempPassword) {
      setError("Informe a matrícula (ou chave) e a senha temporária.");
      return;
    }

    setLoading(true);
    try {
      const resolved = await resolveLoginKey(key);
      if (!resolved) {
        setError("Matrícula/chave inválida. Verifique o e-mail recebido ou fale com um administrador.");
        return;
      }
      if (resolved.expired) {
        // Aviso de UX — ver limitação documentada em
        // `resolveLoginKey`/`FIREBASE_SETUP.md`: sem Cloud Functions,
        // isto não invalida a senha de fato no Firebase Authentication.
        setError(
          "Esta credencial temporária expirou. Fale com um administrador para receber uma nova."
        );
        return;
      }
      // A partir daqui é um login normal (e-mail resolvido + senha
      // temporária) — `ProtectedRoute` cuida de redirecionar para
      // "/primeiro-acesso" automaticamente após o login bem-sucedido,
      // porque `mustSetPassword` ainda é `true` nesta conta.
      await signIn(resolved.email, tempPassword);
      navigate("/primeiro-acesso", { replace: true });
    } catch (err) {
      setError(mapAuthError(err));
    } finally {
      setLoading(false);
    }
  }

  const tabRefs = useRef<Record<LoginMode, HTMLButtonElement | null>>({ normal: null, firstAccess: null });

  function onTabKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight" && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const next: LoginMode =
      e.key === "Home" ? "normal" : e.key === "End" ? "firstAccess" : mode === "normal" ? "firstAccess" : "normal";
    switchMode(next);
    tabRefs.current[next]?.focus();
  }

  const isDark = theme === "dark";
  const themeLabel = isDark ? "Ativar modo claro" : "Ativar modo escuro";
  const ThemeToggle = (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={themeLabel}
      title={themeLabel}
      className="flex h-11 w-11 items-center justify-center rounded-lg text-ink-600 transition-colors hover:bg-ink-100 hover:text-ink900"
    >
      {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );

  const year = new Date().getFullYear();
  const Trust = (
    <p className="flex items-center gap-2 text-sm text-ink-600">
      <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
      Dados protegidos · LGPD
    </p>
  );

  return (
    <div className="min-h-screen bg-paper font-sans lg:grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      {/* Apresentação — em desktop ocupa a coluna esquerda; em mobile é só
          uma barra de marca + título compacto acima do formulário. */}
      <section className="flex flex-col px-5 pb-8 pt-3 sm:px-8 lg:min-h-screen lg:justify-between lg:p-14 xl:p-20">
        <div className="flex items-center justify-between">
          <Link to="/" aria-label="Tekidu — voltar ao início" className="rounded-md">
            <BrandLockup markClassName="h-8 w-8 lg:h-10 lg:w-10" wordmarkClassName="text-xl lg:text-2xl" className="gap-2.5" />
          </Link>
          <div className="lg:hidden">{ThemeToggle}</div>
        </div>

        <div className="mt-8 lg:mt-0">
          <h1 className="font-heading text-[2.25rem] font-semibold leading-[1.1] tracking-[-0.025em] text-ink900 lg:text-6xl lg:leading-[1.04] xl:text-[4.5rem]">
            Entrar no Tekidu
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink-600 lg:mt-6 lg:text-xl lg:leading-relaxed">
            Acompanhe notas, frequência e a evolução dos estudantes em um só lugar.
          </p>
        </div>

        <div className="hidden lg:block">{Trust}</div>
      </section>

      {/* Formulário */}
      <section className="flex flex-col border-t border-line bg-surface px-5 pb-8 pt-7 sm:px-8 lg:min-h-screen lg:border-l lg:border-t-0 lg:p-14 xl:px-16">
        <div className="mb-10 hidden items-center justify-between lg:flex">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-md text-[0.9375rem] font-medium text-ink-600 transition-colors hover:text-ink900"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Voltar ao início
          </Link>
          {ThemeToggle}
        </div>

        <div className="mx-auto w-full max-w-md lg:my-auto lg:mx-0 lg:max-w-none">
          <div
            role="tablist"
            aria-label="Forma de acesso"
            onKeyDown={onTabKeyDown}
            className="flex gap-6 border-b border-line"
          >
            {TABS.map((t) => {
              const selected = mode === t.mode;
              return (
                <button
                  key={t.mode}
                  ref={(el) => {
                    tabRefs.current[t.mode] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`login-tab-${t.mode}`}
                  aria-selected={selected}
                  aria-controls={`login-panel-${t.mode}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => switchMode(t.mode)}
                  className={`-mb-px min-h-12 border-b-2 px-0.5 text-base font-semibold transition-colors ${
                    selected
                      ? "border-ink-700 text-ink900"
                      : "border-transparent text-ink-600 hover:text-ink900"
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>

          {mode === "normal" ? (
            <div role="tabpanel" id="login-panel-normal" aria-labelledby="login-tab-normal" className="pt-8">
              <h2 className="font-heading text-2xl font-semibold tracking-tight text-ink900">Acesse sua conta</h2>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-600">
                Use o e-mail e a senha já cadastrados para acessar sua conta.
              </p>

              <form onSubmit={handleNormalSubmit} aria-busy={loading} className="mt-7 space-y-5">
                <Field
                  label="E-mail"
                  type="email"
                  value={email}
                  onChange={setEmail}
                  placeholder="voce@escola.com.br"
                  autoComplete="email"
                  inputMode="email"
                  required
                  disabled={loading}
                />
                <PasswordField
                  label="Senha"
                  value={password}
                  onChange={setPassword}
                  autoComplete="current-password"
                  required
                  disabled={loading}
                />
                {error && <ErrorBanner message={error} />}
                <SubmitButton loading={loading}>{loading ? "Entrando…" : "Entrar"}</SubmitButton>
                <p className="text-center">
                  <Link
                    to="/esqueci-a-senha"
                    className="inline-flex min-h-11 items-center text-[0.9375rem] font-medium text-ink-700 underline underline-offset-4 hover:text-ink-800"
                  >
                    Esqueci minha senha
                  </Link>
                </p>
              </form>
            </div>
          ) : (
            <div role="tabpanel" id="login-panel-firstAccess" aria-labelledby="login-tab-firstAccess" className="pt-8">
              <h2 className="font-heading text-2xl font-semibold tracking-tight text-ink900">
                Defina seu primeiro acesso
              </h2>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-600">
                Use a matrícula (aluno) ou a chave de acesso (professor) e a senha temporária que você recebeu por
                e-mail.
              </p>

              <form onSubmit={handleFirstAccessSubmit} aria-busy={loading} className="mt-7 space-y-5">
                <Field
                  label="Matrícula ou chave de acesso"
                  value={loginKeyInput}
                  onChange={setLoginKeyInput}
                  autoComplete="username"
                  required
                  disabled={loading}
                />
                <PasswordField
                  label="Senha temporária"
                  value={tempPassword}
                  onChange={setTempPassword}
                  autoComplete="current-password"
                  required
                  disabled={loading}
                />
                {error && <ErrorBanner message={error} />}
                <SubmitButton loading={loading}>{loading ? "Verificando…" : "Continuar"}</SubmitButton>
              </form>
            </div>
          )}
        </div>

        <div className="mx-auto mt-10 w-full max-w-md space-y-4 lg:mx-0 lg:max-w-none">
          <div className="lg:hidden">{Trust}</div>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-line pt-4 text-sm text-ink-600">
            <span>© {year} Tekidu</span>
            <span className="flex items-center gap-5">
              <a href="mailto:suporte@tekidu.com.br" className="inline-flex min-h-9 items-center transition-colors hover:text-ink900 hover:underline">
                Suporte
              </a>
              <a href="#" className="inline-flex min-h-9 items-center transition-colors hover:text-ink900 hover:underline">
                Privacidade
              </a>
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}

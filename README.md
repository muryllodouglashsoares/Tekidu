# Tekidu — gestão e acompanhamento acadêmico

Notas, frequência, boletim, turmas e comunicados costumam ficar em planilhas e sistemas separados. O Tekidu reúne tudo em um só ambiente, com quatro experiências distintas: **administrador**, **professor**, **estudante** e **responsável**.

**[Acessar a aplicação](https://tekidu.pages.dev/)** · [Estudo de caso](https://portfolio-c1u.pages.dev/projects/tekidu)

<p>
  <img src="docs/screenshots/landing-page.png" alt="Página inicial do Tekidu" width="49%">
  <img src="docs/screenshots/dashboard.png" alt="Dashboard do estudante" width="49%">
</p>
<p>
  <img src="docs/screenshots/meu-desempenho.png" alt="Evolução do desempenho por bimestre" width="49%">
  <img src="docs/screenshots/avisos.png" alt="Portal de avisos" width="49%">
</p>

## Sumário

- [Perfis](#perfis)
- [Recursos](#recursos)
- [Arquitetura e segurança](#arquitetura-e-segurança)
- [Stack](#stack)
- [Como rodar localmente](#como-rodar-localmente)
- [Scripts](#scripts)
- [Deploy](#deploy)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Documentação](#documentação)
- [Estado do projeto](#estado-do-projeto)
- [Licença](#licença)

## Perfis

| Perfil | O que pode fazer |
| --- | --- |
| **Administrador** | Gerencia alunos, responsáveis, professores, turmas e disciplinas; lança notas e frequência; analisa justificativas; publica avisos e eventos; consulta relatórios e o histórico de auditoria |
| **Professor** | Acompanha suas turmas e alunos; lança notas e frequência; analisa justificativas de falta; publica avisos; gera relatórios; conversa com estudantes |
| **Estudante** | Consulta boletim, disciplinas, frequência e desempenho; envia justificativas de falta; conversa com professores; vê avisos e calendário |
| **Responsável** | Acompanha boletim e frequência dos estudantes vinculados, em **somente leitura**; vê avisos e calendário |

## Recursos

**Acadêmico**

- Notas com média ponderada, boletim e frequência por sessão.
- Recuperação e segunda chamada sem sobrescrever a nota original.
- Justificativas de falta com imagem ou PDF anexado.
- Gráficos de evolução por bimestre.
- Exportação do boletim em **PDF** e de frequência e relatórios em **Excel/PDF**.

**Comunicação**

- Avisos com categoria e prioridade, e calendário acadêmico.
- Mensagens entre professor e estudante.
- Notificações no aplicativo e **Web Push**.

**Experiência**

- **PWA instalável**, com navegação própria para celular.
- Modo escuro e **painel de acessibilidade** (tamanho do texto, contraste, movimento e leitura).
- Busca global com `Ctrl+K` / `⌘K`.
- Primeiro acesso com credencial temporária enviada por e-mail e recuperação de senha.

## Arquitetura e segurança

```mermaid
flowchart LR
  UI["React SPA / PWA"] --> Auth["Firebase Auth"]
  UI --> DB[("Cloud Firestore<br/>+ Security Rules")]
  UI --> Fn["Cloudflare Pages Functions"]
  Fn --> Mail["EmailJS"]
  Fn --> FCM["Firebase Cloud Messaging"]
  Fn --> DB
```

- **Autorização no banco.** As permissões são aplicadas nas [Firestore Security Rules](firestore.rules), e não apenas escondidas na interface.
- **Regras testadas.** Uma suíte com Vitest e Firebase Emulator cobre acessos permitidos e negados, incluindo justificativas, chat e o acesso do responsável.
- **Código carregado sob demanda.** As páginas específicas de cada perfil usam `React.lazy`.
- **Auditoria.** Alterações sensíveis são registradas de forma assíncrona em um log que só o administrador lê e que não pode ser editado nem apagado pelo cliente.
- **Sem Cloud Functions nem Storage.** O servidor se resume a duas Pages Functions, e os anexos são gravados no próprio Firestore (limite de 650 KB, com compressão de imagens no navegador).

## Stack

| Camada | Tecnologias |
| --- | --- |
| Interface | React 18, TypeScript, Vite, Tailwind CSS, React Router, Framer Motion |
| Dados e autenticação | Firebase Auth, Cloud Firestore |
| Servidor | Cloudflare Pages Functions, EmailJS, Firebase Cloud Messaging |
| Exportação | React PDF, ExcelJS |
| Qualidade | Vitest, Firebase Emulator, ESLint |

## Como rodar localmente

### Pré-requisitos

- Node.js 20 ou superior
- Um projeto no [Firebase](https://console.firebase.google.com/) com **Authentication** (e-mail e senha) e **Firestore** ativados
- Java 21 ou superior, apenas para os testes das Security Rules

### Passos

1. Na raiz do projeto, instale as dependências e crie o arquivo de ambiente:

   ```bash
   npm ci
   cp .env.example .env.local
   ```

2. Preencha o `.env.local` com a configuração do app Web do seu projeto Firebase (variáveis `VITE_FIREBASE_*`).

3. Publique as regras e os índices:

   ```bash
   npx firebase login
   npx firebase deploy --only firestore --project SEU_PROJECT_ID
   ```

4. Crie o primeiro administrador. No console do Firebase, cadastre um usuário em **Authentication** e depois crie o documento `users/{uid}` no Firestore, usando o UID desse usuário:

   | Campo | Tipo | Valor |
   | --- | --- | --- |
   | `uid` | string | UID do usuário |
   | `name` | string | Nome do administrador |
   | `email` | string | E-mail cadastrado |
   | `role` | string | `admin` |
   | `active` | boolean | `true` |
   | `createdAt` | timestamp | Data atual |

5. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

> **Atenção:** `npm run dev` não executa as Pages Functions. O cadastro de usuários que depende do envio de e-mail e o Web Push exigem o ambiente da Cloudflare Pages (publicado ou emulado com o Wrangler).

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Checagem de tipos e build de produção |
| `npm run preview` | Pré-visualiza o build |
| `npm run lint` | Análise com ESLint |
| `npm test` | Testes unitários (regras de notas, frequência, justificativas e exportações) |
| `npm run test:rules` | Testes das Security Rules no Firebase Emulator |

## Deploy

A aplicação é publicada na **Cloudflare Pages**, com o comando de build `npm run build` e o diretório de saída `dist`.

| Variáveis | Uso | Guia |
| --- | --- | --- |
| `VITE_FIREBASE_*` | Configuração pública do app (inclui a chave VAPID) | [`.env.example`](.env.example) |
| `EMAILJS_*` | E-mail de primeiro acesso (somente servidor) | [Configuração do Firebase](FIREBASE_SETUP.md) |
| `FCM_*` | Envio de Web Push (somente servidor) | [Web Push](docs/PUSH_NOTIFICATIONS.md) |

Nunca use o prefixo `VITE_` em segredos: essas variáveis vão para o código do navegador.

## Estrutura do projeto

```text
src/
├── components/   # Interface, organizada por domínio
├── contexts/     # Autenticação, tema, acessibilidade e toasts
├── hooks/        # Hooks reutilizáveis
├── pages/        # Telas
├── routes/       # Rotas e proteção por perfil
├── security/     # Testes das Security Rules
├── services/     # Acesso a dados e integrações
└── types/        # Modelos e regras de cálculo
functions/api/    # Cloudflare Pages Functions
docs/             # Documentação e capturas de tela
```

## Documentação

- [Configuração do Firebase e do e-mail](FIREBASE_SETUP.md)
- [Web Push](docs/PUSH_NOTIFICATIONS.md)
- [Recuperações e segunda chamada](docs/RECUPERACOES_E_SEGUNDA_CHAMADA.md)
- [Acessibilidade](docs/ACCESSIBILITY.md)
- [Design tokens](DESIGN_TOKENS.md)

## Estado do projeto

Em desenvolvimento.

**Pendências**

- [ ] Pipeline de CI/CD
- [ ] Testes de componentes de interface
- [ ] Monitoramento de erros em produção
- [ ] Auditoria de acessibilidade (a implementação segue a WCAG 2.2 AA como referência, sem avaliação formal)

**Limitações conhecidas**

- A validade de 48 horas da senha temporária é aplicada apenas na interface, não no Firebase Authentication.
- Se o envio de um Web Push falhar, não há reenvio automático; a notificação continua disponível no aplicativo.
- No iOS, o Web Push exige o aplicativo instalado na tela de início (iOS 16.4 ou superior).

## Licença

© 2026 Muryllo Douglas Henrique Soares. **Todos os direitos reservados.** O código está disponível para consulta; qualquer uso, cópia ou modificação depende de autorização prévia por escrito. Veja [LICENSE](LICENSE).

# MoveStore - E-commerce SPA

> E-commerce moderno desenvolvido em React com TypeScript e styled components, focado em performance e experiência do usuário.

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Tecnologias](#tecnologias)
- [Pré-requisitos](#pré-requisitos)
- [Instalação](#instalação)
- [Execução](#execução)
- [Testes](#testes)
- [Arquitetura](#arquitetura)
- [Funcionalidades](#funcionalidades)
- [Decisões Técnicas e Arquiteturais](#Decisões Técnicas e Arquiteturais)
- [Próximos Passos](#Próximos Passos)

## 🚀 Sobre o Projeto

O MoveStore é um e-commerce Single Page Application (SPA) desenvolvido como MVP para produtos esportivos. O projeto foi construído seguindo as melhores práticas de desenvolvimento React moderno, com foco em:

- **Performance**: Code splitting, lazy loading e otimizações
- **Acessibilidade**: Navegação por teclado, ARIA labels e foco visual
- **Responsividade**: Design mobile-first e adaptável
- **Experiência do Usuário**: Interfaces intuitivas e feedback visual
- **Qualidade de Código**: TypeScript strict, ESLint, Prettier e testes

## 🛠 Tecnologias

### Frontend

- **React 18+**: Biblioteca principal para UI
- **TypeScript**: Tipagem estática com modo strict
- **Styled Components**: CSS-in-JS para estilização
- **React Router v6+**: Roteamento client-side

### Estado e Contexto

- **Context API**: Gerenciamento de estado global
- **useReducer**: Lógica complexa de estado

### Ferramentas de Desenvolvimento

- **ESLint**: Análise estática de código
- **Prettier**: Formatação automática
- **Jest**: Framework de testes
- **React Testing Library**: Testes de componentes

## 📦 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** 18+ ([Download](https://nodejs.org/))
- **npm** 8+ (incluído com Node.js)
- **Git** ([Download](https://git-scm.com/))

### Verificar versões:

```bash
node --version
npm --version
git --version
```

## ⚙️ Instalação

### 1. Clone o repositório

```bash
git clone https://github.com/joaovictorschiavon/MoveStore-project.git
cd movestore
```

### 2. Instale as dependências

```bash
npm install
```

## 🏃‍♂️ Execução

### Desenvolvimento

```bash
npm start
```

Abre o app em [http://localhost:3000](http://localhost:3000)

## 🧪 Testes

### Executar todos os testes

```bash
npm test
```

### Executar testes com coverage

```bash
npm run test:coverage
```

### Executar testes em modo CI

```bash
npm test -- --coverage --watchAll=false
```

### Testes implementados:

- **Unitários**: Funções utilitárias (helpers, validações)
- **Componentes**: Button, ProductCard, Cart
- **Hooks**: useDebounce, useForm
- **Integração**: Fluxo completo de compra

### Outros comandos úteis

Varificar linting

```bash
npm run lint
```

Corrigir linting

```bash
npm run lint:fix
```

Formatação conforme Prettier

```bash
npm run format
```

Verificação de tipos

```bash
npm run type-check
```

## 🏗 Arquitetura

### Estrutura de Pastas

```
src/
├── __tests__/          # Testes organizados por tipo
│   ├── components
│   ├── hooks
│   ├── pages
│   └── utils
├── components/          # Componentes reutilizáveis
│   ├── ui/             # Componentes básicos (Button, Input)
│   └── layout/         # Layout (Header, Footer)
├── contexts/           # Context API
│   ├── AppContext.tsx  # Estado da aplicação
│   └── ThemeContext.tsx # Tema light/dark
├── hooks/              # Custom hooks
├── pages/              # Páginas da aplicação
│   ├── Catalog/        # Catálogo de produtos
│   ├── ProductDetail/  # Detalhes do produto
│   ├── Cart/           # Carrinho de compras
│   └── Checkout/       # Finalização da compra
├── styles/             # Estilos globais e tema
├── types/              # Definições TypeScript
├── utils/              # Utilitários e helpers
└── App.tsx             # Componente raiz
```

### Padrões Arquiteturais

#### 1. **Component-Driven Development**

- Componentes reutilizáveis e isolados
- Props tipadas com TypeScript
- Separação clara de responsabilidades

#### 2. **Context + useReducer Pattern**

```typescript
// Estado global centralizado
const AppContext = createContext<AppContextType>();

// Actions tipadas
type AppAction =
  | { type: 'ADD_TO_CART'; payload: Product }
  | { type: 'UPDATE_QUANTITY'; payload: { id: number; quantity: number } };
```

#### 3. **Custom Hooks**

```typescript
// Lógica reutilizável
const useDebounce = (value: string, delay: number) => { ... }
const useForm = <T>(options: UseFormOptions<T>) => { ... }
```

#### 4. **Code Splitting**

```typescript
// Lazy loading para otimização
const OrderConfirmation = React.lazy(
  () => import('./pages/OrderConfirmation/OrderConfirmation')
);
```

## ✨ Funcionalidades

### 🛍 Catálogo de Produtos

- ✅ Grid responsivo de produtos
- ✅ Busca com debounce (300ms)
- ✅ Filtros por categoria e preço
- ✅ Ordenação por nome, preço e popularidade
- ✅ Lazy loading de imagens
- ✅ Estados de loading e erro

### 📱 Detalhes do Produto

- ✅ Galeria de imagens
- ✅ Informações completas
- ✅ Controle de estoque
- ✅ Seletor de quantidade
- ✅ Botão "Adicionar ao carrinho"

### 🛒 Carrinho de Compras

- ✅ Lista de itens
- ✅ Controles de quantidade (+/-)
- ✅ Remoção de itens
- ✅ Cálculo de totais (Intl.NumberFormat)
- ✅ Estado vazio com call-to-action

### 💳 Checkout

- ✅ Formulário com validações
- ✅ Campos: Nome, E-mail, Endereço, CEP
- ✅ Resumo do pedido
- ✅ Confirmação de compra
- ✅ Estados de loading

### 🎨 Tema e Acessibilidade

- ✅ Tema light/dark com persistência
- ✅ Navegação por teclado
- ✅ Estados de foco visíveis
- ✅ ARIA labels e roles
- ✅ Suporte a leitores de tela

### ⚡ Performance

- ✅ Code splitting (React.lazy)
- ✅ Memoização (React.memo, useMemo)
- ✅ Debounce na busca
- ✅ Lazy loading de imagens
- ✅ Bundle analysis

### Pull Requests

1. Fork o projeto
2. Crie uma branch: `git checkout -b feature/nova-funcionalidade`
3. Commit suas mudanças: `git commit -m 'feat: adiciona nova funcionalidade'`
4. Push para a branch: `git push origin feature/nova-funcionalidade`
5. Abra um Pull Request
   `

## 🐛 Solução de Problemas

### Problemas Comuns

#### Erro de módulos não encontrados

```bash
# Limpar cache e reinstalar
rm -rf node_modules package-lock.json
npm install
```

#### Erro de TypeScript

```bash
# Verificar tipos
npm run type-check
```

#### Testes falhando

```bash
# Limpar cache do Jest
npm test --clearCache
```

## 📄 Licença

Este projeto está sob a licença MIT.

## 👥 Equipe

- **Desenvolvedor**: João Victor Schiavon
- **E-mail**: schiavonj@yahoo.com.br
- **LinkedIn**: [LinkedIn Link](https://linkedin.com/in/joaovictorschiavon)

## 🎯 Decisões Técnicas e Arquiteturais

### **Estado Global**

**Decisão**: Context API + useReducer
**Justificativa**:

- Adequado para o escopo do projeto (estado simples do carrinho)
- Evita over-engineering com Redux/Zustand
- Boa performance com memoização adequada
- Fácil de testar e manter

**Trade-off**: Para apps maiores, Redux Toolkit seria mais escalável

### **Estilização**

**Decisão**: Styled Components
**Justificativa**:

- CSS-in-JS com typesafety completa
- Tema dinâmico light/dark nativo
- Props condicionais facilitam variantes
- Componentes isolados e reutilizáveis

**Trade-off**: Bundle size ligeiramente maior

### **Roteamento**

**Decisão**: React Router v6
**Justificativa**:

- Padrão da indústria para SPAs React
- API moderna e declarativa
- Suporte nativo ao code splitting
- Boa integração com Suspense

### **Validação de Formulários**

**Decisão**: Hook customizado (useForm)
**Justificativa**:

- Controle total sobre a lógica
- Integração perfeita com TypeScript
- Leve e específico para as necessidades
- Fácil de testar unitariamente

**Trade-off**: React Hook Form seria mais robusto para formulários complexos

### **Gerenciamento de Dados**

**Decisão**: Mock data local + Axios preparado
**Justificativa**:

- Desenvolvimento independente de backend
- Estrutura pronta para integração real
- Dados tipados e consistentes
- Facilita demonstrações e testes
- Tempo hábil necessário para backend teria que ser maior

### **Testes**

**Decisão**: Jest + React Testing Library
**Justificativa**:

- Padrão do ecossistema React
- Testes focados no comportamento do usuário
- Boa cobertura com poucos testes estratégicos
- Integração nativa com CRA

### **Performance**

**Decisões**:

- Code splitting apenas na rota menos crítica (OrderConfirmation)
- Debounce de 300ms na busca
- React.memo nos componentes de lista
- useMemo para cálculos pesados (filtros/ordenação)

**Trade-offs**: Otimizações mais agressivas poderiam complicar o código

### **Acessibilidade**

**Decisões**:

- Navegação por teclado em todos os componentes interativos
- ARIA labels descritivos
- Estados de foco visíveis customizados
- Suporte completo a leitores de tela

---

## ⚖️ Trade-offs e Considerações

### **Pontos Positivos das Decisões**

**🎨 Styled Components vs CSS Modules**

- ✅ Tipagem completa do tema
- ✅ Props condicionais intuitivas
- ✅ Isolamento total de estilos
- ❌ Bundle size maior
- ❌ Runtime style injection

**🏪 Context API vs Redux**

- ✅ Menos boilerplate
- ✅ Integração nativa ao React
- ✅ TypeScript out-of-the-box
- ❌ Menos ferramentas de debug
- ❌ Re-renders não otimizados em apps grandes

**🧪 Testes Estratégicos vs Cobertura 100%**

- ✅ Testes de alto valor (fluxos críticos)
- ✅ Manutenção mais simples
- ✅ Foco no comportamento do usuário
- ❌ Possíveis bugs em edge cases
- ❌ Confiança menor em refatorações

**📱 SPA vs MPA/SSR**

- ✅ Experiência fluída do usuário
- ✅ Transições instantâneas
- ✅ Estado mantido entre navegações
- ❌ SEO mais complexo
- ❌ Primeiro carregamento mais lento

### **Limitações Conhecidas**

1. **Persistência**: Estado do carrinho perdido ao recarregar
2. **SEO**: Sem server-side rendering
3. **Offline**: Sem Progressive Web App features
4. **Internacionalização**: Apenas português
5. **Pagamento**: Fluxo simplificado/mock

---

## 🚀 Próximos Passos

- Implementação de backend com alimentação de dados de teste.
- Aprimoramento da cobertura de testes unitários, implementação de testes de integração e teste de informações vindas do backend.
- Persistência de carrinho com localStorage/sessionStorage
- Autenticação e Autorização (login/cadsatro de usuários)
- Sistema de pagamento
- Sistema de notificação
- Cálculo de frete
- Serviço de cache

---

**MoveStore** - e-commerce para Mover Mais a frente 🚀

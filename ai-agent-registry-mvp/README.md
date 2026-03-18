# Registro de Agentes de IA - MVP

MVP em React + Vite para cadastrar e consultar os agentes de IA usados pela empresa.

## Funcionalidades
- Cadastro de agentes
- Edição e exclusão
- Busca textual
- Filtro por setor
- Dashboard com indicadores rápidos
- Persistência local em `localStorage`
- Exportação dos dados em JSON

## Campos do cadastro
- Nome do agente de IA
- Setor
- Responsável pela criação
- Conta vinculada à criação
- Data da criação
- Última alteração
- Resumo da funcionalidade

## Rodar localmente
```bash
npm install
npm run dev
```

## Gerar build de produção
```bash
npm install
npm run build
```

## Publicar grátis
Você pode subir este projeto em qualquer hospedagem estática moderna.

### Vercel
1. Suba a pasta para um repositório no GitHub
2. Importe o repositório na Vercel
3. Framework detectado: Vite
4. Comando de build: `npm run build`
5. Pasta de saída: `dist`

### Netlify
1. Suba a pasta para um repositório no GitHub
2. Crie um novo site na Netlify a partir do repositório
3. Build command: `npm run build`
4. Publish directory: `dist`

### Cloudflare Pages
1. Suba a pasta para um repositório no GitHub
2. Crie um projeto no Cloudflare Pages
3. Build command: `npm run build`
4. Build output directory: `dist`

## Próximos passos sugeridos
- Login por usuário
- Banco de dados real
- Histórico de alterações
- Anexos e links para documentação do agente
- Tags por stack, LLM e ambiente
- Auditoria de uso por área

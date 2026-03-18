import React, { useEffect, useMemo, useState } from 'react'
import {
  Bot,
  Building2,
  CalendarDays,
  CirclePlus,
  Pencil,
  Search,
  Trash2,
  UserRound,
  UserCog,
  Mail,
  FileText,
  Filter,
  HardDriveDownload,
} from 'lucide-react'

const STORAGE_KEY = 'ai_agent_registry_mvp_v1'

const initialAgents = [
  {
    id: crypto.randomUUID(),
    nome: 'Agente Comercial Licitações',
    setor: 'Comercial',
    responsavel: 'Marina Souza',
    conta: 'comercial@empresa.com.br',
    dataCriacao: '2026-03-10',
    ultimaAlteracao: '2026-03-15',
    resumo:
      'Apoia a equipe comercial com análise de editais, resumo de exigências e checklist para participação.',
  },
  {
    id: crypto.randomUUID(),
    nome: 'Agente de Suporte N1',
    setor: 'Suporte',
    responsavel: 'Carlos Lima',
    conta: 'suporte@empresa.com.br',
    dataCriacao: '2026-03-05',
    ultimaAlteracao: '2026-03-16',
    resumo:
      'Classifica chamados, sugere respostas iniciais e organiza repasses para o time técnico.',
  },
  {
    id: crypto.randomUUID(),
    nome: 'Agente Jurídico Contratos',
    setor: 'Jurídico',
    responsavel: 'Fernanda Rocha',
    conta: 'juridico@empresa.com.br',
    dataCriacao: '2026-02-28',
    ultimaAlteracao: '2026-03-12',
    resumo:
      'Resume cláusulas críticas, aponta riscos contratuais e sugere pontos de revisão. O famoso detector de pepino.',
  },
]

const emptyForm = {
  nome: '',
  setor: '',
  responsavel: '',
  conta: '',
  dataCriacao: '',
  ultimaAlteracao: '',
  resumo: '',
}

function formatDate(value) {
  if (!value) return '-'
  const [year, month, day] = value.split('-')
  if (!year || !month || !day) return value
  return `${day}/${month}/${year}`
}

function downloadJson(data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: 'application/json;charset=utf-8',
  })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = 'agentes-ia-registro.json'
  anchor.click()
  URL.revokeObjectURL(url)
}

export default function App() {
  const [agents, setAgents] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [search, setSearch] = useState('')
  const [sectorFilter, setSectorFilter] = useState('Todos')
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      setAgents(JSON.parse(saved))
    } else {
      setAgents(initialAgents)
    }
  }, [])

  useEffect(() => {
    if (agents.length) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(agents))
    }
  }, [agents])

  const sectors = useMemo(() => {
    const unique = Array.from(new Set(agents.map((agent) => agent.setor).filter(Boolean)))
    return ['Todos', ...unique.sort((a, b) => a.localeCompare(b))]
  }, [agents])

  const filteredAgents = useMemo(() => {
    const term = search.trim().toLowerCase()

    return agents.filter((agent) => {
      const matchesSearch =
        !term ||
        Object.values(agent).some((value) =>
          String(value).toLowerCase().includes(term)
        )

      const matchesSector = sectorFilter === 'Todos' || agent.setor === sectorFilter

      return matchesSearch && matchesSector
    })
  }, [agents, search, sectorFilter])

  const stats = useMemo(() => {
    return {
      total: agents.length,
      setores: new Set(agents.map((agent) => agent.setor)).size,
      responsaveis: new Set(agents.map((agent) => agent.responsavel)).size,
      contas: new Set(agents.map((agent) => agent.conta)).size,
    }
  }, [agents])

  function updateForm(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  function resetForm() {
    setForm(emptyForm)
    setEditingId(null)
  }

  function handleSubmit(event) {
    event.preventDefault()

    const payload = {
      ...form,
      nome: form.nome.trim(),
      setor: form.setor.trim(),
      responsavel: form.responsavel.trim(),
      conta: form.conta.trim(),
      resumo: form.resumo.trim(),
      ultimaAlteracao: form.ultimaAlteracao || new Date().toISOString().slice(0, 10),
    }

    if (
      !payload.nome ||
      !payload.setor ||
      !payload.responsavel ||
      !payload.conta ||
      !payload.dataCriacao ||
      !payload.ultimaAlteracao ||
      !payload.resumo
    ) {
      window.alert('Preencha todos os campos do cadastro.')
      return
    }

    if (editingId) {
      setAgents((current) =>
        current.map((agent) =>
          agent.id === editingId ? { ...agent, ...payload, id: editingId } : agent
        )
      )
    } else {
      setAgents((current) => [{ id: crypto.randomUUID(), ...payload }, ...current])
    }

    resetForm()
  }

  function handleEdit(agent) {
    setForm({
      nome: agent.nome,
      setor: agent.setor,
      responsavel: agent.responsavel,
      conta: agent.conta,
      dataCriacao: agent.dataCriacao,
      ultimaAlteracao: new Date().toISOString().slice(0, 10),
      resumo: agent.resumo,
    })
    setEditingId(agent.id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleDelete(id) {
    const confirmed = window.confirm('Deseja excluir este agente de IA?')
    if (!confirmed) return

    setAgents((current) => current.filter((agent) => agent.id !== id))

    if (editingId === id) {
      resetForm()
    }
  }

  return (
    <div className="page-shell">
      <header className="hero">
        <div>
          <div className="hero-badge">
            <Bot size={16} />
            MVP interno
          </div>
          <h1>Registro de Agentes de IA</h1>
          <p>
            Um catálogo simples para centralizar os agentes de IA usados pela empresa,
            com cadastro, busca, filtro e edição. O caos criativo continua existindo,
            mas agora ele tem planilha com autoestima.
          </p>
        </div>

        <button className="secondary-button" onClick={() => downloadJson(agents)}>
          <HardDriveDownload size={18} />
          Exportar JSON
        </button>
      </header>

      <section className="stats-grid">
        <StatCard icon={<Bot size={20} />} label="Agentes cadastrados" value={stats.total} />
        <StatCard icon={<Building2 size={20} />} label="Setores" value={stats.setores} />
        <StatCard icon={<UserRound size={20} />} label="Responsáveis" value={stats.responsaveis} />
        <StatCard icon={<Mail size={20} />} label="Contas vinculadas" value={stats.contas} />
      </section>

      <main className="main-grid">
        <section className="card">
          <div className="section-title">
            <CirclePlus size={18} />
            <h2>{editingId ? 'Editar agente' : 'Cadastrar novo agente'}</h2>
          </div>

          <form className="form-grid" onSubmit={handleSubmit}>
            <Input
              label="Nome do agente de IA"
              icon={<Bot size={16} />}
              value={form.nome}
              onChange={(value) => updateForm('nome', value)}
              placeholder="Ex.: Agente de Suporte N1"
            />

            <Input
              label="Setor"
              icon={<Building2 size={16} />}
              value={form.setor}
              onChange={(value) => updateForm('setor', value)}
              placeholder="Ex.: Comercial"
            />

            <Input
              label="Responsável pela criação"
              icon={<UserCog size={16} />}
              value={form.responsavel}
              onChange={(value) => updateForm('responsavel', value)}
              placeholder="Nome do responsável"
            />

            <Input
              label="Conta vinculada à criação"
              icon={<Mail size={16} />}
              value={form.conta}
              onChange={(value) => updateForm('conta', value)}
              placeholder="email@empresa.com.br"
              type="email"
            />

            <Input
              label="Data da criação"
              icon={<CalendarDays size={16} />}
              value={form.dataCriacao}
              onChange={(value) => updateForm('dataCriacao', value)}
              type="date"
            />

            <Input
              label="Última alteração"
              icon={<CalendarDays size={16} />}
              value={form.ultimaAlteracao}
              onChange={(value) => updateForm('ultimaAlteracao', value)}
              type="date"
            />

            <label className="textarea-field full-span">
              <span>
                <FileText size={16} />
                Resumo da funcionalidade
              </span>
              <textarea
                rows="5"
                value={form.resumo}
                onChange={(event) => updateForm('resumo', event.target.value)}
                placeholder="Descreva em poucas linhas o que esse agente faz."
              />
            </label>

            <div className="form-actions full-span">
              <button type="submit" className="primary-button">
                {editingId ? 'Salvar alterações' : 'Cadastrar agente'}
              </button>

              <button type="button" className="ghost-button" onClick={resetForm}>
                Limpar
              </button>
            </div>
          </form>
        </section>

        <section className="card">
          <div className="section-title">
            <Filter size={18} />
            <h2>Busca e filtros</h2>
          </div>

          <div className="filters">
            <label className="input-field">
              <span>
                <Search size={16} />
                Buscar
              </span>
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Buscar por nome, setor, conta ou resumo"
              />
            </label>

            <label className="input-field">
              <span>
                <Building2 size={16} />
                Filtrar por setor
              </span>
              <select
                value={sectorFilter}
                onChange={(event) => setSectorFilter(event.target.value)}
              >
                {sectors.map((sector) => (
                  <option key={sector} value={sector}>
                    {sector}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Agente</th>
                  <th>Setor</th>
                  <th>Responsável</th>
                  <th>Conta</th>
                  <th>Criação</th>
                  <th>Última alteração</th>
                  <th>Resumo</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredAgents.length ? (
                  filteredAgents.map((agent) => (
                    <tr key={agent.id}>
                      <td>{agent.nome}</td>
                      <td>{agent.setor}</td>
                      <td>{agent.responsavel}</td>
                      <td>{agent.conta}</td>
                      <td>{formatDate(agent.dataCriacao)}</td>
                      <td>{formatDate(agent.ultimaAlteracao)}</td>
                      <td className="summary-cell">{agent.resumo}</td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="icon-button"
                            onClick={() => handleEdit(agent)}
                            aria-label={`Editar ${agent.nome}`}
                            title="Editar"
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            className="icon-button danger"
                            onClick={() => handleDelete(agent.id)}
                            aria-label={`Excluir ${agent.nome}`}
                            title="Excluir"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8" className="empty-state">
                      Nenhum agente encontrado com os filtros atuais.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  )
}

function StatCard({ icon, label, value }) {
  return (
    <article className="stat-card">
      <div className="stat-icon">{icon}</div>
      <div>
        <p>{label}</p>
        <strong>{value}</strong>
      </div>
    </article>
  )
}

function Input({ label, icon, value, onChange, placeholder, type = 'text' }) {
  return (
    <label className="input-field">
      <span>
        {icon}
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
    </label>
  )
}

import React, { useState, useEffect } from "react";

interface VisualizarDadosProps {
  userId: string;
  isAdmin?: boolean;
}

interface Usuario {
  id: number;
  nome: string;
  email: string;
  status: string;
  telefones: { id: number; numero: string }[];
  enderecos: {
    id: number;
    rua: string;
    numero: string;
    cidade: string;
    cep: string;
    complemento: string;
  }[];
}

// ─── Máscara de e-mail ───────────────────────────────
const mascaraEmail = (email: string) => {
  const [user, domain] = email.split("@");
  if (!user || !domain) return email;
  return user.slice(0, 2) + "****@" + domain;
};

// ─── Tabela admin: lista todos os usuários ───────────
interface AdminVisualizarProps {
  onGerenciar: (id: string) => void;
}

export const AdminVisualizarDados: React.FC<AdminVisualizarProps> = ({
  onGerenciar,
}) => {
  const [clientes, setClientes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const carregar = () => {
    setLoading(true);
    fetch("http://localhost:3000/api/usuarios")
      .then((r) => r.json())
      .then((d) => setClientes(d))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    carregar();
  }, []);

  if (loading)
    return (
      <div className="loading">
        <i className="fas fa-spinner fa-spin" /> A carregar...
      </div>
    );

  return (
    <div>
      <div className="card">
        <div className="card-header">
          <span className="card-title">
            <i className="fas fa-users" /> Visualizar Dados
          </span>
          <button className="refresh-btn" onClick={carregar}>
            <i className="fas fa-sync-alt" /> Atualizar visualização
          </button>
        </div>

        {/* Stats */}
        <div className="stats-grid" style={{ marginBottom: "1.5rem" }}>
          <div className="stat-card">
            <div
              className="stat-icon"
              style={{ background: "#e8eaf6", color: "var(--accent)" }}
            >
              <i className="fas fa-users" />
            </div>
            <div className="stat-info">
              <h4>Total de clientes</h4>
              <div className="stat-value">{clientes.length}</div>
            </div>
          </div>
          <div className="stat-card">
            <div
              className="stat-icon"
              style={{ background: "#e8f5e9", color: "#2e7d32" }}
            >
              <i className="fas fa-user-check" />
            </div>
            <div className="stat-info">
              <h4>Ativos</h4>
              <div className="stat-value">
                {clientes.filter((c) => c.status === "Ativo").length}
              </div>
            </div>
          </div>
          <div className="stat-card">
            <div
              className="stat-icon"
              style={{ background: "#e3f2fd", color: "#1565c0" }}
            >
              <i className="fas fa-phone" />
            </div>
            <div className="stat-info">
              <h4>Telefones</h4>
              <div className="stat-value">
                {clientes.reduce((a, c) => a + Number(c.qtd_telefones || 0), 0)}
              </div>
            </div>
          </div>
          <div className="stat-card">
            <div
              className="stat-icon"
              style={{ background: "#fce4ec", color: "#c2185b" }}
            >
              <i className="fas fa-map-marker-alt" />
            </div>
            <div className="stat-info">
              <h4>Endereços</h4>
              <div className="stat-value">
                {clientes.reduce((a, c) => a + Number(c.qtd_enderecos || 0), 0)}
              </div>
            </div>
          </div>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Cliente</th>
              <th>E-mail</th>
              <th>Status</th>
              <th>Telefones</th>
              <th>Endereços</th>
              <th>Ação</th>
            </tr>
          </thead>
          <tbody>
            {clientes.map((c) => (
              <tr key={c.id}>
                <td>
                  <strong>{c.nome}</strong>
                </td>
                <td>
                  <span className="email-masked">{mascaraEmail(c.email)}</span>
                </td>
                <td>
                  <span
                    className={`badge ${c.status === "Ativo" ? "badge-active" : c.status === "Pendente" ? "badge-pending" : "badge-inactive"}`}
                  >
                    {c.status}
                  </span>
                </td>
                <td>{c.qtd_telefones ?? 0}</td>
                <td>{c.qtd_enderecos ?? 0}</td>
                <td>
                  <button
                    className="manage-btn"
                    onClick={() => onGerenciar(String(c.id))}
                  >
                    <i className="fas fa-eye" /> Gerenciar
                  </button>
                </td>
              </tr>
            ))}
            {clientes.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  style={{
                    textAlign: "center",
                    padding: "2rem",
                    color: "var(--text-muted)",
                  }}
                >
                  Nenhum cliente cadastrado.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ─── Visualização de um único usuário ───────────────
const VisualizarDados: React.FC<VisualizarDadosProps> = ({
  userId,
  isAdmin = false,
}) => {
  const [loading, setLoading] = useState(true);
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [erro, setErro] = useState("");

  useEffect(() => {
    if (!userId) return;
    fetch(`http://localhost:3000/api/usuarios/${userId}`)
      .then((r) => r.json())
      .then((d) => setUsuario(d))
      .catch(() => setErro("Erro ao buscar dados."))
      .finally(() => setLoading(false));
  }, [userId]);

  if (loading)
    return (
      <div className="loading">
        <i className="fas fa-spinner fa-spin" /> A carregar...
      </div>
    );
  if (erro)
    return (
      <div className="alert alert-danger">
        <i className="fas fa-times-circle" /> {erro}
      </div>
    );
  if (!usuario) return null;

  return (
    <div>
      {/* Dados principais */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">
            <i className="fas fa-id-badge" /> Dados Principais
          </span>
        </div>
        <div className="form-grid">
          <div className="form-group">
            <label>Nome Completo</label>
            <div className="field-display">
              <i className="fas fa-user" /> {usuario.nome}
            </div>
          </div>
          <div className="form-group">
            <label>Endereço de E-mail</label>
            <div className="field-display">
              <i className="fas fa-envelope" />
              {isAdmin ? usuario.email : mascaraEmail(usuario.email)}
            </div>
          </div>
        </div>
        <div className="alert alert-success" style={{ marginTop: "1rem" }}>
          <i className="fas fa-shield-alt" /> Sua senha está protegida e
          criptografada em nossos servidores.
        </div>
      </div>

      {/* Telefones */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">
            <i className="fas fa-phone" /> Telefones Registados
          </span>
        </div>
        {usuario.telefones.length === 0 ? (
          <div className="list-empty">Nenhum telefone registado.</div>
        ) : (
          usuario.telefones.map((t) => (
            <div key={t.id} className="list-item">
              <div className="list-item-info">
                <i className="fas fa-phone-alt" />
                <span>{t.numero}</span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Endereços */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">
            <i className="fas fa-map-marker-alt" /> Endereços Registados
          </span>
        </div>
        {usuario.enderecos.length === 0 ? (
          <div className="list-empty">Nenhum endereço registado.</div>
        ) : (
          usuario.enderecos.map((e) => (
            <div key={e.id} className="list-item">
              <div className="list-item-address">
                <strong>
                  <i
                    className="fas fa-map-pin"
                    style={{ marginRight: 6, color: "var(--accent)" }}
                  />
                  {e.rua}, {e.numero}
                </strong>
                <small>
                  {e.cidade}
                  {e.cep ? ` | CEP: ${e.cep}` : ""}
                  {e.complemento ? ` | ${e.complemento}` : ""}
                </small>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default VisualizarDados;

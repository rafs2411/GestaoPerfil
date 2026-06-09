import React, { useEffect, useState } from "react";

interface AdminDashboardProps {
  setPagina: (p: string) => void;
  setAdminUserId: (id: string) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({
  setPagina,
  setAdminUserId,
}) => {
  const [clientes, setClientes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const carregar = () => {
    setLoading(true);
    fetch("http://localhost:3000/api/usuarios")
      .then((r) => r.json())
      .then((d) => setClientes(Array.isArray(d) ? d : []))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    carregar();
  }, []);

  const totalTelefones = clientes.reduce(
    (a, c) => a + Number(c.qtd_telefones || 0),
    0,
  );
  const totalEnderecos = clientes.reduce(
    (a, c) => a + Number(c.qtd_enderecos || 0),
    0,
  );
  const ativos = clientes.filter((c) => c.status === "Ativo").length;

  return (
    <div>
      {/* Stats */}
      <div className="stats-grid">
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
            <h4>Clientes ativos</h4>
            <div className="stat-value">{ativos}</div>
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
            <h4>Telefones cadastrados</h4>
            <div className="stat-value">{totalTelefones}</div>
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
            <h4>Endereços cadastrados</h4>
            <div className="stat-value">{totalEnderecos}</div>
          </div>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1.6fr",
          gap: "1.25rem",
        }}
      >
        {/* Ações rápidas */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">
              <i className="fas fa-bolt" /> Ações rápidas
            </span>
          </div>
          <button
            className="quick-action-btn btn-primary"
            onClick={() => setPagina("admin-criar")}
          >
            <span>
              <i className="fas fa-user-plus" style={{ marginRight: 8 }} />
              Criar Dados
            </span>
            <i className="fas fa-chevron-right" />
          </button>
          <button
            className="quick-action-btn btn-secondary"
            onClick={() => setPagina("admin-atualizar")}
            style={{ border: "1px solid var(--border)" }}
          >
            <span>
              <i className="fas fa-user-edit" style={{ marginRight: 8 }} />
              Atualizar Dados
            </span>
            <i className="fas fa-chevron-right" />
          </button>
          <button
            className="quick-action-btn btn-secondary"
            onClick={() => setPagina("admin-visualizar")}
            style={{ border: "1px solid var(--border)" }}
          >
            <span>
              <i className="fas fa-table" style={{ marginRight: 8 }} />
              Visualizar Dados
            </span>
            <i className="fas fa-chevron-right" />
          </button>
          <button
            className="quick-action-btn btn-danger"
            onClick={() => setPagina("admin-excluir")}
          >
            <span>
              <i className="fas fa-user-minus" style={{ marginRight: 8 }} />
              Excluir Dados
            </span>
            <i className="fas fa-chevron-right" />
          </button>
        </div>

        {/* Clientes recentes */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">
              <i className="fas fa-users" /> Clientes recentes
            </span>
            <button className="refresh-btn" onClick={carregar}>
              <i className="fas fa-sync-alt" />
            </button>
          </div>

          {loading ? (
            <div className="loading">
              <i className="fas fa-spinner fa-spin" />
            </div>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Cliente</th>
                  <th>Status</th>
                  <th>Ação</th>
                </tr>
              </thead>
              <tbody>
                {clientes.slice(0, 5).map((c) => (
                  <tr key={c.id}>
                    <td>
                      <strong>{c.nome}</strong>
                      <br />
                      <small style={{ color: "var(--text-muted)" }}>
                        {c.email}
                      </small>
                    </td>
                    <td>
                      <span
                        className={`badge ${c.status === "Ativo" ? "badge-active" : c.status === "Pendente" ? "badge-pending" : "badge-inactive"}`}
                      >
                        {c.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="manage-btn"
                        onClick={() => {
                          setAdminUserId(String(c.id));
                          setPagina("admin-gerenciar");
                        }}
                      >
                        <i className="fas fa-cog" /> Gerenciar
                      </button>
                    </td>
                  </tr>
                ))}
                {clientes.length === 0 && (
                  <tr>
                    <td
                      colSpan={3}
                      style={{
                        textAlign: "center",
                        padding: "2rem",
                        color: "var(--text-muted)",
                      }}
                    >
                      Nenhum cliente cadastrado ainda.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
          {clientes.length > 5 && (
            <button
              className="manage-btn"
              style={{ marginTop: "0.75rem" }}
              onClick={() => setPagina("admin-visualizar")}
            >
              Ver todos os clientes →
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

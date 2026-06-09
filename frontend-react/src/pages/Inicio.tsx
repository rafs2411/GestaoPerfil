import React from "react";

interface InicioProps {
  isLogado: boolean;
  isAdmin: boolean;
  nomeUsuario: string;
  setPagina: (p: string) => void;
}

const Inicio: React.FC<InicioProps> = ({
  isLogado,
  isAdmin,
  nomeUsuario,
  setPagina,
}) => {
  if (isAdmin) {
    return <AdminHome setPagina={setPagina} />;
  }

  return (
    <div>
      <div className="welcome-banner">
        <h2>Bem-vindo{isLogado ? `, ${nomeUsuario.split(" ")[0]}` : ""}</h2>
        <p>
          Selecione abaixo qual a operação que deseja realizar no seu perfil de
          utilizador.
        </p>
      </div>

      <div className="action-cards-grid">
        {!isLogado ? (
          <div className="action-card" onClick={() => setPagina("criar")}>
            <div className="action-card-icon">
              <i className="fas fa-user-plus" />
            </div>
            <h3>Criar Dados</h3>
            <p>
              Faça o registo de um novo perfil preenchendo as suas informações e
              endereços.
            </p>
          </div>
        ) : (
          <>
            <div
              className="action-card"
              onClick={() => setPagina("visualizar")}
            >
              <div className="action-card-icon">
                <i className="fas fa-address-card" />
              </div>
              <h3>Visualizar Dados</h3>
              <p>
                Consulte as suas informações pessoais e endereços armazenados de
                forma segura.
              </p>
            </div>
            <div className="action-card" onClick={() => setPagina("atualizar")}>
              <div className="action-card-icon">
                <i className="fas fa-user-edit" />
              </div>
              <h3>Atualizar Dados</h3>
              <p>
                Edite as suas informações de contacto, adicione ou remova
                endereços registados.
              </p>
            </div>
            <div
              className="action-card danger"
              onClick={() => setPagina("excluir")}
            >
              <div className="action-card-icon">
                <i className="fas fa-user-times" />
              </div>
              <h3>Excluir Dados</h3>
              <p>
                Remova a sua conta e todos os dados associados permanentemente
                do sistema.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

// ─── Admin home ──────────────────────────────────────
interface AdminHomeProps {
  setPagina: (p: string) => void;
}

const AdminHome: React.FC<AdminHomeProps> = ({ setPagina }) => (
  <div>
    <div className="welcome-banner">
      <h2>Painel do Administrador</h2>
      <p>
        Gerencie clientes, dados pessoais, telefones e endereços em um só lugar.
      </p>
    </div>
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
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
      {/* Info */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">
            <i className="fas fa-info-circle" /> Sobre o sistema
          </span>
        </div>
        <p
          style={{
            fontSize: "0.875rem",
            color: "var(--text-muted)",
            lineHeight: 1.7,
          }}
        >
          Este painel permite gerir todos os clientes cadastrados no e-commerce.
          Operações de CRUD completo com conformidade à LGPD.
        </p>
        <div
          style={{
            marginTop: "1rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.5rem",
          }}
        >
          {[
            { icon: "fas fa-shield-alt", text: "Conformidade com a LGPD" },
            { icon: "fas fa-lock", text: "Senhas criptografadas (bcrypt)" },
            { icon: "fas fa-database", text: "MySQL + Node.js + React" },
          ].map((item) => (
            <div
              key={item.text}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                fontSize: "0.8rem",
                color: "var(--text-muted)",
              }}
            >
              <i
                className={item.icon}
                style={{ color: "var(--accent)", width: 14 }}
              />
              {item.text}
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default Inicio;

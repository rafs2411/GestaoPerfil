import React from "react";

interface SidebarProps {
  paginaAtiva: string;
  setPagina: (p: string) => void;
  isLogado: boolean;
  isAdmin: boolean;
  nomeUsuario: string;
}

const Sidebar: React.FC<SidebarProps> = ({
  paginaAtiva,
  setPagina,
  isLogado,
  isAdmin,
  nomeUsuario,
}) => {
  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">
          <i
            className={isAdmin ? "fas fa-shield-alt" : "fas fa-shopping-cart"}
            style={{ fontSize: "1rem" }}
          />
        </div>
        <span>{isAdmin ? "Admin Painel" : "E-commerce"}</span>
      </div>

      {/* Perfil */}
      {isLogado && (
        <div className="sidebar-profile">
          <div className="sidebar-profile-label">Perfil logado</div>
          <div className="sidebar-profile-name">
            {isAdmin ? "Administrador do e-commerce" : nomeUsuario}
          </div>
        </div>
      )}

      {/* Navegação */}
      <nav className="sidebar-nav">
        <button
          className={`sidebar-nav-item ${paginaAtiva === "inicio" ? "active" : ""}`}
          onClick={() => setPagina("inicio")}
        >
          <i className="fas fa-home" style={{ width: 16 }} />
          Início
        </button>

        {isAdmin ? (
          <>
            <button
              className={`sidebar-nav-item ${paginaAtiva === "admin-criar" ? "active" : ""}`}
              onClick={() => setPagina("admin-criar")}
            >
              <i className="fas fa-user-plus" style={{ width: 16 }} />
              Criar Dados
            </button>
            <button
              className={`sidebar-nav-item ${paginaAtiva === "admin-atualizar" ? "active" : ""}`}
              onClick={() => setPagina("admin-atualizar")}
            >
              <i className="fas fa-user-edit" style={{ width: 16 }} />
              Atualizar Dados
            </button>
            <button
              className={`sidebar-nav-item ${paginaAtiva === "admin-excluir" ? "active" : ""}`}
              onClick={() => setPagina("admin-excluir")}
            >
              <i className="fas fa-user-minus" style={{ width: 16 }} />
              Excluir Dados
            </button>
            <button
              className={`sidebar-nav-item ${paginaAtiva === "admin-visualizar" ? "active" : ""}`}
              onClick={() => setPagina("admin-visualizar")}
            >
              <i className="fas fa-table" style={{ width: 16 }} />
              Visualizar Dados
            </button>
          </>
        ) : isLogado ? (
          <>
            <button
              className={`sidebar-nav-item ${paginaAtiva === "atualizar" ? "active" : ""}`}
              onClick={() => setPagina("atualizar")}
            >
              <i className="fas fa-user-edit" style={{ width: 16 }} />
              Atualizar Dados
            </button>
            <button
              className={`sidebar-nav-item danger-item ${paginaAtiva === "excluir" ? "active" : ""}`}
              onClick={() => setPagina("excluir")}
            >
              <i className="fas fa-user-times" style={{ width: 16 }} />
              Excluir Dados
            </button>
            <button
              className={`sidebar-nav-item ${paginaAtiva === "visualizar" ? "active" : ""}`}
              onClick={() => setPagina("visualizar")}
            >
              <i className="fas fa-id-card" style={{ width: 16 }} />
              Visualizar Dados
            </button>
          </>
        ) : (
          <button
            className={`sidebar-nav-item ${paginaAtiva === "criar" ? "active" : ""}`}
            onClick={() => setPagina("criar")}
          >
            <i className="fas fa-user-plus" style={{ width: 16 }} />
            Criar Dados
          </button>
        )}
      </nav>

      {/* Footer */}
      {isLogado && (
        <div className="sidebar-footer">
          <button
            className="sidebar-nav-item"
            style={{ color: "rgba(255,255,255,0.5)" }}
            onClick={() => setPagina("__logout__")}
          >
            <i className="fas fa-sign-out-alt" style={{ width: 16 }} />
            Sair do Sistema
          </button>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;

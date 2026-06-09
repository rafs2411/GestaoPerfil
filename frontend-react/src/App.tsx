import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Inicio from "./pages/Inicio";
import CriarDados from "./pages/CriarDados";
import AtualizarDados from "./pages/AtualizarDados";
import VisualizarDados, { AdminVisualizarDados } from "./pages/VisualizarDados";
import ExcluirDados, { AdminExcluirDados } from "./pages/ExcluirDados";
import AdminDashboard from "./pages/AdminDashboard";

// ─── Mapa: página → título/subtítulo ────────────────
const paginaMeta: Record<string, { titulo: string; subtitulo: string }> = {
  inicio: {
    titulo: "Início",
    subtitulo: "Visão geral da gestão de perfil de utilizadores.",
  },
  criar: {
    titulo: "Criar Dados",
    subtitulo:
      "Preencha as suas informações para se juntar à nossa plataforma.",
  },
  atualizar: {
    titulo: "Atualizar Dados",
    subtitulo: "Mantenha as suas informações sempre atualizadas.",
  },
  visualizar: {
    titulo: "Visualizar Dados",
    subtitulo: "Consulte as suas informações cadastradas de forma segura.",
  },
  excluir: {
    titulo: "Excluir Dados",
    subtitulo: "Área de controlo de privacidade e remoção de registos.",
  },
  // Admin
  "admin-inicio": {
    titulo: "Painel do Administrador",
    subtitulo: "Visão geral do sistema.",
  },
  "admin-criar": {
    titulo: "Criar Dados",
    subtitulo: "Cadastre dados pessoais de clientes no sistema.",
  },
  "admin-atualizar": {
    titulo: "Atualizar Dados",
    subtitulo: "Selecione um cliente e edite as informações cadastradas.",
  },
  "admin-excluir": {
    titulo: "Excluir Dados",
    subtitulo: "Remova dados pessoais de clientes com confirmação obrigatória.",
  },
  "admin-visualizar": {
    titulo: "Visualizar Dados",
    subtitulo: "Consulte dados pessoais cadastrados.",
  },
  "admin-gerenciar": {
    titulo: "Gerenciar Cliente",
    subtitulo: "Visualize os dados detalhados do cliente selecionado.",
  },
};

const App: React.FC = () => {
  const [pagina, setPaginaRaw] = useState<string>("inicio");
  const [isLogado, setIsLogado] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [userId, setUserId] = useState("");
  const [nomeUsuario, setNomeUsuario] = useState("Visitante");
  const [adminUserId, setAdminUserId] = useState("");
  const [mostrarSeletorLogin, setMostrarSeletorLogin] = useState(false);

  // Intercepta o "logout" que vem da sidebar
  const setPagina = (p: string) => {
    if (p === "__logout__") {
      fazerLogout();
      return;
    }
    setPaginaRaw(p);
  };

  const fazerLogin = async () => {
    setMostrarSeletorLogin(true);
  };

  const fazerLoginAdmin = () => {
    setIsAdmin(true);
    setIsLogado(true);
    setNomeUsuario("Administrador");
    setPaginaRaw("admin-inicio");
  };

  const fazerLogout = () => {
    setIsLogado(false);
    setIsAdmin(false);
    setUserId("");
    setNomeUsuario("Visitante");
    setMostrarSeletorLogin(false);
    setPaginaRaw("inicio");
  };

  const handleLoginSucesso = (id: string, nome: string) => {
    setIsLogado(true);
    setUserId(id);
    setNomeUsuario(nome);
    setPaginaRaw("inicio");
  };

  const meta = paginaMeta[pagina] ?? { titulo: "E-commerce", subtitulo: "" };

  const renderPagina = () => {
    switch (pagina) {
      // ── Usuário ──────────────────────────────────────
      case "inicio":
        return (
          <Inicio
            isLogado={isLogado}
            isAdmin={isAdmin}
            nomeUsuario={nomeUsuario}
            setPagina={setPagina}
          />
        );

      case "criar":
        return (
          <CriarDados
            setPagina={setPagina}
            onLoginSucesso={handleLoginSucesso}
          />
        );

      case "atualizar":
        return isLogado ? (
          <AtualizarDados userId={userId} />
        ) : (
          <div className="alert alert-warning" style={{ margin: "2rem" }}>
            <i className="fas fa-lock" /> Faça login primeiro.
          </div>
        );

      case "visualizar":
        return isLogado ? (
          <VisualizarDados userId={userId} />
        ) : (
          <div className="alert alert-warning" style={{ margin: "2rem" }}>
            <i className="fas fa-lock" /> Faça login primeiro.
          </div>
        );

      case "excluir":
        return isLogado ? (
          <ExcluirDados userId={userId} onLogout={fazerLogout} />
        ) : (
          <div className="alert alert-warning" style={{ margin: "2rem" }}>
            <i className="fas fa-lock" /> Faça login primeiro.
          </div>
        );

      // ── Admin ────────────────────────────────────────
      case "admin-inicio":
        return (
          <AdminDashboard
            setPagina={setPagina}
            setAdminUserId={setAdminUserId}
          />
        );

      case "admin-criar":
        return (
          <CriarDados setPagina={setPagina} onLoginSucesso={() => {}} isAdmin />
        );

      case "admin-atualizar":
        return adminUserId ? (
          <AtualizarDados userId={adminUserId} isAdmin />
        ) : (
          <AdminUserSelector
            label="atualizar"
            onSelect={(id) => {
              setAdminUserId(id);
            }}
          />
        );

      case "admin-excluir":
        return <AdminExcluirDados onExcluido={() => {}} />;

      case "admin-visualizar":
        return (
          <AdminVisualizarDados
            onGerenciar={(id) => {
              setAdminUserId(id);
              setPaginaRaw("admin-gerenciar");
            }}
          />
        );

      case "admin-gerenciar":
        return adminUserId ? (
          <VisualizarDados userId={adminUserId} isAdmin />
        ) : null;

      default:
        return (
          <Inicio
            isLogado={isLogado}
            isAdmin={isAdmin}
            nomeUsuario={nomeUsuario}
            setPagina={setPagina}
          />
        );
    }
  };

  return (
    <div className="app-layout">
      <Sidebar
        paginaAtiva={pagina}
        setPagina={setPagina}
        isLogado={isLogado}
        isAdmin={isAdmin}
        nomeUsuario={nomeUsuario}
      />

      <div className="main-content">
        <Header
          titulo={meta.titulo}
          subtitulo={meta.subtitulo}
          nomeUsuario={nomeUsuario}
          isLogado={isLogado}
          isAdmin={isAdmin}
          onAlternarSessao={isLogado ? fazerLogout : fazerLogin}
        />

        {/* Botão admin (apenas modo visitante) */}
        {!isLogado && !isAdmin && (
          <div
            style={{
              padding: "0.5rem 2rem 0",
              display: "flex",
              justifyContent: "flex-end",
              gap: "0.5rem",
            }}
          >
            <button
              className="btn btn-secondary btn-sm"
              onClick={fazerLoginAdmin}
              style={{ fontSize: "0.75rem" }}
            >
              <i className="fas fa-shield-alt" /> Entrar como Admin
            </button>
          </div>
        )}

        {mostrarSeletorLogin && (
          <LoginSeletor
            onLogin={(id, nome) => {
              setIsLogado(true);
              setUserId(id);
              setNomeUsuario(nome);
              setMostrarSeletorLogin(false);
              setPaginaRaw("inicio");
            }}
            onCancelar={() => setMostrarSeletorLogin(false)}
            onCriarConta={() => {
              setMostrarSeletorLogin(false);
              setPaginaRaw("criar");
            }}
          />
        )}

        <div className="page-body">{renderPagina()}</div>
      </div>
    </div>
  );
};

// ─── Seletor rápido de utilizador para o admin ───────
interface AdminUserSelectorProps {
  label: string;
  onSelect: (id: string) => void;
}

const AdminUserSelector: React.FC<AdminUserSelectorProps> = ({
  label,
  onSelect,
}) => {
  const [clientes, setClientes] = useState<any[]>([]);
  const [sel, setSel] = useState("");

  React.useEffect(() => {
    fetch("http://localhost:3000/api/usuarios")
      .then((r) => r.json())
      .then((d) => setClientes(Array.isArray(d) ? d : []))
      .catch(() => {});
  }, []);

  return (
    <div className="card" style={{ maxWidth: 480 }}>
      <div className="card-header">
        <span className="card-title">
          <i className="fas fa-user-edit" /> Selecionar cliente para {label}
        </span>
      </div>
      <div className="form-group" style={{ marginBottom: "1rem" }}>
        <label>Cliente</label>
        <select
          className="form-input"
          value={sel}
          onChange={(e) => setSel(e.target.value)}
        >
          <option value="">— Selecione —</option>
          {clientes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nome} — {c.email}
            </option>
          ))}
        </select>
      </div>
      <button
        className="btn btn-primary"
        disabled={!sel}
        onClick={() => onSelect(sel)}
      >
        <i className="fas fa-arrow-right" /> Continuar
      </button>
    </div>
  );
};

// ─── Seletor de login de utilizador ─────────────────
interface LoginSeletorProps {
  onLogin: (id: string, nome: string) => void;
  onCancelar: () => void;
  onCriarConta: () => void;
}

const LoginSeletor: React.FC<LoginSeletorProps> = ({
  onLogin,
  onCancelar,
  onCriarConta,
}) => {
  const [clientes, setClientes] = React.useState<any[]>([]);
  const [sel, setSel] = React.useState("");
  const [carregando, setCarregando] = React.useState(true);
  const [erro, setErro] = React.useState("");

  React.useEffect(() => {
    fetch("http://localhost:3000/api/usuarios")
      .then((r) => r.json())
      .then((d) => {
        setClientes(Array.isArray(d) ? d : []);
        setCarregando(false);
      })
      .catch(() => {
        setErro("Erro ao conectar com o servidor.");
        setCarregando(false);
      });
  }, []);

  const handleLogin = async () => {
    if (!sel) return;
    try {
      const res = await fetch("http://localhost:3000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: Number(sel) }),
      });
      const data = await res.json();
      if (res.ok) {
        onLogin(String(data.userId), data.nome);
      } else {
        setErro(data.error || "Erro ao fazer login.");
      }
    } catch {
      setErro("Erro de comunicação com o servidor.");
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
    >
      <div
        className="card"
        style={{ width: 420, margin: 0, padding: "1.5rem" }}
      >
        <div className="card-header" style={{ marginBottom: "1rem" }}>
          <span className="card-title">
            <i className="fas fa-sign-in-alt" /> Entrar como Utilizador
          </span>
        </div>
        {carregando ? (
          <div className="loading">
            <i className="fas fa-spinner fa-spin" /> A carregar utilizadores...
          </div>
        ) : clientes.length === 0 ? (
          <div>
            <p style={{ color: "var(--text-muted)", marginBottom: "1rem" }}>
              Nenhum utilizador cadastrado. Crie uma conta primeiro.
            </p>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button className="btn btn-primary" onClick={onCriarConta}>
                <i className="fas fa-user-plus" /> Criar Conta
              </button>
              <button className="btn btn-secondary" onClick={onCancelar}>
                Cancelar
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="form-group" style={{ marginBottom: "1rem" }}>
              <label>Selecione o utilizador</label>
              <select
                className="form-input"
                value={sel}
                onChange={(e) => setSel(e.target.value)}
              >
                <option value="">— Selecione —</option>
                {clientes.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nome} — {c.email}
                  </option>
                ))}
              </select>
            </div>
            {erro && (
              <div
                className="alert alert-danger"
                style={{ marginBottom: "1rem" }}
              >
                <i className="fas fa-times-circle" /> {erro}
              </div>
            )}
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button
                className="btn btn-primary"
                disabled={!sel}
                onClick={handleLogin}
              >
                <i className="fas fa-sign-in-alt" /> Entrar
              </button>
              <button className="btn btn-secondary" onClick={onCancelar}>
                Cancelar
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;

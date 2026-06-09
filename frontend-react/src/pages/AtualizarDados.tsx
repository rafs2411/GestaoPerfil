import React, { useState, useEffect } from "react";

interface Endereco {
  id?: number;
  rua: string;
  numero: string;
  cidade: string;
}

interface AtualizarDadosProps {
  userId: string;
  isAdmin?: boolean;
}

const AtualizarDados: React.FC<AtualizarDadosProps> = ({
  userId,
  isAdmin = false,
}) => {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefones, setTelefones] = useState<string[]>([]);
  const [enderecos, setEnderecos] = useState<Endereco[]>([]);
  const [novoTel, setNovoTel] = useState("");
  const [novoEnd, setNovoEnd] = useState<Endereco>({
    rua: "",
    numero: "",
    cidade: "",
  });
  const [loading, setLoading] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  useEffect(() => {
    if (!userId) return;

    setLoading(true);

    fetch(`http://localhost:3000/api/usuarios/${userId}`)
      .then((r) => r.json())
      .then((data) => {
        setNome(data.nome || "");
        setEmail(data.email || "");

        setTelefones(
          (data.telefones || []).map((t: any) =>
            typeof t === "string" ? t : t.numero,
          ),
        );

        setEnderecos(
          (data.enderecos || []).map((e: any) => ({
            id: e.id,
            rua: e.rua || "",
            numero: e.numero || "",
            cidade: e.cidade || "",
          })),
        );
      })
      .catch(() => setErro("Erro ao carregar dados."))
      .finally(() => setLoading(false));
  }, [userId]);

  const adicionarTelefone = () => {
    if (!novoTel.trim()) return;

    setTelefones([...telefones, novoTel.trim()]);
    setNovoTel("");
  };

  const adicionarEndereco = () => {
    if (!novoEnd.rua.trim() || !novoEnd.cidade.trim()) {
      setErro("Rua e Cidade são obrigatórios.");
      return;
    }

    setEnderecos([
      ...enderecos,
      {
        rua: novoEnd.rua.trim(),
        numero: novoEnd.numero.trim(),
        cidade: novoEnd.cidade.trim(),
      },
    ]);

    setNovoEnd({ rua: "", numero: "", cidade: "" });
    setErro("");
  };

  const handleAtualizar = async () => {
    setErro("");
    setSucesso("");

    if (!nome || !email) {
      setErro("Nome e e-mail são obrigatórios.");
      return;
    }

    const enderecoDigitado =
      novoEnd.rua.trim() || novoEnd.numero.trim() || novoEnd.cidade.trim();

    const enderecosParaEnviar = enderecoDigitado
      ? [
          ...enderecos,
          {
            rua: novoEnd.rua.trim(),
            numero: novoEnd.numero.trim(),
            cidade: novoEnd.cidade.trim(),
          },
        ]
      : enderecos;

    setSalvando(true);

    try {
      const res = await fetch(`http://localhost:3000/api/usuarios/${userId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome,
          email,
          telefones,
          enderecos: enderecosParaEnviar,
        }),
      });

      if (res.ok) {
        setSucesso("Dados atualizados com sucesso!");
        setEnderecos(enderecosParaEnviar);
        setNovoEnd({ rua: "", numero: "", cidade: "" });
      } else {
        const d = await res.json();
        setErro(d.error || "Erro ao atualizar.");
      }
    } catch {
      setErro("Erro de comunicação com o servidor.");
    } finally {
      setSalvando(false);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <i className="fas fa-spinner fa-spin" /> A carregar dados...
      </div>
    );
  }

  return (
    <div>
      {/* Dados pessoais */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">
            <i className="fas fa-user" /> Dados Pessoais
          </span>
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label>
              Nome Completo <span className="required">*</span>
            </label>

            <div className="form-input-icon">
              <i className="fas fa-user" />

              <input
                className="form-input"
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label>
              Endereço de E-mail <span className="required">*</span>
            </label>

            <div className="form-input-icon">
              <i className="fas fa-envelope" />

              <input
                className="form-input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Telefones */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">
            <i className="fas fa-phone" />{" "}
            {isAdmin ? "Telefones" : "Seus Telefones"}
          </span>

          <div className="add-row">
            <input
              className="form-input"
              style={{ width: 180 }}
              type="text"
              value={novoTel}
              onChange={(e) => setNovoTel(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && adicionarTelefone()}
              placeholder="(00) 00000-0000"
            />

            <button
              className="btn btn-secondary btn-sm"
              onClick={adicionarTelefone}
            >
              <i className="fas fa-plus" /> Adicionar
            </button>
          </div>
        </div>

        {telefones.length === 0 ? (
          <div className="list-empty">Nenhum telefone adicionado.</div>
        ) : (
          telefones.map((tel, idx) => (
            <div className="list-item" key={idx}>
              <div className="list-item-info">
                <i
                  className="fas fa-phone-alt"
                  style={{ color: "var(--accent)" }}
                />
                <span>{tel}</span>
              </div>

              <button
                onClick={() =>
                  setTelefones(telefones.filter((_, i) => i !== idx))
                }
                style={{
                  background: "var(--danger)",
                  color: "white",
                  border: "none",
                  borderRadius: 4,
                  padding: "4px 10px",
                  cursor: "pointer",
                }}
              >
                <i className="fas fa-trash" />
              </button>
            </div>
          ))
        )}
      </div>

      {/* Endereços */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">
            <i className="fas fa-map-marker-alt" />{" "}
            {isAdmin ? "Endereços" : "Seus Endereços"}
          </span>

          <button
            className="btn btn-secondary btn-sm"
            onClick={adicionarEndereco}
          >
            <i className="fas fa-plus" /> Adicionar
          </button>
        </div>

        <div className="form-grid" style={{ marginBottom: "1rem" }}>
          <div className="form-group">
            <label>Rua</label>

            <input
              className="form-input"
              type="text"
              value={novoEnd.rua}
              onChange={(e) => setNovoEnd({ ...novoEnd, rua: e.target.value })}
              placeholder="Rua / Avenida"
            />
          </div>

          <div className="form-group">
            <label>Número</label>

            <input
              className="form-input"
              type="text"
              value={novoEnd.numero}
              onChange={(e) =>
                setNovoEnd({ ...novoEnd, numero: e.target.value })
              }
              placeholder="Nº"
            />
          </div>

          <div className="form-group">
            <label>Cidade</label>

            <input
              className="form-input"
              type="text"
              value={novoEnd.cidade}
              onChange={(e) =>
                setNovoEnd({ ...novoEnd, cidade: e.target.value })
              }
              placeholder="Cidade"
            />
          </div>
        </div>

        {enderecos.length === 0 ? (
          <div className="list-empty">Nenhum endereço adicionado.</div>
        ) : (
          enderecos.map((end, idx) => (
            <div className="list-item" key={idx}>
              <div className="list-item-address">
                <strong>
                  <i
                    className="fas fa-map-pin"
                    style={{ marginRight: 6, color: "var(--accent)" }}
                  />
                  {end.rua}, {end.numero}
                </strong>

                <small>{end.cidade}</small>
              </div>

              <button
                onClick={() =>
                  setEnderecos(enderecos.filter((_, i) => i !== idx))
                }
                style={{
                  background: "var(--danger)",
                  color: "white",
                  border: "none",
                  borderRadius: 4,
                  padding: "4px 10px",
                  cursor: "pointer",
                }}
              >
                <i className="fas fa-trash" />
              </button>
            </div>
          ))
        )}
      </div>

      {erro && (
        <div className="alert alert-danger">
          <i className="fas fa-times-circle" /> {erro}
        </div>
      )}

      {sucesso && (
        <div className="alert alert-success">
          <i className="fas fa-check-circle" /> {sucesso}
        </div>
      )}

      <div className="page-actions">
        <button
          className="btn btn-secondary"
          onClick={() => window.location.reload()}
        >
          <i className="fas fa-times" /> Cancelar Alterações
        </button>

        <button
          className="btn btn-primary"
          onClick={handleAtualizar}
          disabled={salvando}
        >
          {salvando ? (
            <>
              <i className="fas fa-spinner fa-spin" /> A guardar...
            </>
          ) : (
            <>
              <i className="fas fa-save" />{" "}
              {isAdmin ? "Atualizar Dados" : "Salvar Alterações"}
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default AtualizarDados;
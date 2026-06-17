import { useState } from "react";

const App = () => {
  const [sueldoBruto, setSueldoBruto] = useState("");
  const [cargasFamiliares, setCargasFamiliares] = useState("");
  const [afp, setAfp] = useState("");
  const [salud, setSalud] = useState("");
  const [liquido, setLiquido] = useState(null);

  const calcularSueldo = () => {
    const bruto = Number(sueldoBruto);
    const cargas = Number(cargasFamiliares);
    const porcentajeAFP = Number(afp);
    const descuentoSalud = Number(salud);

    const resultado =
      bruto -
      bruto * (porcentajeAFP / 100) -
      descuentoSalud +
      cargas * 10000;

    setLiquido(resultado);
  };

  const limpiar = () => {
    setSueldoBruto("");
    setCargasFamiliares("");
    setAfp("");
    setSalud("");
    setLiquido(null);
  };

  const obtenerCategoria = () => {
    if (liquido > 1500000) {
      return {
        texto: "Sueldo Alto",
        clase: "alert-secondary",
      };
    }

    if (liquido >= 750000) {
      return {
        texto: "Sueldo Promedio",
        clase: "alert-warning",
      };
    }

    return {
      texto: "Sueldo Base / Bajo",
      clase: "alert-danger",
    };
  };

  const categoria = liquido !== null ? obtenerCategoria() : null;

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh" }}
    >
      <div
        className="card shadow-lg"
        style={{ width: "700px", borderRadius: "10px" }}
      >
        <div className="card-header bg-primary text-white">
          <h1 className="m-0">Simulador de Sueldo Líquido</h1>
        </div>

        <div className="card-body p-4">
          <div className="mb-3">
            <label className="form-label fw-bold">
              Sueldo Bruto:
            </label>
            <input
              type="number"
              className="form-control"
              value={sueldoBruto}
              onChange={(e) => setSueldoBruto(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">
              Cargas Familiares:
            </label>
            <input
              type="number"
              className="form-control"
              value={cargasFamiliares}
              onChange={(e) => setCargasFamiliares(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">
              Porcentaje AFP (%):
            </label>
            <input
              type="number"
              className="form-control"
              value={afp}
              onChange={(e) => setAfp(e.target.value)}
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-bold">
              Salud (Monto):
            </label>
            <input
              type="number"
              className="form-control"
              value={salud}
              onChange={(e) => setSalud(e.target.value)}
            />
          </div>

          <div className="d-flex gap-2">
            <button
              className="btn btn-primary"
              onClick={calcularSueldo}
            >
              Calcular
            </button>

            <button
              className="btn btn-secondary"
              onClick={limpiar}
            >
              Limpiar
            </button>
          </div>

          {liquido !== null && (
            <div className={`alert mt-4 ${categoria.clase}`}>
              <h4>
                Sueldo Líquido: $
                {liquido.toLocaleString("es-CL")}
              </h4>

              <strong>Categoría:</strong> {categoria.texto}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
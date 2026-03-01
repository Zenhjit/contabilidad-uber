import { useState, useEffect } from "react";

export default function App() {
  const [ingreso, setIngreso] = useState("");
  const [gasto, setGasto] = useState("");
  const [fecha, setFecha] = useState("");
  const [ingresos, setIngresos] = useState([]);
  const [gastos, setGastos] = useState([]);

  useEffect(() => {
    setIngresos(JSON.parse(localStorage.getItem("ingresosUber")) || []);
    setGastos(JSON.parse(localStorage.getItem("gastosUber")) || []);
  }, []);

  useEffect(() => {
    localStorage.setItem("ingresosUber", JSON.stringify(ingresos));
  }, [ingresos]);

  useEffect(() => {
    localStorage.setItem("gastosUber", JSON.stringify(gastos));
  }, [gastos]);

  const agregarIngreso = () => {
    if (!ingreso || !fecha) return;
    const total = parseFloat(ingreso);
    const comision = total * 0.25;
    const neto = total - comision;
    setIngresos([...ingresos, { fecha, neto }]);
    setIngreso("");
  };

  const agregarGasto = () => {
    if (!gasto || !fecha) return;
    const monto = parseFloat(gasto);
    setGastos([...gastos, { fecha, monto }]);
    setGasto("");
  };

  const totalIngresos = ingresos.reduce((acc, i) => acc + i.neto, 0);
  const totalGastos = gastos.reduce((acc, g) => acc + g.monto, 0);
  const ganancia = totalIngresos - totalGastos;
  const isr = ganancia * 0.02;
  const gananciaFinal = ganancia - isr;

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>Contabilidad Uber Mario 🚗</h1>

      <h2>Agregar Movimiento</h2>
      <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />
      <br /><br />

      <input
        type="number"
        placeholder="Ingreso"
        value={ingreso}
        onChange={(e) => setIngreso(e.target.value)}
      />
      <button onClick={agregarIngreso}>Guardar Ingreso</button>

      <br /><br />

      <input
        type="number"
        placeholder="Gasto"
        value={gasto}
        onChange={(e) => setGasto(e.target.value)}
      />
      <button onClick={agregarGasto}>Guardar Gasto</button>

      <h2>Resumen</h2>
      <p>Ingresos: ${totalIngresos.toFixed(2)}</p>
      <p>Gastos: ${totalGastos.toFixed(2)}</p>
      <p>ISR (2%): ${isr.toFixed(2)}</p>
      <h3>Ganancia Final: ${gananciaFinal.toFixed(2)}</h3>

      <h2>Historial</h2>
      {ingresos.map((i, index) => (
        <div key={index}>
          {i.fecha} - Ingreso Neto: ${i.neto.toFixed(2)}
        </div>
      ))}
      {gastos.map((g, index) => (
        <div key={index}>
          {g.fecha} - Gasto: ${g.monto.toFixed(2)}
        </div>
      ))}
    </div>
  );
}
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { FaIndustry, FaUsers, FaChartLine } from "react-icons/fa";
import "./App.css";

const data = [
  { dia: "Seg", producao: 120 },
  { dia: "Ter", producao: 210 },
  { dia: "Qua", producao: 180 },
  { dia: "Qui", producao: 250 },
  { dia: "Sex", producao: 300 }
];

function Card({ title, value, icon }) {
  return (
    <div className="card">
      <div className="card-top">
        <div className="icon">{icon}</div>
        <h3>{title}</h3>
      </div>
      <p>{value}</p>
    </div>
  );
}

export default function App() {
  return (
    <div className="container">

      <h1>Dashboard de Produção</h1>

      <div className="cards">

        <Card 
          title="Produção Hoje"
          value="320 peças"
          icon={<FaIndustry />}
        />

        <Card 
          title="Produção do Mês"
          value="5.420 peças"
          icon={<FaChartLine />}
        />

        <Card 
          title="Funcionários Ativos"
          value="18"
          icon={<FaUsers />}
        />

      </div>

      <div className="chart">

        <h2>Produção da Semana</h2>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <XAxis dataKey="dia" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="producao" fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>

      </div>

    </div>
  );
}
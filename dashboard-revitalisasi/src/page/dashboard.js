import { useState } from "react";
import Map from "../layout/map";
import Tabulasi from "../layout/tabulasi";
import Recap from "../layout/recap";
import DashBarChart from "../layout/barchart";
import DashPieChart from "../layout/pie-chart";

function Dashboard() {
  const [selectedProv, setSelectedProv] = useState(null);

  return (
    <div className="content">
      <div className="card-container">
        <div className="card">
          <Map onSelectProvinsi={setSelectedProv} />
        </div>
        <div className="card">
          <Recap selectedProv={selectedProv} />
        </div>
        <div className="card">
          <Tabulasi selectedProv={selectedProv} />
        </div>
        <div className="card">
          <DashPieChart selectedProv={selectedProv} />
        </div>
      </div>

      <div className="card-large">
        <DashBarChart selectedProv={selectedProv} />
      </div>
    </div>
  );
}

export default Dashboard;

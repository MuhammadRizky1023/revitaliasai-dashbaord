import { ComposableMap, Geographies, Geography } from "react-simple-maps";

import provinsiMap from "../utils/provinsiMap";
import { useSelection } from "../state/SelectionContext";

const geoUrl =
  "https://raw.githubusercontent.com/superpikar/indonesia-geojson/master/indonesia-province-simple.json";

// Map.jsx


function Map() {
  const { selectedProv, setSelectedProv } = useSelection();

  const handleClick = (provName) => {
    const kode = provinsiMap[provName.toUpperCase()] || null;
    setSelectedProv({ kode_pro: kode, nama: provName });
  };

  return (
    <div style={{ width: "100%", textAlign: "center" }}>
      <h3>Peta Revitalisasi</h3>
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{ scale: 900, center: [118, -2] }}
        width={820}
        height={600}
        style={{ margin: "0 auto" }}
      >
        <Geographies geography={geoUrl}>
          {({ geographies }) =>
            geographies.map((geo) => {
              const provName = geo.properties.Propinsi;
              const kode = provinsiMap[provName.toUpperCase()];

              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill={selectedProv?.kode_pro === kode ? "#2c3e50" : "#ddd"}
                  stroke="#999"
                  onClick={() => handleClick(provName)}
                  style={{
                    default: { outline: "none" },
                    hover: { fill: "#3498db", outline: "none" },
                    pressed: { outline: "none" },
                  }}
                />
              );
            })
          }
        </Geographies>
      </ComposableMap>

      {selectedProv && (
        <p>
          📍 Kamu klik: {selectedProv.nama}
        </p>
      )}
    </div>
  );
}


export default Map;

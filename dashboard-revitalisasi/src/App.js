import './App.css';
import { Routes, Route } from "react-router-dom";
import Sidebar from './components/sidebar';
import Navbar from './components/navbar';
import Dashboard from './page/dashboard';

import { SelectionProvider } from './state/SelectionContext';
import DetailKabupaten from './page/detailKabupaten';

function App() {
  return (
    <div className="container">
      <Sidebar />
      <div className="main">
        <Navbar />
        <SelectionProvider>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/detail/:kode_kab" element={<DetailKabupaten />} />
          </Routes>
        </SelectionProvider>
      </div>
    </div>
  );
}

export default App;

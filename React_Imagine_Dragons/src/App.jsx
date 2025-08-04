import "./index.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { Navbar } from "./globalComponents/nav/navbar";
import { Header } from "./profil/header/header";
import { Footer } from "./globalComponents/footer/footer";
import { Main } from "./profil/main/main";
import { Obzor } from "./obzor/obzor";
import { Music } from "./music/music";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header />
              <Main />
            </>
          }
        />
        <Route path="/obzor" element={<Obzor />} />
        <Route path="/music" element={<Music />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;

// apagar tudo nos css e depois só deixar
// tudo que está aqui
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
// FALTA IMPORTAR AS PAGINAS AQUI
function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

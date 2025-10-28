import { Link } from "react-router-dom";

export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ marginBottom: "1rem" }}>
        <Link to="/">Home</Link> |{" "}
        <Link to="/edit/1">Edit Example</Link> |{" "}
        <Link to="/element">Element Page</Link>
      </nav>

      <Routes>
        <Route path="/element" element={<Home />} />
        <Route path="/edit/:id" element={<Editkinkun />} />
        <Route path={["/", "/showAllkimkun"]} element={<ShowAllkimkun />} />
        <Route path="*" element={<h2>404 - Page Not Found</h2>} />
      </Routes>
    </BrowserRouter>
  );
}


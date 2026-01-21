import Sidebar from "./component/Sidebar";
import Topbar from "./component/Topbar";

function App() {
  return (
    <div className="flex h-screen">
      <Sidebar />

      <div className="flex flex-col flex-1">
        <Topbar />

        <main className="flex-1 bg-black-100 p-6">Konten halaman</main>
      </div>
    </div>
  );
}

export default App;

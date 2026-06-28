import { Outlet } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Healthbar from "../../components/Healthbar/Healthbar";

export default function MainLayout() {
  return (
    <div className="main-layout">
      <Navbar />
      <Healthbar />

      <main className="main-layout__content">
        <Outlet />
      </main>
    </div>
  );
}

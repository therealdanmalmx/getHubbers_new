// components/Layout.tsx
import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";

export default function Layout() {
  return (
    <div className="px-2 lg:px-2">
      <NavBar />
      <main>
        <Outlet />
      </main>
    </div>
  );
}

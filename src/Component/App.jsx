import { Outlet } from "react-router";
import Header from "./Header";
import Footer from './Footer'

export default function App() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}
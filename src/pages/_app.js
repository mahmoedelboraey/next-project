import "@/styles/globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { useEffect } from "react";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";

export default function App({ Component, pageProps }) {

  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);
  const getLayout = Component.getLayout || ((page) => (
    <>
      <NavBar />
      {page}
      <Footer/>
    </>
  ));

  return getLayout(<Component {...pageProps} />);
}
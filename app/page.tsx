import Nav from "@/components/Nav";
import Intro from "@/components/Intro";
import Songbooks from "@/components/Songbooks";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Intro />
        <Songbooks />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

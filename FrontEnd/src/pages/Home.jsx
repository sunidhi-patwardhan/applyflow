import NavBar from "../components/NavBar";
import HomeContent from "../components/HomeContent";

const SECTIONS = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#faq", label: "FAQ" },
];

export default function Home() {
  return (
    <>
      <NavBar links={SECTIONS} />
      <HomeContent />
    </>
  );
}

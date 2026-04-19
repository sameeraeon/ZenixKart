import { Link } from "react-router-dom";

function MainHeader() {
  return (
    <header className="bg-transparent">
      <div className="shell-container flex items-center justify-start py-5">
        <Link to="/" className="font-display text-[2.2rem] font-extrabold tracking-tight text-emerald-700">
          ZENIXKART
        </Link>
      </div>
    </header>
  );
}

export default MainHeader;

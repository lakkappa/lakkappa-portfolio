export default function Footer({ profile, darkMode }) {
  return (
    <footer
      className={`border-t py-8 text-center text-sm ${
        darkMode
          ? "border-slate-800/80 text-slate-500"
          : "border-slate-200 text-slate-500"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4">
        © {new Date().getFullYear()} {profile.name} • {profile.email}
      </div>
    </footer>
  );
}

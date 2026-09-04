export default function Footer() {
  return (
    <footer className="py-8 px-6 text-center border-t border-white/10">
      <p className="text-muted text-sm">
        © {new Date().getFullYear()} Saurav Khanal. Built with React & Tailwind.
      </p>
    </footer>
  );
}

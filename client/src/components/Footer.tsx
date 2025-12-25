const Footer = () => {
  return (
    <footer className="mt-8 bg-slate-900 py-6 text-slate-100">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} MediVerse – Online Medicine Shop</p>
        <p className="text-xs text-slate-400">
          For educational use (CSE242 Web Development Project).
        </p>
      </div>
    </footer>
  );
};

export default Footer;

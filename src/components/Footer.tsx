const Footer = () => {
  return (
    <footer className="border-t border-zinc-800 mt-24">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
        <p>© {new Date().getFullYear()} Destiny Obinna Ukachukwu. All rights reserved.</p>
        <p>Built with React + Tailwind</p>
      </div>
    </footer>
  );
};

export default Footer;
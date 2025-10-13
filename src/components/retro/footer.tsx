export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-700 bg-gray-900">
      <div className="container mx-auto px-4 py-6 text-center text-sm text-gray-400">
        <p>Copyright {currentYear} – Todos os Direitos Reservados – Games Tecnologia</p>
      </div>
    </footer>
  );
}

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
        <p>Copyright {currentYear} – Todos os Direitos Reservados</p>
      </div>
    </footer>
  );
}

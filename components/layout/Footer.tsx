export function Footer() {
  const link = "font-medium text-foreground underline decoration-border decoration-2 underline-offset-4 hover:decoration-accent";
  return (
    <footer className="page mt-20 text-sm text-muted">
      <div className="flex flex-wrap justify-between gap-x-10 gap-y-3 border-t border-border py-8">
        <p>
          Prices by{" "}
          <a href="https://www.coingecko.com" className={link}>
            CoinGecko
          </a>
          . For information only, not financial advice.
        </p>
        <p>
          Built by{" "}
          <a href="https://prince0xdev.vercel.app" className={link}>
            Prince Ekpinse
          </a>
          ,{" "}
          <a href="https://github.com/prince0xdev/tokena-dashboard" className={link}>
            code on GitHub
          </a>
        </p>
      </div>
    </footer>
  );
}

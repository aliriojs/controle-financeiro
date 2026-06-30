import './Header.css';

export function Header() {
  return (
    <header className="header">
      <div className="header__content">
        <svg
          className="header__icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="M2 10h20" />
          <path d="M12 4v16" />
        </svg>
        <h1 className="header__title">Controle Financeiro</h1>
      </div>
    </header>
  );
}

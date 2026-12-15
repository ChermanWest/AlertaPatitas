export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-logo">
          <div className="logo-icon">
            <img src="/Mask-group@2x.png" alt="Logo Alerta Patitas" className="logo-icon-img" />
          </div>
          <span className="logo-text">Alerta Patitas</span>
        </div>
        <p className="footer-copy">© {new Date().getFullYear()} Alerta Patitas – Ayudando a reunir familias con sus mascotas.</p>
      </div>
    </footer>
  );
}

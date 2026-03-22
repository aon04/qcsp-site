import { Link } from 'react-router-dom';
import { Container } from '@/components/common/Container';
import { navigation } from '@/data/navigation';

export function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="site-footer__grid">
          <div>
            <p className="footer-title">Quantum Computing Society of the Philippines</p>
            <p className="footer-copy">
              A nonprofit community advancing quantum education, research, and collaboration in the
              Philippines.
            </p>
          </div>

          <div>
            <p className="footer-title">Explore</p>
            <ul className="footer-links">
              {navigation.map((item) => (
                <li key={item.label}>
                  <Link to={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="footer-title">Contact</p>
            <p className="footer-copy">
              <a href="mailto:hello@qcsp.ph">hello@qcsp.ph</a>
            </p>
            <p className="footer-copy">Philippines</p>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>© {new Date().getFullYear()} QCSP. Built for clarity, trust, and future growth.</p>
        </div>
      </Container>
    </footer>
  );
}

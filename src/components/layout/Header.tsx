import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import logo from '@/assets/images/qcsp-logo.png';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { navigation } from '@/data/navigation';
import { siteContent } from '@/content/siteContent';
import { cn } from '@/lib/cn';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <Container>
        <div className="site-header__inner">
          <Link
            aria-label={siteContent.orgName}
            className="brand"
            to="/"
            onClick={() => setMenuOpen(false)}
          >
            <img src={logo} alt={`${siteContent.orgName} logo`} />
            <span>{siteContent.shortName}</span>
          </Link>

          <button
            aria-controls="mobile-menu"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            className="menu-toggle"
            onClick={() => setMenuOpen((value) => !value)}
            type="button"
          >
            <span />
            <span />
          </button>

          <nav className="site-nav" aria-label="Primary navigation">
            <ul>
              {navigation.map((item) => (
                <li key={item.label}>
                  <NavLink
                    className={({ isActive }) => cn(isActive && 'is-active')}
                    to={item.href}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-header__cta">
            <Button as="a" href="mailto:hello@qcsp.ph">
              Get involved
            </Button>
          </div>
        </div>

        <div className={cn('mobile-menu', menuOpen && 'mobile-menu--open')} id="mobile-menu">
          <nav aria-label="Mobile navigation">
            <ul>
              {navigation.map((item) => (
                <li key={item.label}>
                  <NavLink onClick={() => setMenuOpen(false)} to={item.href}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <Button as="a" href="mailto:hello@qcsp.ph" variant="secondary">
            Contact QCSP
          </Button>
        </div>
      </Container>
    </header>
  );
}

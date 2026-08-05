import { useEffect, useState } from 'react';
import styled, { css } from 'styled-components';
import Pick from './Pick.jsx';

const NAV_ITEMS = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Produções', href: '#galeria' },
  { label: 'Links & Contato', href: '#links' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <Root $scrolled={scrolled}>
      <Bar>
        <Brand href="#topo" aria-label="Voltar ao topo">
          <StyledPick />
        </Brand>

        <Nav>
          {NAV_ITEMS.map(({ label, href }) => (
            <NavLink key={href} href={href}>
              {label}
            </NavLink>
          ))}
        </Nav>
      </Bar>
    </Root>
  );
}

const Root = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  height: var(--header-height);
  background: transparent;
  border-bottom: 1px solid transparent;
  transition: background 0.35s ease, border-color 0.35s ease, backdrop-filter 0.35s ease;

  ${({ $scrolled }) =>
    $scrolled &&
    css`
      background: rgba(0, 0, 0, 0.65);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border-color: var(--hairline);
    `}
`;

const Bar = styled.div`
  max-width: 1080px;
  height: 100%;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (min-width: 768px) {
    padding: 0 32px;
  }
`;

const Brand = styled.a`
  display: flex;
  align-items: center;
`;

const StyledPick = styled(Pick)`
  width: 22px;
  height: 22px;
  color: var(--accent);
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 20px;

  @media (min-width: 480px) {
    gap: 28px;
  }
`;

const NavLink = styled.a`
  font-family: var(--font-display);
  font-weight: 500;
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-secondary);
  transition: color 0.2s ease;

  &:hover {
    color: var(--accent);
  }
`;

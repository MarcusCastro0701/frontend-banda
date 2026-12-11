import { useEffect, useRef, useState } from 'react';
import styled, { css } from 'styled-components';
import Pick from './Pick.jsx';
import cornerCut from '../styles/cornerCut.js';
import { ChevronDownIcon } from './Icons.jsx';

const MENU_ITEMS = [
  { label: 'Início', href: '#topo' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Sobre o nome', href: '#sobre-o-nome' },
  { label: 'Produções profissionais', href: '#producoes' },
  { label: 'Quem somos', href: '#quem-somos' },
  { label: 'Repertório', href: '#repertorio' },
  { label: 'Entre em contato', href: '#links' },
];

const HOVER_QUERY = '(hover: hover) and (pointer: fine)';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  // true só quando o dropdown foi aberto por clique — nesse caso ele fica
  // fixo e ignora mouseleave. Hover sozinho nunca "prende" o menu aberto.
  const pinnedRef = useRef(false);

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

  // Clique fora ou Esc sempre fecha e derruba o "pin", mesmo se o mouse
  // ainda estiver em cima do trigger.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (!dropdownRef.current?.contains(e.target)) {
        pinnedRef.current = false;
        setOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        pinnedRef.current = false;
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const handleTriggerClick = () => {
    const next = !pinnedRef.current;
    pinnedRef.current = next;
    setOpen(next);
  };

  const handleMouseEnter = () => {
    if (!window.matchMedia(HOVER_QUERY).matches) return;
    setOpen(true);
  };

  const handleMouseLeave = () => {
    if (!window.matchMedia(HOVER_QUERY).matches) return;
    if (!pinnedRef.current) setOpen(false);
  };

  const handleMenuLinkClick = () => {
    pinnedRef.current = false;
    setOpen(false);
  };

  return (
    <Root $scrolled={scrolled}>
      <Bar>
        <Brand href="#topo" aria-label="Voltar ao topo">
          <StyledPick />
        </Brand>

        <Nav>
          <NavLink href="#links">Links & Contato</NavLink>

          <Dropdown ref={dropdownRef} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
            <Trigger
              type="button"
              onClick={handleTriggerClick}
              aria-expanded={open}
              aria-haspopup="true"
            >
              Navegue no site
              <StyledChevron $open={open} />
            </Trigger>

            <Menu $open={open}>
              <Panel $open={open}>
                {MENU_ITEMS.map(({ label, href }) => (
                  <MenuLink key={href} href={href} onClick={handleMenuLinkClick}>
                    {label}
                  </MenuLink>
                ))}
              </Panel>
            </Menu>
          </Dropdown>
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

const Dropdown = styled.div`
  position: relative;
`;

const Trigger = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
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

const StyledChevron = styled(ChevronDownIcon)`
  width: 12px;
  height: 12px;
  flex-shrink: 0;
  transition: transform 0.25s ease;
  transform: rotate(${({ $open }) => ($open ? '180deg' : '0deg')});
`;

// Sem gap real entre o Trigger e o Menu — o respiro visual (16px) vira
// padding-top aqui dentro, então continua fazendo parte da área "hoverável"
// do Dropdown. Sem isso, mover o mouse na diagonal do botão até o painel
// passa por uma faixa que não é nem Trigger nem Menu, dispara mouseleave no
// meio do caminho e o dropdown some antes da pessoa chegar nele.
const Menu = styled.div`
  position: absolute;
  top: 100%;
  right: 0;
  padding-top: 16px;
  pointer-events: ${({ $open }) => ($open ? 'auto' : 'none')};
`;

const Panel = styled.div`
  min-width: 208px;
  padding: 8px;
  background: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid var(--hairline);
  clip-path: ${cornerCut};
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  visibility: ${({ $open }) => ($open ? 'visible' : 'hidden')};
  transform: translateY(${({ $open }) => ($open ? '0' : '-6px')});
  transition: opacity 0.2s ease, transform 0.2s ease, visibility 0.2s;

  @media (prefers-reduced-motion: reduce) {
    transition: opacity 0.2s ease, visibility 0.2s;
    transform: none;
  }
`;

const MenuLink = styled.a`
  display: block;
  padding: 10px 14px;
  font-family: var(--font-display);
  font-weight: 500;
  font-size: 0.82rem;
  letter-spacing: 0.03em;
  color: var(--text-secondary);
  transition: background 0.15s ease, color 0.15s ease;

  &:hover {
    background: var(--accent-soft);
    color: var(--accent);
  }
`;

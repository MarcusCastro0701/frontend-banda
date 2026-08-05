import styled from 'styled-components';
import { band } from '../content/site.js';

export default function Footer() {
  return (
    <Root>
      <LogoMark src={band.logo} alt={band.name} loading="lazy" decoding="async" />
      <City>{band.city}</City>
      <Copy>© {new Date().getFullYear()} {band.name}. Todos os direitos reservados.</Copy>
    </Root>
  );
}

const Root = styled.footer`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 10px;
  padding: 48px 24px 40px;
  border-top: 1px solid var(--hairline);
`;

const LogoMark = styled.img`
  display: block;
  height: 144px;
  width: auto;
  opacity: 0.92;
  margin-bottom: 4px;
`;

const City = styled.p`
  font-size: 0.82rem;
  color: var(--text-tertiary);
`;

const Copy = styled.p`
  font-size: 0.75rem;
  color: var(--text-tertiary);
  opacity: 0.7;
  margin-top: 8px;
`;

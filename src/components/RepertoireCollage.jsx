import styled from 'styled-components';
import { RepertoireLogo } from './RepertoireLogo.jsx';
import { repertoire } from '../content/site.js';

// Composição livre: cada logo pega uma leve rotação/deslocamento fixos (via
// nth-child, ciclo de 6) e "assenta" no lugar com um pequeno atraso em
// cascata — como um mural de adesivos colados na parede do ensaio, não uma
// grade. Rotação/deslocamento ficam em --rot/--offset (custom properties)
// pra poder compor, no mesmo transform, com o estado de entrada (opacity/
// translateY/scale) controlado pelo React sem um sobrescrever o outro. O
// único efeito de hover é o scale da própria logo (ver RepertoireLogo.jsx).
export default function RepertoireCollage({ inView }) {
  return (
    <Cluster>
      {repertoire.bandsMobile.map((band, i) => (
        <Cell key={band.name} $inView={inView} $delay={i * 70}>
          <RepertoireLogo src={band.logo} alt={band.name} loading="lazy" decoding="async" />
        </Cell>
      ))}
    </Cluster>
  );
}

const Cluster = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 34px 28px;
  max-width: 860px;
  margin: 0 auto;
  padding: 16px 24px 8px;

  ${RepertoireLogo} {
    width: 128px;
    height: 128px;
  }
`;

const Cell = styled.div`
  &:nth-child(6n + 1) {
    --rot: -4deg;
    --offset: -6px;
  }
  &:nth-child(6n + 2) {
    --rot: 3deg;
    --offset: 16px;
  }
  &:nth-child(6n + 3) {
    --rot: -2deg;
    --offset: 2px;
  }
  &:nth-child(6n + 4) {
    --rot: 5deg;
    --offset: -14px;
  }
  &:nth-child(6n + 5) {
    --rot: -3deg;
    --offset: 10px;
  }
  &:nth-child(6n + 6) {
    --rot: 2deg;
    --offset: -4px;
  }

  opacity: ${({ $inView }) => ($inView ? 1 : 0)};
  transform: rotate(var(--rot, 0deg))
    translateY(calc(var(--offset, 0px) + ${({ $inView }) => ($inView ? '0px' : '30px')}))
    scale(${({ $inView }) => ($inView ? 1 : 0.9)});
  transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) ${({ $delay = 0 }) => $delay}ms,
    opacity 0.5s ease ${({ $delay = 0 }) => $delay}ms;

  @media (prefers-reduced-motion: reduce) {
    opacity: 1;
    transform: rotate(var(--rot, 0deg)) translateY(var(--offset, 0px));
    transition: none;
  }
`;

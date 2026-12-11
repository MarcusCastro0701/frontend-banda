import styled from 'styled-components';
import useInView from '../hooks/useInView.js';
import useMediaQuery from '../hooks/useMediaQuery.js';
import fadeStyles from '../utils/fadeStyles.js';
import Eyebrow from './Eyebrow.jsx';
import RepertoireCarousel from './RepertoireCarousel.jsx';
import RepertoireCollage from './RepertoireCollage.jsx';
import { repertoire } from '../content/site.js';

const DESKTOP_QUERY = '(min-width: 768px)';

// Mobile (a maioria do tráfego) recebe a composição livre — dá pra apreciar
// cada logo parado, sem depender de hover pra "ver" o que passou rápido
// demais. Desktop, com mais espaço horizontal e mouse pra reagir ao hover,
// recebe o carrossel contínuo.
export default function Repertoire() {
  const [ref, inView] = useInView();
  const isDesktop = useMediaQuery(DESKTOP_QUERY);

  return (
    <Section id="repertorio">
      <Inner ref={ref} $inView={inView}>
        <Eyebrow>{repertoire.eyebrow}</Eyebrow>
        <Title>{repertoire.title}</Title>
        <Tagline>{repertoire.tagline}</Tagline>
      </Inner>

      {isDesktop ? <RepertoireCarousel inView={inView} /> : <RepertoireCollage inView={inView} />}
    </Section>
  );
}

// Padding de cima zerado: o respiro já vem do padding de baixo do "Quem somos"
// logo acima. Com os dois somando, o vão ficava o dobro do resto do site.
const Section = styled.section`
  padding: 0 0 88px;
  background: var(--black);
  overflow: hidden;

  @media (min-width: 768px) {
    padding: 0 0 120px;
  }
`;

const Inner = styled.div`
  max-width: var(--content-width);
  margin: 0 auto 44px;
  padding: 0 24px;
  ${fadeStyles}
`;

const Title = styled.h2`
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(1.6rem, 5vw, 2.3rem);
  color: var(--text-primary);
  margin-bottom: 14px;
`;

const Tagline = styled.p`
  font-size: 0.98rem;
  line-height: 1.65;
  color: var(--text-secondary);
  max-width: 48ch;
`;

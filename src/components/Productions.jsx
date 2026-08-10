import styled from 'styled-components';
import useInView from '../hooks/useInView.js';
import fadeStyles from '../utils/fadeStyles.js';
import Eyebrow from './Eyebrow.jsx';
import VideoCard from './VideoCard.jsx';
import { videos } from '../content/site.js';

export default function Productions() {
  const [ref, inView] = useInView();

  return (
    <Section id="producoes">
      <Inner ref={ref} $inView={inView}>
        <Eyebrow>Produções profissionais</Eyebrow>
        <Title>Do palco pra tela!</Title>

        <Grid>
          {videos.map((video) => (
            <VideoCard key={video.title} {...video} />
          ))}
        </Grid>
      </Inner>
    </Section>
  );
}

const Section = styled.section`
  padding: 64px 24px 24px;
  background: var(--black);

  @media (min-width: 768px) {
    padding: 0 24px 40px;
  }
`;

const Inner = styled.div`
  max-width: 860px;
  margin: 0 auto;
  ${fadeStyles}
`;

const Title = styled.h2`
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(1.6rem, 5vw, 2.3rem);
  color: var(--text-primary);
  margin-bottom: 32px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 18px;

  @media (min-width: 640px) {
    grid-template-columns: 1fr 1fr;
  }
`;

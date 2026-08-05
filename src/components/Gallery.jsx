import styled from 'styled-components';
import useInView from '../hooks/useInView.js';
import fadeStyles from '../utils/fadeStyles.js';
import Eyebrow from './Eyebrow.jsx';
import VideoCard from './VideoCard.jsx';
import PhotoCarousel from './PhotoCarousel.jsx';
import { ArrowIcon, DriveIcon } from './Icons.jsx';
import { videos, livePhotos, links, driveCardBg } from '../content/site.js';

export default function Gallery() {
  const [ref, inView] = useInView();

  return (
    <Section id="galeria">
      <Inner ref={ref} $inView={inView}>
        <Eyebrow>Produções profissionais</Eyebrow>
        <Title>Do palco pra tela!</Title>

        <Grid>
          {videos.map((video) => (
            <VideoCard key={video.title} {...video} />
          ))}
        </Grid>

        <PhotoCarousel photos={livePhotos} />

        <DriveCard href={links.drive} target="_blank" rel="noopener noreferrer">
          <DriveBg style={{ backgroundImage: `url(${driveCardBg})` }} />
          <DriveScrim />
          <DriveIconStyled />
          <DriveText>
            <span>Fotos e vídeos em alta resolução</span>
            <small>Acervo completo no Google Drive</small>
          </DriveText>
          <StyledArrow />
        </DriveCard>
      </Inner>
    </Section>
  );
}

const Section = styled.section`
  padding: 64px 24px 88px;
  background: var(--black);

  @media (min-width: 768px) {
    padding: 0 24px 120px;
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
  margin-bottom: 28px;

  @media (min-width: 640px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const DriveCard = styled.a`
  position: relative;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px 22px;
  border: 1px solid var(--hairline);
  overflow: hidden;
  transition: border-color 0.2s ease;

  &:hover {
    border-color: var(--accent-hairline);
  }
`;

const DriveBg = styled.div`
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center 20%;
  filter: blur(14px) saturate(1.1);
  transform: scale(1.15);
  opacity: 0.45;
  transition: opacity 0.3s ease;

  ${DriveCard}:hover & {
    opacity: 0.6;
  }
`;

const DriveScrim = styled.div`
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.72);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
`;

const DriveIconStyled = styled(DriveIcon)`
  position: relative;
  width: 22px;
  height: 22px;
  color: var(--accent);
  flex-shrink: 0;
`;

const DriveText = styled.div`
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 3px;

  span {
    font-family: var(--font-display);
    font-weight: 500;
    font-size: 0.95rem;
    color: var(--text-primary);
  }

  small {
    font-size: 0.8rem;
    color: var(--text-tertiary);
  }
`;

const StyledArrow = styled(ArrowIcon)`
  position: relative;
  width: 18px;
  height: 18px;
  color: var(--text-tertiary);
  flex-shrink: 0;
  transition: transform 0.2s ease, color 0.2s ease;

  ${DriveCard}:hover & {
    transform: translateX(3px);
    color: var(--accent);
  }
`;

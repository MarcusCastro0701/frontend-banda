import styled from 'styled-components';
import useInView from '../hooks/useInView.js';
import fadeStyles from '../utils/fadeStyles.js';
import Eyebrow from './Eyebrow.jsx';
import LazyImage from './LazyImage.jsx';
import cornerCut from '../styles/cornerCut.js';
import { band, about, lineup } from '../content/site.js';

export default function About() {
  const [ref, inView] = useInView();

  return (
    <Section id="sobre">
      <Inner ref={ref} $inView={inView}>
        <LogoMark src={band.logo} alt={`${band.name} — logo`} loading="lazy" decoding="async" />

        <Grid>
          <TextCol>
            <Eyebrow>Sobre</Eyebrow>

            <Title>Rock que atravessa décadas, sem pedir licença.</Title>

            <Body>
              A Tempo Perdido é uma banda de rock de Lavras, MG, com um repertório que passeia
              pelos grandes nomes do rock nacional e por flashbacks que marcaram o rock
              internacional. Shows pensados pra plateia cantar junto do primeiro ao último acorde.
            </Body>

            <Lineup>
              {lineup.map(({ role, photo, alt, objectPosition }, i) => (
                <Member key={`${role}-${i}`}>
                  <Avatar>
                    <LazyImage src={photo} alt={alt} objectPosition={objectPosition} />
                  </Avatar>
                  <RoleLabel>{role}</RoleLabel>
                </Member>
              ))}
            </Lineup>
          </TextCol>

          <PhotoCol>
            <PhotoFrame>
              <LazyImage src={about.photo} alt={about.photoAlt} />
            </PhotoFrame>
          </PhotoCol>
        </Grid>
      </Inner>
    </Section>
  );
}

const Section = styled.section`
  padding: 88px 24px;
  background: var(--black);

  @media (min-width: 768px) {
    padding: 120px 24px;
  }
`;

const Inner = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  ${fadeStyles}
`;

const LogoMark = styled.img`
  display: block;
  width: 360px;
  height: auto;
  margin: 0 auto 56px;
  opacity: 0.96;

  @media (min-width: 768px) {
    width: 480px;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 44px;
  align-items: center;

  @media (min-width: 860px) {
    grid-template-columns: 1.05fr 1fr;
    gap: 64px;
  }
`;

const TextCol = styled.div``;

const Title = styled.h2`
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(1.6rem, 5vw, 2.3rem);
  line-height: 1.2;
  color: var(--text-primary);
  max-width: 22ch;
  margin-bottom: 20px;
`;

const Body = styled.p`
  font-size: 1rem;
  line-height: 1.75;
  color: var(--text-secondary);
  max-width: 52ch;
  margin-bottom: 40px;
`;

const Lineup = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 22px 18px;
  padding-top: 24px;
  border-top: 1px solid var(--hairline);

  @media (min-width: 860px) {
    justify-content: flex-start;
  }
`;

const Member = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  width: 72px;
`;

const RoleLabel = styled.span`
  font-family: var(--font-display);
  font-weight: 500;
  font-size: 0.68rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-tertiary);
  text-align: center;
`;

const Avatar = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  overflow: hidden;
  border: 1px solid var(--accent-hairline);
  transition: transform 0.3s ease, border-color 0.3s ease;

  img {
    transition: transform 0.4s ease;
  }

  @media (hover: hover) {
    ${Member}:hover & {
      transform: scale(1.08);
      border-color: var(--accent);
    }
  }
`;

const PhotoCol = styled.div``;

const PhotoFrame = styled.div`
  aspect-ratio: 4 / 3;
  clip-path: ${cornerCut};
  background: var(--surface);
`;

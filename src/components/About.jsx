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
            <Eyebrow>{about.eyebrow}</Eyebrow>

            <Title>{about.title}</Title>

            <Body>
              {about.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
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

        <Facts>
          {about.facts.map(({ value, label }) => (
            <Fact key={label}>
              {/* dt antes de dd pela semântica da <dl>; o column-reverse do Fact põe o valor em cima. */}
              <FactLabel>{label}</FactLabel>
              <FactValue>{value}</FactValue>
            </Fact>
          ))}
        </Facts>

        <Highlights>
          {about.highlights.map(({ title, text }, i) => (
            <Highlight key={title}>
              <HighlightIndex>{String(i + 1).padStart(2, '0')}</HighlightIndex>
              <HighlightTitle>{title}</HighlightTitle>
              <HighlightText>{text}</HighlightText>
            </Highlight>
          ))}
        </Highlights>

        <EventTypes>
          {about.eventTypes.map((type) => (
            <li key={type}>{type}</li>
          ))}
        </EventTypes>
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

const Body = styled.div`
  max-width: 52ch;
  margin-bottom: 40px;

  p {
    font-size: 1rem;
    line-height: 1.75;
    color: var(--text-secondary);
  }

  p + p {
    margin-top: 16px;
  }
`;

const Lineup = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 22px 14px;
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
  width: 82px;
`;

const RoleLabel = styled.span`
  font-family: var(--font-display);
  font-weight: 500;
  font-size: 0.8rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-tertiary);
  text-align: center;
`;

const Avatar = styled.div`
  width: 80px;
  height: 80px;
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

// Faixa de fatos: lida em dois segundos no celular (2x2), uma linha no desktop.
const Facts = styled.dl`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px 16px;
  margin: 56px 0 0;
  padding: 28px 0;
  border-top: 1px solid var(--hairline);
  border-bottom: 1px solid var(--hairline);

  @media (min-width: 768px) {
    grid-template-columns: repeat(4, 1fr);
    margin-top: 72px;
  }
`;

const Fact = styled.div`
  display: flex;
  flex-direction: column-reverse;
  gap: 4px;
  text-align: center;
`;

const FactValue = styled.dd`
  margin: 0;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(2rem, 7vw, 2.75rem);
  line-height: 1.1;
  color: var(--text-primary);
`;

const FactLabel = styled.dt`
  font-family: var(--font-display);
  font-weight: 500;
  font-size: 0.82rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--text-tertiary);
`;

const Highlights = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  margin-top: 40px;

  @media (min-width: 768px) {
    grid-template-columns: 1fr 1fr;
    gap: 18px;
  }
`;

const Highlight = styled.div`
  padding: 24px 22px 26px;
  background: var(--surface);
  clip-path: ${cornerCut};
`;

const HighlightIndex = styled.span`
  display: block;
  font-family: var(--font-display);
  font-weight: 500;
  font-size: 0.95rem;
  color: var(--accent);
  margin-bottom: 10px;
`;

const HighlightTitle = styled.h3`
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 1.25rem;
  line-height: 1.3;
  color: var(--text-primary);
  margin: 0 0 10px;
`;

const HighlightText = styled.p`
  font-size: 1rem;
  line-height: 1.7;
  color: var(--text-secondary);
`;

const EventTypes = styled.ul`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px 22px;
  margin: 40px 0 0;
  padding: 0;
  list-style: none;
  text-align: center;

  /* Marcador ANTES de cada item (inclusive o primeiro), não separador entre
     eles: quando a lista quebra linha no celular, a linha nova começa com um
     item completo, e não com um "·" órfão. */
  li {
    display: flex;
    align-items: center;
    gap: 10px;
    font-family: var(--font-display);
    font-weight: 500;
    font-size: 1.15rem;
    color: var(--text-secondary);

    @media (min-width: 768px) {
      font-size: 1.3rem;
    }
  }

  li::before {
    content: '';
    width: 6px;
    height: 6px;
    background: var(--accent);
    transform: rotate(45deg);
    flex-shrink: 0;
  }
`;

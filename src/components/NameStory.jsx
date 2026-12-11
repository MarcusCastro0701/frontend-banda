import styled from 'styled-components';
import useInView from '../hooks/useInView.js';
import fadeStyles from '../utils/fadeStyles.js';
import Eyebrow from './Eyebrow.jsx';
import LazyImage from './LazyImage.jsx';
import cornerCut from '../styles/cornerCut.js';
import { nameStory } from '../content/site.js';

// "Vocês são cover da Legião?" — a pergunta vira título, o Fernando responde.
// Desktop: foto à esquerda (o Sobre logo acima tem a foto à direita, então a
// rolagem ganha um zigue-zague). Mobile: a foto entra ENTRE a pergunta e a
// citação, pra quem lê ver o rosto de quem fala logo antes da fala.
export default function NameStory() {
  const [ref, inView] = useInView();

  return (
    <Section id="sobre-o-nome">
      <Inner ref={ref} $inView={inView}>
        <Head>
          <Eyebrow>{nameStory.eyebrow}</Eyebrow>
          <Title>{nameStory.title}</Title>
          <Intro>{nameStory.intro}</Intro>
        </Head>

        <PhotoFrame>
          <LazyImage src={nameStory.photo} alt={nameStory.photoAlt} objectPosition="58% 30%" />
        </PhotoFrame>

        <Quote>
          <blockquote>
            <p>“{nameStory.quote}”</p>
          </blockquote>
          <figcaption>
            <Author>{nameStory.author}</Author>
            <AuthorRole>{nameStory.authorRole}</AuthorRole>
          </figcaption>
        </Quote>
      </Inner>
    </Section>
  );
}

// Padding de cima zerado: o respiro vem do padding de baixo do Sobre. Embaixo,
// os valores somam com o topo de Produções (64px mobile / 0 desktop) pra dar o
// mesmo intervalo que o resto do site usa entre seções.
const Section = styled.section`
  padding: 0 24px 24px;
  background: var(--black);

  @media (min-width: 768px) {
    padding: 0 24px 120px;
  }
`;

const Inner = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr;
  grid-template-areas:
    'head'
    'photo'
    'quote';
  row-gap: 32px;
  ${fadeStyles}

  @media (min-width: 860px) {
    grid-template-columns: 0.9fr 1.1fr;
    grid-template-rows: 1fr auto auto 1fr;
    grid-template-areas:
      'photo .'
      'photo head'
      'photo quote'
      'photo .';
    column-gap: 64px;
    row-gap: 0;
  }
`;

const Head = styled.div`
  grid-area: head;

  @media (min-width: 860px) {
    margin-bottom: 32px;
  }
`;

const Title = styled.h2`
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(1.6rem, 5vw, 2.3rem);
  line-height: 1.2;
  color: var(--text-primary);
  margin-bottom: 20px;
`;

const Intro = styled.p`
  font-size: 1rem;
  line-height: 1.75;
  color: var(--text-secondary);
  max-width: 52ch;
`;

const PhotoFrame = styled.div`
  grid-area: photo;
  aspect-ratio: 4 / 3;
  clip-path: ${cornerCut};
  background: var(--surface);

  @media (min-width: 860px) {
    aspect-ratio: 4 / 5;
  }
`;

const Quote = styled.figure`
  grid-area: quote;
  margin: 0;
  padding-left: 20px;
  border-left: 2px solid var(--accent);

  blockquote {
    margin: 0 0 18px;
  }

  blockquote p {
    font-size: 1.02rem;
    line-height: 1.8;
    color: var(--text-primary);
    max-width: 54ch;
  }

  figcaption {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
`;

const Author = styled.span`
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 0.85rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--accent);
`;

const AuthorRole = styled.span`
  font-size: 0.8rem;
  color: var(--text-tertiary);
`;

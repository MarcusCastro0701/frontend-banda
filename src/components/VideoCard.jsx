import { useState } from 'react';
import styled from 'styled-components';
import { PlayIcon } from './Icons.jsx';
import Pick from './Pick.jsx';
import cornerCut from '../styles/cornerCut.js';
import { links } from '../content/site.js';

export default function VideoCard({ title, subtitle, videoId }) {
  const [loaded, setLoaded] = useState(false);

  if (!videoId) {
    return (
      <ComingSoon href={links.youtube} target="_blank" rel="noopener noreferrer">
        <MutedPick />
        <div>
          <Title>{title}</Title>
          <Subtitle>{subtitle}</Subtitle>
          <Soon>Em breve por aqui — ver no canal</Soon>
        </div>
      </ComingSoon>
    );
  }

  if (loaded) {
    return (
      <Frame>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </Frame>
    );
  }

  return (
    <Card
      type="button"
      onClick={() => setLoaded(true)}
      style={{ backgroundImage: `url(https://img.youtube.com/vi/${videoId}/hqdefault.jpg)` }}
      aria-label={`Assistir ${title}`}
    >
      <Scrim />
      <PlayButton aria-hidden="true">
        <PlayIcon />
      </PlayButton>
      <CardText>
        <Title>{title}</Title>
        <Subtitle>{subtitle}</Subtitle>
      </CardText>
    </Card>
  );
}

const Frame = styled.div`
  position: relative;
  aspect-ratio: 16 / 9;
  clip-path: ${cornerCut};
  background: var(--surface);

  iframe {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border: 0;
  }
`;

const Card = styled.button`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  background-size: cover;
  background-position: center;
  clip-path: ${cornerCut};
  display: flex;
  align-items: flex-end;
  padding: 18px;
  text-align: left;
  transition: transform 0.3s ease;

  @media (hover: hover) {
    &:hover {
      transform: translateY(-2px);
    }
  }
`;

const Scrim = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.15) 0%, rgba(0, 0, 0, 0.82) 100%);
`;

const PlayButton = styled.span`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 52px;
  height: 52px;
  border-radius: 50%;
  border: 1px solid var(--accent-hairline);
  background: rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent);
  transition: background 0.2s ease, transform 0.2s ease;

  svg {
    width: 20px;
    height: 20px;
    margin-left: 3px;
  }

  ${Card}:hover & {
    background: var(--accent);
    color: var(--black);
  }
`;

const CardText = styled.div`
  position: relative;
  z-index: 1;
`;

const Title = styled.p`
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 1.02rem;
  color: var(--text-primary);
  margin-bottom: 4px;
`;

const Subtitle = styled.p`
  font-size: 0.82rem;
  color: var(--text-tertiary);
`;

const ComingSoon = styled.a`
  position: relative;
  display: flex;
  align-items: center;
  gap: 16px;
  width: 100%;
  aspect-ratio: 16 / 9;
  padding: 18px;
  background: var(--surface);
  clip-path: ${cornerCut};
  transition: background 0.2s ease;

  &:hover {
    background: var(--surface-raised);
  }
`;

const MutedPick = styled(Pick)`
  width: 30px;
  height: 30px;
  color: var(--text-tertiary);
  flex-shrink: 0;
`;

const Soon = styled.p`
  font-family: var(--font-display);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--accent);
  margin-top: 8px;
`;

import styled from 'styled-components';
import useInView from '../hooks/useInView.js';
import fadeStyles from '../utils/fadeStyles.js';
import Eyebrow from './Eyebrow.jsx';
import { ArrowIcon, InstagramIcon, YoutubeIcon, DriveIcon, WhatsappIcon } from './Icons.jsx';
import { links } from '../content/site.js';

const ITEMS = [
  { label: 'WhatsApp', href: links.whatsapp, Icon: WhatsappIcon },
  { label: 'Instagram', href: links.instagram, Icon: InstagramIcon },
  { label: 'YouTube', href: links.youtube, Icon: YoutubeIcon },
  { label: 'Fotos & vídeos', href: links.drive, Icon: DriveIcon },
];

export default function Links() {
  const [ref, inView] = useInView();

  return (
    <Section id="links">
      <Inner ref={ref} $inView={inView}>
        <Eyebrow>Entre em contato</Eyebrow>
        <Title>Encontre a banda.</Title>

        <List>
          {ITEMS.map(({ label, href, Icon }, i) => (
            <Item key={label} href={href} target="_blank" rel="noopener noreferrer">
              <Index>{String(i + 1).padStart(2, '0')}</Index>
              <StyledIcon as={Icon} />
              <Label>{label}</Label>
              <StyledArrow />
            </Item>
          ))}
        </List>
      </Inner>
    </Section>
  );
}

const Section = styled.section`
  padding: 0 24px 96px;
  background: var(--black);

  @media (min-width: 768px) {
    padding: 0 24px 120px;
  }
`;

const Inner = styled.div`
  max-width: var(--content-width);
  margin: 0 auto;
  ${fadeStyles}
`;

const Title = styled.h2`
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(1.6rem, 5vw, 2.3rem);
  color: var(--text-primary);
  margin-bottom: 28px;
`;

const List = styled.div`
  border-top: 1px solid var(--hairline);
`;

const Item = styled.a`
  position: relative;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px 4px;
  border-bottom: 1px solid var(--hairline);
  overflow: hidden;
  transition: padding-left 0.25s ease;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: var(--accent-soft);
    transform: translateX(-100%);
    transition: transform 0.3s ease;
    z-index: 0;
  }

  @media (hover: hover) {
    &:hover {
      padding-left: 14px;
    }
    &:hover::before {
      transform: translateX(0);
    }
  }

  &:active {
    background: var(--accent-soft);
  }
`;

const Index = styled.span`
  position: relative;
  z-index: 1;
  font-family: var(--font-display);
  font-weight: 500;
  font-size: 0.85rem;
  color: var(--text-tertiary);
  width: 22px;
  flex-shrink: 0;
`;

const StyledIcon = styled.svg`
  position: relative;
  z-index: 1;
  width: 19px;
  height: 19px;
  color: var(--accent);
  flex-shrink: 0;
`;

const Label = styled.span`
  position: relative;
  z-index: 1;
  flex: 1;
  font-family: var(--font-display);
  font-weight: 500;
  font-size: 1.05rem;
  letter-spacing: 0.01em;
  color: var(--text-primary);
`;

const StyledArrow = styled(ArrowIcon)`
  position: relative;
  z-index: 1;
  width: 17px;
  height: 17px;
  color: var(--text-tertiary);
  flex-shrink: 0;
  transition: transform 0.25s ease, color 0.25s ease;

  ${Item}:hover & {
    transform: translateX(3px);
    color: var(--accent);
  }
`;

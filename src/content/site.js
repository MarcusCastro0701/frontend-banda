import logo from '../assets/images/logo.png';

import heroDesktop from '../assets/images/banda_grupo_estudio_desktop_1.jpg';
import heroMobile from '../assets/images/banda_grupo_estudio_mobile.jpg';
import aboutPhoto from '../assets/images/banda_grupo_estudio_desktop_2.jpg';

import vocalistaPortrait from '../assets/images/vocalista_retrato_estudio.jpg';
import guitarrista1Portrait from '../assets/images/guitarrista1_retrato_estudio.jpg';
import guitarrista2Portrait from '../assets/images/guitarrista2_retrato_estudio.jpg';
import baixistaPortrait from '../assets/images/baixista_retrato_estudio.jpg';
import bateristaPortrait from '../assets/images/baterista_retrato_estudio.jpg';

import vocalistaAoVivo from '../assets/images/vocalista_ao_vivo_bokeh.jpg';
import guitarrista1AoVivo from '../assets/images/guitarrista_ao_vivo_camiseta_banda.jpg';
import guitarrista2AoVivo from '../assets/images/guitarrista2_ao_vivo_luz_solar.jpg';
import baixistaAoVivo from '../assets/images/baixista_ao_vivo_luz_palco.jpg';
import bateristaAoVivo from '../assets/images/baterista_ao_vivo_palco.jpg';

// Conteúdo real da banda. Onde estiver marcado "PLACEHOLDER", troque pelo dado
// definitivo (link de vídeo etc.) — o layout já está pronto para receber.

export const band = {
  name: 'Tempo Perdido',
  city: 'Lavras, MG',
  logo,
};

export const links = {
  instagram: 'https://www.instagram.com/banda_tempoperdido/',
  youtube: 'https://www.youtube.com/@TempoPerdidoBanda',
  drive: 'https://drive.google.com/drive/u/0/folders/1BcRTeomZMBdW80EkQoITUyPuR4w64gVz',
  whatsapp: 'https://wa.me/5535988826522',
};

export const hero = {
  bgDesktop: heroDesktop,
  bgMobile: heroMobile,
};

export const about = {
  photo: aboutPhoto,
  photoAlt: 'Banda Tempo Perdido reunida em estúdio',
};

export const lineup = [
  {
    role: 'Vocal',
    photo: vocalistaPortrait,
    alt: 'Retrato do vocalista da Tempo Perdido',
    objectPosition: 'center 15%',
  },
  {
    role: 'Guitarra',
    photo: guitarrista1Portrait,
    alt: 'Retrato de um dos guitarristas da Tempo Perdido',
    objectPosition: 'center 8%',
  },
  {
    role: 'Guitarra',
    photo: guitarrista2Portrait,
    alt: 'Retrato do outro guitarrista da Tempo Perdido',
    objectPosition: 'center 8%',
  },
  {
    role: 'Baixo',
    photo: baixistaPortrait,
    alt: 'Retrato do baixista da Tempo Perdido',
    objectPosition: 'center 10%',
  },
  {
    role: 'Bateria',
    photo: bateristaPortrait,
    alt: 'Retrato do baterista da Tempo Perdido',
    objectPosition: 'center 12%',
  },
];

// Reaproveitada como camada de fundo desfocada no card do Drive (efeito glass).
export const driveCardBg = baixistaAoVivo;

export const livePhotos = [
  {
    src: vocalistaAoVivo,
    alt: 'Fernando Cestavo, vocalista da Tempo Perdido, cantando ao vivo',
    name: 'Fernando Cestavo',
    role: 'Vocal',
    handle: '@fernando_cestavo',
    instagram: 'https://www.instagram.com/fernando_cestavo/',
  },
  {
    src: guitarrista1AoVivo,
    alt: 'Marcus Castro, guitarrista da Tempo Perdido, tocando ao vivo vestindo camiseta da banda',
    name: 'Marcus Castro',
    role: 'Guitarra',
    handle: '@_marcuscastro',
    instagram: 'https://www.instagram.com/_marcuscastro/',
  },
  {
    src: guitarrista2AoVivo,
    alt: 'Lucas Tomás, guitarrista da Tempo Perdido, tocando ao vivo sob luz solar forte',
    name: 'Lucas Tomás',
    role: 'Guitarra',
    handle: '@ilucas.tomas',
    instagram: 'https://www.instagram.com/ilucas.tomas/',
  },
  {
    src: baixistaAoVivo,
    alt: 'André Silva, baixista da Tempo Perdido, tocando ao vivo sob luz de palco azul e roxa',
    name: 'André Silva',
    role: 'Baixo',
    handle: '@andresilvabass',
    instagram: 'https://www.instagram.com/andresilvabass/',
  },
  {
    src: bateristaAoVivo,
    alt: 'Alencar Junior, baterista da Tempo Perdido, tocando ao vivo no palco',
    name: 'Alencar Júnior',
    role: 'Bateria',
    handle: '@alencardrum94',
    instagram: 'https://www.instagram.com/alencardrum94/',
  },
];

export const videos = [
  {
    title: 'Heaven — Bryan Adams',
    subtitle: 'Cover · Banda Tempo Perdido',
    videoId: '_VdjQeLAHXY',
  },
  {
    title: 'O Tempo Não Para — Barão Vermelho',
    subtitle: 'Cover · Banda Tempo Perdido',
    videoId: 'tZO6b3LSC8U',
  },
];

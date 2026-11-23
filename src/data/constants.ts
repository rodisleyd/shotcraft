/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Option, ColorPaletteOption, VisualTag, GalleryItem } from "../types";

export const SHOT_TYPES: Option[] = [
  // 1. Enquadramentos Básicos
  { id: 'ecu', label: 'Plano Detalhe (Extreme Close-up)', prompt: 'extreme close-up shot, macro detail', category: 'framing', subCategory: '1. Enquadramentos Básicos', image: '/images/enquadramentos/plano-detalhe.png' },
  { id: 'close-up', label: 'Close-up', prompt: 'close-up shot', category: 'framing', subCategory: '1. Enquadramentos Básicos', image: '/images/enquadramentos/close-up.png' },
  { id: 'mcu', label: 'Medium Close-up', prompt: 'medium close-up, chest-up shot', category: 'framing', subCategory: '1. Enquadramentos Básicos', image: '/images/enquadramentos/medio-close-up.png' },
  { id: 'medium', label: 'Plano Médio (Medium shot)', prompt: 'medium shot, waist-up', category: 'framing', subCategory: '1. Enquadramentos Básicos', image: '/images/enquadramentos/plano-medio.png' },
  { id: 'cowboy', label: 'Plano Americano (Cowboy Shot)', prompt: 'cowboy shot, mid-thigh up shot', category: 'framing', subCategory: '1. Enquadramentos Básicos', image: '/images/enquadramentos/plano-americano.png' },
  { id: 'full', label: 'Plano Inteiro (Full Shot)', prompt: 'full body shot, character head to toe', category: 'framing', subCategory: '1. Enquadramentos Básicos', image: '/images/enquadramentos/plano-inteiro.png' },
  { id: 'long', label: 'Plano Aberto (Long Shot)', prompt: 'long shot, character in wide environment', category: 'framing', subCategory: '1. Enquadramentos Básicos', image: '/images/enquadramentos/plano-aberto.png' },
  { id: 'wide', label: 'Wide Shot', prompt: 'wide angle shot, environmental focus', category: 'framing', subCategory: '1. Enquadramentos Básicos', image: '/images/enquadramentos/wide-shot.png' },
  { id: 'ews', label: 'Extreme Wide Shot', prompt: 'extreme wide shot, massive landscape focus, tiny character', category: 'framing', subCategory: '1. Enquadramentos Básicos', image: '/images/enquadramentos/extreme-wide-shot.png' },
  { id: 'ots', label: 'Sobre o Ombro (OTS)', prompt: 'over-the-shoulder shot', category: 'framing', subCategory: '1. Enquadramentos Básicos', image: '/images/enquadramentos/sobre-o-ombro.png' },
  { id: 'two-shot', label: 'Two Shot', prompt: 'two-shot, two characters in frame', category: 'framing', subCategory: '1. Enquadramentos Básicos', image: '/images/enquadramentos/two-shot.png' },
  { id: 'group', label: 'Group Shot', prompt: 'group shot, multiple characters', category: 'framing', subCategory: '1. Enquadramentos Básicos', image: '/images/enquadramentos/group-shot.png' },
  { id: 'pov', label: 'POV', prompt: 'first-person point of view, POV shot', category: 'framing', subCategory: '1. Enquadramentos Básicos', image: '/images/enquadramentos/pov.png' },
  { id: 'insert', label: 'Insert Shot', prompt: 'insert shot, close-up on object', category: 'framing', subCategory: '1. Enquadramentos Básicos', image: '/images/enquadramentos/insert-shot.png' },
  { id: 'cutaway', label: 'Cutaway', prompt: 'cutaway shot, showing secondary action', category: 'framing', subCategory: '1. Enquadramentos Básicos', image: '/images/enquadramentos/cutaway.png' },

  // 2. Enquadramentos Cinematográficos
  { id: 'establishing-shot', label: 'Establishing Shot (Plano de Estabelecimento)', prompt: 'establishing shot, cinematic establishing view', category: 'framing', subCategory: '2. Enquadramentos Cinematográficos', image: '/images/enquadramentos/establishing-shot.png' },
  { id: 'master-shot', label: 'Master Shot (Plano Mestre)', prompt: 'master shot, full scene composition', category: 'framing', subCategory: '2. Enquadramentos Cinematográficos', image: '/images/enquadramentos/master-shot.png' },
  { id: 'dutch-angle-framing', label: 'Dutch Angle (Ângulo Inclinado)', prompt: 'dutch angle, tilted camera, canted shot', category: 'framing', subCategory: '2. Enquadramentos Cinematográficos', image: '/images/enquadramentos/dutch-angle-framing.png' },
  { id: 'center-framed', label: 'Center Framed Shot (Centralizado)', prompt: 'center framed composition, symmetrical framing', category: 'framing', subCategory: '2. Enquadramentos Cinematográficos', image: '/images/enquadramentos/center-framed.png' },
  { id: 'frame-within-frame', label: 'Frame Within Frame (Moldura Interna)', prompt: 'frame within frame composition, shoot through framing', category: 'framing', subCategory: '2. Enquadramentos Cinematográficos', image: '/images/enquadramentos/frame-within-frame.png' },

  // 3. Enquadramentos de Ação (Anime/Mangá)
  { id: 'hero-shot', label: 'Hero Shot (Enquadramento Heroico)', prompt: 'hero shot, dramatic hero framing', category: 'framing', subCategory: '3. Enquadramentos de Ação (Anime/Mangá)', image: '/images/enquadramentos/pose-heroi.png' },
  { id: 'transformation-shot', label: 'Transformation Shot (Transformação)', prompt: 'transformation sequence framing, energy power up shot', category: 'framing', subCategory: '3. Enquadramentos de Ação (Anime/Mangá)', image: '/images/enquadramentos/manga-transformacao.png' },
  { id: 'dynamic-action', label: 'Dynamic Action Shot (Ação Dinâmica)', prompt: 'dynamic action framing, intense perspective shot', category: 'framing', subCategory: '3. Enquadramentos de Ação (Anime/Mangá)', image: '/images/enquadramentos/manga-acao-dinamica.png' },
  { id: 'speed-perspective', label: 'Speed Perspective (Perspectiva de Velocidade)', prompt: 'exaggerated speed perspective shot, shonen manga action lines', category: 'framing', subCategory: '3. Enquadramentos de Ação (Anime/Mangá)', image: '/images/enquadramentos/manga-velocidade.png' },

  // 4. Enquadramentos Dramáticos
  { id: 'profile-shot', label: 'Profile Shot (Perfil de Lado)', prompt: 'side profile shot, profile view', category: 'framing', subCategory: '4. Enquadramentos Dramáticos', image: '/images/enquadramentos/perfil-de-lado.png' },
  { id: 'rear-shot', label: 'Rear Shot (Visto de Costas)', prompt: 'rear view shot, back facing character', category: 'framing', subCategory: '4. Enquadramentos Dramáticos', image: '/images/enquadramentos/visto-de-costas.png' },
  { id: 'silhouette-shot', label: 'Silhouette Shot (Silhueta)', prompt: 'silhouette shot, backlit silhouette', category: 'framing', subCategory: '4. Enquadramentos Dramáticos', image: '/images/enquadramentos/silhueta.png' },
  { id: 'negative-space', label: 'Negative Space (Espaço Negativo)', prompt: 'negative space composition, tiny character in large frame', category: 'framing', subCategory: '4. Enquadramentos Dramáticos', image: '/images/enquadramentos/espaco-negativo.png' },

  // 5. Enquadramentos Técnicos
  { id: 'macro-shot', label: 'Macro Shot (Detalhe Macro)', prompt: 'macro shot, ultra close detail, extreme macro', category: 'framing', subCategory: '5. Enquadramentos Técnicos', image: '/images/enquadramentos/detalhe-macro.png' },
  { id: 'reflection-shot', label: 'Reflection Shot (Através de Reflexo)', prompt: 'reflection shot, mirror reflection composition', category: 'framing', subCategory: '5. Enquadramentos Técnicos', image: '/images/enquadramentos/atraves-de-reflexo.png' },
  { id: 'surveillance-shot', label: 'Surveillance Shot (Câmera de Segurança)', prompt: 'surveillance camera view, CCTV framing', category: 'framing', subCategory: '5. Enquadramentos Técnicos', image: '/images/enquadramentos/camera-de-seguranca.png' },
  { id: 'handheld-shot', label: 'Handheld Shot (Câmera na Mão)', prompt: 'handheld camera shot, shaky footage aesthetic', category: 'framing', subCategory: '5. Enquadramentos Técnicos', image: '/images/enquadramentos/camera-na-mao.png' },
  { id: 'found-footage', label: 'Found Footage (Câmera Amadora)', prompt: 'found footage shot, home video style, REC interface elements', category: 'framing', subCategory: '5. Enquadramentos Técnicos', image: '/images/enquadramentos/camera-amadora.png' },

  // 6. Composições para HQ e Ilustração
  { id: 'splash-panel', label: 'Splash Panel (Página Inteira)', prompt: 'splash page composition, splash panel layout, dramatic comic page', category: 'framing', subCategory: '6. Composições para HQ e Ilustração', image: '/images/enquadramentos/pagina-inteira.png' },
  { id: 'vertical-cinematic', label: 'Vertical Cinematic (Formato Mobile)', prompt: 'vertical cinematic composition, webtoon style framing', category: 'framing', subCategory: '6. Composições para HQ e Ilustração', image: '/images/enquadramentos/formato-mobile.png' },
  { id: 'diagonal-composition', label: 'Diagonal Composition (Composição Diagonal)', prompt: 'diagonal composition lines, dynamic tilted layout', category: 'framing', subCategory: '6. Composições para HQ e Ilustração', image: '/images/enquadramentos/composicao-diagonal.png' },
  { id: 'layered-depth', label: 'Layered Depth (Profundidade em Camadas)', prompt: 'layered depth composition, strong foreground and background elements, Ghibli style layout', category: 'framing', subCategory: '6. Composições para HQ e Ilustração', image: '/images/enquadramentos/profundidade-em-camadas.png' },
];

export const ANGLES: Option[] = [
  // 1. Ângulos Básicos
  { id: 'eye-level', label: 'Nível do Olhar', prompt: 'eye-level angle', category: 'angle', subCategory: '1. Ângulos Básicos', image: '/images/angulos/eye-level.png' },
  { id: 'low', label: 'Ângulo Baixo (Contra-Plongée)', prompt: 'extreme low-angle shot, dynamic Dutch angle, dramatic worm\'s-eye view, intense visual foreshortening, action-oriented perspective looking up, radiating motion lines, wide-angle cinematic framing', category: 'angle', subCategory: '1. Ângulos Básicos', image: '/images/angulos/low.png' },
  { id: 'high', label: 'Ângulo Alto (Plongée)', prompt: 'high angle, looking down', category: 'angle', subCategory: '1. Ângulos Básicos', image: '/images/angulos/high.png' },
  { id: 'shoulder-level', label: 'Nível do Ombro', prompt: 'shoulder level camera angle', category: 'angle', subCategory: '1. Ângulos Básicos', image: '/images/angulos/shoulder-level.png' },
  { id: 'hip-level', label: 'Nível do Quadril', prompt: 'hip level camera angle', category: 'angle', subCategory: '1. Ângulos Básicos', image: '/images/angulos/hip-level.png' },

  // 2. Ângulos Verticais
  { id: 'top', label: 'Top Shot', prompt: 'top-down vertical shot', category: 'angle', subCategory: '2. Ângulos Verticais', image: '/images/angulos/top.png' },
  { id: 'overhead', label: 'Overhead', prompt: 'overhead shot', category: 'angle', subCategory: '2. Ângulos Verticais', image: '/images/angulos/overhead.png' },
  { id: 'birds-eye', label: 'Vista de Pássaro (90 Graus)', prompt: "bird's eye view shot", category: 'angle', subCategory: '2. Ângulos Verticais', image: '/images/angulos/birds-eye.png' },
  { id: 'worms-eye', label: 'Vista de Verme (90 Graus de Baixo)', prompt: "worm's eye view, looking straight up", category: 'angle', subCategory: '2. Ângulos Verticais', image: '/images/angulos/worms-eye.png' },

  // 3. Ângulos Dramáticos
  { id: 'dutch', label: 'Ângulo Holandês (Dutch Angle)', prompt: 'dutch angle, tilted frame', category: 'angle', subCategory: '3. Ângulos Dramáticos', image: '/images/angulos/dutch.png' },
  { id: 'dynamic-tilt', label: 'Dynamic Tilt (Inclinação Dinâmica)', prompt: 'dynamic tilt angle, extremely canted framing, dramatic skewed camera', category: 'angle', subCategory: '3. Ângulos Dramáticos', image: '/images/angulos/dynamic-tilt.png' },
  { id: 'extreme-low', label: 'Extreme Low Angle (Câmera no Chão)', prompt: 'extreme low angle shot, ground level camera angle', category: 'angle', subCategory: '3. Ângulos Dramáticos', image: '/images/angulos/extreme-low.png' },
  { id: 'contra-plongee-extremo', label: 'Contra-Plongée Extremo', prompt: 'extreme low-angle shot, shot from a very low ground-level perspective looking up, dramatic upward camera angle, vertical perspective convergence, dynamic perspective pointing up', category: 'angle', subCategory: '3. Ângulos Dramáticos', image: '/images/angulos/contra-plongee-extremo.png' },
  { id: 'extreme-high', label: 'Extreme High Angle (Câmera Muito Alta)', prompt: 'extreme high angle view, looking straight down from high altitude', category: 'angle', subCategory: '3. Ângulos Dramáticos', image: '/images/angulos/extreme-high.png' },

  // 4. Ângulos de Personagem
  { id: 'front-view', label: 'Front View (Visão Frontal)', prompt: 'front view portrait, straight-on camera angle', category: 'angle', subCategory: '4. Ângulos de Personagem', image: '/images/angulos/front-view.png' },
  { id: 'side-view', label: 'Side View (Visão de Lado / Perfil)', prompt: 'side view profile, full side portrait', category: 'angle', subCategory: '4. Ângulos de Personagem', image: '/images/angulos/side-view.png' },
  { id: 'back-view', label: 'Back View (Visão Traseira / Costas)', prompt: 'back view profile, character facing away', category: 'angle', subCategory: '4. Ângulos de Personagem', image: '/images/angulos/back-view.png' },
  { id: 'three-quarter', label: 'Three-Quarter View (Três Quartos)', prompt: 'three-quarter camera view, 3/4 view angle', category: 'angle', subCategory: '4. Ângulos de Personagem', image: '/images/angulos/three-quarter.png' },
  { id: 'turnaround', label: 'Turnaround (Vários Ângulos)', prompt: 'Generate a full professional turnaround sheet for the provided subject/reference. Show all necessary orthographic angles and consistent views including front, side, back, 3/4 and top views when needed. Preserve exact visual consistency between every angle including shape, proportions, colors, textures, materials and details. Arrange like an animation/game industry model sheet. Neutral lighting, clean background, ultra detailed, highly organized layout, no perspective distortion, no redesign, no inconsistencies.', category: 'angle', subCategory: '4. Ângulos de Personagem', image: '/images/angulos/turnaround.png' },

  // 5. Ângulos Cinematográficos
  { id: 'through-object', label: 'Through Object (Através de Objeto)', prompt: 'shooting through object camera angle, frame within a frame shot, foreground occlusion', category: 'angle', subCategory: '5. Ângulos Cinematográficos', image: '/images/angulos/through-object.png' },
  { id: 'hidden-camera', label: 'Hidden Camera (Câmera Escondida)', prompt: 'hidden camera angle, spy camera look, voyeuristic framing', category: 'angle', subCategory: '5. Ângulos Cinematográficos', image: '/images/angulos/hidden-camera.png' },
  { id: 'security-camera', label: 'Security Camera (Câmera de Segurança)', prompt: 'security camera angle view, high angle CCTV feed visual style', category: 'angle', subCategory: '5. Ângulos Cinematográficos', image: '/images/angulos/security-camera.png' },
  { id: 'reflection-angle', label: 'Reflection Angle (Através de Reflexo)', prompt: 'reflection angle shot, mirror or water surface reflection composition', category: 'angle', subCategory: '5. Ângulos Cinematográficos', image: '/images/angulos/reflection-angle.png' },
  { id: 'pov-angle', label: 'POV (Ponto de Vista do Personagem)', prompt: 'POV shot, first person camera perspective', category: 'angle', subCategory: '5. Ângulos Cinematográficos', image: '/images/angulos/pov-angle.png' },
  { id: 'ots-low', label: 'OTS Low (Sobre o Ombro Baixo)', prompt: 'over-the-shoulder low angle shot, looking up from behind shoulder', category: 'angle', subCategory: '5. Ângulos Cinematográficos', image: '/images/angulos/ots-low.png' },
  { id: 'ots-high', label: 'OTS High (Sobre o Ombro Alto)', prompt: 'over-the-shoulder high angle shot, looking down from behind shoulder', category: 'angle', subCategory: '5. Ângulos Cinematográficos', image: '/images/angulos/ots-high.png' },

  // 6. Ângulos de Ação (Anime/Mangá)
  { id: 'chase-camera', label: 'Chase Camera (Câmera de Perseguição)', prompt: 'chase camera angle, trailing tracking shot', category: 'angle', subCategory: '6. Ângulos de Ação (Anime/Mangá)', image: '/images/angulos/chase-camera.png' },
  { id: 'hero-perspective', label: 'Hero Perspective (Perspectiva Heroica)', prompt: 'heroic camera perspective, wide angle low hero positioning', category: 'angle', subCategory: '6. Ângulos de Ação (Anime/Mangá)', image: '/images/angulos/hero-perspective.png' },
  { id: 'speed-perspective-angle', label: 'Speed Perspective (Perspectiva de Velocidade)', prompt: 'exaggerated speed perspective camera angle, high speed motion lines', category: 'angle', subCategory: '6. Ângulos de Ação (Anime/Mangá)', image: '/images/angulos/speed-perspective-angle.png' },
  { id: 'overhead-diagonal', label: 'Overhead Diagonal (Diagonal de Cima)', prompt: 'overhead diagonal angle, tilted bird\'s eye camera view', category: 'angle', subCategory: '6. Ângulos de Ação (Anime/Mangá)', image: '/images/angulos/overhead-diagonal.png' },
  { id: 'rotational-angle', label: 'Rotational Angle (Ângulo Rotacional)', prompt: 'rotational camera angle, spinning camera perspective', category: 'angle', subCategory: '6. Ângulos de Ação (Anime/Mangá)', image: '/images/angulos/rotational-angle.png' },
  { id: 'impact-frame-angle', label: 'Impact Frame (Frame de Impacto)', prompt: 'action impact frame camera angle, dynamic shockwave framing', category: 'angle', subCategory: '6. Ângulos de Ação (Anime/Mangá)', image: '/images/angulos/impact-frame-angle.png' },
];

export const PERSPECTIVES: Option[] = [
  // 1. Perspectivas Clássicas
  { id: 'normal', label: 'Perspectiva Normal', prompt: 'normal perspective, realistic depth', category: 'perspective', subCategory: '1. Perspectivas Clássicas' },
  { id: 'one-point', label: '1 Ponto de Fuga (One-Point)', prompt: 'one point perspective, single vanishing point', category: 'perspective', subCategory: '1. Perspectivas Clássicas' },
  { id: 'two-point', label: '2 Pontos de Fuga (Two-Point)', prompt: 'two point perspective', category: 'perspective', subCategory: '1. Perspectivas Clássicas' },
  { id: 'three-point', label: '3 Pontos de Fuga (Three-Point)', prompt: 'three point perspective', category: 'perspective', subCategory: '1. Perspectivas Clássicas' },

  // 2. Perspectivas Estilizadas
  { id: 'fisheye', label: 'Olho de Peixe (Fisheye)', prompt: 'fisheye lens perspective, ultra wide distortion', category: 'perspective', subCategory: '2. Perspectivas Estilizadas' },
  { id: 'curvilinear', label: 'Curvilinear', prompt: 'curvilinear perspective', category: 'perspective', subCategory: '2. Perspectivas Estilizadas' },
  { id: 'exaggerated', label: 'Exagerada (Exaggerated)', prompt: 'exaggerated perspective, dynamic anime distortion', category: 'perspective', subCategory: '2. Perspectivas Estilizadas' },
  { id: 'foreshortening', label: 'Distorcida (Foreshortening)', prompt: 'extreme foreshortening perspective, distorted depth', category: 'perspective', subCategory: '2. Perspectivas Estilizadas' },

  // 3. Perspectivas Cinematográficas
  { id: 'deep-focus', label: 'Foco Profundo (Deep Focus)', prompt: 'deep focus perspective, everything in sharp focus', category: 'perspective', subCategory: '3. Perspectivas Cinematográficas' },
  { id: 'shallow-depth', label: 'Profundidade Raseira (Shallow Depth)', prompt: 'shallow depth of field, cinematic depth', category: 'perspective', subCategory: '3. Perspectivas Cinematográficas' },
  { id: 'cinematic', label: 'Lente Cinematográfica (Cinematic)', prompt: 'cinematic perspective, anamorphic depth', category: 'perspective', subCategory: '3. Perspectivas Cinematográficas' },
  { id: 'compression', label: 'Compressão de Teleobjetiva', prompt: 'compression perspective, compressed background, telephoto look', category: 'perspective', subCategory: '3. Perspectivas Cinematográficas' },

  // 4. Perspectivas Artísticas
  { id: 'atmospheric', label: 'Atmosférica (Atmosférica)', prompt: 'atmospheric perspective, depth by fog and haze', category: 'perspective', subCategory: '4. Perspectivas Artísticas' },
  { id: 'layered', label: 'Camadas Planas (Layered)', prompt: 'layered perspective, distinct foreground midground and background, Ghibli layout style', category: 'perspective', subCategory: '4. Perspectivas Artísticas' },
  { id: 'forced', label: 'Perspectiva Forçada (Forced)', prompt: 'forced perspective, illusion of scale', category: 'perspective', subCategory: '4. Perspectivas Artísticas' },
  { id: 'epic-scale', label: 'Escala Épica (Epic Scale)', prompt: 'epic scale perspective, tiny character in massive environment', category: 'perspective', subCategory: '4. Perspectivas Artísticas' },

  // 5. Perspectivas Técnicas
  { id: 'orthographic', label: 'Ortográfica (Orthographic)', prompt: 'orthographic view, no perspective distortion', category: 'perspective', subCategory: '5. Perspectivas Técnicas' },
  { id: 'isometric', label: 'Isométrica', prompt: 'isometric perspective, 2.5D view, no vanishing point', category: 'perspective', subCategory: '5. Perspectivas Técnicas' },
  { id: 'four-point', label: '4 Pontos de Fuga (Four-Point)', prompt: 'four point perspective, curvilinear perspective', category: 'perspective', subCategory: '5. Perspectivas Técnicas' },
  { id: 'five-point', label: '5 Pontos de Fuga (Five-Point)', prompt: 'five point perspective, spherical perspective', category: 'perspective', subCategory: '5. Perspectivas Técnicas' },
  { id: 'spherical', label: 'Perspectiva Esférica', prompt: 'spherical perspective, fisheye curved lines', category: 'perspective', subCategory: '5. Perspectivas Técnicas' },
];

export const ASPECT_RATIOS: Option[] = [
  { id: '16:9', label: 'TV / Monitor (16:9)', prompt: '--ar 16:9', category: 'aspect' },
  { id: '9:16', label: 'Smartphone (9:16)', prompt: '--ar 9:16', category: 'aspect' },
  { id: '4:3', label: 'Tablet / Foto (4:3)', prompt: '--ar 4:3', category: 'aspect' },
  { id: '1:1', label: 'Quadrado (1:1)', prompt: '--ar 1:1', category: 'aspect' },
  { id: '21:9', label: 'Ultrawide (21:9)', prompt: '--ar 21:9', category: 'aspect' },
  { id: '2:3', label: 'Painel HQ Vert. (2:3)', prompt: '--ar 2:3', category: 'aspect' },
  { id: '3:2', label: 'Painel HQ Horiz. (3:2)', prompt: '--ar 3:2', category: 'aspect' },
  { id: 'circle', label: 'Círculo / Vignette', prompt: 'circular framing, vignette composition', category: 'aspect' },
  { id: 'custom', label: 'Customizado', prompt: '', category: 'aspect' },
];

export const LENSES: Option[] = [
  // 1. Lentes Naturais
  { id: '24mm', label: '24mm (Wide Natural)', prompt: 'shot on 24mm wide-angle lens', category: 'lens', subCategory: '1. Lentes Naturais' },
  { id: '35mm', label: '35mm (Cinema Moderno)', prompt: 'shot on 35mm lens, natural field of view', category: 'lens', subCategory: '1. Lentes Naturais' },
  { id: '50mm', label: '50mm (Perspectiva Humana)', prompt: 'shot on 50mm lens, standard human perspective', category: 'lens', subCategory: '1. Lentes Naturais' },
  { id: '85mm', label: '85mm (Retrato Cinematográfico)', prompt: 'shot on 85mm lens, cinematic portrait compression, blurred background', category: 'lens', subCategory: '1. Lentes Naturais' },

  // 2. Lentes Cinematográficas
  { id: 'anamorphic', label: 'Lente Anamórfica', prompt: 'shot on anamorphic lens, oval bokeh, horizontal blue lens flare, cinematic aspect', category: 'lens', subCategory: '2. Lentes Cinematográficas' },
  { id: 'imax', label: 'Lente IMAX', prompt: 'shot on IMAX lens, gigantic scale, high-fidelity details, massive field of view', category: 'lens', subCategory: '2. Lentes Cinematográficas' },
  { id: 'spherical-lens', label: 'Lente Esférica (Cinema Clássico)', prompt: 'shot on spherical cinema lens, classic movie rendering', category: 'lens', subCategory: '2. Lentes Cinematográficas' },
  { id: 'cooke-lens', label: 'Lente Cooke (Cooke Look)', prompt: 'shot on Cooke speed panchro lens, warm organic look, gentle contrast, golden tones', category: 'lens', subCategory: '2. Lentes Cinematográficas' },
  { id: 'zeiss-lens', label: 'Lente Zeiss (Nítida)', prompt: 'shot on Zeiss cinema lens, ultra-sharp details, high contrast, clean modern look', category: 'lens', subCategory: '2. Lentes Cinematográficas' },

  // 3. Lentes Dramáticas
  { id: 'ultra-wide', label: 'Ultra Grande Angular (14mm-20mm)', prompt: 'shot on 14mm ultra-wide lens, dynamic distortion, deep field view', category: 'lens', subCategory: '3. Lentes Dramáticas' },
  { id: 'fisheye-lens', label: 'Olho de Peixe (Fisheye)', prompt: 'shot on fisheye lens, ultra-wide 180-degree spherical distortion, curved lines', category: 'lens', subCategory: '3. Lentes Dramáticas' },
  { id: 'telephoto', label: 'Teleobjetiva (135mm-300mm)', prompt: 'shot on 200mm telephoto lens, strong background compression, flattened depth', category: 'lens', subCategory: '3. Lentes Dramáticas' },
  { id: 'super-telephoto', label: 'Super Teleobjetiva (300mm+)', prompt: 'shot on 400mm super telephoto lens, wildlife and surveillance zoom', category: 'lens', subCategory: '3. Lentes Dramáticas' },

  // 4. Lentes Artísticas
  { id: 'vintage-lens', label: 'Lente Vintage', prompt: 'shot on vintage lens, chromatic aberration, organic flare, soft focus edges', category: 'lens', subCategory: '4. Lentes Artísticas' },
  { id: 'tilt-shift-lens', label: 'Lente Tilt-Shift (Miniatura)', prompt: 'shot on tilt-shift lens, miniature effect, selective blur tilt-shift', category: 'lens', subCategory: '4. Lentes Artísticas' },
  { id: 'dream-lens', label: 'Lente Dream (Glow & Halation)', prompt: 'shot on dream lens, soft halation diffuse glow, romantic dreamlike aesthetic', category: 'lens', subCategory: '4. Lentes Artísticas' },

  // 5. Lentes Técnicas
  { id: 'macro-lens', label: 'Lente Macro', prompt: 'shot on macro lens, extreme close-up detail, tiny subject magnification', category: 'lens', subCategory: '5. Lentes Técnicas' },
  { id: 'cctv-lens', label: 'Lente CCTV (Segurança)', prompt: 'shot on security CCTV lens, low-fidelity surveillance video style', category: 'lens', subCategory: '5. Lentes Técnicas' },
  { id: 'smartphone-lens', label: 'Lente de Smartphone', prompt: 'shot on mobile smartphone camera lens, modern social media visual style', category: 'lens', subCategory: '5. Lentes Técnicas' },
  { id: 'vr-360', label: 'Lente VR / 360 Graus', prompt: 'shot on 360-degree VR camera lens, equirectangular panoramas, immersive sphere', category: 'lens', subCategory: '5. Lentes Técnicas' },
  { id: 'documentary-lens', label: 'Lente Documental', prompt: 'shot on documentary lens, raw and realistic aesthetic, handheld news style', category: 'lens', subCategory: '5. Lentes Técnicas' },
];

export const LIGHTING: Option[] = [
  // 1. Iluminação Básica
  { id: 'soft', label: 'Luz Suave (Soft)', prompt: 'soft diffused lighting', category: 'lighting', subCategory: '1. Iluminação Básica' },
  { id: 'hard', label: 'Luz Dura (Hard)', prompt: 'hard directional lighting, high contrast', category: 'lighting', subCategory: '1. Iluminação Básica' },
  { id: 'ambient', label: 'Luz Ambiente (Ambient)', prompt: 'ambient lighting, flat even fill light', category: 'lighting', subCategory: '1. Iluminação Básica' },
  { id: 'side', label: 'Luz Lateral (Side)', prompt: 'side lighting, strong key light from side, high texture detail', category: 'lighting', subCategory: '1. Iluminação Básica' },

  // 2. Iluminação Dramática
  { id: 'low-key', label: 'Low Key (Sombrio)', prompt: 'low-key lighting, moody deep shadows, high contrast drama', category: 'lighting', subCategory: '2. Iluminação Dramática' },
  { id: 'split-light', label: 'Split Lighting (Bipartida)', prompt: 'split lighting portrait, half face lit, high drama shadow split', category: 'lighting', subCategory: '2. Iluminação Dramática' },
  { id: 'noir-lighting', label: 'Noir Lighting (Claro-Escuro)', prompt: 'film noir lighting style, extreme chiaroscuro, venetian blind shadows', category: 'lighting', subCategory: '2. Iluminação Dramática' },
  { id: 'underlighting', label: 'Underlighting (Luz de Baixo)', prompt: 'underlighting, dramatic uplight, horror light direction, looking up from bottom', category: 'lighting', subCategory: '2. Iluminação Dramática' },

  // 3. Iluminação Cinematográfica
  { id: 'rim', label: 'Luz de Contorno (Rim Light)', prompt: 'rim lighting, strong edge light, backlight silhouette outline', category: 'lighting', subCategory: '3. Iluminação Cinematográfica' },
  { id: 'volumetric', label: 'Luz Volumétrica', prompt: 'volumetric lighting, visible light shafts, haze beams', category: 'lighting', subCategory: '3. Iluminação Cinematográfica' },
  { id: 'motivated', label: 'Luz Motivada (Motivated)', prompt: 'motivated lighting, realistic source lighting, natural looking cinematography', category: 'lighting', subCategory: '3. Iluminação Cinematográfica' },
  { id: 'practical', label: 'Luz Prática (Practical)', prompt: 'practical lighting, visible in-scene light sources, glowing candlelight or screens', category: 'lighting', subCategory: '3. Iluminação Cinematográfica' },
  { id: 'rembrandt', label: 'Luz Rembrandt', prompt: 'Rembrandt lighting style, signature light triangle on cheek, painterly portrait look', category: 'lighting', subCategory: '3. Iluminação Cinematográfica' },
  { id: 'butterfly', label: 'Luz Butterfly (Borboleta)', prompt: 'butterfly lighting portrait, overhead glamour key light, fashion look', category: 'lighting', subCategory: '3. Iluminação Cinematográfica' },
  { id: 'loop', label: 'Luz Loop', prompt: 'loop lighting portrait, subtle nose shadow, classic studio lighting', category: 'lighting', subCategory: '3. Iluminação Cinematográfica' },
  { id: 'top-lighting', label: 'Luz Superior (Top Light)', prompt: 'top lighting, dramatic overhead keylight, interrogative atmosphere', category: 'lighting', subCategory: '3. Iluminação Cinematográfica' },
  { id: 'god-rays', label: 'Raios Divinos (God Rays)', prompt: 'cinematic god rays, crepuscular sun beams, volumetric light haze', category: 'lighting', subCategory: '3. Iluminação Cinematográfica' },

  // 4. Iluminação Natural
  { id: 'golden-hour', label: 'Golden Hour (Pôr do Sol)', prompt: 'golden hour sunset lighting, warm orange glow, long soft shadows', category: 'lighting', subCategory: '4. Iluminação Natural' },
  { id: 'blue-hour', label: 'Blue Hour (Crepúsculo)', prompt: 'blue hour lighting, cool atmospheric twilight, soft ambient dusk', category: 'lighting', subCategory: '4. Iluminação Natural' },
  { id: 'moonlight', label: 'Moonlight (Luar)', prompt: 'moonlight lighting, cool blue night illumination, soft lunar glow', category: 'lighting', subCategory: '4. Iluminação Natural' },
  { id: 'overcast', label: 'Nublado (Overcast)', prompt: 'overcast sky lighting, flat diffused daylight, desaturated soft shadows', category: 'lighting', subCategory: '4. Iluminação Natural' },
  { id: 'candlelight', label: 'Luz de Velas (Candlelight)', prompt: 'warm candlelight, flickering flame lighting, historical drama ambience', category: 'lighting', subCategory: '4. Iluminação Natural' },

  // 5. Iluminação Estilizada
  { id: 'cyberpunk-lighting', label: 'Cyberpunk Lighting', prompt: 'cyberpunk style lighting, neon color contrast, wet surface reflections', category: 'lighting', subCategory: '5. Iluminação Estilizada' },
  { id: 'neon', label: 'Luz Neon (Neon)', prompt: 'neon glow, colorful neon tube illumination, synthwave ambience', category: 'lighting', subCategory: '5. Iluminação Estilizada' },
  { id: 'colored-light', label: 'Luz Colorida (Colored)', prompt: 'colored lighting, stylized dual-tone gel lighting, red and blue split', category: 'lighting', subCategory: '5. Iluminação Estilizada' },
  { id: 'stage-lighting', label: 'Luz de Palco (Stage)', prompt: 'stage spotlighting, dramatic theatrical stage beams, performance look', category: 'lighting', subCategory: '5. Iluminação Estilizada' },
  { id: 'horror-lighting', label: 'Luz de Terror (Horror)', prompt: 'horror cinema lighting, dynamic high contrast shadows, eerie green and purple tones', category: 'lighting', subCategory: '5. Iluminação Estilizada' },
  { id: 'studio', label: 'Luz de Estúdio (Studio)', prompt: 'controlled professional studio lighting, three-point setup, clean portrait fill', category: 'lighting', subCategory: '5. Iluminação Estilizada' },
];

export const ENVIRONMENTS: Option[] = [
  // 1. Cenários Naturais
  { id: 'fantasy-forest', label: 'Floresta de Fantasia', prompt: 'fantasy forest, mystical trees, glowing flora', category: 'environment', subCategory: '1. Cenários Naturais' },
  { id: 'dense-forest', label: 'Floresta Densa', prompt: 'dense forest, canopy shadows, wilderness foliage', category: 'environment', subCategory: '1. Cenários Naturais' },
  { id: 'mystical-forest', label: 'Floresta Mística', prompt: 'mystical forest, ethereal haze, ancient roots', category: 'environment', subCategory: '1. Cenários Naturais' },
  { id: 'desert', label: 'Deserto (Dunas)', prompt: 'vast desert landscape, sand dunes, wind patterns', category: 'environment', subCategory: '1. Cenários Naturais' },
  { id: 'arid-wasteland', label: 'Terra Árida / Devastada', prompt: 'arid wasteland, cracked soil, dry climate', category: 'environment', subCategory: '1. Cenários Naturais' },
  { id: 'mountain-range', label: 'Cordilheira de Montanhas', prompt: 'massive mountain range, rocky peaks', category: 'environment', subCategory: '1. Cenários Naturais' },
  { id: 'snowy-mountains', label: 'Montanhas Nevadas', prompt: 'snowy mountains, ice peaks, winter altitude', category: 'environment', subCategory: '1. Cenários Naturais' },
  { id: 'tropical-beach', label: 'Praia Tropical', prompt: 'tropical beach, palm trees, clear water', category: 'environment', subCategory: '1. Cenários Naturais' },
  { id: 'cinematic-coast', label: 'Costa Cinematográfica', prompt: 'cinematic coastal cliffs, waves crashing, dramatic shore', category: 'environment', subCategory: '1. Cenários Naturais' },
  { id: 'open-sea', label: 'Mar Aberto', prompt: 'open sea horizon, endless ocean blue', category: 'environment', subCategory: '1. Cenários Naturais' },
  { id: 'stormy-ocean', label: 'Oceano Tempestuoso', prompt: 'stormy ocean waves, dark clouds, violent sea', category: 'environment', subCategory: '1. Cenários Naturais' },
  { id: 'jungle', label: 'Selva Tropical', prompt: 'dense jungle environment, wild tropical vines', category: 'environment', subCategory: '1. Cenários Naturais' },
  { id: 'frozen-landscape', label: 'Paisagem Congelada', prompt: 'frozen landscape, deep snow environment, subzero tundra', category: 'environment', subCategory: '1. Cenários Naturais' },
  { id: 'volcanic-terrain', label: 'Terreno Vulcânico', prompt: 'volcanic terrain, cooling lava flows, sulfur gas smoke', category: 'environment', subCategory: '1. Cenários Naturais' },

  // 2. Cenários Urbanos
  { id: 'modern-city', label: 'Cidade Moderna (Downtown)', prompt: 'modern city downtown, high-rise office buildings, glass skyscrapers', category: 'environment', subCategory: '2. Cenários Urbanos' },
  { id: 'cyberpunk-city', label: 'Cidade Cyberpunk', prompt: 'neon cyberpunk city, cyber-aesthetic towers, flying vehicles', category: 'environment', subCategory: '2. Cenários Urbanos' },
  { id: 'cyberpunk-streets', label: 'Ruas Cyberpunk', prompt: 'cyberpunk streets, glowing holographic signs, dark wet pavements', category: 'environment', subCategory: '2. Cenários Urbanos' },
  { id: 'rainy-neon-alley', label: 'Beco Neon Chuvoso', prompt: 'rainy neon alleyway, colorful reflections on puddles, urban noir', category: 'environment', subCategory: '2. Cenários Urbanos' },
  { id: 'ruined-city', label: 'Cidade em Ruínas', prompt: 'ruined city, post-apocalyptic urban decay, overgrown concrete', category: 'environment', subCategory: '2. Cenários Urbanos' },
  { id: 'abandoned-world', label: 'Mundo Abandonado (Pós-Apoc.)', prompt: 'post-apocalyptic abandoned world, remnants of civilization', category: 'environment', subCategory: '2. Cenários Urbanos' },
  { id: 'favela', label: 'Favela / Urbano Denso', prompt: 'dense vertical favela architecture, layered brick houses, complex urban cluster', category: 'environment', subCategory: '2. Cenários Urbanos' },
  { id: 'industrial-complex', label: 'Complexo Industrial', prompt: 'industrial complex, smoke factories, piping structures', category: 'environment', subCategory: '2. Cenários Urbanos' },
  { id: 'suburban-neighborhood', label: 'Bairro Suburbano', prompt: 'suburban neighborhood street, neat houses and lawns', category: 'environment', subCategory: '2. Cenários Urbanos' },

  // 3. Fantasia / RPG
  { id: 'fantasy-kingdom', label: 'Reino Fantástico', prompt: 'glorious fantasy kingdom, grand spires, epic fantasy landscape', category: 'environment', subCategory: '3. Fantasia / RPG' },
  { id: 'medieval-castle', label: 'Castelo Medieval', prompt: 'medieval castle stone structure, majestic towers', category: 'environment', subCategory: '3. Fantasia / RPG' },
  { id: 'gothic-castle', label: 'Castelo Gótico', prompt: 'dark gothic castle, sharp silhouettes, ominous moonlit gargoyles', category: 'environment', subCategory: '3. Fantasia / RPG' },
  { id: 'medieval-village', label: 'Vila Medieval', prompt: 'medieval village tavern and dirt streets, timber-framed houses', category: 'environment', subCategory: '3. Fantasia / RPG' },
  { id: 'dungeon', label: 'Dungeon (Masmorra)', prompt: 'dark dungeon corridor, stone brick walls, iron torches, damp cell block', category: 'environment', subCategory: '3. Fantasia / RPG' },
  { id: 'ancient-temple', label: 'Templo Antigo', prompt: 'ancient ruined temple, mossy pillars, lost ruins', category: 'environment', subCategory: '3. Fantasia / RPG' },
  { id: 'enchanted-forest', label: 'Floresta Encantada', prompt: 'enchanted forest, magical glowing mushrooms, floating wisps', category: 'environment', subCategory: '3. Fantasia / RPG' },

  // 4. Sci-Fi / Futurista
  { id: 'spaceship-interior', label: 'Interior de Nave Espacial', prompt: 'spaceship interior corridor, white plastic panels, sci-fi computer interfaces', category: 'environment', subCategory: '4. Sci-Fi / Futurista' },
  { id: 'sci-fi-station', label: 'Estação Espacial', prompt: 'futuristic space station hub, viewport window showing outer space stars', category: 'environment', subCategory: '4. Sci-Fi / Futurista' },
  { id: 'alien-world', label: 'Planeta Alienígena', prompt: 'alien planet surface, strange ringed skies, bioluminescent organisms', category: 'environment', subCategory: '4. Sci-Fi / Futurista' },
  { id: 'futuristic-lab', label: 'Laboratório Futurista', prompt: 'futuristic scientific lab, cybernetic pods, holographic research holograms', category: 'environment', subCategory: '4. Sci-Fi / Futurista' },
  { id: 'mega-city', label: 'Megacidade Futurista', prompt: 'futuristic mega city, towering solar-punk buildings, high-tech infrastructure', category: 'environment', subCategory: '4. Sci-Fi / Futurista' },

  // 5. Terror / Suspense
  { id: 'haunted-mansion', label: 'Mansão Assombrada', prompt: 'creepy haunted mansion, dusty portraits, cobwebs, gothic architecture', category: 'environment', subCategory: '5. Terror / Suspense' },
  { id: 'abandoned-hospital', label: 'Hospital Abandonado', prompt: 'derelict abandoned hospital corridor, flickering fluorescent lights, rust', category: 'environment', subCategory: '5. Terror / Suspense' },
  { id: 'dark-forest', label: 'Floresta Sombria', prompt: 'spooky dark forest at night, twisted dead trees, thick fog', category: 'environment', subCategory: '5. Terror / Suspense' },
  { id: 'dark-alley', label: 'Beco Escuro', prompt: 'dark shady alleyway, dim street lamp, garbage cans, suspenseful vibe', category: 'environment', subCategory: '5. Terror / Suspense' },
  { id: 'ghost-town', label: 'Cidade Fantasma', prompt: 'abandoned dusty ghost town, old western storefronts, tumbleweeds', category: 'environment', subCategory: '5. Terror / Suspense' },

  // 6. Cenários Históricos
  { id: 'ancient-egypt', label: 'Egito Antigo', prompt: 'ancient Egypt landscape, grand pyramids, sand dust, sphinx', category: 'environment', subCategory: '6. Cenários Históricos' },
  { id: 'ancient-roma', label: 'Roma Antiga', prompt: 'ancient Rome forum, colosseum facade, marble columns, roman flags', category: 'environment', subCategory: '6. Cenários Históricos' },
  { id: 'feudal-japan', label: 'Japão Feudal', prompt: 'feudal Japan village, traditional pagoda, cherry blossom trees, samurai aesthetic', category: 'environment', subCategory: '6. Cenários Históricos' },
  { id: 'wild-western', label: 'Velho Oeste (Western)', prompt: 'old wild west town saloon, dusty main street, wooden boardwalks', category: 'environment', subCategory: '6. Cenários Históricos' },
  { id: 'victorian-era', label: 'Era Vitoriana', prompt: 'Victorian era London street, gas lamps, cobblestones, brick townhouses, steam fog', category: 'environment', subCategory: '6. Cenários Históricos' },

  // 7. Interiores Especializados
  { id: 'office', label: 'Escritório', prompt: 'modern office interior, corporate cubicles, desks, fluorescent office lighting', category: 'environment', subCategory: '7. Interiores Especializados' },
  { id: 'classroom', label: 'Sala de Aula', prompt: 'school classroom, blackboard, students desks, educational posters', category: 'environment', subCategory: '7. Interiores Especializados' },
  { id: 'library', label: 'Biblioteca', prompt: 'grand old library interior, high wooden bookshelves packed with books, study tables', category: 'environment', subCategory: '7. Interiores Especializados' },
  { id: 'cafe', label: 'Café', prompt: 'cozy coffee shop interior, warm wooden tables, barista counter, espresso machine', category: 'environment', subCategory: '7. Interiores Especializados' },
  { id: 'bar', label: 'Bar / Pub', prompt: 'dimly lit bar pub interior, bar counter, neon beer signs, bottles behind bar', category: 'environment', subCategory: '7. Interiores Especializados' },
  { id: 'restaurant', label: 'Restaurante', prompt: 'fine dining restaurant interior, set tables, ambient dining lighting', category: 'environment', subCategory: '7. Interiores Especializados' },
  { id: 'bedroom', label: 'Quarto', prompt: 'cozy bedroom interior, unmade bed, warm bedroom lamp, window view', category: 'environment', subCategory: '7. Interiores Especializados' },
  { id: 'church', label: 'Igreja', prompt: 'solemn church interior, stained glass windows, wooden pews, stone arches', category: 'environment', subCategory: '7. Interiores Especializados' },
  { id: 'market', label: 'Mercado', prompt: 'bustling indoor market, food stalls, hanging signs, crowded alleys', category: 'environment', subCategory: '7. Interiores Especializados' },

  // 8. Clima & Atmosfera
  { id: 'storm', label: 'Tempestade', prompt: 'raging storm atmosphere, heavy wind, dark ominous clouds', category: 'environment', subCategory: '8. Clima & Atmosfera' },
  { id: 'blizzard', label: 'Nevasca', prompt: 'heavy winter blizzard, howling wind, low visibility snowstorm', category: 'environment', subCategory: '8. Clima & Atmosfera' },
  { id: 'heavy-rain', label: 'Chuva Forte', prompt: 'pouring heavy rain atmosphere, water droplets in air, sheet rain', category: 'environment', subCategory: '8. Clima & Atmosfera' },
  { id: 'night-time', label: 'Noite', prompt: 'pitch black night setting, stars, cinematic night atmosphere', category: 'environment', subCategory: '8. Clima & Atmosfera' },
  { id: 'midnight', label: 'Madrugada', prompt: 'silent midnight ambiance, faint distant lights, mist', category: 'environment', subCategory: '8. Clima & Atmosfera' },
  { id: 'dawn', label: 'Amanhecer', prompt: 'golden dawn twilight atmosphere, rising sun rays, early morning haze', category: 'environment', subCategory: '8. Clima & Atmosfera' },
  { id: 'eclipse', label: 'Eclipse Solar', prompt: 'dramatic solar eclipse sky, corona ring light, eerie midday twilight', category: 'environment', subCategory: '8. Clima & Atmosfera' },
  { id: 'red-sky', label: 'Céu Vermelho', prompt: 'apocalyptic blood red sky atmosphere, dramatic clouds', category: 'environment', subCategory: '8. Clima & Atmosfera' },
  { id: 'thunderstorm', label: 'Tempestade Elétrica', prompt: 'heavy thunderstorm, forks of lightning illuminating sky, electric charge', category: 'environment', subCategory: '8. Clima & Atmosfera' },
  { id: 'starry-sky', label: 'Céu Estrelado', prompt: 'clear night starry sky, milky way galaxy visible, deep space cosmos', category: 'environment', subCategory: '8. Clima & Atmosfera' },

  // 9. Atmosfera Emocional
  { id: 'melancholic', label: 'Melancólico', prompt: 'melancholic mood, cold color grading, somber quiet vibe', category: 'environment', subCategory: '9. Atmosfera Emocional' },
  { id: 'gloomy', label: 'Sombrio', prompt: 'gloomy atmosphere, heavy shadows, low contrast dark mood', category: 'environment', subCategory: '9. Atmosfera Emocional' },
  { id: 'cozy', label: 'Acolhedor (Cozy)', prompt: 'cozy warm mood, soft golden lighting, inviting homey vibe', category: 'environment', subCategory: '9. Atmosfera Emocional' },
  { id: 'epic', label: 'Épico', prompt: 'epic heroic mood, grand cinematic scale, dramatic high contrast', category: 'environment', subCategory: '9. Atmosfera Emocional' },
  { id: 'mysterious', label: 'Misterioso', prompt: 'mysterious atmosphere, enigmatic shadows, fog rays', category: 'environment', subCategory: '9. Atmosfera Emocional' },
  { id: 'chaotic', label: 'Caótico', prompt: 'chaotic mood, dust explosions, debris flying, dynamic action tension', category: 'environment', subCategory: '9. Atmosfera Emocional' },
  { id: 'lonely', label: 'Solitário', prompt: 'lonely atmosphere, vast empty spaces, single focal point, isolation', category: 'environment', subCategory: '9. Atmosfera Emocional' },
  { id: 'dreamy', label: 'Sonhador (Dreamy)', prompt: 'dreamy pastel atmosphere, soft focus glow, romantic fantasy vibe', category: 'environment', subCategory: '9. Atmosfera Emocional' },

  // 10. Estilos de Cenário
  { id: 'ghibli-env', label: 'Estilo Ghibli', prompt: 'Ghibli style painted background environment, hand-drawn anime aesthetic, lush green grass, blue watercolor sky', category: 'environment', subCategory: '10. Estilos de Cenário' },
  { id: 'noir-env', label: 'Estilo Film Noir', prompt: 'film noir style high contrast black and white scene, vintage detective film look', category: 'environment', subCategory: '10. Estilos de Cenário' },
  { id: 'blade-runner', label: 'Blade Runner Style', prompt: 'Blade Runner style cyberpunk backdrop, industrial futuristic aesthetic, neon haze, heavy rain', category: 'environment', subCategory: '10. Estilos de Cenário' },
  { id: 'dark-fantasy-env', label: 'Dark Fantasy', prompt: 'dark fantasy world environment, gothic ominous skies, ancient ruined towers', category: 'environment', subCategory: '10. Estilos de Cenário' },
  { id: 'solarpunk', label: 'Solarpunk', prompt: 'solarpunk city environment, green architecture integration, solar panels, clean ecological future', category: 'environment', subCategory: '10. Estilos de Cenário' },
  { id: 'steampunk', label: 'Steampunk', prompt: 'steampunk town environment, brass pipes, steam vents, gears, Victorian sci-fi machinery', category: 'environment', subCategory: '10. Estilos de Cenário' },
  { id: 'vaporwave', label: 'Vaporwave', prompt: 'vaporwave grid wireframe environment, pink sunset, neon grid landscape, low poly 3D assets', category: 'environment', subCategory: '10. Estilos de Cenário' },
  { id: 'synthwave', label: 'Synthwave', prompt: 'synthwave grid highway landscape, outrun retro sun, neon purple and orange wires', category: 'environment', subCategory: '10. Estilos de Cenário' },
];

export const STYLES: Option[] = [
  // 1. Pintura Tradicional
  { id: 'aquarela', label: 'Aquarela', prompt: 'watercolor painting style, bleeding pigments, paper texture', category: 'style', subCategory: '1. Pintura Tradicional' },
  { id: 'aquarela-aplicada', label: 'Aquarela aplicada', prompt: 'Edit and enhance the image by strictly applying a "traditional watercolor" painting technique over the existing lines. Apply an authentic watercolor effect respecting the texture of high-weight paper. Rendering and Lighting: Fill the volumes of the drawing using translucent washes of paint diluted in water. Create very smooth color transitions, apply wet-on-wet effects, display slightly irregular edges where pigment pools, and show the organic, fluid drying of water on the paper. It is strictly forbidden to alter, redraw, distort, or erase the original lineart, contours, or hatching. The original lines must remain intact and visible as the main skeleton of the image. Exclusive Action: The only function is to act as a colorist, filling blank areas with fluid watercolor to give life and volume to what is already drawn. No Additions or Hallucinations: Do not add any new objects, characters, or scenery. Do not apply organic photorealism, 3D textures, or flat-color digital paintings.', category: 'style', subCategory: '1. Pintura Tradicional', image: '/images/styles/aquarela-aplicada.png' },
  { id: 'guache', label: 'Guache', prompt: 'gouache painting, opaque pigments, textured strokes', category: 'style', subCategory: '1. Pintura Tradicional' },
  { id: 'guache-ilustrado-storybook', label: 'Guache Ilustrado (Storybook)', prompt: "whimsical children's book illustration style, modern European picture book art, textured gouache and opaque watercolor on cold-press art paper, visible dry brush strokes and organic paper tooth texture, charming minimalist character design with oversized expressive head, delicate stylized features, lush enchanted oversized botanical environment, rich warm-and-cool contrast palette of marigold yellow, coral orange, teal and deep emerald greens, soft dappled storybook sunlight, handcrafted artisanal texture, no photorealism, no 3D render", category: 'style', subCategory: '1. Pintura Tradicional', image: '/images/styles/guache-ilustrado-storybook.png' },
  { id: 'oleo', label: 'Óleo sobre tela', prompt: 'traditional oil painting on canvas, heavy impasto, rich textures', category: 'style', subCategory: '1. Pintura Tradicional' },
  { id: 'acrilica', label: 'Acrílica', prompt: 'acrylic painting style, vibrant colors, plastic texture', category: 'style', subCategory: '1. Pintura Tradicional' },
  { id: 'tempera', label: 'Têmpera', prompt: 'egg tempera painting style, traditional medieval technique', category: 'style', subCategory: '1. Pintura Tradicional' },
  { id: 'pastel-seco', label: 'Pastel seco', prompt: 'soft dry pastel drawing, dusty texture, blended colors', category: 'style', subCategory: '1. Pintura Tradicional' },

  // 2. Desenho Tradicional
  { id: 'grafite', label: 'Grafite', prompt: 'detailed graphite pencil drawing, realistic shading', category: 'style', subCategory: '2. Desenho Tradicional' },
  { id: 'traco-lapis-grafite', label: 'Traço de Lápis (Grafite)', prompt: 'refined clean graphite pencil sketch style, delicate fine pencil linework, soft pencil cross-hatching, light pencil construction marks, hand-drawn on off-white paper, pure grey lead texture, organic line weight variation, artistic sketch, no colors, no ink lines, no digital painting', category: 'style', subCategory: '2. Desenho Tradicional', image: '/images/styles/traco-lapis-grafite.png' },
  { id: 'traco-lapis-aplicado', label: 'Traço de Lápis Aplicado', prompt: 'strictly convert the image into a refined clean graphite pencil sketch style, delicate pencil linework, soft pencil cross-hatching, light construction sketch marks, pure grey lead texture, preserving original pose and composition, no colors, no ink lines', category: 'style', subCategory: '2. Desenho Tradicional', image: '/images/styles/traco-lapis-aplicado.png' },
  { id: 'esboco-construcao-lapis-2b', label: 'Esboço de Construção (Lápis 2B)', prompt: 'step-by-step drawing tutorial layout, showing the artistic construction phases of the subject. On the left: a raw, very light 2B pencil sketch with visible geometric guide shapes, circles, cross-axis guidelines, and structural lines. On the right: the clean, beautifully finished drawing in detailed 2B pencil with delicate graphite shading, fine cross-hatching, and rich pencil textures. Set on a slightly textured white sketch paper, traditional hand-drawn process, pure graphite pencil art style, no digital painting, no ink, high contrast grey tones', category: 'style', subCategory: '2. Desenho Tradicional', image: '/images/styles/esboco-construcao-lapis-2b.png' },
  { id: 'esboco-construcao-lapis-2b-aplicado', label: 'Esboço de Construção Aplicado', prompt: 'strictly convert the reference image into a traditional step-by-step drawing tutorial layout. It must display the construction process: on the left, a very light 2B pencil sketch detailing the structural geometry, guide circles, cross-axial lines, and loose gestures. On the right, show the final, clean, and beautifully rendered version of the same subject using detailed 2B pencil shading, soft graphite cross-hatching, and delicate textures on white sketch paper. Preserve the original subject, pose, and composition, converting it into a traditional graphite sketch drawing tutorial', category: 'style', subCategory: '2. Desenho Tradicional', image: '/images/styles/esboco-construcao-lapis-2b-aplicado.png' },
  { id: 'carvao', label: 'Carvão', prompt: 'charcoal drawing, smudged textures, deep blacks, rough paper', category: 'style', subCategory: '2. Desenho Tradicional' },
  { id: 'lapis-cor', label: 'Lápis de cor', prompt: 'colored pencil drawing, layered wax texture, fine details', category: 'style', subCategory: '2. Desenho Tradicional' },
  { id: 'giz-cera', label: 'Giz de cera', prompt: 'wax crayon drawing, heavy texture, vibrant waxy colors', category: 'style', subCategory: '2. Desenho Tradicional' },
  { id: 'crayon', label: 'Crayon', prompt: 'conté crayon drawing, grainy texture, artistic sketching style', category: 'style', subCategory: '2. Desenho Tradicional' },
  { id: 'pastel-oleoso', label: 'Pastel Oleoso', prompt: 'depicted in an expressive, rich textured oil pastel drawing. Thick, waxy, and creamy pastel crayon strokes are highly visible, with heavy layering creating a tactile impasto effect on the surface. The tooth and grain of heavy-weight textured paper subtly peek through the vibrant, hand-blended pigments. Sgraffito details scratching through layers to reveal underlying colors, softly smudged edges, and tiny physical waxy crumbs built up along the stroke borders. Rich, saturated color palette with organic transitions, under soft light that accentuates the physical relief of the wax on grainy paper.', category: 'style', subCategory: '2. Desenho Tradicional', image: '/images/styles/pastel-oleoso.png' },
  { id: 'ponta-de-feltro', label: 'Ponta de Feltro', prompt: 'drawn entirely in felt-tip pen and vibrant artistic marker technique. Bold, clean, and expressive black ink outlines. Colorful filling showing authentic marker textures, visible overlapping strokes, detailed cross-hatching shading, and subtle ink pooling where the pen rested. Illustrated on heavy-weight, highly textured sketch paper with visible paper grain. Professional sketchbook art style, vivid and saturated colors, featuring realistic subtle ink bleed along the outlines. No digital gradients, pure authentic analog look.', category: 'style', subCategory: '2. Desenho Tradicional', image: '/images/styles/ponta-de-feltro.png' },

  // 3. Tinta e Line Art
  { id: 'nanquim', label: 'Nanquim', prompt: 'ink wash illustration, deep black india ink', category: 'style', subCategory: '3. Tinta e Line Art' },
  { id: 'aguada-nanquim', label: 'Aguada com nanquim', prompt: 'Edit and enhance the image by strictly applying an "ink wash" shading technique over the existing lines. Apply the effect of diluted india ink in water (ink wash / sumi-e style). Create volume and depth in the drawing using translucent washes and smooth transitions of gray tones. Shading should simulate the organic pooling and drying of liquid ink on paper, varying opacity between very light grays and intense blacks in deepest shadows. Colors: The final image must be strictly monochromatic (shades of black, gray, and white). It is strictly forbidden to alter, redraw, or erase the original lineart, contours, or hatching of the pencil/pen drawing. Original lines must remain as the visible main skeleton of the image. The exclusive function is to fill blank spaces with fluid ink wash shading to give volume to what is already drawn. Do not add any new objects, characters, or scenery. Do not add colors or organic photorealism.', category: 'style', subCategory: '3. Tinta e Line Art', image: '/images/styles/aguada-nanquim.png' },
  { id: 'bico-de-pena', label: 'Bico de pena', prompt: 'fine pen and ink drawing, delicate linework', category: 'style', subCategory: '3. Tinta e Line Art' },
  { id: 'caneta-esferografica', label: 'Caneta esferográfica', prompt: `highly detailed realistic ballpoint pen drawing using blue Bic pen style. Intricate fine lines, dense cross-hatching and stippling for shading, typical ballpoint pen pressure variations. Masterful pen work with organic flowing lines, realistic facial features and curly hair texture, drawn on white paper, classic blue ballpoint ink, hand-drawn aesthetic, extremely detailed, museum quality pen illustration --stylize 750`, category: 'style', subCategory: '3. Tinta e Line Art' },
  { id: 'pincel', label: 'Pincel', prompt: 'painterly style, visible brushstrokes, artistic textured paint application', category: 'style', subCategory: '3. Tinta e Line Art' },
  { id: 'sketch-pincel-nanquim', label: 'Sketch em pincel e nanquim', prompt: `expressive ink sketch, dynamic brush pen lines, loose gestural drawing, black ink illustration, confident strokes, comic book inking style, rough hatching, minimalist shading, hand drawn sketchbook aesthetic, elegant line economy, editorial illustration style`, category: 'style', subCategory: '3. Tinta e Line Art' },
  { id: 'croqui', label: 'Croqui', prompt: `A raw artist's sketchbook page, expressive gestural ink-and-pencil sketch. High-contrast black ink cross-hatching, heavy dense shadow patches, and minimalist, rough scratching lines with varying weight. Features abstract, floating ink marks in the white space. Monochromatic.`, category: 'style', subCategory: '3. Tinta e Line Art' },
  { id: 'line-art', label: 'Line art', prompt: 'clean minimalist line art drawing', category: 'style', subCategory: '3. Tinta e Line Art' },
  { id: 'arte-final-comics', label: 'Arte final comics', prompt: 'professional inked line art, traditional india ink finish, bold contour lines, expressive line weight variation, detailed crosshatching, feathering technique, dramatic spotting blacks, clean black and white contrast, hand-inked illustration, technical pen and brush rendering, intricate ink details, dynamic shadow rendering, comic-style inking, polished ink finish', category: 'style', subCategory: '3. Tinta e Line Art' },
  { id: 'arte-final-comics-nanquim', label: 'Arte Final Comics Nanquim', prompt: 'professional American comic book inking style, sharp black india ink lines, high-contrast pure black and white, dynamic line weight variation, expressive tapered outlines, precise hatching and cross-hatching shadows, deep solid spotting blacks, clean white paper background, no gray tones, no gradients, no digital coloring', category: 'style', subCategory: '3. Tinta e Line Art', image: '/images/styles/arte-final-comics-nanquim.png' },
  { id: 'arte-final-comics-nanquim-aplicada', label: 'Arte Final Nanquim Aplicada', prompt: 'strictly convert the image into professional American comic book inking style, sharp black india ink outlines, dynamic line weight variation, precise hatching shadows, deep solid spotting blacks, pure black and white contrast, preserving original composition, no gray tones, no colors', category: 'style', subCategory: '3. Tinta e Line Art', image: '/images/styles/arte-final-comics-nanquim-aplicada.png' },
  { id: 'raymond', label: 'Raymond', prompt: 'highly detailed black and white ink illustration in the authentic style of 1930s–1940s American newspaper adventure comics, inspired by the elegant illustrative approach of classic adventure strip masters, ultra refined brush linework, realistic anatomy, cinematic composition, sophisticated chiaroscuro, confident tapered ink strokes, expressive faces, realistic folds and fabric rendering, smooth feathered shadows, dynamic spotting blacks, subtle crosshatching, vintage pulp magazine aesthetic, noir atmosphere, dramatic perspective, clean white paper background, classic detective/adventure illustration, ink wash accents, graceful compositions, editorial illustration quality, hand-drawn traditional comic strip craftsmanship, realistic proportions, high contrast black ink, organic imperfections from traditional brushwork, golden age newspaper strip aesthetics, ultra detailed pen and brush rendering', category: 'style', subCategory: '3. Tinta e Line Art' },
  { id: 'pen-brush-1', label: 'Pen brush 1', prompt: 'Expressive black sumi ink brush pen strokes on textured white paper, ultra realistic Pentel Pocket Brush simulation, pressure-sensitive flexible brush tip, elegant thick-to-thin transitions, organic calligraphic movement, natural hand acceleration, razor sharp tapered endings, subtle ink feathering, slight dry brush texture, spontaneous gestural imperfections, authentic analog ink behavior, Japanese shodo aesthetics, macro photography realism, minimalist composition', category: 'style', subCategory: '3. Tinta e Line Art' },
  { id: 'pen-brush-2', label: 'Pen brush 2', prompt: 'Expressive noir brush inking, Alex Raymond inspired ink brush strokes, dramatic thick-to-thin brush dynamics, authentic comic brush rendering, organic ink tapering, dry brush imperfections, handcrafted black ink linework, vintage comic strip brush aesthetics', category: 'style', subCategory: '3. Tinta e Line Art' },
  { id: 'tio-greg', label: 'Tio Greg', prompt: 'High-contrast black and white ink illustration in the dark, gritty comic book art style of Greg Capullo. Dynamic and aggressive ink line art, heavy cross-hatching and fine-line hatching for intricate shading. Massive blocky solid blacks (spot blacks) contrasting against a pure white background. Gritty textures, chaotic ink splatters, jagged and expressive contours. 90s visceral graphic novel aesthetic, no smooth gray gradients or washes, all depth achieved purely through complex ink work.', category: 'style', subCategory: '3. Tinta e Line Art', image: '/images/styles/tio-greg.png' },
  { id: 'arte-final-pincel-nanquim', label: 'Arte final pincel nanquim', prompt: 'Traditional ink illustration, mimicking the ink wash or sumi-e technique. Apply fluid, expressive brushstrokes with variations in thickness. Convert the image to a strictly monochromatic palette. Use a high-contrast scheme with deep black for shadows and outlines, simulating India ink on textured white paper. Maintain exactly the same main subject, characters, composition, and format as the original image provided. Only the style of the image should be changed. Do not add new objects, scenery, or people that do not exist in the original photo. The final image should not contain photorealistic aspects; it should look purely like a hand-drawn sketch with brush and ink.', category: 'style', subCategory: '3. Tinta e Line Art', image: '/images/styles/Arte-final-pincel-nanquim.png' },
  { id: 'david-aja-arte-final', label: 'David Aja (Arte Final)', prompt: 'Edit and enhance the image by strictly applying a professional comic book inking technique in the style of David Aja. Convert the drawing into clean, minimalist black ink lines with elegant line economy and high-contrast solid black shadows. Use heavy spotting of black blocks (spot blacks) and sharp geometric shadows to create depth. Maintain an absolute monochromatic black-and-white look with no gray tones, no gradients, and no colors. The original pencil lines must be converted into bold, precise black ink contours on a clean white paper background.', category: 'style', subCategory: '3. Tinta e Line Art', image: '/images/styles/david-aja-arte-final.png' },
  { id: 'chaboute', label: 'Chabouté', prompt: 'in the distinct graphic novel style of Christophe Chabouté, high-contrast black and white ink illustration, chiaroscuro, heavy ink brush strokes, gritty hand-drawn line art, pure black and white, dramatic lighting with deep solid black shadows', category: 'style', subCategory: '3. Tinta e Line Art', image: '/images/styles/chaboute.png' },
  { id: 'chaboute-aplicado', label: 'Chabouté Aplicado', prompt: 'strictly convert the image into the distinct graphic novel style of Christophe Chabouté, high-contrast black and white ink illustration, chiaroscuro, heavy black ink brush strokes, gritty hand-drawn line art, pure black and white contrast, deep solid black shadows, stark white highlights, preserving the original pose and composition, no gray tones, no colors', category: 'style', subCategory: '3. Tinta e Line Art', image: '/images/styles/chaboute-aplicado.png' },
  { id: 'darwyn-cooke-traco', label: 'Darwyn Cooke (Traço)', prompt: 'comic book art style of Darwyn Cooke, bold retro ink brush linework, clean mid-century graphic novel aesthetic, elegant line economy, dynamic stylized anatomy, strong solid spotting blacks, expressive contours on white paper', category: 'style', subCategory: '3. Tinta e Line Art' },
  { id: 'jack-kirby-lapis', label: 'Jack Kirby (Traço a Lápis)', prompt: 'strictly convert and transform the provided reference image into an authentic Jack Kirby raw pencil sketch (Kirby original production pencils). Reinterpret all lines, anatomy, and forms into Jack Kirby\'s signature blocky, geometric graphite linework: powerful square jawlines, massive muscular planes, angular knuckles, dynamic foreshortening, bold graphite pencil contours, and intense pencil cross-hatching and muscle striations. Rendered strictly in authentic graphite pencil lead on white sketch paper. Completely strip away and ignore all colors from the reference. Strictly monochrome graphite pencil sketch: absolutely no colors, no ink, no digital coloring, no washes, no watercolor, preserving the subject\'s pose and composition while converting the entire lineart into Jack Kirby\'s iconic hand-drawn pencil style', category: 'style', subCategory: '3. Tinta e Line Art', image: '/images/styles/jack-kirby-lapis.png' },
  { id: 'jack-kirby-nanquim', label: 'Jack Kirby (Traço em Nanquim)', prompt: 'strictly convert and transform the provided reference image into authentic Jack Kirby finished comic book inking line art (in the classic inking style of Jack Kirby, Joe Sinnott, and Mike Royer). Translate the linework into heavy, bold black india ink brush contours, powerful geometric blocky anatomy, square knuckles, chiseled features, dramatic solid spotting blacks, and precise ink feathering. Add clusters of iconic black Kirby Krackle dots around dynamic motion or power points. Rendered strictly in pure black ink on clean white paper. Completely strip away and ignore all colors from the reference image. Strictly monochromatic pure black and white line art: absolutely no colors, no digital colors, no gray tones, no gradients, preserving the subject\'s pose and composition while converting into Jack Kirby\'s powerful ink art', category: 'style', subCategory: '3. Tinta e Line Art', image: '/images/styles/jack-kirby-nanquim.png' },

  // 4. Técnicas de Sombreamento (HQ)
  { id: 'hachura', label: 'Hachura', prompt: 'hatching technique, parallel lines for shading', category: 'style', subCategory: '4. Técnicas de Sombreamento (HQ)' },
  { id: 'hachura-cruzada', label: 'Hachura cruzada', prompt: 'cross-hatching technique, intersecting lines for depth', category: 'style', subCategory: '4. Técnicas de Sombreamento (HQ)' },
  { id: 'pontilhismo', label: 'Pontilhismo', prompt: 'pointillism technique, dots create form and color', category: 'style', subCategory: '4. Técnicas de Sombreamento (HQ)' },
  { id: 'halftone', label: 'Halftone', prompt: 'halftone dot pattern, vintage comic print style', category: 'style', subCategory: '4. Técnicas de Sombreamento (HQ)' },
  { id: 'screentone', label: 'Screentone', prompt: 'manga screentone style, dot and line patterns', category: 'style', subCategory: '4. Técnicas de Sombreamento (HQ)' },
  { id: 'ben-day-dots', label: 'Ben-Day dots', prompt: 'Authentic vintage comic book printing aesthetic, Ben-Day dot shading, CMYK halftone texture, retro newsprint paper, imperfect offset registration, subtle cyan magenta yellow misalignment, bold black contour inks, aged paper grain, low fidelity comic printing, 1980s comic colorization, pulp comic texture, classic American comic book look', category: 'style', subCategory: '4. Técnicas de Sombreamento (HQ)' },

  // 5. Estilo Artístico
  { id: 'cartoon', label: 'Cartoon', prompt: 'classic cartoon character style, exaggerated features', category: 'style', subCategory: '5. Estilo Artístico' },
  { id: 'caricatura-cartoon', label: 'Caricatura Cartoon', prompt: 'vibrant 2D cartoon caricature illustration, exaggerated expressive character design, charming facial acting, dynamic hand-drawn black ink line art with organic scratchy hatching and subtle ink splatters, warm painterly digital shading, rich soft textures, clean white background, high-appeal animated cartoon concept art', category: 'style', subCategory: '5. Estilo Artístico', image: '/images/styles/caricatura-cartoon-aplicada.png' },
  { id: 'caricatura-cartoon-aplicada', label: 'Caricatura Cartoon Aplicada', prompt: 'strictly transform the reference image into a vibrant 2D cartoon caricature illustration in the exact artistic style of the reference model. Features exaggerated expressive character design, charming facial acting, dynamic hand-drawn black ink line art with organic scratchy hatching and subtle ink splatters. Rendered with warm painterly digital shading, rich soft textures, clean white background. Preserves recognizable subject identity, pose, and composition while reimagining all details in high-appeal animated cartoon caricature art.', category: 'style', subCategory: '5. Estilo Artístico', image: '/images/styles/caricatura-cartoon-aplicada.png' },
  { id: 'comic-fun', label: 'Comic fun', prompt: 'high appeal cartoon character design, expressive caricature deformation, stylized facial anatomy, simplified geometric forms, classic animated film aesthetics, emotionally expressive character acting, strong silhouette language, playful proportions, exaggerated expressions, hand-crafted animation design sensibility, believable caricature, appealing asymmetry, visual rhythm in shapes, clean stylized construction', category: 'style', subCategory: '5. Estilo Artístico' },
  { id: 'anime', label: 'Anime', prompt: 'modern anime style, vibrant colors, clean linework', category: 'style', subCategory: '5. Estilo Artístico' },
  { id: 'manga', label: 'Mangá', prompt: 'classic manga style, detailed line art, expressive eyes, volume-driven shading', category: 'style', subCategory: '5. Estilo Artístico' },
  { id: 'anime-retro-80s', label: 'Anime Retrô (Anos 80)', prompt: '80s anime style illustration, clean black outlines, hand-drawn retro anime aesthetic, flat colors with hard shadows, cel-shaded animation cel texture, high contrast, vibrant color palette, flat pastel background', category: 'style', subCategory: '5. Estilo Artístico' },
  { id: 'realista', label: 'Realista', prompt: 'highly realistic illustration, accurate proportions', category: 'style', subCategory: '5. Estilo Artístico' },
  { id: 'minimalista', label: 'Minimalista', prompt: 'minimalist art style, simple shapes and palettes', category: 'style', subCategory: '5. Estilo Artístico' },
  { id: 'ukiyo-e', label: 'Ukiyo-e', prompt: 'japanese woodblock print style, ukiyo-e aesthetics', category: 'style', subCategory: '5. Estilo Artístico' },
  { id: 'sumie', label: 'Sumi-e', prompt: 'traditional japanese sumi-e wash painting, brush strokes', category: 'style', subCategory: '5. Estilo Artístico' },

  // 6. Digital
  { id: 'digital-painting', label: 'Pintura digital', prompt: 'professional digital painting, soft blending', category: 'style', subCategory: '6. Digital' },
  { id: 'flat-color', label: 'Flat Color', prompt: 'flat color illustration, bold clean shapes, minimal cel shading, vector-style artwork, elegant color blocking, simplified geometry, crisp contours, highly readable composition, limited cinematic palette, graphic design aesthetic, modern editorial illustration, polished professional artwork, smooth edges, premium stylized illustration', category: 'style', subCategory: '6. Digital' },
  { id: 'cel-shading', label: 'Cel shading', prompt: 'cel-shaded animation style, flat colors with hard shadows', category: 'style', subCategory: '6. Digital' },
  { id: 'matte-painting', label: 'Pintura matte', prompt: 'epic matte painting, cinematic backdrop style', category: 'style', subCategory: '6. Digital' },
  { id: 'concept-art', label: 'Concept art', prompt: 'production concept art, loose but professional polish', category: 'style', subCategory: '6. Digital' },
  { id: 'cute-stylized-3d', label: '3D Estilizado Fofo', prompt: 'cute stylized 3D character design, soft cozy aesthetic, whimsical proportions, rounded shapes, oversized expressive eyes, fluffy textured hair, soft fabric textures, subtle fuzzy surface detail, cinematic soft lighting, pastel muted colors, charming animated movie style, pixar-inspired stylization, handcrafted feel, highly appealing character design, smooth rendering, adorable expression, clean minimal background, stylized realism, cozy atmosphere', category: 'style', subCategory: '6. Digital', image: '/images/styles/cute-stylized-3d.png' },
  { id: '2d-estilo-soft', label: '2D Estilo Soft', prompt: 'Artistic 2D character design, modern animation with strong visual influence from Pixar and Disney TV concept art, concept art for 3D animation perfectly converted to 2D semi-cartoon render. Extremely smooth digital painting, clean polished edges, simplified structural volumes, clear silhouette. Caricatured proportions, large head, stylized legs. Detail concentrated on face with exaggerated captivating expressions. Soft cinematic lighting and shadows, warm harmonious color palette. Pure clean digital aesthetic of modern animation, no photorealism, no organic textures, no skin pores, no realistic hair, no textured fabrics.', category: 'style', subCategory: '6. Digital', image: '/images/styles/2d-estilo-soft.png' },
  { id: 'pixel-art', label: 'Pixel art', prompt: 'Transform the image into detailed pixel art, authentic retro videogame aesthetic, visible square pixels, limited color palette, crisp pixel edges, handcrafted sprite style, 16-bit era visual, retro arcade graphics, clean dithering, low-resolution appearance, pixel-perfect shading, nostalgic game art style, sharp blocky forms, classic SNES and Sega Genesis inspired artwork, highly detailed pixel composition', category: 'style', subCategory: '6. Digital', image: '/images/styles/Pixel-art.png' },
  { id: '8-bit-pixel-art', label: '8-bit pixel art', prompt: '8-bit pixel art style, ultra limited color palette, chunky square pixels, NES era videogame graphics, simple shading, retro arcade aesthetic, classic old-school game look', category: 'style', subCategory: '6. Digital', image: '/images/styles/8-bits.png' },
  { id: 'semi-realista', label: 'Semi-realista', prompt: 'semi-realistic digital painting, stylized realism, realistic anatomy with artistic simplification, cinematic lighting, painterly textures, modern concept art aesthetic', category: 'style', subCategory: '6. Digital', image: '/images/styles/semi-realista.png' },
  { id: 'low-poly-3d', label: 'Low Poly 3D', prompt: 'low poly 3D art style, simplified geometric shapes, stylized polygonal rendering, clean minimal shading, modern indie game aesthetic', category: 'style', subCategory: '6. Digital', image: '/images/styles/low-poly.png' },
  { id: 'vector-art-modern', label: 'Vector Art Modern', prompt: 'Modern geometric vector illustration style. The technique features clean curved lines, vibrant solid color blocks with smooth gradients inside each geometric shape. The background consists of abstract vertical stripes in contrasting colors. Clean, flat, contemporary digital art inspired by pop cubism and high-saturation minimalist graphic design.', category: 'style', subCategory: '6. Digital', image: '/images/styles/vector-art-modern.png' },

  // 7. Produção / Processo
  { id: 'pencil', label: 'Esboço a lápis', prompt: `pencil sketch illustration, loose graphite lines, hand drawn sketchbook style, visible construction lines, soft graphite texture, light cross-hatching shading, detailed linework, whimsical concept art, children's book illustration style, monochrome pencil drawing, natural proportions, realistic details, rough artistic sketch on white paper, artistic hand-crafted illustration, distinct aesthetic`, category: 'style', subCategory: '7. Produção / Processo' },
  { id: 'rascunho-caotico', label: 'Rascunho Caótico', prompt: `chaotic ultra loose light pencil rascunho, super soft faint pencil with very light pressure, wildly gestural and explosive lines, insanely messy frantic light strokes, tons of visible aggressive but delicate construction lines, raw sketchbook destruction, soft erratic line weight, wild light scribbles and crosshatching, extremely focused on single character only, character reference study, no comic panels, no layout, no extra borders, no text, pure character sketch, high contrast between faint lines and white paper, completely unfinished raw rascunho energy, sketchy madness --stylize 800 --chaos 15 --v 6`, category: 'style', subCategory: '7. Produção / Processo' },
  { id: 'lapis-rascunho-preliminar', label: 'Lápis rascunho preliminar', prompt: `transform the image into an expressive gestural pencil sketch with ultra-minimal loose linework, nervous continuous lines, broken contours, elegant anatomical simplification, abstract observational drawing style, rapid hand-drawn strokes, raw artistic imperfections, spontaneous sketch energy, sparse details, asymmetrical line balance, thin graphite pencil lines on white paper, unfinished forms, overlapping construction lines, modern editorial illustration aesthetic, fashion sketch influence, emotional line rhythm, minimalist composition, subtle distortions, organic hand movement, delicate scribble anatomy, preserve the original pose and composition while converting into ultra loose expressive gestural pencil sketch line art, no rendering, no shading, authentic sketchbook feeling --no clean lines, polished illustration, realistic rendering, cel shading, comic book inking, thick outlines, vector art, smooth anatomy, detailed rendering, crosshatching, digital painting, anime style, 3d render, perfect proportions, glossy finish, airbrush, photorealism, painterly textures, heavy blacks, excessive detail, finished artwork, refined contours, clean silhouettes --stylize 50 --chaos 20`, category: 'style', subCategory: '7. Produção / Processo' },
  { id: 'storyboard', label: 'Storyboard', prompt: 'professional storyboard sketch, sequential art style', category: 'style', subCategory: '7. Produção / Processo' },
  { id: 'cartoon-expressions', label: 'Expressões faciais cartoon', prompt: 'cartoon character expression sheet, multiple facial expressions, animation model sheet, head rotation studies, expressive emotions, classic hand-drawn animation character design, caricature expressions, clean sketch layout', category: 'style', subCategory: '7. Produção / Processo' },
  { id: 'cartoon-acting', label: 'Cartoon character acting', prompt: 'cartoon character acting sheet, multiple dynamic poses, high angle, low angle, front, back, profile, expressive body language, exaggerated cartoon acting, hand drawn animation style', category: 'style', subCategory: '7. Produção / Processo' },

  // 8. Cor e Finalização
  { id: 'tons-cinza', label: 'Tons de cinza', prompt: 'grayscale monochromatic style, varying shades of gray', category: 'style', subCategory: '8. Cor e Finalização' },
  { id: 'alto-contraste', label: 'Alto contraste', prompt: 'high contrast extreme lighting, deep blacks and bright whites', category: 'style', subCategory: '8. Cor e Finalização' },
  { id: 'noir-pb-master', label: 'Noir Preto & Branco (Master)', prompt: 'extreme noir black and white illustration, pure black shadows, heavy black spotting, dramatic chiaroscuro lighting, bold silhouette rendering, graphic ink composition, strong negative space, hard rim lighting, minimal grayscale, white highlights only, sin city aesthetic, frank miller inspired noir, woodcut texture, dry brush ink feeling, high contrast cinematic composition, posterized shadows, ultra graphic novel style, artistic hand-crafted illustration, distinct aesthetic, rough unpolished look, --no color', category: 'style', subCategory: '8. Cor e Finalização' },
  { id: 'noir-pb-extremo', label: 'Noir P&B Extremo / Agressivo', prompt: 'pure black and white only, no gray tones, extreme shadow masses, aggressive chiaroscuro, high contrast noir ink, solid black shapes, cutout shadow aesthetic, threshold black and white effect, artistic hand-crafted illustration, distinct aesthetic, rough unpolished look, --no color', category: 'style', subCategory: '8. Cor e Finalização' },
  { id: 'mazzuchelli', label: 'Mazzuchelli', prompt: 'extreme high contrast pure black and white, forms created exclusively by large solid black masses and bold white negative space, no outlines, no contour lines, no linework, massive block shapes, heavy flat black areas with white carving the details, powerful graphic silhouette style, modern heavy linocut woodblock print, almost no fine details, brutalist graphic approach, sharp edges only from mass contrast, pure black and white only, no midtones, no hatching, no crosshatching --stylize 50-100 --style raw --v 6', category: 'style', subCategory: '8. Cor e Finalização' },
  { id: 'david-aja-cores', label: 'David Aja (Cores)', prompt: 'Edit and enhance the image by applying the signature flat color palette of David Aja. Color the drawing using solid, flat color blocks with a very limited retro comic book color scheme, focusing on muted purple, mustard yellow, dark red, and cream tones. The colors must fill the spaces cleanly under the existing lines without adding new linework or modifying the original contours. Strictly flat colors, no digital gradients, no soft shading, no 3D textures, simulating traditional flat screenprint coloring on vintage off-white paper.', category: 'style', subCategory: '8. Cor e Finalização', image: '/images/styles/david-aja-cores.png' },
  { id: 'chromakey-verde', label: 'Chromakey verde', prompt: 'isolated on pure chroma key green background, solid bright green backdrop, clean studio green screen, perfectly uniform background color, no gradients, no shadows on background, no objects behind subject, subject centered, professional chroma key setup, easy background removal, ultra clean edges, studio lighting', category: 'style', subCategory: '8. Cor e Finalização', image: '/images/styles/cromakey-verde.png' },
  { id: 'chromakey-azul', label: 'Chromakey azul', prompt: 'isolated on pure chroma key blue background, solid vivid blue backdrop, professional blue screen studio setup, perfectly flat color background, no texture, no shadows, easy masking and background removal, clean silhouette separation', category: 'style', subCategory: '8. Cor e Finalização', image: '/images/styles/cromakey-azul.png' },
  { id: 'fundo-preto-absoluto', label: 'Fundo preto absoluto', prompt: 'isolated on pure black background, absolute black backdrop, studio isolation, no visible environment, cinematic black void, clean separation, high contrast subject lighting', category: 'style', subCategory: '8. Cor e Finalização', image: '/images/styles/fundo-preto-absoluto.png' },
  { id: 'margem-seguranca', label: 'Margem de Segurança', prompt: 'Create a solid white border of medium thickness. The main subject should occupy the central region of the frame in a balanced way, ensuring that there is a noticeable and spacious "breathing room" (negative space) between the drawing and the image boundaries on all four sides.', category: 'style', subCategory: '8. Cor e Finalização', image: '/images/styles/margem-seguranca.png' },
  { id: 'margem-seguranca-grande', label: 'Margem de Segurança Grande', prompt: 'Create a massive, very thick white border. The main subject should be significantly reduced and isolated in the center of the frame. At least half of the total image area should consist strictly of this vast negative white space that surrounds and crushes the central scene, simulating a tiny photograph printed in the center of a giant canvas.', category: 'style', subCategory: '8. Cor e Finalização', image: '/images/styles/margem-seguranca-grande.png' },

  // 9. Fotografia Cinematográfica
  { id: 'fotografia-raw-autentica', label: 'Fotografia RAW (Ultra-Realista)', prompt: 'raw candid documentary photograph, shot on Hasselblad H6D-100c medium format, 50mm f/1.4 prime lens, unretouched natural skin texture, visible pores, fine peach fuzz, realistic subsurface scattering, natural catchlights in eyes, subtle optical depth of field, gentle 35mm film grain, dynamic natural ambient lighting, uncompressed RAW capture --no digital painting, illustration, 3d render, cgi, airbrushed, cartoon, smooth plastic skin, unreal engine', category: 'style', subCategory: '9. Fotografia Cinematográfica', image: '/images/styles/fotografia-raw-autentica.png' },
  { id: 'fotografia-editorial-35mm', label: 'Fotografia Editorial (35mm)', prompt: 'candid 35mm editorial portrait photography, shot on Leica M11 with Summilux 50mm f/1.4 lens, natural skin blemishes, fine organic pores, realistic hair strands, soft directional window light, subtle chromatic aberration, authentic analog 35mm film grain, tactile physical textures --no digital painting, illustration, 3d render, cgi, airbrushed, cartoon, smooth plastic skin, oversaturated', category: 'style', subCategory: '9. Fotografia Cinematográfica', image: '/images/styles/fotografia-editorial-35mm.png' },
  { id: 'fotografia-pb-fine-art', label: 'Fotografia P&B Fine Art (Zona Tonal Ansel Adams)', prompt: 'fine art black and white photography, gelatin silver print aesthetic, shot on large format 8x10 camera, Ansel Adams zone system full tonal range, luminous highlights, deep velvety blacks, rich nuanced midtone gradations, crisp micro-contrast, tactile silver halide grain, natural unretouched textures, museum exhibition print quality --no color, tint, sepia, digital painting, illustration, 3d render, cgi, plastic smooth skin', category: 'style', subCategory: '9. Fotografia Cinematográfica', image: '/images/styles/fotografia-pb-fine-art.png' },
  { id: 'fotografia-pb-tri-x-35mm', label: 'Fotografia P&B Analógica 35mm (Kodak Tri-X / Street)', prompt: 'candid black and white documentary street photography, shot on 35mm Leica M6 with 35mm f/2 Summicron lens, Kodak Tri-X 400 analog film stock, authentic organic silver grain, natural skin pores, gritty micro-textures, deep shadow contrast, crisp natural ambient highlights, raw photojournalism realism --no color, tint, sepia, digital painting, 3d render, smooth airbrushed skin, cgi', category: 'style', subCategory: '9. Fotografia Cinematográfica', image: '/images/styles/fotografia-pb-tri-x-35mm.png' },
  { id: 'fotografia-pb-editorial-chiaroscuro', label: 'Fotografia P&B Editorial (Peter Lindbergh / Chiaroscuro)', prompt: 'monochrome editorial portrait photography, shot on Hasselblad H6D medium format, 85mm f/1.4 lens, natural skin blemishes, fine pores, authentic facial micro-textures, piercing eye catchlights, soft directional window light, dramatic chiaroscuro shadow falloff, deep rich charcoal blacks, authentic Ilford HP5 silver grain --no color, oversmoothing, plastic skin, airbrushing, cgi, 3d render', category: 'style', subCategory: '9. Fotografia Cinematográfica', image: '/images/styles/fotografia-pb-editorial-chiaroscuro.png' },
  { id: 'fotografia-pb-alto-contraste-noir', label: 'Fotografia P&B Alto Contraste (Daido Moriyama / Noir)', prompt: 'high-contrast black and white photography, Daido Moriyama aesthetic, push-processed high ISO 3200 film grain, deep pure inky blacks, blown-out stark highlights, heavy gritty silver texture, aggressive optical contrast, dramatic street noir atmosphere, bold shadow silhouettes --no color, grayscale softness, digital painting, 3d render, smooth gradients', category: 'style', subCategory: '9. Fotografia Cinematográfica', image: '/images/styles/fotografia-pb-alto-contraste-noir.png' },
  { id: 'fotografia-pb-tintype-colodio', label: 'Fotografia P&B Tintype (Colódio Úmido Século XIX)', prompt: 'authentic wet plate collodion tintype photograph, 19th-century antique photographic process, Petzval brass lens swirly optical bokeh, silver nitrate metallic sheen, chemical swirl artifacts and distressed emulsion borders, rich sepia-charcoal monochromatic tones, tactile vintage metal plate texture, historic daguerreotype depth --no modern color, digital gloss, 3d render, vector, illustration', category: 'style', subCategory: '9. Fotografia Cinematográfica', image: '/images/styles/fotografia-pb-tintype-colodio.png' },
  { id: 'fotografia-pb-infravermelho', label: 'Fotografia P&B Infravermelho (Efeito Wood / Kodak HIE)', prompt: 'infrared black and white photography, Kodak HIE infrared film simulation, ethereal Wood effect with glowing luminous white foliage, deep pitch-black sky, stark bright clouds, soft optical halation around highlights, high contrast monochromatic tonality, surreal atmospheric depth --no color, cgi, digital painting, illustration', category: 'style', subCategory: '9. Fotografia Cinematográfica', image: '/images/styles/fotografia-pb-infravermelho.png' },
  { id: 'fotografia-pb-low-key', label: 'Fotografia P&B Studio Low-Key (Recorte & Silhueta)', prompt: 'masterful low-key black and white studio photography, single rim light cutting through darkness, edge-lit contours, deep pitch-black negative space, stark chiaroscuro lighting, crisp tactile subject textures, subtle optical lens falloff, pure monochromatic elegance --no color, background clutter, digital painting, 3d render', category: 'style', subCategory: '9. Fotografia Cinematográfica', image: '/images/styles/fotografia-pb-low-key.png' },
  { id: 'anamorfico', label: 'Anamórfico', prompt: 'cinematic anamorphic shot, horizontal lens flares, oval bokeh', category: 'style', subCategory: '9. Fotografia Cinematográfica' },
  { id: 'deep-focus', label: 'Deep Focus', prompt: 'deep focus cinematography, everything from foreground to background in sharp focus', category: 'style', subCategory: '9. Fotografia Cinematográfica' },
  { id: 'tilt-shift', label: 'Tilt-Shift', prompt: 'tilt-shift photography, miniature effect, selective blur', category: 'style', subCategory: '9. Fotografia Cinematográfica' },
  { id: 'bleach-bypass', label: 'Bleach Bypass', prompt: 'bleach bypass film process, high contrast, desaturated colors, grainy', category: 'style', subCategory: '9. Fotografia Cinematográfica' },
  { id: 'technicolor', label: 'Technicolor', prompt: 'vibrant technicolor film style, saturated 3-strip color process', category: 'style', subCategory: '9. Fotografia Cinematográfica' },
  { id: 'day-for-night', label: 'Day for Night', prompt: 'day for night cinematography, simulated nighttime, blue tint, high contrast', category: 'style', subCategory: '9. Fotografia Cinematográfica' },
  { id: 'scanlines', label: 'Scanlines', prompt: 'authentic horizontal scanlines texture overlay applied directly to the entire image, fullscreen scanline effect, subtle phosphor glow, RGB subpixel separation, analog screen texture, soft bloom, slight chromatic aberration, dark scan gaps, electronic signal texture, realistic pixel diffusion, low contrast glow, detailed raster lines, cinematic retro screen effect, organic analog screen imperfections, close-up screen capture --no physical TV frame bezel casing border television background furniture', category: 'style', subCategory: '9. Fotografia Cinematográfica', image: '/images/styles/scanlines.png' },
  
  // 10. Técnicas de Gravura
  { id: 'xilogravura', label: 'Xilogravura', prompt: `The artwork should resemble traditional woodcut and linocut printmaking, with highly detailed engraved lines, swirling bark textures, dramatic black shadows, and white etched highlights. The composition should feel like an ancient folklore illustration, handcrafted and organic, with dense hatching and expressive carving marks., artistic hand-crafted illustration, distinct aesthetic`, category: 'style', subCategory: '10. Técnicas de Gravura' },
  
  // 11. Estilos de Traço
  { id: 'caricatura-nanquim', label: 'Caricatura em Nanquim', prompt: `transform the uploaded portrait into a retro caricature editorial cartoon, with exaggerated head shapes, simplified facial structure, asymmetrical design, elongated neck and nose shapes, loose hand-inked linework, playful anatomical distortion, expressive caricature drawing, modern mid-century cartoon aesthetics, rough but confident pen strokes, graphic silhouette-based character design, preserve the exact pose and composition from the original photo, black ink only, white background, single illustration only`, category: 'style', subCategory: '11. Estilos de Traço' },
  { id: 'cartoon-linha-grossa', label: 'Cartoon de Linha Grossa', prompt: `drawn in a minimalist cartoon style with bold black linework on a white background. The illustration should feature exaggerated facial expressions and unique shapes, resembling stylized caricatures. The style is graphic, bold, and expressive, focusing on contrast and simplicity, conveying diverse personalities and emotions.`, category: 'style', subCategory: '11. Estilos de Traço' },
  { id: 'linhas-angulares-fortes', label: 'Linhas Angulares Fortes', prompt: `bold black and white graphic line art, extremely thick and confident ink outlines with strong varying line weight, high contrast, clean vector style, minimal shading only with solid black areas and light stippling, exaggerated stylized proportions, angular geometric shapes combined with organic flow, sharp silhouettes, powerful graphic quality, edgy cartoon illustration, strong personality in every line, reminiscent of alternative comic book art and 2000s character design sheets, no soft shading, no gradients, flat black and white --stylize 180 --v 6 --style raw`, category: 'style', subCategory: '11. Estilos de Traço' },
  { id: 'cartoon-minimalista', label: 'Cartoon minimalista', prompt: 'minimalist cartoon style, bold black line art, simple geometric shapes, clean vector illustration, thick outlines, high contrast, simplified features, modern graphic design style, flat 2D, no shading, no grayscale, white background, stroke-based illustration, abstract cartoon --ar 1:1 --style raw', category: 'style', subCategory: '11. Estilos de Traço' },
  { id: 'cartoon-traco-variado', label: 'Cartoon traço variado', prompt: 'loose cartoon style, expressive cartoon style, varying line weights, hand-drawn quality, organic and dynamic strokes, bold outlines with thickness variation, sketchy elements, loose linework, imperfect hand-drawn aesthetic, mixed line styles, artistic gesture drawing, energetic marks, black ink on white, high contrast, simplified shapes with character, playful illustration --ar 1:1 --style raw', category: 'style', subCategory: '11. Estilos de Traço' },
  { id: 'timm-90', label: 'Timm 90', prompt: 'Clean and smooth black line art illustration, 1990s animated series style inspired by Bruce Timm. Fluid, continuous curvilinear strokes, avoiding sharp corners or harsh angles. Minimalist design with bold, pure black ink lines on a solid white background. No pencil sketches, no construction lines, no rough drafts or graphite marks. Only elegant contours, simplified iconic shapes, high-contrast black and white.', category: 'style', subCategory: '11. Estilos de Traço', image: '/images/styles/timm-90.png' },
  { id: 'bruce-tim-2', label: 'Bruce tim 2', prompt: 'black and white clean line art illustration in the 1990s animated series style inspired by Bruce Timm, bold clean outlines, heavy solid black ink shadows, high-contrast chiaroscuro, no shading, no gray tones, minimalist geometric anatomy, dynamic pose, retro Art Deco cityscape background, pure black ink on clean white paper background', category: 'style', subCategory: '11. Estilos de Traço', image: '/images/styles/bruce-tim-2.png' },
  { id: 'david-aja', label: 'David Aja (Completo)', prompt: 'Flat graphic novel comic book illustration in the distinct art style of David Aja. Minimalist ink drawing, elegant clean lines with precise line economy, sharp flat geometric shadows, strong graphic design layout. Very limited color palette utilizing solid color blocks of purple, mustard yellow, dark red, and cream. Off-white textured paper background, clean negative space, flat design, no gradients, retro comic aesthetic --style raw --v 6', category: 'style', subCategory: '11. Estilos de Traço', image: '/images/styles/david-aja.png' },

  // 12. Colagem e Técnicas Mistas
  { id: 'colagem', label: 'Colagem', prompt: 'Masterpiece mixed media collage portrait exactly matching the artistic style of the reference, face meticulously assembled from torn paper fragments, vintage newspaper text, fabric swatches, blue denim pieces, floral illustrations, old maps and layered ephemera, real pressed flowers blooming from the composition, visible rough paper edges, overlapping layers, texture and physical depth, decoupage and collage technique, delicate yet bold composition, sophisticated color harmony, artistic paper texture, high detail --stylize 650 --v 6 --q 2', category: 'style', subCategory: '12. Colagem e Técnicas Mistas' },
  { id: 'arte-poligonal', label: 'Arte Poligonal / Facetada', prompt: 'Vibrant geometric fragmentation portrait, polygonal facet art, sharp triangular planes, stained glass effect, highly saturated colors, bold contrasting palette, modern digital cubism, intricate geometric mosaic on face and clothing, crystalline facets, dramatic lighting, masterpiece --stylize 600 --v 6', category: 'style', subCategory: '12. Colagem e Técnicas Mistas' },
  { id: 'vitral', label: 'Vitral', prompt: 'Stained glass portrait, bold black lead lines separating vibrant color blocks, modern digital vitrail style, stylized female face, flowing colorful hair, flat color fields with high saturation, artistic abstraction, strong outlines, contemporary stained glass art, masterpiece, vibrant palette --stylize 650 --v 6', category: 'style', subCategory: '12. Colagem e Técnicas Mistas' },

  // 13. Efeitos de Elementos e Materiais
  { id: 'metamorfose-universal', label: 'Metamorfose de Material Universal (Feito de...)', prompt: 'complete physical material transformation: the subject is sculpted, built, and constructed entirely out of the specific objects, elements, or materials described in the prompt, with every anatomical contour, muscle volume, and silhouette edge meticulously formed by dense clusters and arrangements of those exact elements, seamless assemblage sculpture, high-relief tactile three-dimensional realism, no original skin or default surface visible, physically consistent material lighting, cohesive artistic masterpiece', category: 'style', subCategory: '13. Efeitos de Elementos e Materiais', description: 'Transforma o sujeito para ser 100% esculpido a partir do material ou objeto que você especificar no sujeito.' },
  { id: 'esculpido-em-flores', label: 'Formado por Flores (Floral Assemblage)', prompt: 'entirely sculpted and constructed out of vibrant blooming flowers, fresh colorful botanical petals, leaves, vines, and floral buds tightly assembled together to form the entire anatomy, body contours, and volumetric shape of the subject, botanical floral assemblage sculpture art, organic tactile depth, no human skin, no organic flesh, high-relief three-dimensional flower textures, delicate morning dew drops on petals, soft directional studio lighting, masterpiece botanical sculpture', category: 'style', subCategory: '13. Efeitos de Elementos e Materiais', description: 'O sujeito é inteiramente esculpido por flores, pétalas e folhas montando sua anatomia tridimensional.' },
  { id: 'mosaico-tipografico', label: 'Formado por Letras / Tipografia (Typographic Art)', prompt: 'constructed entirely out of typography, dynamic alphabet letters, words, numerals, and calligraphic fonts of varying weights and sizes, tightly assembled together to create the anatomical contours, facial features, shading, highlights, and volumetric form of the subject, typographic mosaic portrait, calligraphic assemblage art, crisp sharp lettering edges, high contrast shading created purely by typography density, no standard skin or organic tissue, graphic design masterpiece', category: 'style', subCategory: '13. Efeitos de Elementos e Materiais', description: 'O sujeito é esculpido exclusivamente por letras, fontes e palavras que formam os volumes, luzes e sombras.' },
  { id: 'estilo-arcimboldo', label: 'Estilo Arcimboldo (Frutas e Vegetais)', prompt: 'in the iconic artistic style of Giuseppe Arcimboldo, constructed entirely of fresh assorted fruits, vegetables, roots, plants, seeds, and leaves forming the facial features, expressions, and anatomy, surreal renaissance botanical composite portrait, tactile organic textures, rich vibrant produce colors, high-detail assemblage art, museum masterpiece', category: 'style', subCategory: '13. Efeitos de Elementos e Materiais', description: 'Inspirado em Giuseppe Arcimboldo: rosto e corpo formados por frutas, legumes, plantas e sementes.' },
  { id: 'esculpido-em-cristais', label: 'Esculpido em Cristais e Minerais', prompt: 'formed entirely of raw glowing amethyst crystals, prismatic quartz minerals, and translucent gemstones, crystalline anatomy and silhouette, sharp geometric facets, internal caustic reflections, light refracting through crystalline mineral formations, no organic skin, volumetric gemstone sculpture, cinematic lighting, 8k resolution', category: 'style', subCategory: '13. Efeitos de Elementos e Materiais', description: 'O sujeito é totalmente esculpido em cristais de ametista, quartzo e pedras preciosas com refração de luz.' },
  { id: 'esculpido-em-fumaca', label: 'Composto por Fumaça e Névoa', prompt: 'ethereal entity sculpted entirely from swirling dense colorful smoke, dynamic mist trails, and glowing atmospheric vapor creating the recognizable silhouette and facial contours, ephemeral smoke simulation, wispy fluid particles, volumetric lighting casting through mist, dark moody background, high visual depth', category: 'style', subCategory: '13. Efeitos de Elementos e Materiais', description: 'Silhueta e anatomia totalmente desenhadas e esculpidas por fumaça em espiral e névoa densa.' },
  { id: 'engrenagens-mecanicas', label: 'Feito de Engrenagens Mecânicas (Clockwork)', prompt: 'intricately constructed entirely out of interlocking brass clockwork gears, polished copper cogs, mechanical escapements, miniature pistons, coiled springs, and vintage watch mechanisms forming the entire anatomical silhouette and facial features, mechanical assemblage sculpture, tactile metallic realism, oiled metal reflections, precision horological art', category: 'style', subCategory: '13. Efeitos de Elementos e Materiais', description: 'Anatomia e contornos formados 100% por engrenagens mecânicas de relógio, engrenagens de latão e cobre.' },
  { id: 'congelando', label: 'Congelando', prompt: 'Ultra realistic smooth translucent ice sculpture made of premium clear frozen crystal glass, very soft and elegant rounded contours, minimal surface imperfections, beautiful light refraction with gentle caustics, smooth glossy surface with subtle melting details, soft thickness and depth, almost no cracks, delicate air bubbles, soft diffused studio lighting, pure white seamless background, centered elegant composition, photorealistic smooth ice texture, masterpiece, 8k --stylize 120 --v 6 --style raw', category: 'style', subCategory: '13. Efeitos de Elementos e Materiais' },
  { id: 'pegando-fogo', label: 'Pegando Fogo', prompt: 'Photorealistic fiery made of burning flames, intense realistic fire texture, vibrant orange and yellow flames with dynamic movement, glowing incandescent core, flying sparks and embers, turbulent flame details, volumetric god rays of fire, dramatic black background, high contrast, cinematic lighting, majestic fire typography, ultra detailed flames, masterpiece, 8k --stylize 220 --v 6 --style raw', category: 'style', subCategory: '13. Efeitos de Elementos e Materiais' },
  { id: 'pelo-universal', label: 'Pelo universal', prompt: 'fully covered in realistic fur, dense soft fibers, detailed hair strands, natural fur flow following the surface shape, volumetric fluffy texture, ultra detailed grooming, subtle color variation, soft ambient lighting, cinematic shadows, tactile texture, hyper realistic material rendering, high depth, macro fur detail, photorealistic, studio quality', category: 'style', subCategory: '13. Efeitos de Elementos e Materiais' },
  { id: 'tipografia-pelo', label: 'Tipografia em pelo', prompt: '3D typography letters fully covered in dense realistic fur, soft fluffy fibers, detailed hair strands, natural fur direction following the letter shapes, volumetric texture, subtle color variation, tactile surface, cinematic lighting, hyper realistic fur rendering, macro detail, soft shadows, studio photography, ultra detailed', category: 'style', subCategory: '13. Efeitos de Elementos e Materiais' },
  { id: 'massinha-modelar', label: 'Massinha de modelar', prompt: 'made of colorful soft plasticine clay, charming handcrafted look, smooth rounded shapes, visible handmade imperfections, stop motion style, cute expressive forms, soft cinematic lighting, cozy atmosphere, detailed clay texture', category: 'style', subCategory: '13. Efeitos de Elementos e Materiais' },
  { id: 'tipografia-massinha', label: 'Tipografia em massinha', prompt: '3D typography letters made of colorful soft plasticine clay, charming handcrafted look, smooth rounded shapes, visible handmade imperfections, stop motion style, cute expressive forms, soft cinematic lighting, cozy atmosphere, detailed clay texture', category: 'style', subCategory: '13. Efeitos de Elementos e Materiais' },
  { id: 'ima', label: 'Imã', prompt: 'preserving the exact recognizable silhouette, anatomy, structure and proportions, complete material transformation, no original surface visible, seamless construction, highly detailed texture repetition, tactile realism, cinematic lighting, ultra detailed, visually coherent design', category: 'style', subCategory: '13. Efeitos de Elementos e Materiais' },
  { id: 'ferrugem', label: 'Ferrugem', prompt: 'constructed from heavily rusted iron and oxidized steel, deeply corroded metallic surfaces, layered rust buildup, weathered industrial decay, realistic erosion patterns, rough oxidized texture, dark aged metal mixed with orange corrosion stains, cinematic shadows, dramatic atmospheric lighting, tactile realism, ultra detailed photorealistic rendering', category: 'style', subCategory: '13. Efeitos de Elementos e Materiais' },
  { id: 'ferrugem-extremo', label: 'Ferrugem extremo', prompt: 'entirely made of ancient rusted iron, severe oxidation and corrosion consuming the entire structure, cracked metal plates, peeling rust layers, decayed industrial texture, abandoned post-apocalyptic aesthetic, gritty weathered surfaces, realistic rust particles, dark cinematic atmosphere, ultra detailed tactile metal rendering', category: 'style', subCategory: '13. Efeitos de Elementos e Materiais' },
  { id: 'cromado', label: 'Cromado', prompt: 'entirely formed from polished mirrored chrome, ultra reflective metallic surfaces shaping the complete structure, liquid-like mirror reflections, smooth high-gloss metal finish, flawless chrome material, preserving the recognizable silhouette and proportions, reflective environment mapping, cinematic studio lighting, sharp specular highlights, futuristic industrial aesthetic, tactile metallic realism, ultra detailed photorealistic rendering', category: 'style', subCategory: '13. Efeitos de Elementos e Materiais' },
  { id: 'lego', label: 'LEGO', prompt: 'Transform the image into a realistic LEGO-style scene, entirely constructed from authentic LEGO bricks and pieces, visible studs on every block, plastic toy material, modular brick construction, realistic interlocking pieces, LEGO minifigure aesthetic, detailed brick-built textures, vibrant toy colors, cinematic lighting, realistic plastic reflections, handcrafted LEGO assembly look, highly detailed toy photography style, seamless brick integration, professional stop-motion movie aesthetic', category: 'style', subCategory: '13. Efeitos de Elementos e Materiais', image: '/images/styles/lego.png' },
  { id: 'clay-render', label: 'Clay Render', prompt: 'clay style 3D render, handcrafted clay appearance, soft matte textures, stop motion aesthetic, tactile sculpted look', category: 'style', subCategory: '13. Efeitos de Elementos e Materiais', image: '/images/styles/clay-render.png' },
  { id: 'steampunk', label: 'Steampunk', prompt: 'A highly detailed steampunk-style representation entirely reimagined with a retrofuturistic Victorian industrial aesthetic, adorned with intricate polished bronze gear systems, gleaming copper piping, exposed metal rivets, and varnished mahogany wood panels. Mechanical clockwork elements and vacuum tubes glowing with a warm amber light are seamlessly integrated into the design. Subtle vapor and industrial mist gently escape from the mechanical joints. Dramatic chiaroscuro lighting, with rays of light cutting through the atmosphere and revealing dust particles in the air. Color palette dominated by shades of bronze, aged gold, dark brown leather, and graphite gray, contrasting with the amber glow of the interior lights. Captured on a 35mm lens with an f/1.8 aperture, creating a shallow depth of field that highlights the ultra-detailed tactile textures of the metallic surfaces and polished metal. Cinematic atmosphere.', category: 'style', subCategory: '13. Efeitos de Elementos e Materiais', image: '/images/styles/steampunk.png' },
  { id: 'ponto-e-cruz', label: 'Ponto e Cruz', prompt: 'photorealistic image strictly using the cross-stitch embroidery technique. This is a handcrafted textile art in hyper-realistic cross-stitch. The image must be constructed on a thick checkered cotton fabric (such as Aida cloth). The entire composition must be made of small, thick individual stitches in an exact "X" shape, using vibrant cotton floss threads. Photograph with a macro lens, focusing sharply on the center of the composition. Apply directional studio lighting to highlight the shadows cast by each "X" of the thread on the porosity and small holes of the base fabric, giving it physical three-dimensional depth. Do not use ink textures, continuous lines, digital flat surfaces, or organic photorealism (such as real skin and hair). Absolutely 100% of the visualized image must be composed of the pattern of cross-stitch blocks ("X") piercing the weave of the fabric.', category: 'style', subCategory: '13. Efeitos de Elementos e Materiais', image: '/images/styles/ponto-e-cruz.png' },
  { id: 'fibra-de-la', label: 'Fibra de Lã', prompt: 'Tactile 3D high-relief fiber art, crewel embroidery and yarn painting technique. Thick, textured woolen threads and continuous directional stitching define shapes and volumes through vibrant color blocking. Dense, handcrafted punch needle textile texture, with heavily textured interlocking yarn strands in a highly detailed pattern.', category: 'style', subCategory: '13. Efeitos de Elementos e Materiais', image: '/images/styles/fibra-de-la.png' },
  { id: 'boneco-feltro-3d', label: 'Boneco de Feltro 3D', prompt: 'cute 3D character design, felt toy and claymation aesthetic, soft tactile needle-felted texture, cozy knitted wool clothing, large expressive glossy eyes, soft studio lighting, clean solid background, handcrafted look', category: 'style', subCategory: '13. Efeitos de Elementos e Materiais', image: '/images/styles/boneco-feltro-3d.png' },
  { id: 'neve', label: 'Neve', prompt: 'Masterpiece representation entirely covered in fresh, fluffy white snow and sparkling ice crystals. Soft mounds of pristine snow pile up on the contours, with delicate snowflakes gently falling in the air. The surfaces have a realistic winter frost texture, catching the cool morning light. Color palette dominated by clean whites, soft icy blues, and pale silver tones. Soft volumetric winter lighting, cinematic atmosphere, highly detailed, photorealistic snow texture, 8k --stylize 120 --v 6 --style raw', category: 'style', subCategory: '13. Efeitos de Elementos e Materiais', image: '/images/styles/neve.png' },
  { id: 'neve-aplicada', label: 'Neve aplicada', prompt: 'Edit and enhance the image by strictly applying a realistic winter snow effect. Keep the original subject, pose, and structure completely intact and recognizable. Cover the surfaces with a layer of fresh, fluffy white snow, adding delicate accumulations of ice and frost on the edges and horizontal surfaces. The atmosphere should have soft falling snowflakes in the air. Apply cool winter lighting with subtle blue and silver reflections. Do not alter or distort the core subject; only apply the snow and winter frost layer to the scene.', category: 'style', subCategory: '13. Efeitos de Elementos e Materiais', image: '/images/styles/neve-aplicada.png' },

  // 14. Origami e Papercraft
  { id: 'origami', label: 'Origami', prompt: 'Transform the image into realistic origami paper art, entirely folded from paper, visible paper creases and fold lines, geometric folded structure, handcrafted origami aesthetic, layered paper folds, realistic paper texture, delicate shadows between folds, precise angular construction, japanese origami style, paper sculpture appearance, clean folded edges, minimalistic handmade design, elegant papercraft composition, highly detailed folded paper realism, paper fibers visible, realistic fold tension, layered paper thickness, subtle paper imperfections', category: 'style', subCategory: '14. Origami e Papercraft' },
  { id: 'origami-ultra-realista', label: 'Origami Ultra Realista', prompt: 'ultra realistic origami sculpture, intricate folded paper geometry, visible paper fibers, complex fold patterns, handcrafted japanese paper art, studio lighting, macro papercraft photography, paper fibers visible, realistic fold tension, layered paper thickness, subtle paper imperfections', category: 'style', subCategory: '14. Origami e Papercraft' },
  { id: 'origami-minimalista', label: 'Origami Minimalista', prompt: 'minimalist origami style, simple folded paper shapes, clean geometric folds, elegant japanese paper craft aesthetic, soft lighting, modern minimal design, paper fibers visible, realistic fold tension, layered paper thickness, subtle paper imperfections', category: 'style', subCategory: '14. Origami e Papercraft' },
  { id: 'origami-colorido', label: 'Origami Colorido', prompt: 'vibrant colorful origami artwork, folded colored paper, layered papercraft textures, playful japanese origami composition, detailed folds and creases, paper fibers visible, realistic fold tension, layered paper thickness, subtle paper imperfections', category: 'style', subCategory: '14. Origami e Papercraft' },
  { id: 'origami-branco-elegante', label: 'Origami Branco Elegante', prompt: 'white paper origami sculpture, monochromatic folded paper art, elegant geometric folds, luxury papercraft aesthetic, soft studio shadows, paper fibers visible, realistic fold tension, layered paper thickness, subtle paper imperfections', category: 'style', subCategory: '14. Origami e Papercraft' },
  { id: 'origami-low-poly', label: 'Origami Low Poly', prompt: 'origami low poly fusion style, polygonal folded paper construction, sharp geometric edges, stylized paper sculpture aesthetic, paper fibers visible, realistic fold tension, layered paper thickness, subtle paper imperfections', category: 'style', subCategory: '14. Origami e Papercraft' },
  { id: 'craft-art-japan', label: 'Craft Art Japan', prompt: 'style of textured papercraft sculpture with sharp geometric creases and origami-inspired folds, matte cardstock paper texture showing fine grain, soft studio lighting with delicate 3D shadows, shallow depth of field, minimalist clean background.', category: 'style', subCategory: '14. Origami e Papercraft', image: '/images/styles/craft-art-japan.png' },

  // 15. Tipografia & Texturas de Texto
  { 
    id: 'tipo-patch-bordado', 
    label: 'Patch Bordado (Bordado em Relevo)', 
    prompt: 'strictly apply a 3D embroidered patch texture directly onto the typography and text layout of the reference image. Preserve the exact wording, letters, contour shape, and composition. The text is transformed into a high-density embroidered textile patch with vibrant satin-stitch threads, tactile thread weave direction following the letter curves, raised 3D puffy foam underlay (puffy embroidery), surrounded by a clean Merrowed stitched border on fabric backing. Realistic thread sheen, macro textile photography, studio lighting with soft cast shadows.', 
    category: 'style', 
    subCategory: '15. Tipografia & Texturas de Texto', 
    image: '/images/styles/tipo-patch-bordado.png' 
  },
  { 
    id: 'tipo-plastico-pastel', 
    label: 'Plástico 3D Pastel (Inflável)', 
    prompt: 'strictly apply a smooth 3D molded pastel plastic texture directly onto the typography of the reference image. Preserve the exact letters, font silhouettes, and kerning. The letters are transformed into extruded rounded plastic shapes with soft inflated contours, vibrant pastel candy colors, satin-gloss surface finish with gentle highlights, tactile rubbery plastic feel, subtle beveled edges, realistic studio lighting, clean minimal background.', 
    category: 'style', 
    subCategory: '15. Tipografia & Texturas de Texto', 
    image: '/images/styles/tipo-plastico-pastel.png' 
  },
  { 
    id: 'tipo-couro-pespontado', 
    label: 'Couro Pespontado (Costurado)', 
    prompt: 'strictly convert the typography and text of the reference image into heavy stitched embossed leather. Keep the exact letter anatomy and composition intact. The letters are crafted from rich brown full-grain textured leather with realistic organic leather pores and natural grain. Accented with thick contrast perimeter saddle stitching (pesponto) with heavy wax thread running precisely along every contour edge. Deep embossed bevels, subtle wear patina, macro photography, directional warm studio lighting with realistic cast shadows.', 
    category: 'style', 
    subCategory: '15. Tipografia & Texturas de Texto', 
    image: '/images/styles/tipo-couro-pespontado.png' 
  },
  { 
    id: 'tipo-tinta-escorrendo', 
    label: 'Tinta Preta Escorrendo (Glossy Drip)', 
    prompt: 'strictly apply a wet dripping glossy black plastic paint effect directly onto the typography of the reference image. Maintain the core legible structure of the letters while adding authentic visceral street-art paint drips, oozing wet glossy black liquid droplets running down from the bottom of each letter. High-gloss specular reflections, viscous liquid volume, smooth rounded edges, sharp street typography aesthetic, intense contrast against background.', 
    category: 'style', 
    subCategory: '15. Tipografia & Texturas de Texto', 
    image: '/images/styles/tipo-tinta-escorrendo.png' 
  },
  { 
    id: 'tipo-pelucia-teddy', 
    label: 'Pelúcia Teddy Bear (Feltro)', 
    prompt: 'strictly transform the typography and text of the reference image into a soft plush teddy bear textile. Preserve the exact letter shapes and layout. The letters are made of fluffy beige and brown teddy bear sherpa fleece, soft fuzzy felt and fabric textures, handcrafted stitched seams, charming stuffed toy aesthetic with embroidered paw print accents, volumetric soft stuffing, warm cozy diffuse lighting, macro toy photography.', 
    category: 'style', 
    subCategory: '15. Tipografia & Texturas de Texto', 
    image: '/images/styles/tipo-pelucia-teddy.png' 
  },
  { 
    id: 'tipo-adesivo-cromado', 
    label: 'Adesivo Cromado (Chrome Foil)', 
    prompt: 'strictly apply an ultra-reflective liquid chrome sticker texture directly onto the typography of the reference image. Retain the exact letter curves and lettering flow. The typography is transformed into molten polished mirrored chrome with high-contrast liquid metallic reflections, fluid specular glares, surrounded by a distinct white die-cut sticker border and drop shadow, clean 3D chrome sticker aesthetic.', 
    category: 'style', 
    subCategory: '15. Tipografia & Texturas de Texto', 
    image: '/images/styles/tipo-adesivo-cromado.png' 
  },
  { 
    id: 'tipo-areia-conchas', 
    label: 'Areia e Conchas do Mar', 
    prompt: 'strictly convert the typography and text of the reference image into a coastal beach sand and seashell sculpture. Retain the precise letter shapes and layout. The letters are made of wet compacted beach sand mixed with colorful miniature natural seashells, delicate sea stars, and polished coastal pebbles embedded into the surface. Tactile granular sand texture, organic beach ocean aesthetic, bright sunny coastal lighting with gentle shadows.', 
    category: 'style', 
    subCategory: '15. Tipografia & Texturas de Texto', 
    image: '/images/styles/tipo-areia-conchas.png' 
  },
  { 
    id: 'tipo-balao-rosa', 
    label: 'Balão Rosa Inflável (Glossy Pink)', 
    prompt: 'strictly transform the typography of the reference image into glossy inflatable pink balloon lettering. Keep the exact text and letter contours. Render the letters as smooth, inflated tubular bubblegum pink balloons with high-gloss mirror reflections, plump rounded volumes, air tension wrinkles near joints, soft subsurface scattering, clean studio lighting with vibrant specular highlights.', 
    category: 'style', 
    subCategory: '15. Tipografia & Texturas de Texto', 
    image: '/images/styles/tipo-balao-rosa.png' 
  },
  { 
    id: 'tipo-la-tricotada', 
    label: 'Novelo de Lã Tricotado', 
    prompt: 'strictly convert the typography and text of the reference image into chunky knitted yarn and wool. Preserve the exact letterforms and structure. The letters are meticulously hand-wound and crocheted from soft blue wool yarn with visible twisted fiber strands, intricate interlocking knit stitches, soft tactile fuzzy yarn fuzz, volumetric depth, soft studio illumination, cozy handmade craftsmanship.', 
    category: 'style', 
    subCategory: '15. Tipografia & Texturas de Texto', 
    image: '/images/styles/tipo-la-tricotada.png' 
  },
  { 
    id: 'tipo-comic-bubble', 
    label: 'Bubble Graffiti Retrô (HQ)', 
    prompt: 'strictly apply a 90s retro comic bubble graffiti sticker style to the typography of the reference image. Preserve the exact words and lettering arrangement. The letters are transformed into bulbous puffy bubble text with bold black comic outlines, vibrant rainbow pastel color gradient fills, playful glossy liquid bubble highlights, and a thick white die-cut sticker border, authentic vintage comic book graffiti aesthetic.', 
    category: 'style', 
    subCategory: '15. Tipografia & Texturas de Texto', 
    image: '/images/styles/tipo-comic-bubble.png' 
  },
  { 
    id: 'tipo-favo-mel', 
    label: 'Favo de Mel & Abelha', 
    prompt: 'strictly convert the typography and text of the reference image into a natural golden honeycomb structure. Preserve the exact silhouette and reading of the letters. The letters are formed from authentic hexagonal beeswax cells filled with golden translucent honey, with luscious viscous honey drips oozing and dripping from the bottom tips. Featuring a realistic honeybee perched naturally on the upper edge, glossy specular refractions, macro nature photography lighting.', 
    category: 'style', 
    subCategory: '15. Tipografia & Texturas de Texto', 
    image: '/images/styles/tipo-favo-mel.png' 
  },
  { 
    id: 'tipo-gelatina-gummy', 
    label: 'Goma de Gelatina (Gummy Candy)', 
    prompt: 'strictly apply a translucent gummy candy jelly texture directly onto the typography of the reference image. Retain the letter structure and rounded contours. The letters are cast in translucent emerald green gummy candy with a soft chewy jelly body, subtle light refraction, dusted with fine sparkling white sugar crystals across the surface, delicious tactile candy appearance, backlight showing translucency.', 
    category: 'style', 
    subCategory: '15. Tipografia & Texturas de Texto', 
    image: '/images/styles/tipo-gelatina-gummy.png' 
  },
  { 
    id: 'tipo-oleo-arcoiris', 
    label: 'Pincelada a Óleo Arco-Íris', 
    prompt: 'strictly transform the typography and lettering of the reference image into thick impasto oil paint brushstrokes. Maintain the recognized contours and flow of the text. Rendered as heavy wet oil paint strokes squeezed directly from tubes, blending vibrant multi-colored rainbow pigments (red, orange, yellow, green, blue, purple) with dynamic bristle marks, paint ridges, and glossy wet paint drips, expressive painterly typography.', 
    category: 'style', 
    subCategory: '15. Tipografia & Texturas de Texto', 
    image: '/images/styles/tipo-oleo-arcoiris.png' 
  },
  { 
    id: 'tipo-balao-dourado', 
    label: 'Balão Metalizado Dourado', 
    prompt: 'strictly transform the typography and numbers of the reference image into realistic 3D metallic gold foil balloons. Preserve the exact lettering shape and proportions. Crafted as inflated shiny metallic Mylar foil balloons in polished rich 18k yellow gold, featuring soft pneumatic seams, realistic balloon creases along the corners, warm studio reflections, luxurious celebratory aesthetic.', 
    category: 'style', 
    subCategory: '15. Tipografia & Texturas de Texto', 
    image: '/images/styles/tipo-balao-dourado.png' 
  },
  { 
    id: 'tipo-calda-morango', 
    label: 'Calda de Morango Translúcida', 
    prompt: 'strictly apply a melting translucent strawberry syrup and jelly drip texture onto the typography of the reference image. Retain the recognizable letter anatomy. The letters are shaped from glowing translucent ruby-pink fruit syrup with heavy viscous melting drips running downwards, internal micro air bubbles, glossy liquid surface caustics, vibrant appetizing confectionary lighting.', 
    category: 'style', 
    subCategory: '15. Tipografia & Texturas de Texto', 
    image: '/images/styles/tipo-calda-morango.png' 
  },
  { 
    id: 'tipo-vidro-fosco', 
    label: 'Vidro Fosco Degradê (Silicone)', 
    prompt: 'strictly convert the typography of the reference image into frosted matte gradient glass and translucent silicone. Keep the exact letter proportions and typography intact. Rendered with a silky smooth sandblasted matte texture, elegant two-tone cyan and mint gradient transition, soft internal light diffusion, subsurface scattering, elegant minimalist Scandinavian graphic design aesthetic.', 
    category: 'style', 
    subCategory: '15. Tipografia & Texturas de Texto', 
    image: '/images/styles/tipo-vidro-fosco.png' 
  },
  { 
    id: 'tipo-nuvens-ceu', 
    label: 'Nuvens no Céu Azul', 
    prompt: 'strictly transform the typography and text of the reference image into realistic fluffy white cumulus clouds in a bright blue sky. Preserve the exact text layout and legibility. The letters are naturally shaped by dense billowing cloud wisps, soft cottony vapor edges, realistic atmospheric sunlight illuminating the top edges with delicate cast shadows beneath, serene blue sky background.', 
    category: 'style', 
    subCategory: '15. Tipografia & Texturas de Texto', 
    image: '/images/styles/tipo-nuvens-ceu.png' 
  },
  { 
    id: 'tipo-splash-agua', 
    label: 'Splash de Água Líquida', 
    prompt: 'strictly sculpt the typography and lettering of the reference image out of dynamic splashing crystal-clear water. Preserve the legible silhouette of the text. The letters are formed by swirling fluid liquid water, turbulent splash waves, crisp water droplets, and energetic fluid crests frozen in high-speed photography, pure refraction and caustics with crisp azure blue highlights.', 
    category: 'style', 
    subCategory: '15. Tipografia & Texturas de Texto', 
    image: '/images/styles/tipo-splash-agua.png' 
  },
  { 
    id: 'tipo-espuma-puff', 
    label: 'Espuma 3D Inflada (Puff)', 
    prompt: 'strictly convert the typography and text of the reference image into a soft 3D puffy foam and inflated matte rubber. Keep the exact bold lettering shapes. The letters feature bulbous inflated rounded volumes with a smooth matte powdery finish, subtle bevels, soft clay-like cushion feel, gentle diffuse shadows, modern 3D typographic render.', 
    category: 'style', 
    subCategory: '15. Tipografia & Texturas de Texto', 
    image: '/images/styles/tipo-espuma-puff.png' 
  },
  { 
    id: 'tipo-penas-brancas', 
    label: 'Penas Brancas Fofas', 
    prompt: 'strictly transform the typography and numbers of the reference image into a sculpture made entirely of soft white down feathers. Preserve the exact silhouette and curves. Covered in thousands of delicate, lightweight goose down feathers and fine plumage, with soft wispy barbules flaring gently at the edges, gentle clean lighting, ethereal tactile softness.', 
    category: 'style', 
    subCategory: '15. Tipografia & Texturas de Texto', 
    image: '/images/styles/tipo-penas-brancas.png' 
  },
  { 
    id: 'tipo-trico-colorido', 
    label: 'Tricô Trançado Colorido', 
    prompt: 'strictly convert the typography of the reference image into chunky braided crochet knitwear. Preserve the exact letterform anatomy. The letter is constructed from thick woolen cable-knit braids arranged in distinct vibrant color blocks (red, yellow, green, blue), with heavy textured yarn stitches, visible knitted ribs, warm tactile fiber realism, studio macro lighting.', 
    category: 'style', 
    subCategory: '15. Tipografia & Texturas de Texto', 
    image: '/images/styles/tipo-trico-colorido.png' 
  },
  { 
    id: 'tipo-cristal-gelo', 
    label: 'Cristais de Gelo / Diamante', 
    prompt: 'strictly transform the typography and script of the reference image into sparkling crushed ice and carved crystal diamonds. Preserve the exact fluid cursive or lettering contours. Rendered in ultra-clear fractured crystal glass and ice with razor-sharp refractive facets, prismatic internal light dispersion, glowing bright white reflections against an atmospheric dark background, luxury crystalline typography.', 
    category: 'style', 
    subCategory: '15. Tipografia & Texturas de Texto', 
    image: '/images/styles/tipo-cristal-gelo.png' 
  },
  { 
    id: 'tipo-arame-farpado', 
    label: 'Arame Farpado Trançado', 
    prompt: 'strictly sculpt the typography of the reference image entirely from tightly wound industrial barbed wire. Preserve the recognizable letter structure. Constructed from twisted high-tensile galvanized steel wire strands with sharp protruding metallic barbs and razor spikes radiating outward, realistic metallic sheen, subtle industrial rust patina, dramatic harsh lighting with sharp shadows.', 
    category: 'style', 
    subCategory: '15. Tipografia & Texturas de Texto', 
    image: '/images/styles/tipo-arame-farpado.png' 
  },
  { 
    id: 'tipo-blocos-pixel', 
    label: 'Blocos Pixel / Lego', 
    prompt: 'strictly convert the typography and text of the reference image into modular plastic pixel bricks and Lego-style building blocks. Preserve the exact text reading and alignment. The letters are constructed from interlocking square plastic voxel cubes in crisp white, black, blue, and yellow with clean geometric studs, smooth plastic reflections, and authentic toy brick seam lines.', 
    category: 'style', 
    subCategory: '15. Tipografia & Texturas de Texto', 
    image: '/images/styles/tipo-blocos-pixel.png' 
  },
  { 
    id: 'tipo-veludo-rosa', 
    label: 'Veludo Acolchoado Rosa', 
    prompt: 'strictly transform the typography of the reference image into a plump stuffed pink velvet plush cushion. Preserve the exact letter silhouette. Rendered in thick, luxurious rose-pink velvet fabric with soft nap, subtle directional sheen, plush stuffed rounded volume, neat perimeter piping and seam stitching, tactile softness under cozy studio lighting.', 
    category: 'style', 
    subCategory: '15. Tipografia & Texturas de Texto', 
    image: '/images/styles/tipo-veludo-rosa.png' 
  },

  // 16. Padrões
  {
    id: 'op-art-linhas-verticais',
    label: 'Op-Art (Linhas Verticais)',
    prompt: 'High-contrast black and white Op-Art, composed entirely of continuous vertical parallel lines. Varying thickness of the black stripes over a white background creates 3D shapes and shading of an abstract silhouette. No grays, only pure black and pure white. Clean graphic style, sharp edges with variable line-weight, minimalist and kinetic art aesthetic.',
    category: 'style',
    subCategory: '16. Padrões',
    image: '/images/styles/op-art-linhas-verticais.png'
  },
  {
    id: 'gravura-linocut-hachuras',
    label: 'Gravura / Linocut (Hachuras Paralelas)',
    prompt: 'High-contrast woodcut and linocut engraving art style, strictly monochrome black and white. Graphic art style composed entirely of fine parallel hatching lines, dense cross-hatching, and contour lines defining shapes, shadows, and volume. No grayscales, only stark contrast between rich black ink and clean white paper. Retro vintage book illustration aesthetic, clean vertical line art, detailed line-shading.',
    category: 'style',
    subCategory: '16. Padrões',
    image: '/images/styles/gravura-linocut-hachuras.png'
  },
  {
    id: 'scratchboard-nanquim-hachuras',
    label: 'Scratchboard / Nanquim (Hachuras Densas)',
    prompt: 'Pen and ink illustration style with dense cross-hatching, featuring intense, raw black ink lines. Woodcut and scratchboard aesthetic with dramatic high contrast. Rough, expressive hand-drawn linework of varying weights creating deep shadows and rich textures. Off-white textured cream paper background, monochromatic high-contrast black and white.',
    category: 'style',
    subCategory: '16. Padrões',
    image: '/images/styles/scratchboard-nanquim-hachuras.png'
  },
  {
    id: 'noir-ink-wash-hachuras',
    label: 'Noir Ink Wash (Nanquim & Hachuras)',
    prompt: 'Heavy pen and ink wash illustration of a rainy city street at night. Graphic novel noir style, expressive manga sketch aesthetic. Dense cross-hatching, solid blocks of deep black ink, high-contrast chiaroscuro. Raw, quick brushstrokes using dark indigo and black ink on textured off-white paper. Gritty ink textures, wet splatters, dynamic sketchy outlines.',
    category: 'style',
    subCategory: '16. Padrões',
    image: '/images/styles/noir-ink-wash-hachuras.png'
  },
];

export const PAPERS: Option[] = [
  // 1. Papéis para Aquarela
  { 
    id: 'papel-aquarela-cold-press', 
    label: 'Aquarela Prensado a Frio (Cold Press / Grain Fin)', 
    prompt: 'painted on cold pressed watercolor paper, 300gsm, delicate fine grain texture, visible organic paper tooth, natural water absorption, authentic pigment settling', 
    description: 'Mais versátil. Textura levemente granulada, boa absorção e controle da água. Ideal para paisagens, flores e ilustrações em geral.',
    category: 'paper', 
    subCategory: '1. Papéis para Aquarela' 
  },
  { 
    id: 'papel-aquarela-hot-press', 
    label: 'Aquarela Prensado a Quente (Hot Press / Grain Satin)', 
    prompt: 'painted on hot press watercolor paper, smooth satin finish, crisp clean edges, fine detail watercolor rendering, no heavy surface grain, razor-sharp linework', 
    description: 'Superfície lisa e uniforme. Facilita linhas finas e detalhes botânicos, lettering e artes para digitalização.',
    category: 'paper', 
    subCategory: '1. Papéis para Aquarela' 
  },
  { 
    id: 'papel-aquarela-rough', 
    label: 'Aquarela Áspero (Rough / Grain Torchon)', 
    prompt: 'painted on rough grain torchon watercolor paper, heavy textured surface, deep paper tooth, dramatic pigment granulation, rustic expressive watercolor texture', 
    description: 'Textura bastante marcada. Cria efeitos expressivos de granulação de pigmentos. Ideal para paisagens, montanhas, pedras e árvores.',
    category: 'paper', 
    subCategory: '1. Papéis para Aquarela' 
  },
  { 
    id: 'papel-aquarela-100-algodao', 
    label: 'Papel 100% Algodão (Pure Cotton Rag)', 
    prompt: 'on 100% cotton archival watercolor rag paper, museum quality heavy cotton fibers, soft deckled edge, deep pigment absorption, rich layered watercolor washes', 
    description: 'Fibra nobre de puro algodão. Máxima resistência, durabilidade e absorção para trabalhos profissionais e exposições.',
    category: 'paper', 
    subCategory: '1. Papéis para Aquarela' 
  },
  { 
    id: 'papel-aquarela-celulose', 
    label: 'Papel de Celulose (Wood Pulp)', 
    prompt: 'on standard wood pulp cellulose watercolor paper, smooth surface drying, bright white background, lightweight watercolor study paper', 
    description: 'Mais acessível e uniforme. Secagem de tinta em superfície, perfeito para estudos, esboços diários e ilustrações rápidas.',
    category: 'paper', 
    subCategory: '1. Papéis para Aquarela' 
  },

  // 2. Guache e Pintura Acrílica
  { 
    id: 'papel-guache-veludo', 
    label: 'Papel para Guache (Opaque Velvet Finish)', 
    prompt: 'painted on heavy gouache paper, 250gsm, smooth matte velvety surface, opaque paint adhesion, flat uniform color blocks, zero paper buckling', 
    description: 'Gramatura média/alta com superfície lisa a levemente texturizada. Acabamento mate opaco que não empena.',
    category: 'paper', 
    subCategory: '2. Guache e Pintura Acrílica' 
  },
  { 
    id: 'papel-acrilica-preparado', 
    label: 'Papel para Acrílica (Acrylic Heavyweight)', 
    prompt: 'painted on heavy 350gsm acrylic painting paper, gesso primed surface, thick impasto strokes, textured paint film, non-absorbent ground', 
    description: 'Papel espesso e resistente, preparado para receber tinta acrílica e suportar pinceladas densas sem deformar.',
    category: 'paper', 
    subCategory: '2. Guache e Pintura Acrílica' 
  },
  { 
    id: 'papel-mixed-media', 
    label: 'Técnicas Mistas (Mixed Media Paper)', 
    prompt: 'on durable heavyweight mixed media art paper, vellum texture, versatile tooth, multi-layer ink gouache and colored pencil blend', 
    description: 'Desenvolvido para combinar múltiplos materiais: aquarela, guache, nanquim, lápis e canetas em camadas mistas.',
    category: 'paper', 
    subCategory: '2. Guache e Pintura Acrílica' 
  },

  // 3. Técnicas de Desenho e Ilustração
  { 
    id: 'papel-bristol-smooth', 
    label: 'Papel Bristol Liso (Bristol Smooth)', 
    prompt: 'drawn on bright white smooth Bristol board, slick flat non-porous paper surface, razor sharp india ink lineart, pristine high-contrast inking, comic board finish', 
    description: 'Superfície lisa, firme e branca brilhante. Perfeito para nanquim, quadrinhos, arte-final e desenho técnico de precisão.',
    category: 'paper', 
    subCategory: '3. Técnicas de Desenho e Ilustração' 
  },
  { 
    id: 'papel-marcadores-bleedproof', 
    label: 'Papel para Marcadores (Bleedproof Marker)', 
    prompt: 'illustrated on bleedproof marker layout paper, coated smooth surface, smooth alcohol ink blending, vibrant Copic marker rendering, crisp edges without feathering', 
    description: 'Papel especial liso e impermeabilizado contra vazamento de álcool. Essencial para concept art, design de personagens e marcadores.',
    category: 'paper', 
    subCategory: '3. Técnicas de Desenho e Ilustração' 
  },
  { 
    id: 'papel-pastel-seco-sanded', 
    label: 'Papel Abrasivo para Pastel Seco (Sanded Paper)', 
    prompt: 'on sanded pastel paper, gritty abrasive tooth surface, micro-sand texture gripping dry pigment dust, velvety soft pastel blends, deep smudged charcoal', 
    description: 'Superfície arenosa abrasiva que retém os pigmentos do pastel seco e giz artístico, facilitando esfumados e degradês aveludados.',
    category: 'paper', 
    subCategory: '3. Técnicas de Desenho e Ilustração' 
  },
  { 
    id: 'papel-oleo-preparado', 
    label: 'Papel para Pintura a Óleo (Oil Paper)', 
    prompt: 'painted on specially primed oil painting paper, oil barrier coating, rich buttery oil brushwork, textured linen grain, authentic oil sheen', 
    description: 'Revestido com barreira oleofóbica para receber tinta a óleo portátil sem que o óleo penetre e quebre as fibras.',
    category: 'paper', 
    subCategory: '3. Técnicas de Desenho e Ilustração' 
  },
  { 
    id: 'papel-textura-tela-canvas', 
    label: 'Papel Textura de Tela (Canvas Paper)', 
    prompt: 'on canvas textured paper, embossed woven linen fabric grain, canvas weave surface relief, tactile fine art texture', 
    description: 'Acabamento que imita perfeitamente a trama de uma tela de tecido/linho de pintura em formato de bloco de papel.',
    category: 'paper', 
    subCategory: '3. Técnicas de Desenho e Ilustração' 
  },
  { 
    id: 'papel-preto-tonalizado', 
    label: 'Papel Preto / Tonalizado (Black Toned Cardstock)', 
    prompt: 'illustrated on deep black heavy art cardstock, dark matte paper background, striking high-contrast highlights, opaque light pigments popping on dark ground', 
    description: 'Fundo escuro profundo que interfere diretamente no contraste, realçando luzes vibrantes, guache claro e giz artístico.',
    category: 'paper', 
    subCategory: '3. Técnicas de Desenho e Ilustração' 
  },
  { 
    id: 'papel-kraft-tonalizado', 
    label: 'Papel Kraft / Pardo Tonalizado (Toned Tan Paper)', 
    prompt: 'on toned tan kraft paper, warm mid-tone paper background, white charcoal highlights, sepia ink hatching, vintage traditional sketchbook aesthetic', 
    description: 'Tom médio natural e quente. Permite trabalhar simultaneamente luzes com branco e sombras profundas com nanquim.',
    category: 'paper', 
    subCategory: '3. Técnicas de Desenho e Ilustração' 
  },

  // 4. Gramaturas e Espessuras de Papel
  { 
    id: 'gramatura-leve-90-120', 
    label: 'Gramatura Leve (90–120 g/m²) - Esboço & Croqui', 
    prompt: 'on lightweight 100gsm sketching paper, delicate sketchbook page, quick gestural drawing study, dry media texture', 
    description: 'Papel leve para desenho seco, croquis rápidos e estudos preliminares.',
    category: 'paper', 
    subCategory: '4. Gramaturas e Espessuras de Papel' 
  },
  { 
    id: 'gramatura-media-150-200', 
    label: 'Gramatura Média (150–200 g/m²) - Mista Leve', 
    prompt: 'on medium-weight 180gsm art paper, balanced surface, light washes and dry pencil drawing', 
    description: 'Papel de peso médio para técnicas secas combinadas e guache leve com pouca água.',
    category: 'paper', 
    subCategory: '4. Gramaturas e Espessuras de Papel' 
  },
  { 
    id: 'gramatura-padrao-300', 
    label: 'Gramatura Padrão (300 g/m²) - Padrão Aquarela', 
    prompt: 'on heavyweight 300gsm archival paper, professional artist paper weight, sturdy warp-resistant foundation, balanced wet absorption', 
    description: 'O peso padrão de referência para aquarela e guache profissional. Resistente ao empenamento.',
    category: 'paper', 
    subCategory: '4. Gramaturas e Espessuras de Papel' 
  },
  { 
    id: 'gramatura-pesada-400', 
    label: 'Gramatura Pesada (400+ g/m²) - Lavagens Intensas', 
    prompt: 'on ultra-heavy 400gsm rigid paper board, thick robust support, heavy fluid washes, deep puddle pigment dispersion, no warping', 
    description: 'Suporte espesso e rígido desenvolvido para suportar grandes volumes de água, técnicas de wet-on-wet e empastamento.',
    category: 'paper', 
    subCategory: '4. Gramaturas e Espessuras de Papel' 
  }
];

export const DETAILS: Option[] = [
  // 1. Efeitos Ópticos
  { id: 'shallow-dof', label: 'Desfoque de Fundo (Shallow DoF)', prompt: 'shallow depth of field, blurred background, beautiful cinematic bokeh', category: 'detail', subCategory: '1. Efeitos Ópticos' },
  { id: 'deep-dof', label: 'Foco Profundo (Deep DoF)', prompt: 'deep depth of field, sharp focus foreground to background', category: 'detail', subCategory: '1. Efeitos Ópticos' },
  { id: 'anamorphic-flare', label: 'Anamorphic Lens Flare (Azul)', prompt: 'horizontal blue lens flares, anamorphic light streak', category: 'detail', subCategory: '1. Efeitos Ópticos' },
  { id: 'cinematic-flare', label: 'Cinematic Lens Flare (Natural)', prompt: 'cinematic light leaks, natural sun flare, organic lens flare', category: 'detail', subCategory: '1. Efeitos Ópticos' },
  { id: 'circular-bokeh', label: 'Bokeh Circular (Padrão)', prompt: 'circular bokeh lights, round out-of-focus highlights', category: 'detail', subCategory: '1. Efeitos Ópticos' },
  { id: 'oval-bokeh', label: 'Bokeh Oval (Anamórfico)', prompt: 'oval anamorphic bokeh, elliptical bokeh shapes', category: 'detail', subCategory: '1. Efeitos Ópticos' },
  { id: 'chromatic-aberration', label: 'Aberração Cromática', prompt: 'subtle chromatic aberration, red-cyan color fringing, lo-fi lens effect', category: 'detail', subCategory: '1. Efeitos Ópticos' },
  { id: 'soft-focus', label: 'Foco Suave (Soft Focus)', prompt: 'soft focus effect, dreamy hazy glow, diffused skin tones', category: 'detail', subCategory: '1. Efeitos Ópticos' },
  { id: 'bloom', label: 'Bloom Effect (Brilho Intenso)', prompt: 'blooming highlights, glowing light sources, ethereal glow', category: 'detail', subCategory: '1. Efeitos Ópticos' },
  { id: 'halation', label: 'Halation (Analógico)', prompt: 'film halation, red glow around high-contrast edges, cinematic analog look', category: 'detail', subCategory: '1. Efeitos Ópticos' },
  { id: 'motion-blur', label: 'Motion Blur (Movimento)', prompt: 'motion blur, dynamic action streaking, shutter speed blur', category: 'detail', subCategory: '1. Efeitos Ópticos' },
  { id: 'glow-effect', label: 'Brilho Suave (Glow)', prompt: 'dreamy soft glow, glowing halation, luminous overlay', category: 'detail', subCategory: '1. Efeitos Ópticos' },
  { id: 'light-leak', label: 'Vazamento de Luz (Light Leak)', prompt: 'analogue light leak, vintage film burn, warm color leak', category: 'detail', subCategory: '1. Efeitos Ópticos' },
  { id: 'caustics', label: 'Cáusticas (Caustics)', prompt: 'underwater light caustics, water surface reflections, light refraction', category: 'detail', subCategory: '1. Efeitos Ópticos' },
  { id: 'dust-rays', label: 'Poeira na Luz (Dust Rays)', prompt: 'volumetric dust particles in light shafts, floating dust in sun rays', category: 'detail', subCategory: '1. Efeitos Ópticos' },

  // 2. Nível de Detalhe
  { id: 'rough', label: 'Rough (Bruto)', prompt: 'rough unpolished look', category: 'detail', subCategory: '2. Nível de Detalhe' },
  { id: 'detailed', label: 'Altamente Detalhado', prompt: 'highly detailed, intricate textures', category: 'detail', subCategory: '2. Nível de Detalhe' },
  { id: 'anatomy', label: 'Anatomia Perfeita', prompt: 'perfect anatomy, clear fingers, anatomically correct hands, well-defined limbs', category: 'detail', subCategory: '2. Nível de Detalhe' },
  { id: 'minimalist', label: 'Minimalista', prompt: 'minimalist composition, clean simple details', category: 'detail', subCategory: '2. Nível de Detalhe' },

  // 3. Densidade do Ambiente
  { id: 'lived-in', label: 'Ambiente Habitado (Lived-in)', prompt: 'lived-in cluttered environment, realistic details of occupancy, personal items scattered', category: 'detail', subCategory: '3. Densidade do Ambiente' },
  { id: 'cluttered', label: 'Ambiente Acumulado (Cluttered)', prompt: 'cluttered environment, packed with objects, dense composition, visual noise', category: 'detail', subCategory: '3. Densidade do Ambiente' },
  { id: 'minimalist-env', label: 'Densidade Mínima (Minimalist)', prompt: 'minimalist layout, clean empty space, negative space focus', category: 'detail', subCategory: '3. Densidade do Ambiente' },
  { id: 'ultra-detailed', label: 'Detalhamento Máximo', prompt: 'ultra detailed, intricate background elements, microscopic textures', category: 'detail', subCategory: '3. Densidade do Ambiente' },
];

export const PRESETS = [
  { 
    name: 'Cena de Terror', 
    selections: { 
      framing: 'ots', 
      angle: 'low', 
      perspective: 'dynamic',
      aspect: '2:3',
      lens: '24mm', 
      lighting: 'low-key', 
      environment: 'fog', 
      style: ['realista', 'alto-contraste'], 
      detail: 'detailed' 
    } 
  },
  { 
    name: 'Cena Romântica', 
    selections: { 
      framing: 'close-up', 
      angle: 'eye-level', 
      perspective: 'normal',
      aspect: '16:9',
      lens: '85mm', 
      lighting: 'soft', 
      environment: 'sunset', 
      style: ['oleo'], 
      detail: 'detailed' 
    } 
  },
  { 
    name: 'Cena Noir', 
    selections: { 
      framing: 'medium', 
      angle: 'dutch', 
      perspective: 'dynamic',
      aspect: '2:3',
      lens: '35mm', 
      lighting: 'hard', 
      environment: 'urban', 
      style: ['tons-cinza', 'realista'], 
      detail: 'detailed' 
    } 
  },
  { 
    name: 'Cena Épica', 
    selections: { 
      framing: 'wide', 
      angle: 'low', 
      perspective: 'foreshortening',
      aspect: '21:9',
      lens: '24mm', 
      lighting: 'rim', 
      environment: 'medieval', 
      style: ['realista'], 
      detail: 'detailed' 
    } 
  },
];

export const AUTO_COMBINATIONS: Record<string, Partial<Record<string, any>>> = {
  'anime': {
    'style': { '5. Estilo Artístico': 'anime', '6. Digital': 'cel-shading' },
    'lens': '35mm',
    'lighting': 'vibrant'
  },
  'manga': {
    'style': { 
      '5. Estilo Artístico': 'manga',
      '4. Técnicas de Sombreamento (HQ)': 'screentone',
      '8. Cor e Finalização': 'tons-cinza'
    },
    'lens': '35mm',
    'lighting': 'high-contrast'
  },
  'realista': {
    'style': { '5. Estilo Artístico': 'realista' },
    'lighting': 'soft',
    'lens': '50mm',
    'detail': 'hyper-realistic'
  },
  'cartoon': {
    'style': { '5. Estilo Artístico': 'cartoon' },
    'lighting': 'vibrant',
    'perspective': 'dynamic'
  },
  'comic-fun': {
    'style': { '5. Estilo Artístico': 'comic-fun' },
    'lighting': 'high-key',
    'perspective': 'dynamic'
  },
  'cartoon-expressions': {
    'style': { '7. Produção / Processo': 'cartoon-expressions' },
    'lighting': 'high-key',
    'perspective': 'normal'
  },
  'cartoon-acting': {
    'style': { '7. Produção / Processo': 'cartoon-acting' },
    'lighting': 'high-key',
    'perspective': 'dynamic',
    'framing': 'full'
  },
  'ukiyo-e': {
    'style': { '5. Estilo Artístico': 'ukiyo-e' },
    'lighting': 'flat',
    'environment': 'nature'
  },
  'aquarela': {
    'style': { '1. Pintura Tradicional': 'aquarela' },
    'lighting': 'soft',
    'environment': 'nature'
  },
  'oleo': {
    'style': { '1. Pintura Tradicional': 'oleo' },
    'lighting': 'dramatic',
    'detail': 'textured'
  },
  'grafite': {
    'style': { '2. Desenho Tradicional': 'grafite', '8. Cor e Finalização': 'tons-cinza' },
    'lighting': 'soft',
    'detail': 'detailed'
  },
  'nanquim': {
    'style': { '3. Tinta e Line Art': 'nanquim', '8. Cor e Finalização': 'tons-cinza' },
    'lighting': 'high-contrast',
    'detail': 'clean-lines'
  },
  'carvao': {
    'style': { '2. Desenho Tradicional': 'carvao', '8. Cor e Finalização': 'tons-cinza' },
    'lighting': 'dramatic'
  },
  'tons-cinza': {
    'lighting': 'dramatic',
    'style': { '8. Cor e Finalização': 'tons-cinza' }
  },
  'cyberpunk': {
    'lighting': 'neon',
    'style': { '6. Digital': 'digital-painting' },
    'environment': 'urban'
  },
  'noir': {
    'style': { '8. Cor e Finalização': 'tons-cinza', '4. Técnicas de Sombreamento (HQ)': 'hachura' },
    'lighting': 'dramatic',
    'environment': 'urban'
  },
  'anamorfico': {
    'style': { '9. Fotografia Cinematográfica': 'anamorfico' },
    'aspect': '21:9',
    'lens': '35mm'
  },
  'tilt-shift': {
    'style': { '9. Fotografia Cinematográfica': 'tilt-shift' },
    'framing': 'wide'
  },
  'technicolor': {
    'style': { '9. Fotografia Cinematográfica': 'technicolor' },
    'lighting': 'high-key'
  }
};

export const COLOR_PALETTES: ColorPaletteOption[] = [
  {
    id: 'terror-psicologico',
    name: 'Terror Psicológico',
    colors: ['#4a5340', '#3c4f5e', '#2b2d2f', '#7d1c1c', '#111213'],
    description: 'Insanidade, desconforto, paranoia e claustrofobia. Tons de verde doente, azul dessaturado, cinza úmido e vermelho escuro.',
    category: 'Terror & Suspense'
  },
  {
    id: 'slasher',
    name: 'Slasher (Terror Sangrento)',
    colors: ['#08090a', '#9e0a0a', '#111e38', '#eef1f6', '#3a3f47'],
    description: 'Violência, perseguição e medo imediato. Preto profundo, vermelho sangue, azul noturno e branco frio.',
    category: 'Terror & Suspense'
  },
  {
    id: 'cyberpunk',
    name: 'Cyberpunk Neon',
    colors: ['#ff007f', '#00f5d4', '#7b2cbf', '#007aff', '#0c0c0e'],
    description: 'Tecnologia, decadência urbana e futurismo. Tons de magenta neon, ciano, roxo elétrico e preto molhado.',
    category: 'Sci-Fi & Futurista'
  },
  {
    id: 'space-opera',
    name: 'Space Opera (Ficção Científica)',
    colors: ['#0f172a', '#d4af37', '#f8fafc', '#020617', '#4c1d95'],
    description: 'Grandiosidade, aventura e exploração espacial. Azul profundo, dourado, branco estelar e roxo nebulosa.',
    category: 'Sci-Fi & Futurista'
  },
  {
    id: 'dark-fantasy',
    name: 'Dark Fantasy (Fantasia Sombria)',
    colors: ['#3f4a3c', '#5c4033', '#1a1a1a', '#b89047', '#8b3a3a'],
    description: 'Magia proibida e decadência medieval. Verde musgo, marrom antigo, preto carvão e ouro envelhecido.',
    category: 'Fantasia & Clássicos'
  },
  {
    id: 'high-fantasy',
    name: 'High Fantasy (Fantasia Clássica)',
    colors: ['#4169e1', '#ffffff', '#ffd700', '#228b22', '#87ceeb'],
    description: 'Heroísmo, esperança e magia clássica. Azul royal, branco luminoso, dourado e verde natureza.',
    category: 'Fantasia & Clássicos'
  },
  {
    id: 'neo-noir',
    name: 'Neo-Noir',
    colors: ['#0f0f10', '#1a365d', '#2d124d', '#ff003c', '#d53f8c'],
    description: 'Mistério, corrupção e solidão urbana. Preto, azul petróleo, roxo escuro e neon vermelho.',
    category: 'Cinema & Drama'
  },
  {
    id: 'noir-classico',
    name: 'Noir Clássico',
    colors: ['#000000', '#ffffff', '#8e8e93', '#3a3a3c', '#1c1c1e'],
    description: 'Investigação, fatalismo e tensão clássica. Escala pura de preto, cinza fumaça, cinza escuro e branco.',
    category: 'Cinema & Drama'
  },
  {
    id: 'romance-nostalgico',
    name: 'Romance Nostálgico',
    colors: ['#c88b90', '#e8d8c8', '#e5c158', '#f08080', '#4e3629'],
    description: 'Carinho, memória e calor emocional. Rosa antigo, bege, dourado suave e laranja sunset.',
    category: 'Animação & Natureza'
  },
  {
    id: 'militar-tatico',
    name: 'Militar Tático',
    colors: ['#556b2f', '#708090', '#1a1a1a', '#ff4500', '#d2b48c'],
    description: 'Combate, estratégia, camuflagem e tensão. Verde oliva, cinza metálico, preto e laranja explosão.',
    category: 'Cinema & Drama'
  },
  {
    id: 'cartoon-moderno',
    name: 'Cartoon Moderno',
    colors: ['#ff3b30', '#34c759', '#007aff', '#ffcc00', '#af52de'],
    description: 'Diversão, energia e dinamismo. Cores primárias altamente vibrantes com contraste forte.',
    category: 'Animação & Natureza'
  },
  {
    id: 'drama-melancolia',
    name: 'Drama & Melancolia',
    colors: ['#4f5d75', '#a4b0be', '#747d8c', '#2f3542', '#eccc68'],
    description: 'Sentimentos profundos, solidão e reflexão. Tons azuis frios desbotados, cinza pérola e bege pálido.',
    category: 'Cinema & Drama'
  },
  {
    id: 'medo-tensao',
    name: 'Medo & Tensão',
    colors: ['#57606f', '#2f3542', '#1e272e', '#485460', '#d2d2d2'],
    description: 'Clima de suspense e apreensão. Amarelos esverdeados doentes, verde pântano e preto asfalto.',
    category: 'Terror & Suspense'
  },
  {
    id: 'aventura-exploracao',
    name: 'Aventura & Exploração',
    colors: ['#20bf6b', '#0984e3', '#fa8231', '#f7b731', '#ffffff'],
    description: 'Jornadas épicas e otimismo. Verde floresta brilhante, azul oceano, laranja ensolarado e ocre areia.',
    category: 'Animação & Natureza'
  },
  {
    id: 'coragem-heroismo',
    name: 'Coragem & Heroísmo',
    colors: ['#eb3b5a', '#f7b731', '#3867d6', '#ffffff', '#a55eea'],
    description: 'Atos valentes e de grande impacto. Vermelho escarlate heroico, ouro cintilante e azul marinho profundo.',
    category: 'Cinema & Drama'
  },
  {
    id: 'verao-tropical',
    name: 'Verão Tropical',
    colors: ['#fed330', '#2bcbba', '#fd9644', '#26de81', '#fc5c65'],
    description: 'Calor, festividade e vivacidade. Amarelo sol, azul turquesa, coral quente e verde limão.',
    category: 'Animação & Natureza'
  },
  {
    id: 'inverno-congelante',
    name: 'Inverno Congelante',
    colors: ['#45aaf2', '#a55eea', '#ffffff', '#d1d8e0', '#778ca3'],
    description: 'Friagem, solidão e paz. Azul gelo profundo, ciano claro, branco neve e cinza ártico.',
    category: 'Animação & Natureza'
  },
  {
    id: 'primavera-florada',
    name: 'Primavera Florada',
    colors: ['#fd79a8', '#55efc4', '#a29bfe', '#ffeaa7', '#fab1a0'],
    description: 'Renascimento, leveza e romance. Rosa flor de cerejeira, verde broto, lavanda e pêssego.',
    category: 'Animação & Natureza'
  },
  {
    id: 'psicodelico-synth',
    name: 'Psicodélico Synth',
    colors: ['#6c5ce7', '#00cec9', '#e84393', '#fdcb6e', '#ffeaa7'],
    description: 'Viagem alucinógena, sonhos e psicodelia. Roxo ultravioleta, verde ácido, rosa neon e amarelo elétrico.',
    category: 'Sci-Fi & Futurista'
  },
  {
    id: 'neon-decay',
    name: 'Neon Decay (Profissional)',
    colors: ['#00f5d4', '#7b2cbf', '#ff007f', '#240046', '#adff2f'],
    description: 'Futurismo decadente e tóxico. Ciano esverdeado neon, magenta queimado, roxo tóxico e verde ácido.',
    category: 'Sci-Fi & Futurista'
  },
  {
    id: 'sacred-dawn',
    name: 'Sacred Dawn (Profissional)',
    colors: ['#ffe5ec', '#ffb3c6', '#ff85a1', '#f72585', '#7209b7'],
    description: 'Alvorecer sagrado, místico e espiritual. Dourado celestial, rosa amanhecer, azul etéreo e violeta.',
    category: 'Fantasia & Clássicos'
  },
  {
    id: 'toxic-hospital',
    name: 'Toxic Hospital (Profissional)',
    colors: ['#a8dadc', '#457b9d', '#1d3557', '#e63946', '#f1faee'],
    description: 'Atmosfera hospitalar doente e fria. Verde hospitalar asséptico, azul cirúrgico e vermelho sangue coagulado.',
    category: 'Terror & Suspense'
  },
  {
    id: 'crimson-hunt',
    name: 'Crimson Hunt (Profissional)',
    colors: ['#641e16', '#a93226', '#1a5276', '#f4f6f7', '#17202a'],
    description: 'Caçada implacável e vampirismo. Vermelhos intensos, tons de pele pálida e pretos profundos.',
    category: 'Terror & Suspense'
  },
  {
    id: 'industrial-rain',
    name: 'Industrial Rain (Profissional)',
    colors: ['#4b5563', '#b45309', '#1e3a8a', '#eab308', '#111827'],
    description: 'Metal pesado, poeira e chuva ácida. Cinzas de concreto, marrom ferrugem, azul tempestade e amarelo alerta.',
    category: 'Sci-Fi & Futurista'
  },
  {
    id: 'rusted-empire',
    name: 'Rusted Empire (Profissional)',
    colors: ['#854d0e', '#b45309', '#14532d', '#991b1b', '#fef08a'],
    description: 'Impérios antigos esquecidos. Dourado envelhecido, marrom ferrugem, cobre esverdeado e vermelho imperial gasto.',
    category: 'Fantasia & Clássicos'
  }
];

export const VISUAL_TAGS: VisualTag[] = [
  {
    id: 'epico',
    label: 'Épico',
    icon: '⚡',
    description: 'Ângulo baixo e iluminação de contorno para impacto dramático.',
    selections: {
      framing: 'hero-shot',
      angle: 'low',
      lighting: 'rim',
      perspective: 'dynamic'
    }
  },
  {
    id: 'intimo',
    label: 'Íntimo',
    icon: '❤️',
    description: 'Close-up suave com lente de retrato para focar na emoção.',
    selections: {
      framing: 'close-up',
      angle: 'eye-level',
      lighting: 'soft',
      lens: '85mm'
    }
  },
  {
    id: 'dramatico',
    label: 'Dramático',
    icon: '🎭',
    description: 'Silhueta e iluminação de alto contraste para máxima tensão.',
    selections: {
      framing: 'silhouette-shot',
      angle: 'high',
      lighting: 'low-key'
    }
  },
  {
    id: 'claustrofobico',
    label: 'Claustrofóbico',
    icon: '🕸️',
    description: 'Plano super detalhe, ângulo holandês e iluminação sombria.',
    selections: {
      framing: 'ecu',
      angle: 'dutch',
      lighting: 'low-key',
      lens: '24mm'
    }
  },
  {
    id: 'heroico',
    label: 'Heroico',
    icon: '🛡️',
    description: 'Enquadramento heroico clássico com ângulo baixo.',
    selections: {
      framing: 'hero-shot',
      angle: 'low',
      perspective: 'foreshortening',
      lighting: 'rim'
    }
  },
  {
    id: 'cinematico',
    label: 'Cinematográfico',
    icon: '🎬',
    description: 'Estabelecimento amplo com proporção ultrawide e contraluz.',
    selections: {
      framing: 'establishing-shot',
      lens: '35mm',
      aspect: '21:9',
      lighting: 'backlight'
    }
  },
  {
    id: 'anime',
    label: 'Anime/Mangá',
    icon: '🌸',
    description: 'Perspectiva exagerada e ação com traço marcante.',
    selections: {
      framing: 'speed-perspective',
      lens: '35mm'
    }
  },
  {
    id: 'noir',
    label: 'Noir',
    icon: '🕶️',
    description: 'Preto e branco, sombras marcantes e silhueta dramática.',
    selections: {
      framing: 'silhouette-shot',
      lighting: 'hard',
      environment: 'urban'
    }
  },
  {
    id: 'turnaround-tag',
    label: 'Turnaround 3D/2D',
    icon: '🔄',
    description: 'Configura o app para criar uma folha de modelo de personagem em múltiplos ângulos.',
    selections: {
      angle: 'turnaround',
      perspective: 'orthographic',
      lighting: 'studio',
      framing: 'full'
    }
  },
  {
    id: 'expressions-tag',
    label: 'Folha de Expressões',
    icon: '😊',
    description: 'Configura o app para criar uma folha de rostos com múltiplos sentimentos e expressões.',
    selections: {
      angle: 'front-view',
      framing: 'close-up',
      lighting: 'studio',
      style: ['cartoon-expressions']
    }
  },
  {
    id: 'poses-tag',
    label: 'Folha de Poses',
    icon: '🤸',
    description: 'Configura o app para criar uma folha com múltiplas poses de ação e gestos do personagem.',
    selections: {
      angle: 'eye-level',
      framing: 'full',
      lighting: 'studio',
      style: ['cartoon-acting']
    }
  }
];

export const LUTS: Option[] = [
  // --- DaVinci Resolve & Cinema Film Looks ---
  { 
    id: 'lut-kodak-2383', 
    label: 'Kodak 2383 Print Film', 
    prompt: 'color graded with Kodak 2383 print film LUT look, cinematic contrast and rich color tones', 
    description: 'O LUT de impressão cinematográfica mais famoso do DaVinci Resolve. Contraste rico e tons quentes.',
    category: 'lut', 
    subCategory: 'DaVinci Resolve / Cinema Looks' 
  },
  { 
    id: 'lut-kodak-2393', 
    label: 'Kodak 2393 Print Film', 
    prompt: 'color graded with Kodak 2393 film stock LUT, deep shadows contrast, classic theater rendering', 
    description: 'Contraste denso nas sombras, pretos profundos e projeção teatral clássica.',
    category: 'lut', 
    subCategory: 'DaVinci Resolve / Cinema Looks' 
  },
  { 
    id: 'lut-kodak-5218', 
    label: 'Kodak 5218 Negative', 
    prompt: 'color graded with Kodak 5218 negative film LUT look, natural organic skin tones, smooth latitude', 
    description: 'Película negativa clássica que oferece tons de pele naturais e transições suaves.',
    category: 'lut', 
    subCategory: 'DaVinci Resolve / Cinema Looks' 
  },
  { 
    id: 'lut-fuji-3510', 
    label: 'Fujifilm 3510 Print', 
    prompt: 'color graded with Fujifilm 3510 print film look LUT, cool green shadows, clean soft highlights', 
    description: 'Visual clássico da Fuji com sombras verdes frias e realces limpos e suaves.',
    category: 'lut', 
    subCategory: 'DaVinci Resolve / Cinema Looks' 
  },
  { 
    id: 'lut-fuji-3513', 
    label: 'Fujifilm 3513 Print', 
    prompt: 'color graded with Fujifilm 3513 film stock LUT, rich contrast, classic cinematic analog color profile', 
    description: 'Cores analógicas ricas com contraste moderno e separação de cores definida.',
    category: 'lut', 
    subCategory: 'DaVinci Resolve / Cinema Looks' 
  },
  { 
    id: 'lut-fuji-f125', 
    label: 'Fujifilm F125 Filmstock', 
    prompt: 'color graded with Fujifilm F125 film stock LUT look, standard vibrant cinematic rendering', 
    description: 'Visual clássico de película de cinema da Fuji, com forte presença cromática.',
    category: 'lut', 
    subCategory: 'DaVinci Resolve / Cinema Looks' 
  },
  { 
    id: 'lut-filmstock-50', 
    label: 'Filmstock 50', 
    prompt: 'color graded with Filmstock 50 LUT look, high contrast, desaturated cold colors, dramatic cinematography', 
    description: 'Visual dramático de alto contraste e cores frias levemente desbotadas.',
    category: 'lut', 
    subCategory: 'DaVinci Resolve / Cinema Looks' 
  },

  // --- Perfis de Câmera / Conversões LOG (CST) ---
  { 
    id: 'lut-arri-logc', 
    label: 'ARRI LogC to Rec.709', 
    prompt: 'shot on ARRI LogC, color converted to Rec.709, cinematic color science, natural organic look', 
    description: 'Conversão técnica padrão da câmera ARRI Alexa. Cores orgânicas e tom de pele perfeito.',
    category: 'lut', 
    subCategory: 'Perfis de Câmera (LOG)' 
  },
  { 
    id: 'lut-sony-slog3', 
    label: 'Sony S-Log3 to Rec.709', 
    prompt: 'shot on Sony S-Log3, color corrected to Rec.709, high dynamic range cinema look, crisp highlights', 
    description: 'Perfil profissional das câmeras Sony Venice/FX. Nitidez moderna e grande alcance dinâmico.',
    category: 'lut', 
    subCategory: 'Perfis de Câmera (LOG)' 
  },
  { 
    id: 'lut-canon-clog', 
    label: 'Canon C-Log to Rec.709', 
    prompt: 'shot on Canon C-Log, color graded to Rec.709, organic warm skin tones, clean shadows', 
    description: 'Conversão clássica da Canon, famosa por seus vermelhos ricos e tons de pele quentes.',
    category: 'lut', 
    subCategory: 'Perfis de Câmera (LOG)' 
  },
  { 
    id: 'lut-redlogfilm', 
    label: 'REDLogFilm to Rec.709', 
    prompt: 'shot on REDLogFilm, color graded to Rec.709, sharp rich cinematic colors, high contrast dynamic look', 
    description: 'Estética clássica das câmeras RED Digital Cinema. Imagens nítidas e cores impactantes.',
    category: 'lut', 
    subCategory: 'Perfis de Câmera (LOG)' 
  },
  { 
    id: 'lut-blackmagic-gen5', 
    label: 'Blackmagic Gen 5 Film to Rec.709', 
    prompt: 'shot on Blackmagic Design Gen 5 Film, color graded to Rec.709, wide dynamic range, rich grading base', 
    description: 'Perfil de cores de 5ª geração da Blackmagic Design, com ótimo alcance dinâmico.',
    category: 'lut', 
    subCategory: 'Perfis de Câmera (LOG)' 
  },
  { 
    id: 'lut-panasonic-vlog', 
    label: 'Panasonic V-Log to V709', 
    prompt: 'shot on Panasonic V-Log, color graded to V709, realistic documentary aesthetic, clean natural tones', 
    description: 'Visual realista e limpo das câmeras Lumix/Varicam, ideal para documentários.',
    category: 'lut', 
    subCategory: 'Perfis de Câmera (LOG)' 
  },
  { 
    id: 'lut-dji-dlog', 
    label: 'DJI D-Log to Rec.709', 
    prompt: 'shot on DJI D-Log, color corrected to Rec.709, clean aerial landscape look, natural saturation', 
    description: 'Conversão otimizada para capturas aéreas e drones, com saturação limpa da DJI.',
    category: 'lut', 
    subCategory: 'Perfis de Câmera (LOG)' 
  },

  // --- Photoshop (Adobe Standard) ---
  { 
    id: 'lut-ps-crisp-warm', 
    label: 'Crisp Warm (Photoshop)', 
    prompt: 'color graded with Photoshop Crisp Warm LUT style, golden tones, warm clear contrast', 
    description: 'LUT clássico do Photoshop. Realça as altas luzes com um tom dourado aconchegante.',
    category: 'lut', 
    subCategory: 'Photoshop Lookups' 
  },
  { 
    id: 'lut-ps-crisp-winter', 
    label: 'Crisp Winter (Photoshop)', 
    prompt: 'color graded with Photoshop Crisp Winter LUT style, icy cool tones, clean cold contrast', 
    description: 'Esfria a imagem dando tons invernais, com realces azuis frios e limpos.',
    category: 'lut', 
    subCategory: 'Photoshop Lookups' 
  },
  { 
    id: 'lut-ps-futuristic-bleak', 
    label: 'Futuristic Bleak (Photoshop)', 
    prompt: 'color graded with Photoshop Futuristic Bleak LUT look, desaturated post-apocalyptic colors, cold gray cast', 
    description: 'Visual desbotado, cinzento e pós-apocalíptico ideal para ficção científica dramática.',
    category: 'lut', 
    subCategory: 'Photoshop Lookups' 
  },
  { 
    id: 'lut-ps-horror-blue', 
    label: 'Horror Blue (Photoshop)', 
    prompt: 'color graded with Photoshop Horror Blue LUT look, eerie green-blue color cast, suspenseful dark shadows', 
    description: 'Estética fria com tons azul-esverdeados nas sombras, clássico de filmes de terror.',
    category: 'lut', 
    subCategory: 'Photoshop Lookups' 
  },
  { 
    id: 'lut-ps-moonlight', 
    label: 'Moonlight (Photoshop)', 
    prompt: 'color graded with Photoshop Moonlight LUT, blue night color grade, simulated lunar illumination', 
    description: 'Simula iluminação noturna fria sob a luz da lua, com forte azulamento.',
    category: 'lut', 
    subCategory: 'Photoshop Lookups' 
  },
  { 
    id: 'lut-ps-night-from-day', 
    label: 'Night From Day (Photoshop)', 
    prompt: 'color graded with Photoshop Night From Day LUT, day-for-night filter, deep blue underexposed look', 
    description: 'Efeito "Day-for-Night". Subexpõe a imagem sob uma tonalidade azul profunda.',
    category: 'lut', 
    subCategory: 'Photoshop Lookups' 
  },
  { 
    id: 'lut-ps-fall-colors', 
    label: 'Fall Colors (Photoshop)', 
    prompt: 'color graded with Photoshop Fall Colors LUT style, rich autumn foliage tones, warm red and yellow saturation', 
    description: 'Acentua cores outonais, transformando verdes em tons quentes avermelhados e laranjas.',
    category: 'lut', 
    subCategory: 'Photoshop Lookups' 
  },
  { 
    id: 'lut-ps-foggy-night', 
    label: 'Foggy Night (Photoshop)', 
    prompt: 'color graded with Photoshop Foggy Night LUT look, low contrast desaturated nighttime mist tones', 
    description: 'Tons noturnos difusos, baixo contraste e atmosfera de neblina urbana.',
    category: 'lut', 
    subCategory: 'Photoshop Lookups' 
  },
  { 
    id: 'lut-ps-late-sunset', 
    label: 'Late Sunset (Photoshop)', 
    prompt: 'color graded with Photoshop Late Sunset LUT look, warm orange and violet horizon color gradient', 
    description: 'Gradiente de entardecer tardio com laranjas profundos e tons violeta nas sombras.',
    category: 'lut', 
    subCategory: 'Photoshop Lookups' 
  },
  { 
    id: 'lut-ps-teal-orange', 
    label: 'Teal Orange Contrast (Photoshop)', 
    prompt: 'color graded with Photoshop Teal Orange Plus Contrast LUT style, heavy cyan shadows and warm skin tone highlights', 
    description: 'Divisão de tons em ciano e laranja com contraste forte e estilizado nas bordas.',
    category: 'lut', 
    subCategory: 'Photoshop Lookups' 
  },

  // --- Premiere (Lumetri Standard) ---
  { 
    id: 'lut-pr-blue-ice', 
    label: 'SL Blue Ice (Premiere)', 
    prompt: 'color graded with Premiere Lumetri Blue Ice LUT style, icy silver highlights, cold blue color grading', 
    description: 'Visual gélido e prateado do Premiere Pro. Dá um aspecto limpo e de ficção científica fria.',
    category: 'lut', 
    subCategory: 'Premiere Lumetri Looks' 
  },
  { 
    id: 'lut-pr-gold-heat', 
    label: 'SL Gold Heat (Premiere)', 
    prompt: 'color graded with Premiere Lumetri Gold Heat LUT style, burning amber tones, intense hot contrast', 
    description: 'Visual quente e escaldante. Tons âmbar profundos e contraste de deserto quente.',
    category: 'lut', 
    subCategory: 'Premiere Lumetri Looks' 
  }
];

export const GRADING_TECHNIQUES: Option[] = [
  {
    id: 'cst-transform',
    label: 'Color Space Transform (CST)',
    prompt: 'processed with DaVinci Resolve Color Space Transform (CST), accurate gamut mapping and input display color space conversion',
    description: 'Converte as cores da sua câmera para o padrão de exibição correto (como telas de TV e celular).',
    example: 'Câmeras profissionais gravam em perfil LOG (uma imagem desbotada e cinzenta para guardar mais detalhes de luz e sombra). O CST converte esse perfil cinzento diretamente para o padrão Rec.709 (cores normais e vívidas) sem estragar a qualidade nem perder informação.',
    tag: 'Conversão de Espaço',
    category: 'grading_technique'
  },
  {
    id: 'hdr-wheels',
    label: 'HDR Color Wheels',
    prompt: 'finely graded with DaVinci Resolve HDR color wheels, precise luminance zoning control over shadows, highlights, and midtones',
    description: 'Permite fazer ajustes cirúrgicos de luz e cor em zonas muito específicas da imagem.',
    example: 'As rodas de cor tradicionais só dividem a imagem em sombras, tons médios e luzes. As rodas HDR dividem em áreas muito mais precisas (Black, Dark, Shadow, Light, Highlight, Specular). Isso permite alterar apenas o brilho do reflexo de uma lâmpada sem afetar o resto da cena.',
    tag: 'Ajuste Zonal HDR',
    category: 'grading_technique'
  },
  {
    id: 'qualifiers-masking',
    label: 'Qualifiers & Masking (Grading Seletivo)',
    prompt: 'color qualified and tracked mask isolation, selective color grading, professional target skin tones tracking',
    description: 'Isola uma cor ou um elemento específico da cena para que você possa alterá-lo sem mexer no restante.',
    example: 'Você quer deixar o tom de pele de uma pessoa mais aquecido e natural, mas quer deixar o fundo da imagem mais frio e azulado. Com essa ferramenta, você "seleciona" apenas a pele da pessoa e faz a alteração necessária sem afetar o cenário.',
    tag: 'Grading Seletivo',
    category: 'grading_technique'
  },
  {
    id: 'film-emulation',
    label: 'Film Halation Emulation',
    prompt: 'emulated film halation look, glowing red edges around bright light zones, retro chemical film simulation',
    description: 'Simula o efeito físico/químico das películas antigas de cinema de rolo.',
    example: 'Em filmes antigos gravados em película, luzes muito fortes criavam um leve brilho/halo avermelhado ao redor das bordas iluminadas. Essa função recria esse "brilho avermelhado suave" nas áreas de alta iluminação para dar um visual retrô e orgânico.',
    tag: 'Emulação Química',
    category: 'grading_technique'
  },
  {
    id: 'film-grain-resolve',
    label: 'Film Grain Emulation',
    prompt: 'authentic film grain texture integration, natural organic film noise, physical 35mm film stock simulation',
    description: 'Adiciona textura de granulado de filme de cinema (como o de 35mm) à imagem digital.',
    example: 'Câmeras digitais modernas geram imagens extremamente "limpas" e "perfeitas", o que às vezes passa uma sensação artificial ou de vídeo caseiro. O granulado orgânico quebra essa textura digital lisa e dá o peso estético característico do cinema clássico.',
    tag: 'Textura Analógica',
    category: 'grading_technique'
  },
  {
    id: 'power-grade',
    label: 'Power Grades (Resolve)',
    prompt: 'applied professional Hollywood industry-standard Power Grade node tree, complex multi-node color pipeline grading',
    description: 'Funciona como uma estrutura profissional de "predefinições" ou "fórmulas" de cor prontas e reutilizáveis.',
    example: 'Em vez de ser apenas um filtro simples (como um LUT), o Power Grade é um mapa de nós (nodes) completo que organiza o tratamento de imagem em etapas. Ele permite aplicar a estética visual de Hollywood a um projeto mantendo total controle para ajustar cada detalhe separadamente.',
    tag: 'Nós & Pipeline Hollywood',
    category: 'grading_technique'
  },
  {
    id: 'dctl-shifters',
    label: 'DCTL Color Shifters',
    prompt: 'mathematical DCTL color space transformations, high-fidelity custom color shifting, professional grade precision',
    description: 'Transformadores matemáticos via código para realizar ajustes e distorções cromáticas perfeitas com precisão científica.',
    example: 'Permite manipular matiz, densidade e saturação de forma contínua sem quebras de gradiente (banding), calculadas diretamente em espaço de cor matemático de alta precisão.',
    tag: 'Matemática de Cor',
    category: 'grading_technique'
  }
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'art-origami-monk',
    url: '/images/styles/origami-low-poly.png',
    title: 'Monge Guerreiro em Dobradura',
    prompt: 'origami low poly fusion style, polygonal folded paper construction, sharp geometric edges, stylized paper sculpture aesthetic, paper fibers visible, realistic fold tension, layered paper thickness, subtle paper imperfections, extreme wide shot, golden hour sunset lighting, fantasy forest environment',
    author: 'admin@shotcraft.com',
    generatorIA: 'Midjourney v6',
    postProcessing: 'Photoshop (Correção de cores e iluminação)',
    createdAt: Date.now() - 5 * 24 * 60 * 60 * 1000
  },
  {
    id: 'art-plasticine-clay',
    url: '/images/styles/massinha-modelar.png',
    title: 'Mundo de Massinha',
    prompt: 'made of colorful soft plasticine clay, charming handcrafted look, smooth rounded shapes, visible handmade imperfections, stop motion style, cute expressive forms, soft cinematic lighting, cozy atmosphere, detailed clay texture, full body shot, whimsical fantasy kingdom environment',
    author: 'admin@shotcraft.com',
    generatorIA: 'DALL-E 3',
    postProcessing: 'Lightroom (Ajuste de contraste e nitidez)',
    createdAt: Date.now() - 4 * 24 * 60 * 60 * 1000
  },
  {
    id: 'art-lego-castle',
    url: '/images/styles/lego.png',
    title: 'Reino de Blocos',
    prompt: 'Transform the image into a realistic LEGO-style scene, entirely constructed from authentic LEGO bricks and pieces, visible studs on every block, plastic toy material, modular brick construction, realistic interlocking pieces, LEGO minifigure aesthetic, detailed brick-built textures, vibrant toy colors, cinematic lighting, realistic plastic reflections, handcrafted LEGO assembly look',
    author: 'admin@shotcraft.com',
    generatorIA: 'Midjourney v6',
    postProcessing: 'Photoshop (Composição de fumaça e brilhos adicionais)',
    createdAt: Date.now() - 3 * 24 * 60 * 60 * 1000
  },
  {
    id: 'art-noir-detective',
    url: '/images/styles/noir-pb-master.png',
    title: 'O Último Detetive',
    prompt: 'extreme noir black and white illustration, pure black shadows, heavy black spotting, dramatic chiaroscuro lighting, bold silhouette rendering, graphic ink composition, strong negative space, hard rim lighting, minimal grayscale, white highlights only, sin city aesthetic, frank miller inspired noir, close-up shot, rainy neon alley environment',
    author: 'admin@shotcraft.com',
    generatorIA: 'Flux.1 Pro',
    postProcessing: 'Photoshop (Remoção de ruído digital)',
    createdAt: Date.now() - 2 * 24 * 60 * 60 * 1000
  },
  {
    id: 'art-pixel-retro',
    url: '/images/styles/Pixel-art.png',
    title: 'Arcade Nostalgia',
    prompt: 'Transform the image into detailed pixel art, authentic retro videogame aesthetic, visible square pixels, limited color palette, crisp pixel edges, handcrafted sprite style, 16-bit era visual, retro arcade graphics, clean dithering, low-resolution appearance, pixel-perfect shading, nostalgic game art style, wide shot, modern city environment',
    author: 'admin@shotcraft.com',
    generatorIA: 'Stable Diffusion XL',
    postProcessing: 'Nenhum (Saída direta da IA)',
    createdAt: Date.now() - 1 * 24 * 60 * 60 * 1000
  },
  {
    id: 'art-ice-sculpture',
    url: '/images/styles/congelando.png',
    title: 'Alma de Gelo',
    prompt: 'Ultra realistic smooth translucent ice sculpture made of premium clear frozen crystal glass, very soft and elegant rounded contours, minimal surface imperfections, beautiful light refraction with gentle caustics, smooth glossy surface with subtle melting details, soft thickness and depth, almost no cracks, delicate air bubbles, soft diffused studio lighting, standard lens, standard perspective',
    author: 'admin@shotcraft.com',
    generatorIA: 'Midjourney v6',
    postProcessing: 'Lightroom (Gradação de azul e cian)',
    createdAt: Date.now() - 12 * 60 * 60 * 1000
  },
  {
    id: 'art-floral-dinosaur',
    url: '/images/styles/guache-ilustrado-storybook.png',
    title: 'T-Rex Botânico (Esculpido em Flores)',
    prompt: 'A majestic Tyrannosaurus Rex entirely sculpted and constructed out of vibrant blooming flowers, fresh colorful botanical petals, leaves, vines, and floral buds tightly assembled together to form the entire anatomy, body contours, and volumetric shape of the dinosaur, botanical floral assemblage sculpture art, organic tactile depth, no reptile skin, high-relief three-dimensional flower textures, delicate morning dew drops, soft directional studio lighting, cinematic atmosphere',
    author: 'admin@shotcraft.com',
    generatorIA: 'Midjourney v6.1',
    postProcessing: 'Photoshop (Harmonização cromática e micro-contraste)',
    createdAt: Date.now() - 6 * 60 * 60 * 1000
  },
  {
    id: 'art-typography-portrait',
    url: '/images/styles/tipo-comic-bubble.png',
    title: 'Retrato Tipográfico (Feito de Letras)',
    prompt: 'A captivating expressive portrait of a human face constructed entirely out of typography, dynamic alphabet letters, words, numerals, and calligraphic fonts of varying weights and sizes, tightly assembled together to create the anatomical contours, facial features, shading, highlights, and volumetric form, typographic mosaic portrait, calligraphic assemblage art, crisp sharp lettering edges, high contrast shading created purely by typography density, graphic design masterpiece',
    author: 'admin@shotcraft.com',
    generatorIA: 'DALL-E 3',
    postProcessing: 'Illustrator (Vetorização e acabamento tipográfico)',
    createdAt: Date.now() - 5 * 60 * 60 * 1000
  },
  {
    id: 'art-crystal-wolf',
    url: '/images/styles/tipo-cristal-gelo.png',
    title: 'Lobo em Cristais e Quartzo',
    prompt: 'A majestic howling wolf formed entirely of raw glowing amethyst crystals, prismatic quartz minerals, and translucent gemstones, crystalline anatomy and silhouette, sharp geometric facets, internal caustic reflections, light refracting through crystalline mineral formations, no organic skin, volumetric gemstone sculpture, cinematic lighting, 8k resolution',
    author: 'admin@shotcraft.com',
    generatorIA: 'Midjourney v6.1',
    postProcessing: 'Photoshop (Realce de cáusticas e reflexos)',
    createdAt: Date.now() - 4 * 60 * 60 * 1000
  },
  {
    id: 'art-smoke-horse',
    url: '/images/styles/tipo-nuvens-ceu.png',
    title: 'Pégaso em Fumaça e Névoa',
    prompt: 'Ethereal winged Pegasus sculpted entirely from swirling dense colorful smoke, dynamic mist trails, and glowing atmospheric vapor creating the recognizable silhouette and wings, ephemeral smoke simulation, wispy fluid particles, volumetric lighting casting through mist, dark moody background, high visual depth',
    author: 'admin@shotcraft.com',
    generatorIA: 'Flux.1 Pro',
    postProcessing: 'Lightroom (Ajuste de névoa e contraste volumétrico)',
    createdAt: Date.now() - 3 * 60 * 60 * 1000
  },
  {
    id: 'art-clockwork-owl',
    url: '/images/styles/steampunk.png',
    title: 'Coruja em Engrenagens Mecânicas',
    prompt: 'An intricate owl constructed entirely out of interlocking brass clockwork gears, polished copper cogs, mechanical escapements, miniature pistons, coiled springs, and vintage watch mechanisms forming the entire anatomical silhouette and facial features, mechanical assemblage sculpture, tactile metallic realism, oiled metal reflections',
    author: 'admin@shotcraft.com',
    generatorIA: 'Midjourney v6',
    postProcessing: 'Photoshop (Realce de tons metálicos de latão)',
    createdAt: Date.now() - 2 * 60 * 60 * 1000
  },
  {
    id: 'art-water-splash',
    url: '/images/styles/tipo-splash-agua.png',
    title: 'Baleia em Escultura de Água',
    prompt: 'A majestic breaching whale sculpted entirely from crystal-clear liquid water, fluid dynamic splash trails, droplets in zero gravity suspended in air, high surface tension, caustics light refraction, studio lighting, hyper realistic liquid physics',
    author: 'admin@shotcraft.com',
    generatorIA: 'Nano Banana / Imagen 3',
    postProcessing: 'Nenhum (Saída direta da IA)',
    createdAt: Date.now() - 1 * 60 * 60 * 1000
  },
  {
    id: 'art-wool-chameleon',
    url: '/images/styles/fibra-de-la.png',
    title: 'Camaleão em Fibra de Lã 3D',
    prompt: 'A colorful chameleon created entirely with tactile 3D high-relief fiber art, crewel embroidery and yarn painting technique. Thick, textured woolen threads and continuous directional stitching define shapes and volumes through vibrant color blocking, dense handcrafted punch needle textile texture',
    author: 'admin@shotcraft.com',
    generatorIA: 'DALL-E 3',
    postProcessing: 'Photoshop (Ajuste de macro textura têxtil)',
    createdAt: Date.now()
  }
];




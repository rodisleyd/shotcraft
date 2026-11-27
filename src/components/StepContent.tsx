/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { Check, ChevronRight, ChevronLeft, Wand2, ChevronDown, Upload, Image as ImageIcon, Loader2, Languages, Trash2, X, Copy, ZoomIn, Pipette, Search, Filter, ArrowUpDown, Tag, Lock, Info, Sparkles, Lightbulb, SlidersHorizontal, CheckCheck, Clapperboard, ShieldCheck, Link2 } from "lucide-react";
import { Option, Step, SelectionState, ColorPaletteOption, CharacterLockState } from "../types";
import { STYLES, PAPERS, COLOR_PALETTES, VISUAL_TAGS, LUTS, GRADING_TECHNIQUES } from "../data/constants";
import { CHARACTER_TARGET_AIS } from "../data/characterConsistency";
import React, { useState, useEffect, useMemo } from "react";
import { fetchImageAsDataUrl } from "../services/imageService";
import { ColorPickerModal } from "./ColorPickerModal";
import { CinematicGradingStudio } from "./CinematicGradingStudio";

interface StepContentProps {
  activeStep: number;
  steps: Step[];
  subject: string;
  setSubject: (val: string) => void;
  isOptimizing: boolean;
  handleOptimizeSubject: () => void;
  isTranslating: boolean;
  handleTranslateSubject: () => void;
  isAnalyzing: boolean;
  handleAnalyzeReference: (fileOrUrl: File | string) => void;
  setActiveStep: (step: number) => void;
  getCurrentOptions: (step: number) => Option[];
  handleSelect: (category: string, id: string) => void;
  selections: any;
  setSelections: React.Dispatch<React.SetStateAction<SelectionState>>;
  customAspect: string;
  setCustomAspect: (val: string) => void;
  theme: string;
  themeClasses: any;
  addToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  customPalettes: ColorPaletteOption[];
  onSaveCustomPalette: (name: string, colors: string[], category?: string) => void;
  onDeleteCustomPalette: (id: string) => void;
  isPremium?: boolean;
  isAnalyzingMaster?: boolean;
  masterExplanation?: any;
  handleAskMasterDirector?: (val: string) => void;
  setShowPremiumUpgradeModal?: (val: boolean) => void;
  setMasterExplanation?: (val: any) => void;
  characterLock?: CharacterLockState;
  setCharacterLock?: React.Dispatch<React.SetStateAction<CharacterLockState>>;
}

export function StepContent({
  activeStep,
  steps,
  subject,
  setSubject,
  isOptimizing,
  handleOptimizeSubject,
  isTranslating,
  handleTranslateSubject,
  isAnalyzing,
  handleAnalyzeReference,
  setActiveStep,
  getCurrentOptions,
  handleSelect,
  selections,
  setSelections,
  customAspect,
  setCustomAspect,
  theme,
  themeClasses,
  addToast,
  customPalettes,
  onSaveCustomPalette,
  onDeleteCustomPalette,
  isPremium = false,
  isAnalyzingMaster = false,
  masterExplanation = null,
  handleAskMasterDirector = () => {},
  setShowPremiumUpgradeModal = () => {},
  setMasterExplanation = () => {},
  characterLock,
  setCharacterLock
}: StepContentProps) {
  const [expandedCategory, setExpandedCategory] = useState<string | null>('1. Pintura Tradicional');
  const [hoveredOption, setHoveredOption] = useState<string | null>(null);
  const [customPaletteName, setCustomPaletteName] = useState('');
  const [customPaletteCategory, setCustomPaletteCategory] = useState('Minhas Paletas');
  const [paletteSearchQuery, setPaletteSearchQuery] = useState('');
  const [selectedPaletteCategory, setSelectedPaletteCategory] = useState('all');
  const [paletteSortMode, setPaletteSortMode] = useState<'recent' | 'name'>('recent');
  const [selectedZoomImage, setSelectedZoomImage] = useState<{ src: string; label: string; prompt: string } | null>(null);
  const [imageUrl, setImageUrl] = useState('');
  const [masterInputText, setMasterInputText] = useState('');
  const [masterMode, setMasterMode] = useState<'text' | 'image'>('text');
  const [imageUrlInput, setImageUrlInput] = useState('');

  // Paletas combinadas e filtros por categoria/busca
  const allPalettes = useMemo(() => {
    return [...customPalettes, ...COLOR_PALETTES];
  }, [customPalettes]);

  const availableCategories = useMemo(() => {
    const cats = new Set<string>();
    COLOR_PALETTES.forEach(p => {
      if (p.category) cats.add(p.category);
    });
    customPalettes.forEach(p => {
      if (p.category && p.category !== 'Minhas Paletas') cats.add(p.category);
    });
    return Array.from(cats);
  }, [customPalettes]);

  const filteredPalettes = useMemo(() => {
    let list = [...allPalettes];

    if (selectedPaletteCategory === 'custom') {
      list = list.filter(p => p.id.startsWith('custom-'));
    } else if (selectedPaletteCategory !== 'all') {
      list = list.filter(p => p.category === selectedPaletteCategory);
    }

    if (paletteSearchQuery.trim()) {
      const q = paletteSearchQuery.toLowerCase().trim();
      list = list.filter(p => 
        p.name.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q) ||
        p.colors.some(c => c.toLowerCase().includes(q))
      );
    }

    if (paletteSortMode === 'name') {
      list.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
    } else {
      list.sort((a, b) => {
        const timeA = a.createdAt || 0;
        const timeB = b.createdAt || 0;
        return timeB - timeA;
      });
    }

    return list;
  }, [allPalettes, selectedPaletteCategory, paletteSearchQuery, paletteSortMode]);


  // --- 60-30-10 Color Rule Helpers & Effects ---
  const handleToggleColorRule = () => {
    const isActivating = !selections.useColorRule603010;
    setSelections((prev: any) => ({
      ...prev,
      useColorRule603010: isActivating,
      colorRule603010: isActivating ? {
        dominant: prev.colorPalette[0] || '',
        secondary: prev.colorPalette[1] || prev.colorPalette[0] || '',
        accent: prev.colorPalette[2] || prev.colorPalette[1] || prev.colorPalette[0] || ''
      } : prev.colorRule603010
    }));
  };

  const handleSetRuleColor = (role: 'dominant' | 'secondary' | 'accent', color: string) => {
    setSelections((prev: any) => ({
      ...prev,
      colorRule603010: {
        ...prev.colorRule603010,
        [role]: color
      }
    }));
  };

  const getContrastColor = (hexColor: string) => {
    if (!hexColor || !hexColor.startsWith('#')) return '#ffffff';
    try {
      const rgb = hexToRgb(hexColor);
      const brightness = (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000;
      return brightness > 128 ? '#1c1917' : '#ffffff';
    } catch (e) {
      return '#ffffff';
    }
  };

  useEffect(() => {
    if (selections.colorPalette && selections.colorPalette.length > 0) {
      const currentPalette = selections.colorPalette;
      const rule = selections.colorRule603010 || { dominant: '', secondary: '', accent: '' };
      
      const isDomValid = currentPalette.includes(rule.dominant);
      const isSecValid = currentPalette.includes(rule.secondary);
      const isAccValid = currentPalette.includes(rule.accent);
      
      if (!isDomValid || !isSecValid || !isAccValid || !rule.dominant || !rule.secondary || !rule.accent) {
        setSelections((prev: any) => ({
          ...prev,
          colorRule603010: {
            dominant: currentPalette[0] || '',
            secondary: currentPalette[1] || currentPalette[0] || '',
            accent: currentPalette[2] || currentPalette[1] || currentPalette[0] || ''
          }
        }));
      }
    }
  }, [selections.colorPalette]);

  useEffect(() => {
    if (activeStep === 9) {
      setExpandedCategory('1. Pintura Tradicional');
    } else if (activeStep === 10) {
      setExpandedCategory('1. Papéis para Aquarela');
    } else if (activeStep === 2) {
      setExpandedCategory('1. Enquadramentos Básicos');
    } else if (activeStep === 3) {
      setExpandedCategory('1. Ângulos Básicos');
    } else if (activeStep === 4) {
      setExpandedCategory('1. Perspectivas Clássicas');
    } else if (activeStep === 5) {
      setExpandedCategory('1. Lentes Naturais');
    } else if (activeStep === 6) {
      setExpandedCategory('1. Iluminação Básica');
    } else if (activeStep === 7) {
      setExpandedCategory('1. Cenários Naturais');
    } else if (activeStep === 11) {
      setExpandedCategory('1. Efeitos Ópticos');
    } else {
      setExpandedCategory(null);
    }
  }, [activeStep]);

  const [colorMode, setColorMode] = useState<'cinematic' | 'extract' | 'presets' | 'luts' | 'techniques'>('cinematic');
  const [isExtractingColors, setIsExtractingColors] = useState(false);
  const [tempImageSrc, setTempImageSrc] = useState<string | null>(null);
  const [colorCount, setColorCount] = useState<number>(5);
  const [isPickerModalOpen, setIsPickerModalOpen] = useState<boolean>(false);

  const hexToRgb = (hex: string) => {
    const cleanHex = hex.replace('#', '');
    const r = parseInt(cleanHex.slice(0, 2), 16);
    const g = parseInt(cleanHex.slice(2, 4), 16);
    const b = parseInt(cleanHex.slice(4, 6), 16);
    return { r, g, b };
  };

  const rgbToCmyk = (r: number, g: number, b: number) => {
    let c = 1 - (r / 255);
    let m = 1 - (g / 255);
    let y = 1 - (b / 255);
    let k = Math.min(c, Math.min(m, y));

    if (k === 1) {
      c = 0;
      m = 0;
      y = 0;
    } else {
      c = (c - k) / (1 - k);
      m = (m - k) / (1 - k);
      y = (y - k) / (1 - k);
    }

    return {
      c: Math.round(c * 100),
      m: Math.round(m * 100),
      y: Math.round(y * 100),
      k: Math.round(k * 100)
    };
  };

  const handleApplyVisualTag = (tag: any) => {
    setSelections((prev: any) => {
      const next = { ...prev };
      Object.entries(tag.selections).forEach(([key, val]) => {
        if (key === 'style' || key === 'detail') {
          const current = (prev[key as keyof SelectionState] as string[]) || [];
          const toAdd = Array.isArray(val) ? val : [val as string];
          (next[key as keyof SelectionState] as string[]) = Array.from(new Set([...current, ...toAdd]));
        } else {
          (next[key as keyof SelectionState] as any) = val;
        }
      });
      return next;
    });
    addToast(
      tag.id === 'turnaround-tag'
        ? `Configuração de Turnaround aplicada! Pronto para criar a folha de modelo.`
        : tag.id === 'expressions-tag'
        ? `Configuração de Folha de Expressões aplicada! Pronto para gerar os rostos.`
        : tag.id === 'poses-tag'
        ? `Configuração de Folha de Poses aplicada! Pronto para as poses.`
        : `Clima "${tag.label}" aplicado! Enquadramento e luz configurados.`,
      'success'
    );
  };

  const extractColorsFromImage = (src: string, count: number, showToast = false) => {
    setIsExtractingColors(true);
    const img = new Image();
    if (!src.startsWith('data:')) {
      if (src.startsWith('http') || src.startsWith('//')) {
        img.crossOrigin = 'anonymous';
      }
    }
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        setIsExtractingColors(false);
        return;
      }

      canvas.width = 50;
      canvas.height = 50;

      try {
        ctx.drawImage(img, 0, 0, 50, 50);
        const imgData = ctx.getImageData(0, 0, 50, 50).data;

        const colors: { r: number, g: number, b: number, count: number }[] = [];
        const threshold = 40;

        for (let i = 0; i < imgData.length; i += 4) {
          const r = imgData[i];
          const g = imgData[i + 1];
          const b = imgData[i + 2];
          const a = imgData[i + 3];
          if (a < 128) continue;

          let found = false;
          for (const c of colors) {
            const dist = Math.sqrt(
              Math.pow(c.r - r, 2) +
              Math.pow(c.g - g, 2) +
              Math.pow(c.b - b, 2)
            );
            if (dist < threshold) {
              c.r = (c.r * c.count + r) / (c.count + 1);
              c.g = (c.g * c.count + g) / (c.count + 1);
              c.b = (c.b * c.count + b) / (c.count + 1);
              c.count++;
              found = true;
              break;
            }
          }
          if (!found) {
            colors.push({ r, g, b, count: 1 });
          }
        }

        colors.sort((a, b) => b.count - a.count);

        const rgbToHexStr = (r: number, g: number, b: number) => {
          const toHex = (n: number) => {
            const hex = Math.round(n).toString(16);
            return hex.length === 1 ? '0' + hex : hex;
          };
          return '#' + toHex(r) + toHex(g) + toHex(b);
        };

        const extractedHexColors = colors.slice(0, count).map(c => rgbToHexStr(c.r, c.g, c.b));

        setSelections((prev: any) => ({
          ...prev,
          colorPalette: extractedHexColors,
          colorPaletteId: 'custom'
        }));
        
        setIsExtractingColors(false);
        if (showToast) {
          addToast('Paleta extraída com sucesso da imagem!', 'success');
        }
      } catch (err) {
        console.error('Erro de CORS:', err);
        setIsExtractingColors(false);
        addToast('Erro de segurança (CORS): A imagem externa impede a leitura direta de pixels. Baixe a imagem e faça o upload local.', 'error');
        setTempImageSrc(null);
      }
    };
    img.onerror = () => {
      setIsExtractingColors(false);
      addToast('Erro ao carregar imagem para extração de cores. Verifique a URL ou o arquivo.', 'error');
      setTempImageSrc(null);
    };
    img.src = src;
  };

  const handleColorImageUpload = (file: File) => {
    setIsExtractingColors(true);
    const reader = new FileReader();
    reader.onload = (e) => {
      const src = e.target?.result as string;
      setTempImageSrc(src);
      extractColorsFromImage(src, colorCount, true);
    };
    reader.onerror = () => {
      setIsExtractingColors(false);
      addToast('Erro ao ler o arquivo de imagem.', 'error');
    };
    reader.readAsDataURL(file);
  };

  const handleLoadColorImageUrl = async () => {
    const trimmed = imageUrl.trim();
    if (!trimmed) {
      addToast('Por favor, insira uma URL válida.', 'error');
      return;
    }

    setIsExtractingColors(true);
    addToast('Buscando e processando imagem da URL...', 'info');

    try {
      const dataUrl = await fetchImageAsDataUrl(trimmed);
      setTempImageSrc(dataUrl);
      extractColorsFromImage(dataUrl, colorCount, true);
      setImageUrl('');
    } catch (err: any) {
      console.error('Erro ao carregar imagem por URL:', err);
      setIsExtractingColors(false);
      addToast(
        err?.message || 'Não foi possível carregar a imagem desta URL. Verifique se o link está acessível ou faça upload direto do arquivo.',
        'error'
      );
    }
  };

  useEffect(() => {
    if (tempImageSrc) {
      extractColorsFromImage(tempImageSrc, colorCount, false);
    }
  }, [colorCount, tempImageSrc]);

  const copyPaletteAsImage = async (colors: string[]) => {
    if (colors.length === 0) return;
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const blockWidth = 120;
    const height = 150;
    canvas.width = colors.length * blockWidth;
    canvas.height = height;

    colors.forEach((color, index) => {
      ctx.fillStyle = color;
      ctx.fillRect(index * blockWidth, 0, blockWidth, height);
    });

    try {
      canvas.toBlob(async (blob) => {
        if (!blob) return;
        try {
          const item = new ClipboardItem({ 'image/png': blob });
          await navigator.clipboard.write([item]);
          addToast('Imagem da paleta copiada para a área de transferência!', 'success');
        } catch (err) {
          console.error(err);
          addToast('Erro ao copiar imagem. Certifique-se de dar permissões de área de transferência.', 'error');
        }
      }, 'image/png');
    } catch (e) {
      console.error(e);
      addToast('Não foi possível gerar a imagem da paleta neste navegador.', 'error');
    }
  };

  return (
    <div className={`border rounded-3xl p-8 min-h-[400px] flex flex-col transition-colors ${themeClasses.card}`}>
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStep}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="flex-1"
        >
          {activeStep === 0 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">O que vamos Criar?</h2>
                <p className={`${themeClasses.textMuted} text-sm`}>Descreva o sujeito e a ação principal da cena.</p>
              </div>
              <div className="space-y-4">
                <textarea 
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Ex: A mysterious detective standing in the rain at midnight, holding a lantern..."
                  className={`w-full h-48 rounded-2xl p-6 transition-all text-lg resize-none border outline-none focus:ring-2 focus:ring-[#8b5a2b]/20 placeholder:text-zinc-500/60 dark:placeholder:text-zinc-600/60 ${themeClasses.input}`}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button 
                    onClick={handleOptimizeSubject}
                    disabled={isOptimizing || !subject.trim()}
                    className={`w-full px-6 py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all border shadow-sm ${
                      theme === 'dark' 
                        ? 'border-zinc-700 hover:bg-zinc-800 text-zinc-100 bg-zinc-900/50' 
                        : 'border-[#8b5a2b]/20 hover:bg-[#8b5a2b]/5 text-[#8b5a2b] bg-white'
                    } disabled:opacity-50 group`}
                  >
                    <Wand2 size={18} className={`${isOptimizing ? 'animate-spin' : 'group-hover:scale-110 transition-transform'} text-amber-500`} />
                    {isOptimizing ? 'Otimizando com IA...' : 'Refinar Assunto com IA'}
                  </button>
                  <button 
                    onClick={handleTranslateSubject}
                    disabled={isTranslating || !subject.trim()}
                    className={`w-full px-6 py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all border shadow-sm ${
                      theme === 'dark' 
                        ? 'border-zinc-700 hover:bg-zinc-800 text-zinc-100 bg-zinc-900/50' 
                        : 'border-[#8b5a2b]/20 hover:bg-[#8b5a2b]/5 text-[#8b5a2b] bg-white'
                    } disabled:opacity-50 group`}
                  >
                    <Languages size={18} className={`${isTranslating ? 'animate-spin' : 'group-hover:scale-110 transition-transform'} text-indigo-500`} />
                    {isTranslating ? 'Traduzindo...' : 'Traduzir para Inglês'}
                  </button>
                </div>
              </div>

              {/* Character Blueprint Lock (Consistência por Prancha de Construção) */}
              <div className={`p-6 rounded-3xl border transition-all duration-300 relative overflow-hidden ${
                characterLock?.enabled
                  ? theme === 'dark'
                    ? 'bg-gradient-to-br from-cyan-950/40 via-zinc-900/90 to-blue-950/30 border-cyan-500/50 shadow-lg shadow-cyan-950/30'
                    : 'bg-gradient-to-br from-cyan-50 via-white to-blue-50 border-cyan-600/40 shadow-md'
                  : theme === 'dark'
                    ? 'bg-zinc-900/40 border-zinc-800'
                    : 'bg-white/60 border-zinc-200'
              }`}>
                {characterLock?.enabled && (
                  <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
                )}

                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-all ${
                      characterLock?.enabled
                        ? 'bg-cyan-500 text-zinc-950 shadow-md shadow-cyan-500/30 font-bold'
                        : 'bg-zinc-800/60 text-zinc-400'
                    }`}>
                      <Lock size={20} className={characterLock?.enabled ? 'animate-pulse' : ''} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-base flex items-center gap-2">
                          Character Blueprint Lock
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 font-mono font-bold uppercase tracking-wider">
                            Prancha de Construção
                          </span>
                        </h3>
                      </div>
                      <p className={`${themeClasses.textMuted} text-xs mt-0.5`}>
                        Força o gerador a usar a imagem da prancha como autoridade anatômica absoluta antes de criar a cena.
                      </p>
                    </div>
                  </div>

                  {/* Toggle Switch */}
                  <button
                    type="button"
                    onClick={() => setCharacterLock?.(prev => ({ ...prev, enabled: !prev.enabled }))}
                    className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      characterLock?.enabled ? 'bg-cyan-500' : 'bg-zinc-700/50'
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                        characterLock?.enabled ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                {/* Controles expandidos quando ativado */}
                {characterLock?.enabled && (
                  <div className="space-y-4 pt-4 border-t border-cyan-500/20 animate-in fade-in slide-in-from-top-2 duration-200">
                    
                    {/* Seletor de Motor / IA Alvo */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className="block text-xs font-bold uppercase tracking-wider opacity-90 flex items-center gap-1.5 text-cyan-400">
                          <Sparkles size={13} />
                          Motor de IA Alvo (Otimização Semântica)
                        </label>
                        <span className="text-[10px] text-zinc-400 font-mono">
                          {CHARACTER_TARGET_AIS.find(a => a.id === (characterLock.targetAI || 'general'))?.desc}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                        {CHARACTER_TARGET_AIS.map(ai => {
                          const isSelected = (characterLock.targetAI || 'general') === ai.id;
                          return (
                            <button
                              key={ai.id}
                              type="button"
                              onClick={() => setCharacterLock?.(prev => ({ ...prev, targetAI: ai.id }))}
                              className={`p-2.5 rounded-xl text-left transition-all border relative flex flex-col justify-between ${
                                isSelected
                                  ? 'bg-cyan-500 text-zinc-950 border-cyan-300 shadow-md shadow-cyan-500/20 font-bold'
                                  : theme === 'dark'
                                    ? 'bg-zinc-900/60 border-zinc-800 hover:border-zinc-700 text-zinc-300'
                                    : 'bg-white border-zinc-200 hover:border-zinc-300 text-zinc-700'
                              }`}
                            >
                              <div className="text-xs leading-tight mb-1">{ai.label}</div>
                              <span className={`text-[9px] px-1.5 py-0.5 rounded font-mono uppercase tracking-wider self-start ${
                                isSelected ? 'bg-zinc-950/20 text-zinc-950 font-bold' : 'bg-cyan-500/10 text-cyan-400'
                              }`}>
                                {ai.badge}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Nome do Personagem */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider mb-1.5 opacity-80">
                          Nome do Personagem (opcional)
                        </label>
                        <input
                          type="text"
                          value={characterLock.characterName}
                          onChange={(e) => setCharacterLock?.(prev => ({ ...prev, characterName: e.target.value }))}
                          placeholder="Ex: Nina, Detetive Miller..."
                          className={`w-full px-4 py-2.5 rounded-xl border outline-none text-sm ${themeClasses.input} focus:ring-2 focus:ring-cyan-500/30`}
                        />
                      </div>

                      {/* Nível de Fidelidade (Strict vs Balanced) */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider mb-1.5 opacity-80">
                          Nível de Fidelidade à Prancha
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setCharacterLock?.(prev => ({ ...prev, fidelity: 'strict' }))}
                            className={`py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 border ${
                              characterLock.fidelity === 'strict'
                                ? 'bg-cyan-500 text-zinc-950 border-cyan-400 shadow-sm'
                                : 'bg-black/10 border-black/5 hover:bg-black/20 text-zinc-400'
                            }`}
                          >
                            🔒 STRICT (100%)
                          </button>
                          <button
                            type="button"
                            onClick={() => setCharacterLock?.(prev => ({ ...prev, fidelity: 'balanced' }))}
                            className={`py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 border ${
                              characterLock.fidelity === 'balanced'
                                ? 'bg-cyan-500 text-zinc-950 border-cyan-400 shadow-sm'
                                : 'bg-black/10 border-black/5 hover:bg-black/20 text-zinc-400'
                            }`}
                          >
                            ⚖️ BALANCED
                          </button>
                        </div>
                        <p className="text-[10px] text-zinc-400 mt-1">
                          {characterLock.fidelity === 'strict'
                            ? 'Fidelidade estrutural máxima: proporções, crânio e linhas de construção rígidas.'
                            : 'Fidelidade anatômica com adaptação fluida a poses e luzes dinâmicas.'}
                        </p>
                      </div>
                    </div>

                    {/* URL da Imagem da Prancha (especialmente útil para Midjourney --cref ou referências web) */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider mb-1.5 opacity-80 flex items-center justify-between">
                        <span className="flex items-center gap-1">
                          <Link2 size={13} className="text-cyan-400" />
                          Link / URL da Imagem da Prancha (opcional)
                        </span>
                        <span className="text-[10px] text-zinc-400 font-normal lowercase">Gera automaticamente flag no Midjourney (--cref)</span>
                      </label>
                      <input
                        type="url"
                        value={characterLock.blueprintUrl || ''}
                        onChange={(e) => setCharacterLock?.(prev => ({ ...prev, blueprintUrl: e.target.value }))}
                        placeholder="https://cdn.midjourney.com/... ou link de sua imagem hospedada"
                        className={`w-full px-4 py-2.5 rounded-xl border outline-none text-xs font-mono ${themeClasses.input} focus:ring-2 focus:ring-cyan-500/30`}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Traços Físicos e Anatômicos Base */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider mb-1.5 opacity-80">
                          Anatomia Base (Idade / Etnia / Cabelo)
                        </label>
                        <input
                          type="text"
                          value={characterLock.physicalTraits || ''}
                          onChange={(e) => setCharacterLock?.(prev => ({ ...prev, physicalTraits: e.target.value }))}
                          placeholder="Ex: 30yo latino male, sharp jawline, messy dark hair..."
                          className={`w-full px-4 py-2.5 rounded-xl border outline-none text-xs ${themeClasses.input} focus:ring-2 focus:ring-cyan-500/30`}
                        />
                      </div>

                      {/* Traje / Roupa Base */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider mb-1.5 opacity-80">
                          Vestimenta / Figurino Padrão (opcional)
                        </label>
                        <input
                          type="text"
                          value={characterLock.baseOutfit || ''}
                          onChange={(e) => setCharacterLock?.(prev => ({ ...prev, baseOutfit: e.target.value }))}
                          placeholder="Ex: vintage leather trench coat, turtleneck sweater..."
                          className={`w-full px-4 py-2.5 rounded-xl border outline-none text-xs ${themeClasses.input} focus:ring-2 focus:ring-cyan-500/30`}
                        />
                      </div>
                    </div>

                    {/* Traços Obrigatórios / Distinctive Features */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider mb-1.5 opacity-80">
                        Marcas Distintas Obrigatórias (opcional)
                      </label>
                      <input
                        type="text"
                        value={characterLock.distinctiveFeatures || ''}
                        onChange={(e) => setCharacterLock?.(prev => ({ ...prev, distinctiveFeatures: e.target.value }))}
                        placeholder="Ex: cicatriz no supercílio, orelhas pontudas, mecha branca no cabelo, óculos redondos..."
                        className={`w-full px-4 py-2.5 rounded-xl border outline-none text-xs ${themeClasses.input} focus:ring-2 focus:ring-cyan-500/30`}
                      />
                    </div>

                    {/* Trava de Proteção Anatômica no Prompt Negativo */}
                    <div className="flex items-center justify-between p-3 rounded-xl bg-cyan-950/20 border border-cyan-500/20">
                      <div className="flex items-center gap-2">
                        <ShieldCheck size={16} className="text-cyan-400" />
                        <div>
                          <span className="text-xs font-bold block text-zinc-200">
                            Blindagem Anatômica no Prompt Negativo
                          </span>
                          <span className="text-[10px] text-zinc-400 block">
                            Injeta termos como <code>--no altered face, deformed facial bones, morphed identity</code>
                          </span>
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        checked={characterLock.protectAnatomyNegative !== false}
                        onChange={(e) => setCharacterLock?.(prev => ({ ...prev, protectAnatomyNegative: e.target.checked }))}
                        className="w-4 h-4 rounded text-cyan-500 accent-cyan-500 cursor-pointer"
                      />
                    </div>

                    {/* Guia Rápido de Uso nos Geradores */}
                    <div className="p-3.5 rounded-2xl bg-cyan-950/20 border border-cyan-500/20 text-xs space-y-2">
                      <div className="flex items-center gap-1.5 font-bold text-cyan-400">
                        <Info size={14} />
                        <span>Instruções Rápidas por Gerador:</span>
                      </div>
                      <ul className="list-disc list-inside text-[11px] text-zinc-300 space-y-1 opacity-90 leading-relaxed">
                        <li><strong>Nano Banana (Gemini):</strong> Anexe a prancha de construção como imagem de referência e envie com o prompt narrativo do ShotCraft.</li>
                        <li><strong>Midjourney:</strong> Cole a URL da prancha acima para injetar <code className="text-cyan-300 font-mono">--cref &lt;URL&gt; --cw 100</code> no prompt final.</li>
                        <li><strong>FLUX / Stable Diffusion:</strong> Utilize a prancha no campo de <em>IP-Adapter / ControlNet Reference</em> junto ao prompt positivo.</li>
                        <li><strong>ChatGPT / DALL-E:</strong> Faça upload da prancha no chat e envie com o prompt completo.</li>
                      </ul>
                    </div>
                  </div>
                )}
              </div>

              {/* Diretor Master Premium */}
              <div className={`p-6 rounded-3xl border relative overflow-hidden ${
                theme === 'dark' 
                  ? 'bg-zinc-900/80 border-amber-500/30 shadow-xl' 
                  : 'bg-white/90 border-amber-500/40 shadow-md'
              }`}>
                {/* Background Glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">🎬</span>
                    <div>
                      <h3 className="font-bold text-base flex items-center gap-1.5">
                        Master Cinematic Director 
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-yellow-600 text-zinc-950 font-black tracking-wider uppercase">
                          Premium
                        </span>
                      </h3>
                      <p className={`text-xs mt-0.5 ${theme === 'dark' ? 'text-zinc-300' : 'text-zinc-600'}`}>
                        O Diretor de Fotografia e Arte automatiza todo o setup do app baseado na sua ideia ou imagem de referência.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Seleção de Modo do Diretor Master */}
                <div className="flex gap-2 border-b border-zinc-200/40 dark:border-zinc-800/60 pb-2 mb-4">
                  <button
                    type="button"
                    onClick={() => setMasterMode('text')}
                    className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                      masterMode === 'text'
                        ? 'bg-amber-500 text-zinc-950 shadow-sm'
                        : `${theme === 'dark' ? 'text-zinc-300 hover:text-white bg-zinc-800/40' : 'text-zinc-700 hover:text-zinc-950 bg-zinc-100'}`
                    }`}
                  >
                    💡 Descrever Ideia (Texto)
                  </button>
                  <button
                    type="button"
                    onClick={() => setMasterMode('image')}
                    className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                      masterMode === 'image'
                        ? 'bg-amber-500 text-zinc-950 shadow-sm'
                        : `${theme === 'dark' ? 'text-zinc-300 hover:text-white bg-zinc-800/40' : 'text-zinc-700 hover:text-zinc-950 bg-zinc-100'}`
                    }`}
                  >
                    📸 Imagem de Referência (Modo Mestre)
                  </button>
                </div>

                {masterMode === 'text' ? (
                  // Aba Texto (Premium)
                  !isPremium ? (
                    <div className="relative p-6 rounded-2xl border border-amber-500/25 bg-zinc-950/80 dark:bg-zinc-950/90 shadow-inner flex flex-col items-center gap-4 text-center">
                      <p className="text-xs sm:text-sm max-w-lg text-zinc-200 dark:text-zinc-100 font-medium leading-relaxed">
                        Escreva um conceito simples (como <span className="text-amber-400 font-bold">"guerreiro medieval na neve"</span>) e o <strong className="text-white font-bold">Especialista Master</strong> configurará todo o aplicativo (câmera, lente, iluminação, paleta 60-30-10, estilos e texturas) de forma otimizada para você, além de explicar detalhadamente cada decisão.
                      </p>
                      <button
                        onClick={() => setShowPremiumUpgradeModal(true)}
                        className="px-6 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 text-zinc-950 font-black text-xs uppercase tracking-wider rounded-xl shadow-lg hover:from-amber-400 hover:to-amber-500 transition-all transform active:scale-95 flex items-center gap-2"
                      >
                        <span>💎</span> Ativar Acesso Premium (R$ 29,90)
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex flex-col sm:flex-row gap-3">
                        <input 
                          type="text"
                          value={masterInputText}
                          onChange={(e) => setMasterInputText(e.target.value)}
                          placeholder="Ex: Um astronauta caminhando em uma floresta rosa alienígena ao pôr do sol..."
                          className={`flex-1 px-4 py-3 rounded-xl border outline-none text-sm ${themeClasses.input}`}
                          disabled={isAnalyzingMaster}
                        />
                        <button
                          onClick={() => handleAskMasterDirector(masterInputText)}
                          disabled={isAnalyzingMaster || !masterInputText.trim()}
                          className="px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-zinc-950 font-black text-xs uppercase tracking-wider rounded-xl shadow-md transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2"
                        >
                          {isAnalyzingMaster && <Loader2 size={14} className="animate-spin text-zinc-950" />}
                          <span>{isAnalyzingMaster ? 'Invocando...' : 'Invocar Diretor 🎬'}</span>
                        </button>
                      </div>
                    </div>
                  )
                ) : (
                  // Aba Imagem (Modo Mestre) - Liberada para todos
                  <div className="space-y-4">
                    <div className="relative group min-h-[140px]">
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleAnalyzeReference(file);
                        }}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        disabled={isAnalyzing}
                      />
                      <div className={`p-6 rounded-2xl border-2 border-dashed transition-all flex flex-col items-center justify-center gap-3 text-center ${
                        isAnalyzing 
                          ? 'border-indigo-500 bg-indigo-500/5' 
                          : 'border-zinc-200 dark:border-zinc-800 hover:border-indigo-400 hover:bg-zinc-900/10'
                      }`}>
                        {isAnalyzing ? (
                          <div key="analyzing" className="contents">
                            <div className="relative">
                              <Loader2 size={32} className="text-indigo-500 animate-spin" />
                              <ImageIcon size={16} className="absolute inset-0 m-auto text-indigo-300" />
                            </div>
                            <div>
                              <div className="font-bold text-indigo-500 text-sm">Mestre IA Analisando...</div>
                              <p className="text-[10px] text-zinc-400 mt-0.5">Identificando estilos, luz e composição da imagem</p>
                            </div>
                          </div>
                        ) : (
                          <div key="idle" className="contents">
                            <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center group-hover:scale-105 transition-all shadow-inner">
                              <Upload size={18} className="text-zinc-400 group-hover:text-indigo-500 transition-colors" />
                            </div>
                            <div>
                              <div className="font-bold text-zinc-300 text-xs">Arraste ou clique para upload</div>
                              <p className="text-[9px] text-zinc-500 mt-0.5">Formatos suportados: PNG, JPG, WEBP</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="h-[1px] bg-zinc-200 dark:bg-zinc-800/60 flex-1" />
                      <span className="text-[10px] uppercase font-bold text-zinc-500">ou insira a URL da imagem</span>
                      <div className="h-[1px] bg-zinc-200 dark:bg-zinc-800/60 flex-1" />
                    </div>

                    <div className="flex gap-2">
                      <input 
                        type="text"
                        placeholder="Insira o link da imagem (ex: https://site.com/imagem.jpg)"
                        value={imageUrlInput}
                        onChange={(e) => setImageUrlInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && imageUrlInput.trim() && !isAnalyzing) {
                            handleAnalyzeReference(imageUrlInput.trim());
                          }
                        }}
                        className={`flex-1 px-4 py-2.5 rounded-xl border outline-none text-xs ${themeClasses.input}`}
                        disabled={isAnalyzing}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (imageUrlInput.trim()) {
                            handleAnalyzeReference(imageUrlInput.trim());
                          }
                        }}
                        disabled={isAnalyzing || !imageUrlInput.trim()}
                        className="px-5 py-2.5 bg-zinc-800 dark:bg-zinc-700 hover:bg-zinc-700 text-white font-bold text-xs rounded-xl shadow-sm transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-1.5"
                      >
                        {isAnalyzing && <Loader2 size={12} className="animate-spin" />}
                        <span>{isAnalyzing ? 'Analisando' : 'Analisar'}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Clima & Sensações Rápidas (Tags Visuais) */}
              <div className="border-t border-zinc-200/50 dark:border-zinc-800/50 pt-6 space-y-4">
                <div>
                  <h3 className="font-bold text-base flex items-center gap-2">
                    <span>✨</span> Clima & Sensações Rápidas
                  </h3>
                  <p className={`${themeClasses.textMuted} text-xs`}>
                    Selecione um tom emocional para pré-configurar enquadramentos, luzes e ângulos de forma automatizada.
                  </p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {VISUAL_TAGS.map((tag) => (
                    <button
                      key={tag.id}
                      onClick={() => handleApplyVisualTag(tag)}
                      className={`group p-3 rounded-xl border text-left transition-all ${
                        themeClasses.option + ' hover:border-[#8b5a2b]/60 hover:bg-[#8b5a2b]/5 active:scale-[0.98]'
                      }`}
                      title={tag.description}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-lg">{tag.icon}</span>
                        <span className="font-bold text-xs">{tag.label}</span>
                      </div>
                      <div className={`text-[10px] leading-tight opacity-65 group-hover:opacity-100 ${themeClasses.textMuted}`}>
                        {tag.description}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <button 
                  onClick={() => setActiveStep(1)}
                  className={`w-full sm:w-auto text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg ${themeClasses.accent}`}
                >
                  Próximo Passo <ChevronRight size={18} />
                </button>
              </div>
            </div>
          )}

          {activeStep > 0 && activeStep < 12 && activeStep !== 8 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">{steps[activeStep].title}</h2>
                <p className={`${themeClasses.textMuted} text-sm`}>Escolha uma opção técnica para refinar a composição.</p>
              </div>
              
              {activeStep === 9 || activeStep === 10 || activeStep === 2 || activeStep === 3 || activeStep === 4 || activeStep === 5 || activeStep === 6 || activeStep === 7 || activeStep === 11 ? (
                <div className="space-y-3">
                  {Array.from(new Set(getCurrentOptions(activeStep).map(s => s.subCategory))).filter(Boolean).map(subCat => (
                    <div key={subCat} className={`border rounded-2xl transition-colors ${themeClasses.card} ${
                      expandedCategory === subCat ? 'overflow-visible' : 'overflow-hidden'
                    }`}>
                      <button
                        onClick={() => setExpandedCategory(expandedCategory === subCat ? null : subCat)}
                        className="w-full px-6 py-4 flex items-center justify-between hover:bg-black/5 transition-colors"
                      >
                        <span className="font-bold text-sm tracking-tight">{subCat}</span>
                        <ChevronDown 
                          size={18} 
                          className={`transition-transform duration-300 ${expandedCategory === subCat ? 'rotate-180' : ''}`} 
                        />
                      </button>
                      <AnimatePresence>
                        {expandedCategory === subCat && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <div className="px-6 pb-6 pt-2 grid grid-cols-2 sm:grid-cols-3 gap-3">
                              {getCurrentOptions(activeStep).filter(s => s.subCategory === subCat).map((option) => {
                                const isSelected = (option.category === 'style' || option.category === 'detail')
                                  ? (selections[option.category as keyof SelectionState] as string[]).includes(option.id)
                                  : selections[option.category as keyof SelectionState] === option.id;
                                
                                return (
                                  <div
                                    key={option.id}
                                    role="button"
                                    tabIndex={0}
                                    onMouseEnter={() => setHoveredOption(option.id)}
                                    onMouseLeave={() => setHoveredOption(null)}
                                    onClick={() => handleSelect(option.category, option.id)}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter' || e.key === ' ') {
                                        handleSelect(option.category, option.id);
                                      }
                                    }}
                                    className={`cursor-pointer group relative p-4 rounded-xl border text-left transition-all ${
                                      (option.category === 'style' || option.image) ? '' : 'overflow-hidden'
                                    } ${
                                      isSelected
                                        ? themeClasses.optionActive + ' ring-4 ring-[#8b5a2b]/10'
                                        : themeClasses.option + ' hover:border-[#8b5a2b]/40'
                                    }`}
                                  >
                                    <div className="font-bold text-xs mb-1">{option.label}</div>
                                    <div className={`text-[10px] leading-tight opacity-75 ${isSelected ? 'text-white/80' : themeClasses.textMuted}`}>
                                      {option.prompt}
                                    </div>
                                    {isSelected && (
                                      <div className="absolute top-2 right-2">
                                        <Check size={12} className="text-white" />
                                      </div>
                                    )}
                                    {/* Zoom Icon Button for Styles/Images */}
                                    {(option.image || option.category === 'style') && (
                                      <button
                                        type="button"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          setSelectedZoomImage({
                                            src: option.image || `/images/styles/${option.id}.png`,
                                            label: option.label,
                                            prompt: option.prompt
                                          });
                                        }}
                                        className={`absolute bottom-2 right-2 p-1 rounded-lg border transition-all z-20 ${
                                          isSelected
                                            ? 'bg-white/20 border-white/20 text-white hover:bg-white/30'
                                            : theme === 'dark'
                                            ? 'bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-400 hover:text-white'
                                            : 'bg-white border-zinc-200 hover:bg-zinc-100 text-zinc-600 hover:text-black'
                                        } opacity-0 group-hover:opacity-100 shadow-sm`}
                                        title="Visualizar demonstração ampliada"
                                      >
                                        <ZoomIn size={12} />
                                      </button>
                                    )}
                                    {/* Preview Image on Hover */}
                                    <AnimatePresence>
                                      {hoveredOption === option.id && (option.image || option.category === 'style') && (
                                        <motion.div 
                                          initial={{ opacity: 0, scale: 0.9, y: 10 }}
                                          animate={{ opacity: 1, scale: 1, y: 0 }}
                                          exit={{ opacity: 0, scale: 0.9, y: 10 }}
                                          transition={{ duration: 0.15 }}
                                          className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-3 z-50 w-48 h-48 rounded-2xl border-4 ${
                                            theme === 'dark' ? 'border-indigo-500' : 'border-[#8b5a2b]'
                                          } shadow-2xl pointer-events-none overflow-hidden bg-zinc-950`}
                                        >
                                          <img 
                                            src={option.image || `/images/styles/${option.id}.png`} 
                                            alt={option.label} 
                                            className="w-full h-full object-cover" 
                                            onError={(e) => {
                                              (e.target as HTMLImageElement).src = '/images/styles/default.png';
                                            }}
                                          />
                                        </motion.div>
                                      )}
                                    </AnimatePresence>
                                  </div>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {getCurrentOptions(activeStep).map((option) => {
                        const isSelected = (option.category === 'style' || option.category === 'detail')
                          ? (selections[option.category as keyof SelectionState] as string[]).includes(option.id)
                          : selections[option.category as keyof SelectionState] === option.id;

                        return (
                          <div
                            key={option.id}
                            role="button"
                            tabIndex={0}
                            onMouseEnter={() => setHoveredOption(option.id)}
                            onMouseLeave={() => setHoveredOption(null)}
                            onClick={() => handleSelect(option.category, option.id)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                handleSelect(option.category, option.id);
                              }
                            }}
                            className={`cursor-pointer group relative p-4 rounded-2xl border text-left transition-all ${
                              (option.category === 'style' || option.image) ? '' : 'overflow-hidden'
                            } ${
                              isSelected
                                ? themeClasses.optionActive + ' ring-4 ring-[#8b5a2b]/10'
                                : themeClasses.option + ' hover:border-[#8b5a2b]/40'
                            }`}
                          >
                            <div className="font-bold text-sm mb-1">{option.label}</div>
                            <div className={`text-[10px] leading-tight opacity-60 ${isSelected ? 'text-white/80' : themeClasses.textMuted}`}>
                              {option.prompt}
                            </div>
                            {isSelected && (
                              <div className="absolute top-2 right-2">
                                <Check size={14} className="text-white" />
                              </div>
                            )}
                            {/* Zoom Icon Button for Styles/Images */}
                            {(option.image || option.category === 'style') && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedZoomImage({
                                    src: option.image || `/images/styles/${option.id}.png`,
                                    label: option.label,
                                    prompt: option.prompt
                                  });
                                }}
                                className={`absolute bottom-2 right-2 p-1 rounded-lg border transition-all z-20 ${
                                  isSelected
                                    ? 'bg-white/20 border-white/20 text-white hover:bg-white/30'
                                    : theme === 'dark'
                                    ? 'bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-400 hover:text-white'
                                    : 'bg-white border-zinc-200 hover:bg-zinc-100 text-zinc-600 hover:text-black'
                                } opacity-0 group-hover:opacity-100 shadow-sm`}
                                title="Visualizar demonstração ampliada"
                              >
                                <ZoomIn size={12} />
                              </button>
                            )}
                            {/* Preview Image on Hover */}
                            <AnimatePresence>
                              {hoveredOption === option.id && (option.image || option.category === 'style') && (
                                <motion.div 
                                  initial={{ opacity: 0, scale: 0.9, y: 10 }}
                                  animate={{ opacity: 1, scale: 1, y: 0 }}
                                  exit={{ opacity: 0, scale: 0.9, y: 10 }}
                                  transition={{ duration: 0.15 }}
                                  className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-3 z-50 w-48 h-48 rounded-2xl border-4 ${
                                    theme === 'dark' ? 'border-indigo-500' : 'border-[#8b5a2b]'
                                  } shadow-2xl pointer-events-none overflow-hidden bg-zinc-950`}
                                >
                                  <img 
                                    src={option.image || `/images/styles/${option.id}.png`} 
                                    alt={option.label} 
                                    className="w-full h-full object-cover" 
                                    onError={(e) => {
                                      (e.target as HTMLImageElement).src = '/images/styles/default.png';
                                    }}
                                  />
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                  </div>

                  {/* Custom Aspect Ratio Input */}
                  {activeStep === 1 && selections.aspect === 'custom' && (
                    <div className="p-6 bg-black/5 rounded-2xl border border-black/10 animate-in fade-in slide-in-from-top-2">
                      <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-3">
                        Proporção Customizada (W:H)
                      </label>
                      <div className="flex items-center gap-4">
                        <input 
                          type="text"
                          value={customAspect}
                          onChange={(e) => setCustomAspect(e.target.value)}
                          placeholder="ex: 1:5"
                          className={`flex-1 px-4 py-3 rounded-xl border outline-none focus:ring-2 focus:ring-[#8b5a2b]/20 text-lg font-mono ${themeClasses.input}`}
                        />
                        <div className="text-xs text-zinc-500 max-w-[150px] italic">
                          Ideal para quadros verticais ou horizontais extremos em quadrinhos.
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="flex justify-between pt-8 mt-auto">
                <button 
                  onClick={() => setActiveStep(activeStep - 1)}
                  className={`${themeClasses.textMuted} hover:text-black/80 px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all`}
                >
                  <ChevronLeft size={18} /> Voltar
                </button>
                <button 
                  onClick={() => setActiveStep(activeStep + 1)}
                  className={`text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg ${themeClasses.accent}`}
                >
                  Próximo Passo <ChevronRight size={18} />
                </button>
              </div>
            </div>
          )}
          
          {activeStep === 8 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 flex-1 flex flex-col justify-between">
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Colorização e Paletas</h2>
                  <p className={`${themeClasses.textMuted} text-sm`}>
                    Defina referências de cores para seu prompt ou copie imagens de paletas prontas para seu software de desenho.
                  </p>
                </div>

                {/* Tabs */}
                <div className="flex flex-wrap gap-2 p-1.5 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl max-w-4xl">
                  <button
                    type="button"
                    onClick={() => setColorMode('cinematic')}
                    className={`flex-1 min-w-[140px] py-2 px-3 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 ${
                      colorMode === 'cinematic'
                        ? themeClasses.optionActive + ' shadow-md'
                        : 'opacity-60 hover:opacity-100'
                    }`}
                  >
                    <Clapperboard size={14} className="text-amber-500" />
                    <span>Direção & Grading</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setColorMode('extract')}
                    className={`flex-1 py-2 px-3 rounded-xl font-bold text-xs sm:text-sm transition-all ${
                      colorMode === 'extract'
                        ? themeClasses.optionActive + ' shadow-md'
                        : 'opacity-60 hover:opacity-100'
                    }`}
                  >
                    Extrair Cores
                  </button>
                  <button
                    type="button"
                    onClick={() => setColorMode('presets')}
                    className={`flex-1 py-2 px-3 rounded-xl font-bold text-xs sm:text-sm transition-all ${
                      colorMode === 'presets'
                        ? themeClasses.optionActive + ' shadow-md'
                        : 'opacity-60 hover:opacity-100'
                    }`}
                  >
                    Paletas
                  </button>
                  <button
                    type="button"
                    onClick={() => setColorMode('luts')}
                    className={`flex-1 py-2 px-3 rounded-xl font-bold text-xs sm:text-sm transition-all ${
                      colorMode === 'luts'
                        ? themeClasses.optionActive + ' shadow-md'
                        : 'opacity-60 hover:opacity-100'
                    }`}
                  >
                    LUTs de Cor
                  </button>
                  <button
                    type="button"
                    onClick={() => setColorMode('techniques')}
                    className={`flex-1 py-2 px-3 rounded-xl font-bold text-xs sm:text-sm transition-all ${
                      colorMode === 'techniques'
                        ? themeClasses.optionActive + ' shadow-md'
                        : 'opacity-60 hover:opacity-100'
                    }`}
                  >
                    Guia de Técnicas
                  </button>
                </div>

                {/* Cinematic Grading & Visual Direction Studio */}
                {colorMode === 'cinematic' && (
                  <CinematicGradingStudio
                    selections={selections}
                    setSelections={setSelections}
                    theme={theme}
                    themeClasses={themeClasses}
                    addToast={addToast}
                  />
                )}

                {/* Extract Tab Content */}
                {colorMode === 'extract' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Left side: Upload area */}
                    <div className="space-y-4">
                      <label className="block text-xs font-bold uppercase tracking-widest opacity-60">
                        Upload de Imagem Referência
                      </label>
                      <div 
                        className={`border-2 border-dashed rounded-3xl p-8 text-center transition-all relative overflow-hidden flex flex-col items-center justify-center min-h-[220px] ${
                          tempImageSrc ? 'border-[#8b5a2b]/40' : 'border-zinc-300 dark:border-zinc-700 hover:border-[#8b5a2b]/30'
                        }`}
                      >
                        {tempImageSrc ? (
                          <>
                            <img 
                              src={tempImageSrc} 
                              alt="Preview" 
                              className="absolute inset-0 w-full h-full object-cover brightness-50 cursor-pointer transition-transform duration-300 hover:scale-105" 
                              onClick={() => setIsPickerModalOpen(true)}
                              title="Clique para abrir o conta-gotas interativo"
                            />
                            <div className="relative z-10 flex flex-col items-center gap-2.5 p-4">
                              <span className="text-white text-xs font-bold bg-black/70 px-3 py-1 rounded-full backdrop-blur-md border border-white/10 flex items-center gap-1.5 shadow-md">
                                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                                Imagem Carregada
                              </span>

                              <div className="flex items-center gap-2 mt-1">
                                <button
                                  type="button"
                                  onClick={() => setIsPickerModalOpen(true)}
                                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-xl flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95 border border-indigo-400/30"
                                  title="Abrir conta-gotas para inspecionar e escolher cores"
                                >
                                  <Pipette size={14} />
                                  <span>Conta-gotas</span>
                                </button>
                                
                                <button 
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setTempImageSrc(null);
                                    setSelections((prev: any) => ({ ...prev, colorPalette: [], colorPaletteId: '' }));
                                  }}
                                  className="p-2 bg-rose-500/80 hover:bg-rose-600 text-white rounded-xl transition-colors shadow-lg"
                                  title="Remover imagem"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>

                              <button
                                type="button"
                                onClick={() => setIsPickerModalOpen(true)}
                                className="text-[11px] text-zinc-300 hover:text-white underline underline-offset-2 transition-colors cursor-pointer mt-0.5"
                              >
                                Clique para inspecionar com a lupa
                              </button>
                            </div>
                          </>
                        ) : (
                          <>
                            <input 
                              type="file" 
                              accept="image/*" 
                              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) handleColorImageUpload(file);
                              }}
                            />
                            <div className="flex flex-col items-center gap-3 w-full h-full py-6 pointer-events-none">
                              <div className="p-4 bg-[#8b5a2b]/10 text-[#8b5a2b] rounded-2xl">
                                {isExtractingColors ? <Loader2 className="animate-spin" size={24} /> : <Upload size={24} />}
                              </div>
                              <div>
                                <span className="font-bold text-sm block">Clique para fazer upload</span>
                                <span className="text-xs text-zinc-400">Arraste e solte uma imagem aqui</span>
                              </div>
                            </div>
                          </>
                        )}
                      </div>

                      {/* URL de imagem alternativa */}
                      {!tempImageSrc && (
                        <div className="space-y-2">
                          <label className="block text-[10px] font-black uppercase tracking-wider text-zinc-500">
                            Ou use a URL de uma imagem
                          </label>
                          <div className="flex gap-2">
                            <input
                              type="url"
                              value={imageUrl}
                              onChange={(e) => setImageUrl(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' && imageUrl.trim() && !isExtractingColors) {
                                  handleLoadColorImageUrl();
                                }
                              }}
                              placeholder="Cole o link da imagem (ex: https://site.com/foto.jpg)"
                              disabled={isExtractingColors}
                              className={`flex-1 px-4 py-3 text-xs rounded-xl border outline-none focus:ring-2 focus:ring-[#8b5a2b]/20 ${themeClasses.input}`}
                            />
                            <button
                              type="button"
                              onClick={handleLoadColorImageUrl}
                              disabled={isExtractingColors || !imageUrl.trim()}
                              className={`px-4 py-3 rounded-xl text-xs font-bold text-white transition-all flex items-center gap-2 ${themeClasses.accent} disabled:opacity-50`}
                            >
                              {isExtractingColors ? (
                                <>
                                  <Loader2 className="animate-spin" size={14} />
                                  <span>Carregando...</span>
                                </>
                              ) : (
                                <span>Carregar</span>
                              )}
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Selector for the number of colors */}
                      <div className={`p-4 rounded-2xl border ${themeClasses.card} space-y-3`}>
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-bold uppercase tracking-wider opacity-70">
                            Quantidade de Cores a Extrair
                          </span>
                          <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-indigo-500/10 text-indigo-500 dark:text-indigo-400 border border-indigo-500/20 font-mono">
                            {colorCount} {colorCount === 1 ? 'cor' : 'cores'}
                          </span>
                        </div>
                        <div className="flex items-center gap-4">
                          <button
                            type="button"
                            onClick={() => setColorCount(prev => Math.max(1, prev - 1))}
                            disabled={colorCount <= 1}
                            className={`w-8 h-8 rounded-lg border flex items-center justify-center font-bold text-sm transition-all hover:bg-black/5 dark:hover:bg-white/5 active:scale-95 disabled:opacity-40 disabled:pointer-events-none ${themeClasses.option}`}
                          >
                            -
                          </button>
                          <input
                            type="range"
                            min="1"
                            max="16"
                            value={colorCount}
                            onChange={(e) => setColorCount(parseInt(e.target.value))}
                            className="flex-1 accent-indigo-500 cursor-pointer h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-lg appearance-none"
                          />
                          <button
                            type="button"
                            onClick={() => setColorCount(prev => Math.min(16, prev + 1))}
                            disabled={colorCount >= 16}
                            className={`w-8 h-8 rounded-lg border flex items-center justify-center font-bold text-sm transition-all hover:bg-black/5 dark:hover:bg-white/5 active:scale-95 disabled:opacity-40 disabled:pointer-events-none ${themeClasses.option}`}
                          >
                            +
                          </button>
                        </div>
                        <div className="flex justify-between text-[9px] text-zinc-400 font-mono">
                          <span>1 cor</span>
                          <span>5</span>
                          <span>10</span>
                          <span>16 cores max</span>
                        </div>
                      </div>
                    </div>

                    {/* Right side: Extracted colors */}
                    <div className="space-y-4 flex flex-col justify-between">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-widest opacity-60 mb-3">
                          Paleta de Cores Extraída
                        </label>

                        {selections.colorPalette && selections.colorPalette.length > 0 ? (
                          <div className="space-y-4">
                            {/* Color bar preview */}
                            <div className="flex h-14 w-full rounded-2xl overflow-hidden shadow-inner border border-black/10">
                              {selections.colorPalette.map((color: string, index: number) => (
                                <div 
                                  key={index} 
                                  className="flex-1 transition-all hover:flex-[1.3] relative group"
                                  style={{ backgroundColor: color }}
                                >
                                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[9px] font-mono bg-black/85 text-white px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                    {color}
                                  </span>
                                </div>
                              ))}
                            </div>

                            {/* Color specs */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[220px] overflow-y-auto pr-1">
                              {selections.colorPalette.map((color: string, index: number) => {
                                const rgb = hexToRgb(color);
                                const cmyk = rgbToCmyk(rgb.r, rgb.g, rgb.b);
                                return (
                                  <div key={index} className={`p-3 rounded-2xl border ${themeClasses.card} flex items-center gap-3`}>
                                    <div className="w-10 h-10 rounded-xl shadow-sm border border-black/10" style={{ backgroundColor: color }} />
                                    <div className="flex-1 min-w-0">
                                      <div className="font-mono text-[10px] font-black uppercase text-[#8b5a2b]">HEX: {color}</div>
                                      <div className="text-[9px] font-mono opacity-60">RGB: {rgb.r}, {rgb.g}, {rgb.b}</div>
                                      <div className="text-[9px] font-mono opacity-60">CMYK: {cmyk.c}%, {cmyk.m}%, {cmyk.y}%, {cmyk.k}%</div>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center justify-center p-8 bg-black/5 dark:bg-white/5 rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 min-h-[140px] text-center text-zinc-400 text-xs">
                            <ImageIcon size={32} className="mb-2 opacity-40 animate-pulse" />
                            <span>Envie uma imagem para gerar automaticamente sua paleta de cores.</span>
                          </div>
                        )}
                      </div>

                      {selections.colorPalette && selections.colorPalette.length > 0 && (
                        <div className="mt-4 p-4 border border-zinc-200 dark:border-zinc-800/80 rounded-2xl bg-black/5 dark:bg-white/5 space-y-3">
                          <div className="flex justify-between items-center">
                            <label className="block text-[10px] font-black uppercase tracking-wider text-zinc-500">
                              Salvar Paleta Personalizada
                            </label>
                            <span className="text-[10px] text-zinc-400 font-mono">
                              {selections.colorPalette.length} cores
                            </span>
                          </div>
                          
                          <div className="space-y-2">
                            <input 
                              type="text"
                              value={customPaletteName}
                              onChange={(e) => setCustomPaletteName(e.target.value)}
                              placeholder="Nome da paleta (ex: Poster Infantil, Noite Neon...)"
                              className={`w-full px-3.5 py-2.5 text-xs rounded-xl border outline-none focus:ring-1 focus:ring-[#8b5a2b]/20 ${themeClasses.input}`}
                            />
                            
                            <div className="flex gap-2">
                              <div className="relative flex-1">
                                <input
                                  type="text"
                                  list="category-suggestions"
                                  value={customPaletteCategory}
                                  onChange={(e) => setCustomPaletteCategory(e.target.value)}
                                  placeholder="Categoria (ex: Animação, Terror, Meus Projetos...)"
                                  className={`w-full px-3.5 py-2.5 text-xs rounded-xl border outline-none focus:ring-1 focus:ring-[#8b5a2b]/20 ${themeClasses.input}`}
                                />
                                <datalist id="category-suggestions">
                                  <option value="Minhas Paletas" />
                                  <option value="Animação & Infantil" />
                                  <option value="Terror & Suspense" />
                                  <option value="Sci-Fi & Futurista" />
                                  <option value="Cinema & Drama" />
                                  <option value="Fantasia & Clássicos" />
                                  <option value="Natureza & Paisagens" />
                                  <option value="Retrô & Épocas" />
                                </datalist>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  if (!customPaletteName.trim()) {
                                    addToast('Por favor, digite um nome para a paleta.', 'error');
                                    return;
                                  }
                                  onSaveCustomPalette(
                                    customPaletteName.trim(), 
                                    selections.colorPalette,
                                    customPaletteCategory.trim() || 'Minhas Paletas'
                                  );
                                  setCustomPaletteName('');
                                }}
                                className={`px-5 py-2.5 rounded-xl text-xs font-bold text-white transition-all ${themeClasses.accent} shadow-md`}
                              >
                                Salvar
                              </button>
                            </div>
                          </div>
                        </div>
                      )}

                      {selections.colorPalette && selections.colorPalette.length > 0 && (
                        <div className="flex flex-wrap gap-3 pt-4">
                          <button 
                            type="button"
                            onClick={() => copyPaletteAsImage(selections.colorPalette)}
                            className={`flex-1 min-w-[140px] px-4 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 border transition-all ${themeClasses.optionActive}`}
                          >
                            <Copy size={16} /> Copiar Imagem da Paleta
                          </button>
                          <button 
                            type="button"
                            onClick={() => {
                              setTempImageSrc(null);
                              setSelections((prev: any) => ({ ...prev, colorPalette: [], colorPaletteId: '' }));
                            }}
                            className="px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-rose-500/10 hover:text-rose-500 transition-colors font-bold text-xs"
                          >
                            Limpar
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Modal do Conta-gotas Interativo */}
                {tempImageSrc && (
                  <ColorPickerModal
                    isOpen={isPickerModalOpen}
                    onClose={() => setIsPickerModalOpen(false)}
                    imageSrc={tempImageSrc}
                    currentPalette={selections.colorPalette || []}
                    maxColors={16}
                    onApplyPalette={(newPalette) => {
                      setSelections((prev: any) => ({
                        ...prev,
                        colorPalette: newPalette,
                        colorPaletteId: 'custom'
                      }));
                    }}
                    theme={theme}
                    themeClasses={themeClasses}
                    addToast={addToast}
                  />
                )}

                {colorMode === 'presets' && (
                  <div className="space-y-4">
                    {/* Barra de Busca e Ordenação */}
                    <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
                      {/* Campo de Busca */}
                      <div className="relative flex-1">
                        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" />
                        <input
                          type="text"
                          value={paletteSearchQuery}
                          onChange={(e) => setPaletteSearchQuery(e.target.value)}
                          placeholder="Buscar paleta por nome, categoria ou cor (#HEX)..."
                          className={`w-full pl-9 pr-9 py-2.5 text-xs rounded-xl border outline-none focus:ring-2 focus:ring-[#8b5a2b]/20 ${themeClasses.input}`}
                        />
                        {paletteSearchQuery && (
                          <button
                            type="button"
                            onClick={() => setPaletteSearchQuery('')}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-200 p-0.5 rounded-full hover:bg-zinc-800 transition-colors"
                            title="Limpar busca"
                          >
                            <X size={14} />
                          </button>
                        )}
                      </div>

                      {/* Botão de Ordenação */}
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setPaletteSortMode(prev => prev === 'recent' ? 'name' : 'recent')}
                          className={`px-3 py-2.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors ${themeClasses.option} hover:bg-zinc-800/40`}
                          title={paletteSortMode === 'recent' ? 'Ordenando por Mais Recentes' : 'Ordenando de A-Z'}
                        >
                          <ArrowUpDown size={13} className="text-indigo-400" />
                          <span className="text-[11px]">
                            {paletteSortMode === 'recent' ? 'Mais Recentes' : 'Nome (A-Z)'}
                          </span>
                        </button>
                      </div>
                    </div>

                    {/* Pílulas de Filtro de Categorias */}
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 select-none scrollbar-thin">
                      <button
                        type="button"
                        onClick={() => setSelectedPaletteCategory('all')}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 shrink-0 ${
                          selectedPaletteCategory === 'all'
                            ? themeClasses.optionActive + ' shadow-sm'
                            : 'bg-zinc-800/40 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 border border-zinc-800'
                        }`}
                      >
                        <span>Todas</span>
                        <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-black/30 font-mono">
                          {allPalettes.length}
                        </span>
                      </button>

                      {customPalettes.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setSelectedPaletteCategory('custom')}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 shrink-0 ${
                            selectedPaletteCategory === 'custom'
                              ? themeClasses.optionActive + ' shadow-sm'
                              : 'bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 border border-indigo-500/20'
                          }`}
                        >
                          <span>⭐ Minhas Salvas</span>
                          <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-indigo-500/20 font-mono">
                            {customPalettes.length}
                          </span>
                        </button>
                      )}

                      {availableCategories.map((cat) => {
                        const count = allPalettes.filter(p => p.category === cat).length;
                        const isSelected = selectedPaletteCategory === cat;
                        return (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => setSelectedPaletteCategory(cat)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap flex items-center gap-1.5 shrink-0 ${
                              isSelected
                                ? themeClasses.optionActive + ' shadow-sm font-bold'
                                : 'bg-zinc-800/40 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 border border-zinc-800'
                            }`}
                          >
                            <span>{cat}</span>
                            <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-black/30 font-mono">
                              {count}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Grade de Paletas Filtradas */}
                    {filteredPalettes.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[380px] overflow-y-auto pr-1">
                        {filteredPalettes.map((preset) => {
                          const isSelected = selections.colorPaletteId === preset.id;
                          return (
                            <div 
                              key={preset.id}
                              onClick={() => {
                                setSelections((prev: any) => ({
                                  ...prev,
                                  colorPalette: preset.colors,
                                  colorPaletteId: preset.id
                                }));
                              }}
                              className={`p-4 rounded-3xl border text-left cursor-pointer transition-all flex flex-col gap-3 group relative overflow-hidden ${
                                isSelected
                                  ? themeClasses.optionActive + ' ring-4 ring-[#8b5a2b]/10'
                                  : themeClasses.option + ' hover:border-[#8b5a2b]/40'
                              }`}
                            >
                              <div className="flex justify-between items-start">
                                <div>
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <h3 className="font-bold text-sm">
                                      {preset.name}
                                    </h3>
                                    {preset.id.startsWith('custom-') && (
                                      <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 font-bold border border-indigo-500/20">
                                        Custom
                                      </span>
                                    )}
                                    {preset.category && (
                                      <span className="text-[9px] px-2 py-0.5 rounded-full bg-zinc-800/80 text-zinc-400 font-medium border border-zinc-700/60">
                                        {preset.category}
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-[10px] leading-tight opacity-60 mt-1">{preset.description}</p>
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                  {preset.id.startsWith('custom-') && onDeleteCustomPalette && (
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        onDeleteCustomPalette(preset.id);
                                      }}
                                      className="p-1.5 hover:bg-rose-500/10 hover:text-rose-500 text-zinc-400 rounded-lg transition-colors"
                                      title="Excluir paleta salva"
                                    >
                                      <Trash2 size={14} />
                                    </button>
                                  )}
                                  {isSelected && (
                                    <div className="p-1 bg-[#8b5a2b] text-white rounded-full">
                                      <Check size={12} />
                                    </div>
                                  )}
                                </div>
                              </div>

                              <div className="flex h-8 rounded-xl overflow-hidden shadow-inner border border-black/10">
                                {preset.colors.map((color, idx) => (
                                  <div key={idx} className="flex-1" style={{ backgroundColor: color }} />
                                ))}
                              </div>

                              <div className="flex gap-2 items-center flex-wrap pt-1">
                                {preset.colors.map((color, idx) => (
                                  <span key={idx} className="text-[8px] font-mono opacity-50 select-all">{color}</span>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      /* Estado Vazio */
                      <div className="flex flex-col items-center justify-center p-8 bg-black/5 dark:bg-white/5 rounded-3xl border border-dashed border-zinc-300 dark:border-zinc-800 text-center py-12 space-y-3">
                        <Filter size={32} className="text-zinc-500 opacity-60" />
                        <div>
                          <h4 className="text-xs font-bold text-zinc-300">Nenhuma paleta encontrada</h4>
                          <p className="text-[11px] text-zinc-500 mt-0.5">
                            Não encontramos nenhuma paleta correspondente à sua busca ou filtro selecionado.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setPaletteSearchQuery('');
                            setSelectedPaletteCategory('all');
                          }}
                          className="text-xs font-bold text-indigo-400 hover:text-indigo-300 underline underline-offset-4"
                        >
                          Limpar busca e filtros
                        </button>
                      </div>
                    )}

                    {selections.colorPaletteId && selections.colorPaletteId !== 'custom' && (
                      <div className="flex gap-3">
                        <button 
                          type="button"
                          onClick={() => copyPaletteAsImage(selections.colorPalette)}
                          className={`px-6 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 border transition-all ${themeClasses.optionActive}`}
                        >
                          <Copy size={16} /> Copiar Imagem da Paleta
                        </button>
                        <button 
                          type="button"
                          onClick={() => {
                            setSelections((prev: any) => ({ ...prev, colorPalette: [], colorPaletteId: '' }));
                          }}
                          className="px-6 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-rose-500/10 hover:text-rose-500 transition-colors font-bold text-xs"
                        >
                          Limpar Paleta Selecionada
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {colorMode === 'luts' && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[380px] overflow-y-auto pr-1">
                      {LUTS.map((lut) => {
                        const isSelected = selections.lutId === lut.id;
                        return (
                          <div 
                            key={lut.id}
                            onClick={() => {
                              setSelections((prev: any) => ({
                                ...prev,
                                lutId: isSelected ? '' : lut.id
                              }));
                            }}
                            className={`p-4 rounded-3xl border text-left cursor-pointer transition-all flex flex-col gap-3 group relative overflow-hidden ${
                              isSelected
                                ? themeClasses.optionActive + ' ring-4 ring-[#8b5a2b]/10'
                                : themeClasses.option + ' hover:border-[#8b5a2b]/40'
                            }`}
                          >
                            <div className="flex justify-between items-start">
                              <div>
                                <h3 className="font-bold text-sm flex items-center gap-2">
                                  {lut.label}
                                </h3>
                                <p className="text-[10px] leading-tight opacity-60 mt-1">{lut.description || lut.prompt}</p>
                              </div>
                              {isSelected && (
                                <div className="p-1 bg-[#8b5a2b] text-white rounded-full">
                                  <Check size={12} />
                                </div>
                              )}
                            </div>
                            
                            {/* Representação visual colorida do LUT */}
                            <div className={`h-6 rounded-lg overflow-hidden flex shadow-inner border border-black/5 ${
                              lut.id.includes('kodak') ? 'bg-gradient-to-r from-amber-700 via-orange-600 to-amber-200' :
                              lut.id.includes('fuji') ? 'bg-gradient-to-r from-emerald-800 via-green-600 to-amber-300' :
                              lut.id === 'lut-polaroid' ? 'bg-gradient-to-r from-zinc-600 via-zinc-400 to-amber-100' :
                              lut.id.includes('teal-orange') || lut.id.includes('teal-orange-contrast') || lut.id === 'lut-ps-teal-orange' ? 'bg-gradient-to-r from-cyan-900 via-cyan-600 to-orange-500' :
                              lut.id === 'lut-cyberpunk' ? 'bg-gradient-to-r from-purple-800 via-fuchsia-600 to-cyan-400' :
                              lut.id === 'lut-blade-runner' ? 'bg-gradient-to-r from-indigo-950 via-zinc-800 to-yellow-600' :
                              lut.id === 'lut-a24' ? 'bg-gradient-to-r from-stone-800 via-stone-500 to-amber-200' :
                              lut.id === 'lut-noir' ? 'bg-gradient-to-r from-black via-zinc-500 to-white' :
                              lut.id === 'lut-vhs' ? 'bg-gradient-to-r from-rose-700 via-violet-600 to-teal-400' :
                              lut.id === 'lut-anime-90s' ? 'bg-gradient-to-r from-pink-400 via-blue-300 to-yellow-200' :
                              lut.id.includes('rec709') || lut.id.includes('v709') ? 'bg-gradient-to-r from-blue-700 via-indigo-500 to-red-400' :
                              lut.id === 'lut-bleach-bypass' ? 'bg-gradient-to-r from-zinc-850 via-stone-600 to-zinc-300' :
                              lut.id === 'lut-ps-crisp-warm' ? 'bg-gradient-to-r from-orange-600 via-amber-500 to-yellow-300' :
                              lut.id === 'lut-ps-crisp-winter' ? 'bg-gradient-to-r from-blue-900 via-cyan-700 to-sky-200' :
                              lut.id === 'lut-ps-futuristic-bleak' ? 'bg-gradient-to-r from-zinc-800 via-slate-700 to-zinc-500' :
                              lut.id === 'lut-ps-horror-blue' ? 'bg-gradient-to-r from-slate-950 via-teal-900 to-blue-700' :
                              lut.id === 'lut-ps-moonlight' ? 'bg-gradient-to-r from-indigo-950 via-indigo-800 to-blue-300' :
                              lut.id === 'lut-ps-night-from-day' ? 'bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-800' :
                              lut.id === 'lut-ps-fall-colors' ? 'bg-gradient-to-r from-red-700 via-orange-600 to-yellow-500' :
                              lut.id === 'lut-ps-foggy-night' ? 'bg-gradient-to-r from-slate-900 via-zinc-700 to-slate-500' :
                              lut.id === 'lut-ps-late-sunset' ? 'bg-gradient-to-r from-purple-800 via-orange-600 to-amber-400' :
                              lut.id === 'lut-pr-blue-ice' ? 'bg-gradient-to-r from-cyan-800 via-blue-500 to-sky-200' :
                              lut.id === 'lut-pr-gold-heat' ? 'bg-gradient-to-r from-red-800 via-amber-600 to-yellow-500' :
                              lut.id === 'lut-filmstock-50' ? 'bg-gradient-to-r from-slate-800 via-slate-600 to-zinc-400' :
                              'bg-gradient-to-r from-zinc-800 via-zinc-600 to-zinc-400'
                            }`} />
                          </div>
                        );
                      })}
                    </div>

                    {selections.lutId && (
                      <div className="flex">
                        <button 
                          type="button"
                          onClick={() => {
                            setSelections((prev: any) => ({ ...prev, lutId: '' }));
                          }}
                          className="px-6 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-rose-500/10 hover:text-rose-500 transition-colors font-bold text-xs"
                        >
                          Limpar LUT Selecionado
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {colorMode === 'techniques' && (
                  <div className="space-y-5">
                    {/* Header informativo com estatísticas e ações */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/20">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400">
                          <SlidersHorizontal size={18} />
                        </div>
                        <div>
                          <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                            Técnicas Avançadas de Color Grading
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-[#8b5a2b] text-white">
                              {selections.gradingTechniques?.length || 0} ativas
                            </span>
                          </h4>
                          <p className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-0.5">
                            Simule fluxos profissionais do DaVinci Resolve para elevar a latitude, textura analógica e fidelidade visual do seu prompt.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-center">
                        <button
                          type="button"
                          onClick={() => {
                            const allIds = GRADING_TECHNIQUES.map(t => t.id);
                            const hasAll = allIds.every(id => selections.gradingTechniques?.includes(id));
                            setSelections((prev: any) => ({
                              ...prev,
                              gradingTechniques: hasAll ? [] : allIds
                            }));
                          }}
                          className="px-3 py-1.5 rounded-xl border border-amber-500/30 hover:bg-amber-500/10 text-amber-700 dark:text-amber-300 transition-colors font-bold text-xs flex items-center gap-1.5"
                        >
                          <CheckCheck size={14} />
                          {GRADING_TECHNIQUES.every(t => selections.gradingTechniques?.includes(t.id)) ? 'Desmarcar Todas' : 'Selecionar Todas'}
                        </button>

                        {selections.gradingTechniques?.length > 0 && (
                          <button 
                            type="button"
                            onClick={() => {
                              setSelections((prev: any) => ({ ...prev, gradingTechniques: [] }));
                            }}
                            className="px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-rose-500/10 hover:text-rose-500 transition-colors font-bold text-xs flex items-center gap-1"
                          >
                            <X size={13} />
                            Limpar
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Grid de Cards de Técnicas */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[460px] overflow-y-auto pr-1.5 custom-scrollbar">
                      {GRADING_TECHNIQUES.map((tech) => {
                        const isSelected = selections.gradingTechniques?.includes(tech.id);
                        return (
                          <div 
                            key={tech.id}
                            onClick={() => {
                              setSelections((prev: any) => {
                                const current = prev.gradingTechniques || [];
                                const nextTech = current.includes(tech.id)
                                  ? current.filter((id: string) => id !== tech.id)
                                  : [...current, tech.id];
                                return { ...prev, gradingTechniques: nextTech };
                              });
                            }}
                            className={`p-5 rounded-3xl border text-left cursor-pointer transition-all flex flex-col justify-between gap-3.5 group relative overflow-hidden ${
                              isSelected
                                ? (theme === 'dark'
                                    ? 'bg-gradient-to-br from-indigo-950/80 via-zinc-900 to-indigo-950/50 border-indigo-400 ring-2 ring-indigo-500/60 shadow-xl shadow-indigo-950/50'
                                    : 'bg-gradient-to-br from-amber-50 via-white to-amber-100/60 border-[#8b5a2b] ring-2 ring-[#8b5a2b]/40 shadow-md')
                                : (theme === 'dark'
                                    ? 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900/80 shadow-sm'
                                    : 'bg-white/80 border-zinc-200 hover:border-[#8b5a2b]/50 hover:bg-white shadow-sm')
                            }`}
                          >
                            {/* Cabeçalho do Card: Tag + Título + Status */}
                            <div className="space-y-2">
                              <div className="flex justify-between items-start gap-2">
                                <div className="space-y-1 flex-1">
                                  {tech.tag && (
                                    <span className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] font-black tracking-wider uppercase border ${
                                      isSelected
                                        ? (theme === 'dark' ? 'bg-indigo-500/30 text-indigo-200 border-indigo-400/50' : 'bg-[#8b5a2b]/20 text-[#8b5a2b] border-[#8b5a2b]/40')
                                        : 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20'
                                    }`}>
                                      {tech.tag}
                                    </span>
                                  )}
                                  <h3 className={`font-black text-sm tracking-tight flex items-center gap-2 ${
                                    isSelected
                                      ? (theme === 'dark' ? 'text-indigo-200' : 'text-[#8b5a2b]')
                                      : 'text-zinc-900 dark:text-zinc-100'
                                  }`}>
                                    {tech.label}
                                  </h3>
                                </div>
                                <div className={`p-1.5 rounded-full border transition-all shrink-0 ${
                                  isSelected 
                                    ? (theme === 'dark' ? 'bg-indigo-500 text-white border-indigo-400 shadow-md' : 'bg-[#8b5a2b] text-white border-transparent shadow-sm')
                                    : 'text-transparent border-zinc-400 dark:border-zinc-700 group-hover:border-[#8b5a2b]'
                                }`}>
                                  <Check size={12} strokeWidth={3} />
                                </div>
                              </div>

                              {/* Para que serve */}
                              <div className="pt-1">
                                <span className={`text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 mb-0.5 ${
                                  isSelected ? (theme === 'dark' ? 'text-indigo-300' : 'text-[#8b5a2b]') : 'text-zinc-500 dark:text-zinc-400'
                                }`}>
                                  <Sparkles size={11} className="text-amber-500" />
                                  Para que serve:
                                </span>
                                <p className={`text-xs leading-relaxed font-medium ${
                                  isSelected ? (theme === 'dark' ? 'text-zinc-200' : 'text-zinc-800') : 'text-zinc-700 dark:text-zinc-300'
                                }`}>
                                  {tech.description}
                                </p>
                              </div>
                            </div>

                            {/* Exemplo Prático */}
                            {tech.example && (
                              <div className={`p-3 rounded-2xl border space-y-1 ${
                                isSelected
                                  ? (theme === 'dark' ? 'bg-black/40 border-indigo-500/30 text-zinc-200' : 'bg-amber-100/70 border-[#8b5a2b]/30 text-zinc-900')
                                  : (theme === 'dark' ? 'bg-amber-400/5 border-amber-400/10 text-zinc-400' : 'bg-amber-500/5 border-amber-500/15 text-zinc-600')
                              }`}>
                                <span className={`text-[10px] font-bold flex items-center gap-1.5 ${
                                  isSelected ? (theme === 'dark' ? 'text-amber-300' : 'text-[#8b5a2b]') : 'text-amber-700 dark:text-amber-300'
                                }`}>
                                  <Lightbulb size={12} className="text-amber-500 shrink-0" />
                                  Exemplo prático:
                                </span>
                                <p className="text-[11px] leading-relaxed">
                                  {tech.example}
                                </p>
                              </div>
                            )}

                            {/* Prompt Técnico Injetado */}
                            <div className={`pt-2 border-t flex items-center gap-1.5 ${
                              isSelected
                                ? (theme === 'dark' ? 'border-indigo-500/30 text-indigo-200' : 'border-[#8b5a2b]/20 text-zinc-800')
                                : 'border-black/5 dark:border-white/5 text-zinc-500 dark:text-zinc-400'
                            }`}>
                              <span className="text-[9px] font-mono truncate block">
                                <strong className={`text-[8px] font-sans font-bold uppercase tracking-wider mr-1 ${
                                  isSelected ? (theme === 'dark' ? 'text-indigo-300' : 'text-[#8b5a2b]') : 'text-amber-600 dark:text-amber-400'
                                }`}>Prompt:</strong>
                                {tech.prompt}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Painel da Regra de Cores 60-30-10 */}
                {selections.colorPalette && selections.colorPalette.length > 0 && (
                  <div className={`mt-6 p-6 rounded-3xl border ${themeClasses.card} space-y-6 animate-in fade-in duration-300`}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h3 className="font-black text-sm uppercase tracking-wider flex items-center gap-2">
                          <span>🎨</span> Regra de Cores 60-30-10 (Equilíbrio Visual)
                        </h3>
                        <p className={`${themeClasses.textMuted} text-xs mt-1`}>
                          Distribua as cores da sua paleta em proporções estratégicas para guiar o olhar do observador.
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={!!selections.useColorRule603010} 
                          onChange={handleToggleColorRule}
                          className="sr-only peer" 
                        />
                        <div className="w-11 h-6 bg-zinc-200 dark:bg-zinc-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                        <span className="ml-3 text-xs font-bold uppercase tracking-wider select-none">
                          {selections.useColorRule603010 ? 'Ativo' : 'Inativo'}
                        </span>
                      </label>
                    </div>

                    {selections.useColorRule603010 && (
                      <div className="space-y-6 animate-in fade-in slide-in-from-top-2 duration-300">
                        
                        {/* Barra de Proporção Visual */}
                        <div className="space-y-2">
                          <label className="block text-[10px] font-black uppercase tracking-wider text-zinc-500">
                            Visualização da Proporção na Cena (Mockup)
                          </label>
                          <div className="flex h-16 w-full rounded-2xl overflow-hidden shadow-lg border border-black/10 transition-all duration-500">
                            {/* Dominante 60% */}
                            <div 
                              className="h-full flex flex-col justify-center px-4 transition-all duration-500 relative group"
                              style={{ 
                                width: '60%', 
                                backgroundColor: selections.colorRule603010?.dominant || '#000',
                                color: getContrastColor(selections.colorRule603010?.dominant || '#000') 
                              }}
                            >
                              <span className="text-[10px] font-black tracking-widest uppercase opacity-75">Principal</span>
                              <span className="text-lg font-black font-mono">60%</span>
                              <span className="absolute bottom-1 right-2 text-[8px] font-mono opacity-50">
                                {selections.colorRule603010?.dominant}
                              </span>
                            </div>

                            {/* Secundária 30% */}
                            <div 
                              className="h-full flex flex-col justify-center px-4 transition-all duration-500 relative group border-l border-black/10"
                              style={{ 
                                width: '30%', 
                                backgroundColor: selections.colorRule603010?.secondary || '#555',
                                color: getContrastColor(selections.colorRule603010?.secondary || '#555') 
                              }}
                            >
                              <span className="text-[10px] font-black tracking-widest uppercase opacity-75">Apoio</span>
                              <span className="text-base font-black font-mono">30%</span>
                              <span className="absolute bottom-1 right-2 text-[8px] font-mono opacity-50">
                                {selections.colorRule603010?.secondary}
                              </span>
                            </div>

                            {/* Destaque 10% */}
                            <div 
                              className="h-full flex flex-col justify-center px-2 transition-all duration-500 relative group border-l border-black/10"
                              style={{ 
                                width: '10%', 
                                backgroundColor: selections.colorRule603010?.accent || '#aaa',
                                color: getContrastColor(selections.colorRule603010?.accent || '#aaa') 
                              }}
                            >
                              <span className="text-[8px] font-black tracking-wider uppercase opacity-75 truncate">Foco</span>
                              <span className="text-xs font-black font-mono">10%</span>
                              <span className="absolute bottom-1 right-1 text-[7px] font-mono opacity-50 truncate">
                                {selections.colorRule603010?.accent}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Seletores de Função de Cor */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          
                          {/* Card Dominante */}
                          <div className={`p-4 rounded-2xl border ${themeClasses.card} flex flex-col justify-between gap-4 transition-all`}>
                            <div>
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs font-black uppercase tracking-wider text-indigo-500 dark:text-indigo-400">Dominante (60%)</span>
                                <div 
                                  className="w-5 h-5 rounded-md border border-black/15 shadow-sm"
                                  style={{ backgroundColor: selections.colorRule603010?.dominant }}
                                />
                              </div>
                              <p className="text-[10px] leading-tight text-zinc-400">
                                Ocupa o ambiente geral, fundo e a atmosfera principal da imagem.
                              </p>
                            </div>
                            
                            <div className="flex flex-wrap gap-1.5">
                              {selections.colorPalette.map((color: string) => {
                                const isActive = selections.colorRule603010?.dominant === color;
                                return (
                                  <button
                                    key={color}
                                    type="button"
                                    onClick={() => handleSetRuleColor('dominant', color)}
                                    className={`w-7 h-7 rounded-full border transition-all ${
                                      isActive 
                                        ? 'ring-2 ring-indigo-500 scale-110 shadow-md border-white' 
                                        : 'border-black/15 hover:scale-105'
                                    }`}
                                    style={{ backgroundColor: color }}
                                    title={color}
                                  />
                                );
                              })}
                            </div>
                          </div>

                          {/* Card Secundária */}
                          <div className={`p-4 rounded-2xl border ${themeClasses.card} flex flex-col justify-between gap-4 transition-all`}>
                            <div>
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs font-black uppercase tracking-wider text-emerald-500 dark:text-emerald-400">Secundária (30%)</span>
                                <div 
                                  className="w-5 h-5 rounded-md border border-black/15 shadow-sm"
                                  style={{ backgroundColor: selections.colorRule603010?.secondary }}
                                />
                              </div>
                              <p className="text-[10px] leading-tight text-zinc-400">
                                Ocupa elementos de apoio, roupas, objetos secundários e profundidade.
                              </p>
                            </div>
                            
                            <div className="flex flex-wrap gap-1.5">
                              {selections.colorPalette.map((color: string) => {
                                const isActive = selections.colorRule603010?.secondary === color;
                                return (
                                  <button
                                    key={color}
                                    type="button"
                                    onClick={() => handleSetRuleColor('secondary', color)}
                                    className={`w-7 h-7 rounded-full border transition-all ${
                                      isActive 
                                        ? 'ring-2 ring-indigo-500 scale-110 shadow-md border-white' 
                                        : 'border-black/15 hover:scale-105'
                                    }`}
                                    style={{ backgroundColor: color }}
                                    title={color}
                                  />
                                );
                              })}
                            </div>
                          </div>

                          {/* Card Destaque */}
                          <div className={`p-4 rounded-2xl border ${themeClasses.card} flex flex-col justify-between gap-4 transition-all`}>
                            <div>
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs font-black uppercase tracking-wider text-amber-500 dark:text-amber-400">Destaque (10%)</span>
                                <div 
                                  className="w-5 h-5 rounded-md border border-black/15 shadow-sm"
                                  style={{ backgroundColor: selections.colorRule603010?.accent }}
                                />
                              </div>
                              <p className="text-[10px] leading-tight text-zinc-400">
                                Reservada estritamente para o ponto focal ou ação principal para atrair o olhar.
                              </p>
                            </div>
                            
                            <div className="flex flex-wrap gap-1.5">
                              {selections.colorPalette.map((color: string) => {
                                const isActive = selections.colorRule603010?.accent === color;
                                return (
                                  <button
                                    key={color}
                                    type="button"
                                    onClick={() => handleSetRuleColor('accent', color)}
                                    className={`w-7 h-7 rounded-full border transition-all ${
                                      isActive 
                                        ? 'ring-2 ring-indigo-500 scale-110 shadow-md border-white' 
                                        : 'border-black/15 hover:scale-105'
                                    }`}
                                    style={{ backgroundColor: color }}
                                    title={color}
                                  />
                                );
                              })}
                            </div>
                          </div>

                        </div>

                        {/* Bloco de Ajuda / Dica */}
                        <div className="p-4 rounded-2xl bg-indigo-500/5 border border-indigo-500/10 text-xs leading-relaxed space-y-2">
                          <div className="font-bold text-indigo-400 flex items-center gap-1.5">
                            <span>💡</span> Por que usar a Regra 60-30-10?
                          </div>
                          <p>
                            Esta regra ajuda o gerador de imagem da IA a entender a <strong>hierarquia de importância</strong> das cores. 
                            Em vez de misturar as cores igualmente (o que gera competição visual), a IA usará a cor de <strong>60% para o clima geral</strong>, 
                            a de <strong>30% para equilibrar</strong> e a de <strong>10% estritamente para o ponto focal</strong> (como o casaco do protagonista ou luzes mágicas).
                          </p>
                        </div>

                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Navigation buttons */}
              <div className="flex justify-between pt-8 border-t border-zinc-100 dark:border-zinc-800/60 mt-auto">
                <button 
                  type="button"
                  onClick={() => setActiveStep(7)}
                  className={`${themeClasses.textMuted} hover:text-black/80 px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all`}
                >
                  <ChevronLeft size={18} /> Voltar
                </button>
                <button 
                  type="button"
                  onClick={() => setActiveStep(9)}
                  className={`text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg ${themeClasses.accent}`}
                >
                  Próximo Passo <ChevronRight size={18} />
                </button>
              </div>
            </div>
          )}
          
          {activeStep === 12 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
              <div>
                <h2 className="text-2xl font-bold mb-2">Revisão Final</h2>
                <p className={`${themeClasses.textMuted} text-sm`}>Confira todas as suas escolhas técnicas. Remova o que não deseja clicando no ícone.</p>
              </div>

              {/* Card Didático do Diretor Master */}
              {masterExplanation && (
                <div className={`p-6 rounded-3xl border relative overflow-hidden animate-in fade-in slide-in-from-top-4 ${
                  theme === 'dark' 
                    ? 'bg-zinc-900/60 border-amber-500/40 text-zinc-100' 
                    : 'bg-white/80 border-amber-500/50 text-[#433422] shadow-lg'
                }`}>
                  {/* Selo Dourado Flutuante */}
                  <div className="absolute top-4 right-4 flex items-center gap-1 bg-gradient-to-r from-amber-500 to-yellow-600 text-zinc-950 text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                    <span>🎬</span> Master Config
                  </div>

                  <h3 className="text-lg font-bold flex items-center gap-2 mb-3">
                    <span>✨</span> Direção e Concept Art
                  </h3>

                  <div className="space-y-4">
                    {/* Conceito de Direção */}
                    <div className="p-4 rounded-2xl bg-zinc-950/20 dark:bg-black/20 border border-black/5 dark:border-white/5">
                      <h4 className="text-xs font-black uppercase tracking-wider text-amber-500 mb-1.5">Conceito Visual e Narrativo</h4>
                      <p className="text-sm italic leading-relaxed">"{masterExplanation.concept}"</p>
                    </div>

                    {/* Decisões Didáticas */}
                    <div>
                      <h4 className="text-xs font-black uppercase tracking-wider text-amber-500 mb-2">Análise Técnica e Didática</h4>
                      <p className="text-xs leading-relaxed whitespace-pre-wrap opacity-90">{masterExplanation.explanation}</p>
                    </div>

                    {/* Excluir Configurações do Diretor Master para voltar ao modo manual */}
                    <div className="flex justify-end pt-2">
                      <button
                        onClick={() => {
                          setMasterExplanation(null);
                          addToast('Configurações do Especialista removidas. Você agora está no modo manual!', 'info');
                        }}
                        className={`text-[10px] font-bold uppercase tracking-wider px-3.5 py-2 rounded-lg border transition-all ${
                          theme === 'dark' 
                            ? 'border-zinc-800 text-zinc-400 hover:bg-zinc-800 hover:text-white' 
                            : 'border-zinc-200 text-[#8b7e6a] hover:bg-black/5 hover:text-black'
                        }`}
                      >
                        Limpar Decisões do Diretor e Ajustar Manualmente
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Sujeito */}
                <div className={`p-4 rounded-2xl border ${themeClasses.card} flex flex-col gap-2`}>
                   <div className="flex items-center justify-between">
                     <span className="text-[10px] font-black uppercase tracking-widest opacity-50">Sujeito</span>
                     <button onClick={() => setSubject('')} className="p-1 hover:text-rose-500 transition-colors">
                       <Trash2 size={14} />
                     </button>
                   </div>
                   <p className="text-sm font-medium line-clamp-3 italic">"{subject}"</p>
                </div>

                {/* Outras categorias simples */}
                {[
                  { key: 'aspect', label: 'Formato', options: getCurrentOptions(1) },
                  { key: 'framing', label: 'Enquadramento', options: getCurrentOptions(2) },
                  { key: 'angle', label: 'Ângulo', options: getCurrentOptions(3) },
                  { key: 'perspective', label: 'Perspectiva', options: getCurrentOptions(4) },
                  { key: 'lens', label: 'Lente', options: getCurrentOptions(5) },
                  { key: 'lighting', label: 'Luz', options: getCurrentOptions(6) },
                  { key: 'environment', label: 'Cenário', options: getCurrentOptions(7) },
                  { key: 'paper', label: 'Papel / Suporte', options: PAPERS },
                  { key: 'lutId', label: 'LUT de Cor', options: LUTS },
                ].map((cat) => {
                  const selectionId = selections[cat.key];
                  if (!selectionId) return null;
                  const option = cat.options.find(o => o.id === selectionId);
                  if (!option) return null;

                  return (
                    <div key={cat.key} className={`p-4 rounded-2xl border ${themeClasses.card} flex items-center justify-between group`}>
                      <div className="flex flex-col">
                        <span className="text-[10px] font-black uppercase tracking-widest opacity-50">{cat.label}</span>
                        <span className="text-sm font-bold">{option.label}</span>
                      </div>
                      <button 
                        onClick={() => handleSelect(cat.key, selectionId)}
                        className="p-2 rounded-lg hover:bg-rose-500/10 text-zinc-400 hover:text-rose-500 transition-all opacity-0 group-hover:opacity-100"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  );
                })}

                {/* Paleta de Cores de Referência */}
                {selections.colorPalette && selections.colorPalette.length > 0 && (
                  <div className={`col-span-full p-4 rounded-2xl border ${themeClasses.card} flex flex-col gap-2`}>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black uppercase tracking-widest opacity-50">Paleta de Referência de Cores</span>
                      <button 
                        onClick={() => setSelections(prev => ({ ...prev, colorPalette: [], colorPaletteId: '' }))} 
                        className="p-1 hover:text-rose-500 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="flex items-center gap-1.5 p-1 bg-black/5 dark:bg-white/5 rounded-xl border border-black/10 dark:border-white/10">
                        {selections.colorPalette.map((color: string, idx: number) => (
                          <div 
                            key={idx} 
                            className="w-8 h-8 rounded-lg shadow-sm border border-black/10 dark:border-white/10" 
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                      <span className="text-xs font-semibold opacity-60">
                        {selections.colorPaletteId === 'custom' 
                          ? 'Extraída de Imagem' 
                          : [...customPalettes, ...COLOR_PALETTES].find(p => p.id === selections.colorPaletteId)?.name || 'Paleta de Cores'}
                      </span>
                    </div>
                  </div>
                )}

                {/* Técnicas de Colorização (Múltiplas) */}
                {selections.gradingTechniques && selections.gradingTechniques.length > 0 && (
                  <div className={`col-span-full p-4 rounded-2xl border ${themeClasses.card}`}>
                    <span className="text-[10px] font-black uppercase tracking-widest opacity-50 mb-3 block">Técnicas de Colorização Selecionadas</span>
                    <div className="flex flex-wrap gap-2">
                      {selections.gradingTechniques.map((id: string) => {
                        const option = GRADING_TECHNIQUES.find(o => o.id === id);
                        return (
                          <div key={id} className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-bold ${themeClasses.optionActive}`}>
                            {option?.label || id}
                            <button 
                              onClick={() => setSelections((prev: any) => ({
                                ...prev,
                                gradingTechniques: (prev.gradingTechniques || []).filter((techId: string) => techId !== id)
                              }))} 
                              className="hover:text-rose-200 transition-colors"
                            >
                              <X size={14} />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Estilos (Múltiplos) */}
                {selections.style.length > 0 && (
                  <div className={`col-span-full p-4 rounded-2xl border ${themeClasses.card}`}>
                    <span className="text-[10px] font-black uppercase tracking-widest opacity-50 mb-3 block">Estilos Selecionados</span>
                    <div className="flex flex-wrap gap-2">
                      {selections.style.map((id: string) => {
                        const option = STYLES.find(o => o.id === id);
                        return (
                          <div key={id} className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-bold ${themeClasses.optionActive}`}>
                            {option?.label || id}
                            <button onClick={() => handleSelect('style', id)} className="hover:text-rose-200 transition-colors">
                              <X size={14} />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Detalhes (Múltiplos) */}
                {selections.detail.length > 0 && (
                  <div className={`col-span-full p-4 rounded-2xl border ${themeClasses.card}`}>
                    <span className="text-[10px] font-black uppercase tracking-widest opacity-50 mb-3 block">Detalhes Adicionais</span>
                    <div className="flex flex-wrap gap-2">
                      {selections.detail.map((id: string) => {
                        const option = getCurrentOptions(10).find(o => o.id === id);
                        return (
                          <div key={id} className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-bold ${themeClasses.optionActive}`}>
                            {option?.label || id}
                            <button onClick={() => handleSelect('detail', id)} className="hover:text-rose-200 transition-colors">
                              <X size={14} />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex justify-between pt-8 mt-auto">
                <button 
                  onClick={() => setActiveStep(activeStep - 1)}
                  className={`${themeClasses.textMuted} hover:text-black/80 px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all`}
                >
                  <ChevronLeft size={18} /> Voltar
                </button>
                <div className={`px-8 py-3 rounded-xl font-bold flex items-center gap-2 bg-emerald-500/10 text-emerald-600 border border-emerald-500/20`}>
                  <Check size={18} /> Tudo Pronto!
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Zoom Image Modal */}
      <AnimatePresence>
        {selectedZoomImage && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
            {/* Backdrop with dark blur */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedZoomImage(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className={`relative z-10 max-w-xl w-full rounded-3xl overflow-hidden shadow-2xl border ${
                theme === 'dark' ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'
              }`}
            >
              {/* Header */}
              <div className="p-5 border-b border-black/10 dark:border-white/10 flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-base">{selectedZoomImage.label}</h3>
                  <p className="text-[10px] text-zinc-400 mt-0.5">Demonstração de Estilo Ampliada</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedZoomImage(null)}
                  className="p-1.5 hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Image */}
              <div className="aspect-square w-full relative bg-zinc-950 flex items-center justify-center">
                <img
                  src={selectedZoomImage.src}
                  alt={selectedZoomImage.label}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/images/styles/default.png';
                  }}
                />
              </div>

              {/* Footer */}
              <div className="p-5 bg-black/5 dark:bg-white/5 border-t border-black/10 dark:border-white/10">
                <div className="text-[10px] font-black uppercase tracking-wider text-zinc-400 mb-1.5">Prompt de Estilo:</div>
                <p className="text-xs font-mono opacity-85 leading-relaxed break-words max-h-24 overflow-y-auto pr-1">{selectedZoomImage.prompt}</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

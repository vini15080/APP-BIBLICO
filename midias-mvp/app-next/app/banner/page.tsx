"use client";

import { AppShell } from '@/components/layout/AppShell';
import { useState, useRef, useCallback } from 'react';
import { Upload, Image as ImageIcon, Download, Settings, Layout, Loader2, Trash2 } from 'lucide-react';
import { toPng } from 'html-to-image';

type StylePreset = 'sacro' | 'luz' | 'bold' | 'minimal' | 'gradiente';
type AspectRatio = '9:16' | '4:5' | '1:1';

interface BannerData {
  theme: string;
  preacherName: string;
  date: string;
  time: string;
  location: string;
  photoUrl: string | null;
}

const STYLES: { id: StylePreset; name: string; desc: string }[] = [
  { id: 'sacro', name: 'Editorial Sacro', desc: 'Serifada grande, duotone, ar de revista' },
  { id: 'luz', name: 'Luz do Alto', desc: 'Fundo escuro, halo radial, foto iluminada' },
  { id: 'bold', name: 'Bold Conferência', desc: 'Fonte pesada, blocos de cor forte' },
  { id: 'minimal', name: 'Minimal Claro', desc: 'Fundo claro, clean, foto menor' },
  { id: 'gradiente', name: 'Gradiente Moderno', desc: 'Transição suave, vibe app/tech' },
];

const RATIOS: { id: AspectRatio; name: string; w: number; h: number }[] = [
  { id: '9:16', name: 'Story (9:16)', w: 1080, h: 1920 },
  { id: '4:5', name: 'Feed (4:5)', w: 1080, h: 1350 },
  { id: '1:1', name: 'Quadrado (1:1)', w: 1080, h: 1080 },
];

export default function BannerPage() {
  const [data, setData] = useState<BannerData>({
    theme: 'O Poder da Restauração',
    preacherName: 'Pr. João Silva',
    date: 'DOM, 12 NOV',
    time: '18H00',
    location: 'Sede Principal',
    photoUrl: null,
  });

  const [activeStyle, setActiveStyle] = useState<StylePreset>('luz');
  const [activeRatio, setActiveRatio] = useState<AspectRatio>('9:16');
  const [isExporting, setIsExporting] = useState(false);
  const bannerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isDragging, setIsDragging] = useState(false);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setData(prev => ({ ...prev, photoUrl: url }));
    }
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file);
      setData(prev => ({ ...prev, photoUrl: url }));
    }
  }, []);

  const exportBanner = async () => {
    if (!bannerRef.current) return;
    
    try {
      setIsExporting(true);
      
      // Aumenta pixelRatio para alta resolução (nítido)
      const dataUrl = await toPng(bannerRef.current, {
        pixelRatio: 2,
        cacheBust: true,
        style: {
          transform: 'scale(1)',
          transformOrigin: 'top left'
        }
      });
      
      const link = document.createElement('a');
      link.download = `banner-${activeStyle}-${activeRatio.replace(':', 'x')}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Erro ao exportar:', err);
      alert('Erro ao exportar a imagem. Tente novamente.');
    } finally {
      setIsExporting(false);
    }
  };

  // Render the specific style inside the banner
  const renderBannerContent = () => {
    const ratioData = RATIOS.find(r => r.id === activeRatio)!;
    
    switch (activeStyle) {
      case 'sacro':
        return (
          <div className="relative w-full h-full bg-[#f4f1ec] text-[#2c2a27] overflow-hidden flex flex-col justify-between p-12">
            {data.photoUrl && (
              <div 
                className="absolute inset-0 opacity-40 mix-blend-multiply grayscale"
                style={{ 
                  backgroundImage: `url(${data.photoUrl})`, 
                  backgroundSize: 'cover', 
                  backgroundPosition: 'top center' 
                }}
              />
            )}
            <div className="relative z-10">
              <p className="text-[1.5em] tracking-[0.2em] uppercase font-semibold mb-4 text-[#8b5cf6]">
                Mensagem
              </p>
              <h1 className="text-[5em] leading-[0.9] font-bold" style={{ fontFamily: 'var(--font-display)' }}>
                {data.theme}
              </h1>
            </div>
            <div className="relative z-10 flex justify-between items-end border-t-2 border-[#2c2a27] pt-8">
              <div>
                <p className="text-[1.8em] font-semibold">{data.preacherName}</p>
                <p className="text-[1.2em] uppercase tracking-wide mt-1 opacity-70">{data.location}</p>
              </div>
              <div className="text-right">
                <p className="text-[1.8em] font-bold">{data.date}</p>
                <p className="text-[1.2em]">{data.time}</p>
              </div>
            </div>
          </div>
        );

      case 'luz':
        return (
          <div className="relative w-full h-full bg-[#0a0a0c] text-white overflow-hidden flex flex-col items-center justify-end p-12">
            <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[120%] aspect-square rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.4)_0%,transparent_60%)] opacity-80 mix-blend-screen" />
            {data.photoUrl && (
              <img 
                src={data.photoUrl} 
                alt="Pregador" 
                className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[80%] object-cover object-top drop-shadow-2xl z-10"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-transparent to-transparent z-10 h-full" />
            
            <div className="relative z-20 text-center w-full pb-8">
              <h1 className="text-[4.5em] font-bold leading-[1.1] mb-6 drop-shadow-lg" style={{ fontFamily: 'var(--font-display)' }}>
                {data.theme}
              </h1>
              <div className="inline-flex flex-col items-center gap-2 bg-white/10 backdrop-blur-md px-8 py-4 rounded-3xl border border-white/10">
                <p className="text-[1.6em] font-semibold text-[var(--color-gold-light)]">{data.preacherName}</p>
                <div className="flex gap-4 text-[1.2em] uppercase tracking-wider opacity-90 text-white">
                  <span>{data.date}</span>
                  <span>•</span>
                  <span>{data.time}</span>
                  <span>•</span>
                  <span>{data.location}</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'bold':
        return (
          <div className="relative w-full h-full bg-[#8b5cf6] text-white overflow-hidden flex flex-col p-12">
            {data.photoUrl && (
              <img 
                src={data.photoUrl} 
                alt="Pregador" 
                className="absolute bottom-0 right-0 h-[85%] object-cover mix-blend-luminosity opacity-90"
              />
            )}
            <div className="relative z-10 flex-1">
              <div className="bg-[#0a0a0c] inline-block px-4 py-2 mb-6">
                <p className="text-[1.5em] font-bold tracking-widest uppercase">{data.date} • {data.time}</p>
              </div>
              <h1 className="text-[6em] font-black leading-[0.85] uppercase tracking-tighter mix-blend-overlay opacity-90 w-[80%]">
                {data.theme}
              </h1>
            </div>
            <div className="relative z-10 bg-white text-[#0a0a0c] p-6 w-max rounded-sm">
              <p className="text-[2em] font-black uppercase">{data.preacherName}</p>
              <p className="text-[1.2em] font-semibold mt-1">{data.location}</p>
            </div>
          </div>
        );

      case 'minimal':
        return (
          <div className="relative w-full h-full bg-white text-[#111] overflow-hidden flex flex-col items-center justify-center p-12 text-center">
            {data.photoUrl ? (
              <div className="w-[45%] aspect-[3/4] rounded-t-full overflow-hidden mb-12 shadow-xl border-4 border-white">
                <img src={data.photoUrl} alt="Pregador" className="w-full h-full object-cover grayscale" />
              </div>
            ) : (
              <div className="w-[45%] aspect-[3/4] rounded-t-full bg-gray-100 mb-12" />
            )}
            <h1 className="text-[3.5em] font-light tracking-tight mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              {data.theme}
            </h1>
            <p className="text-[1.5em] font-medium text-gray-500 mb-8">{data.preacherName}</p>
            <div className="flex items-center justify-center gap-6 text-[1.2em] font-medium uppercase tracking-widest">
              <span>{data.date}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#8b5cf6]" />
              <span>{data.time}</span>
            </div>
          </div>
        );

      case 'gradiente':
        return (
          <div className="relative w-full h-full bg-gradient-to-br from-[#6d28d9] via-[#0a0a0c] to-[#0a0a0c] text-white overflow-hidden flex p-12">
            <div className="flex-1 flex flex-col justify-center z-20">
              <p className="text-[1.6em] text-[var(--color-gold-light)] mb-4">{data.preacherName}</p>
              <h1 className="text-[4.5em] font-bold leading-tight mb-8">
                {data.theme}
              </h1>
              <div className="space-y-3 opacity-80 text-[1.4em]">
                <p className="flex items-center gap-3">📅 {data.date} às {data.time}</p>
                <p className="flex items-center gap-3">📍 {data.location}</p>
              </div>
            </div>
            {data.photoUrl && (
              <div className="absolute right-[-10%] bottom-[-5%] w-[70%] h-[90%]">
                <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#0a0a0c] z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-transparent to-transparent z-10" />
                <img src={data.photoUrl} alt="Pregador" className="w-full h-full object-cover object-top" />
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <AppShell>
      <div className="flex h-[calc(100vh-64px)] overflow-hidden bg-[var(--color-bg-base)]">
        
        {/* SIDEBAR: Configurações */}
        <div className="w-[420px] shrink-0 border-r border-[var(--color-border)] bg-[var(--color-bg-muted)] overflow-y-auto flex flex-col">
          <div className="p-6 border-b border-[var(--color-border)]">
            <h2 className="text-[18px] font-bold text-[var(--color-text-primary)]">
              Compositor de Banner
            </h2>
            <p className="text-[13px] text-[var(--color-text-secondary)] mt-1">
              Personalize o layout e exporte em alta resolução.
            </p>
          </div>

          <div className="p-6 flex flex-col gap-8">
            
            {/* Foto Upload */}
            <section>
              <label className="block text-[13px] font-semibold text-[var(--color-text-primary)] mb-3 flex items-center gap-2">
                <ImageIcon size={16} className="text-[var(--color-accent)]" /> 
                Foto do Pregador
              </label>
              <div 
                className={`relative border-2 border-dashed rounded-[14px] overflow-hidden transition-colors flex flex-col items-center justify-center p-6 text-center cursor-pointer group ${
                  isDragging ? 'border-[var(--color-accent)] bg-[rgba(139,92,246,0.05)]' : 'border-[var(--color-border)] hover:border-[var(--color-text-secondary)]'
                }`}
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                {data.photoUrl ? (
                  <>
                    <img src={data.photoUrl} alt="Preview" className="w-20 h-20 object-cover rounded-full mb-3 ring-4 ring-[var(--color-bg-base)] shadow-lg" />
                    <p className="text-[13px] font-medium text-[var(--color-text-primary)]">Trocar foto</p>
                    <button 
                      className="absolute top-2 right-2 p-1.5 bg-black/50 text-white rounded-full hover:bg-red-500 transition"
                      onClick={(e) => { e.stopPropagation(); setData(p => ({ ...p, photoUrl: null })); }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </>
                ) : (
                  <>
                    <div className="w-12 h-12 rounded-full bg-[var(--color-bg-base)] flex items-center justify-center mb-3 text-[var(--color-text-secondary)] group-hover:text-[var(--color-accent)] transition-colors">
                      <Upload size={20} />
                    </div>
                    <p className="text-[14px] font-medium text-[var(--color-text-primary)] mb-1">
                      Clique ou arraste uma foto
                    </p>
                    <p className="text-[12px] text-[var(--color-text-secondary)]">
                      PNG ou JPG com fundo removido é ideal
                    </p>
                  </>
                )}
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  accept="image/*" 
                  onChange={handlePhotoUpload}
                />
              </div>
            </section>

            {/* Formulário de Dados */}
            <section>
              <label className="block text-[13px] font-semibold text-[var(--color-text-primary)] mb-3 flex items-center gap-2">
                <Settings size={16} className="text-[var(--color-accent)]" /> 
                Informações
              </label>
              <div className="space-y-4">
                <div>
                  <label className="block text-[12px] text-[var(--color-text-secondary)] mb-1">Tema da Mensagem</label>
                  <input 
                    type="text" 
                    value={data.theme} 
                    onChange={e => setData(p => ({ ...p, theme: e.target.value }))}
                    className="w-full bg-[var(--color-bg-base)] border border-[var(--color-border)] text-[var(--color-text-primary)] text-[14px] rounded-[10px] px-3 py-2.5 outline-none focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] text-[var(--color-text-secondary)] mb-1">Nome do Pregador</label>
                  <input 
                    type="text" 
                    value={data.preacherName} 
                    onChange={e => setData(p => ({ ...p, preacherName: e.target.value }))}
                    className="w-full bg-[var(--color-bg-base)] border border-[var(--color-border)] text-[var(--color-text-primary)] text-[14px] rounded-[10px] px-3 py-2.5 outline-none focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[12px] text-[var(--color-text-secondary)] mb-1">Data (ex: DOM, 12 NOV)</label>
                    <input 
                      type="text" 
                      value={data.date} 
                      onChange={e => setData(p => ({ ...p, date: e.target.value }))}
                      className="w-full bg-[var(--color-bg-base)] border border-[var(--color-border)] text-[var(--color-text-primary)] text-[14px] rounded-[10px] px-3 py-2.5 outline-none focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] text-[var(--color-text-secondary)] mb-1">Horário (ex: 18H00)</label>
                    <input 
                      type="text" 
                      value={data.time} 
                      onChange={e => setData(p => ({ ...p, time: e.target.value }))}
                      className="w-full bg-[var(--color-bg-base)] border border-[var(--color-border)] text-[var(--color-text-primary)] text-[14px] rounded-[10px] px-3 py-2.5 outline-none focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[12px] text-[var(--color-text-secondary)] mb-1">Localização</label>
                  <input 
                    type="text" 
                    value={data.location} 
                    onChange={e => setData(p => ({ ...p, location: e.target.value }))}
                    className="w-full bg-[var(--color-bg-base)] border border-[var(--color-border)] text-[var(--color-text-primary)] text-[14px] rounded-[10px] px-3 py-2.5 outline-none focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
                  />
                </div>
              </div>
            </section>

            {/* Estilos */}
            <section>
              <label className="block text-[13px] font-semibold text-[var(--color-text-primary)] mb-3 flex items-center gap-2">
                <Layout size={16} className="text-[var(--color-accent)]" /> 
                Estilo Visual
              </label>
              <div className="flex flex-col gap-2">
                {STYLES.map(style => (
                  <button
                    key={style.id}
                    onClick={() => setActiveStyle(style.id)}
                    className={`text-left p-3 rounded-[12px] border-2 transition-all focus-visible ${
                      activeStyle === style.id 
                        ? 'border-[var(--color-accent)] bg-[rgba(139,92,246,0.05)]' 
                        : 'border-[var(--color-border)] hover:border-[var(--color-text-secondary)]'
                    }`}
                  >
                    <div className="font-semibold text-[14px] text-[var(--color-text-primary)]">
                      {style.name}
                    </div>
                    <div className="text-[12px] text-[var(--color-text-secondary)] mt-0.5">
                      {style.desc}
                    </div>
                  </button>
                ))}
              </div>
            </section>
            
          </div>
        </div>

        {/* MAIN: Preview e Exportação */}
        <div className="flex-1 flex flex-col bg-[var(--color-bg-base)] relative overflow-hidden">
          
          {/* Header do Preview */}
          <div className="h-16 border-b border-[var(--color-border)] flex items-center justify-between px-8 bg-[var(--color-bg-raised)] z-10 shrink-0">
            <div className="flex bg-[var(--color-bg-base)] rounded-lg p-1 border border-[var(--color-border)]">
              {RATIOS.map(r => (
                <button
                  key={r.id}
                  onClick={() => setActiveRatio(r.id)}
                  className={`px-4 py-1.5 text-[13px] font-medium rounded-md transition-colors ${
                    activeRatio === r.id 
                      ? 'bg-[var(--color-accent)] text-[var(--color-accent-contrast)] shadow-sm' 
                      : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
                  }`}
                >
                  {r.name}
                </button>
              ))}
            </div>

            <button
              onClick={exportBanner}
              disabled={isExporting}
              className="flex items-center gap-2 font-semibold text-[14px] rounded-[10px] px-5 py-2 transition-all duration-150 disabled:opacity-50 text-[var(--color-accent-contrast)] focus-visible"
              style={{
                background: 'linear-gradient(100deg, var(--color-accent-hover), var(--color-accent))',
                boxShadow: 'var(--shadow-btn)'
              }}
            >
              {isExporting ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
              {isExporting ? 'Exportando...' : 'Exportar PNG'}
            </button>
          </div>

          {/* Área do Canvas */}
          <div className="flex-1 overflow-auto bg-[var(--color-bg-base)] flex items-center justify-center p-8 relative">
            
            {/* Background pattern for canvas area */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
              backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
              backgroundSize: '24px 24px'
            }}/>

            {/* 
              Scale Container.
              We keep the actual rendering at the real pixel size (e.g. 1080x1920) 
              but scale it down to fit the screen visually using CSS transform.
            */}
            <div 
              className="relative shadow-2xl transition-all duration-500 ease-out origin-center"
              style={{
                width: RATIOS.find(r => r.id === activeRatio)!.w,
                height: RATIOS.find(r => r.id === activeRatio)!.h,
                // Scale down to fit the view (assuming max ~600px height available for preview)
                transform: `scale(${600 / RATIOS.find(r => r.id === activeRatio)!.h})`,
              }}
            >
              {/* This is the node that html-to-image captures */}
              <div 
                ref={bannerRef}
                className="w-full h-full bg-black overflow-hidden"
                style={{
                  width: RATIOS.find(r => r.id === activeRatio)!.w,
                  height: RATIOS.find(r => r.id === activeRatio)!.h,
                }}
              >
                {renderBannerContent()}
              </div>
            </div>

          </div>
        </div>
      </div>
    </AppShell>
  );
}

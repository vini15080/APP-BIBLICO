"use client";

import { AppShell } from '@/components/layout/AppShell';
import { useState, useEffect, useRef } from 'react';
import { Search, Plus, Trash2, CheckCircle2, Loader2, FileText, Send } from 'lucide-react';
import { format } from 'date-fns';

export interface Note {
  id: string;
  orgId: string;
  title: string;
  body: string;
  updatedAt: string; // ISO string
}

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('@appbiblico/notes');
    if (stored) {
      try {
        setNotes(JSON.parse(stored));
      } catch (err) {
        console.error('Failed to parse notes', err);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage with debounce
  const saveNotes = (updatedNotes: Note[]) => {
    setSaveStatus('saving');
    
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    
    debounceTimerRef.current = setTimeout(() => {
      localStorage.setItem('@appbiblico/notes', JSON.stringify(updatedNotes));
      setSaveStatus('saved');
      
      // Reset saved status after 2s
      setTimeout(() => setSaveStatus('idle'), 2000);
    }, 1000);
  };

  const createNote = () => {
    const newNote: Note = {
      id: crypto.randomUUID(),
      orgId: 'mock-org-123',
      title: '',
      body: '',
      updatedAt: new Date().toISOString(),
    };
    const updated = [newNote, ...notes];
    setNotes(updated);
    setActiveNoteId(newNote.id);
    saveNotes(updated);
  };

  const updateActiveNote = (updates: Partial<Note>) => {
    if (!activeNoteId) return;
    
    const updatedNotes = notes.map(n => {
      if (n.id === activeNoteId) {
        return { ...n, ...updates, updatedAt: new Date().toISOString() };
      }
      return n;
    });
    
    setNotes(updatedNotes);
    saveNotes(updatedNotes);
  };

  const deleteNote = (id: string) => {
    if (!confirm('Tem certeza que deseja excluir esta nota? Esta ação não pode ser desfeita.')) return;
    
    const updated = notes.filter(n => n.id !== id);
    setNotes(updated);
    if (activeNoteId === id) {
      setActiveNoteId(null);
    }
    saveNotes(updated);
  };

  const activeNote = notes.find(n => n.id === activeNoteId);
  const filteredNotes = notes.filter(n => 
    n.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    n.body.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!isLoaded) return null; // Avoid hydration mismatch

  return (
    <AppShell>
      <div className="flex h-[calc(100vh-64px)] overflow-hidden bg-[var(--color-bg-base)]">
        
        {/* SIDEBAR */}
        <div className="w-[320px] shrink-0 border-r border-[var(--color-border)] bg-[var(--color-bg-muted)] flex flex-col">
          
          {/* Header Sidebar */}
          <div className="p-4 border-b border-[var(--color-border)] flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[14px] font-semibold tracking-wide uppercase text-[var(--color-text-secondary)]">
                Notas do Pregador
              </h2>
              <button 
                onClick={createNote}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[var(--color-border)] text-[var(--color-text-primary)] transition-colors focus-visible"
                aria-label="Nova Nota"
                title="Nova Nota"
              >
                <Plus size={18} />
              </button>
            </div>
            
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-secondary)]" size={16} />
              <input 
                type="text" 
                placeholder="Buscar notas..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[var(--color-bg-base)] border border-[var(--color-border)] text-[var(--color-text-primary)] text-[14px] rounded-[10px] pl-9 pr-3 py-2 outline-none focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] placeholder:text-[var(--color-text-secondary)]"
              />
            </div>
          </div>

          {/* Lista de Notas */}
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {filteredNotes.length === 0 ? (
              <div className="p-4 text-center text-[13px] text-[var(--color-text-secondary)]">
                Nenhuma nota encontrada.
              </div>
            ) : (
              filteredNotes.map(note => (
                <button
                  key={note.id}
                  onClick={() => setActiveNoteId(note.id)}
                  className={`w-full text-left p-3 rounded-[10px] transition-colors focus-visible flex flex-col gap-1 group ${
                    activeNoteId === note.id 
                      ? 'bg-[var(--color-accent)] text-[var(--color-accent-contrast)]' 
                      : 'hover:bg-[var(--color-border)] text-[var(--color-text-primary)]'
                  }`}
                >
                  <div className="font-medium text-[15px] truncate">
                    {note.title || 'Nota sem título'}
                  </div>
                  <div className={`text-[12px] truncate ${activeNoteId === note.id ? 'text-[var(--color-accent-contrast)] opacity-80' : 'text-[var(--color-text-secondary)]'}`}>
                    {format(new Date(note.updatedAt), "dd 'de' MMM, HH:mm")} • {note.body || 'Vazia'}
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* EDITOR */}
        <div className="flex-1 flex flex-col bg-[var(--color-bg-base)] relative">
          
          {activeNote ? (
            <>
              {/* Toolbar do Editor */}
              <div className="h-14 border-b border-[var(--color-border)] flex items-center justify-between px-6 shrink-0">
                <div className="flex items-center gap-2 text-[13px] text-[var(--color-text-secondary)]">
                  {saveStatus === 'saving' && (
                    <span className="flex items-center gap-1.5"><Loader2 size={14} className="animate-spin" /> Salvando...</span>
                  )}
                  {saveStatus === 'saved' && (
                    <span className="flex items-center gap-1.5 text-[var(--color-success)]"><CheckCircle2 size={14} /> Salvo</span>
                  )}
                </div>
                
                <div className="flex items-center gap-2">
                  <button
                    className="flex items-center gap-2 px-3 py-1.5 text-[13px] font-medium text-[var(--color-accent)] hover:bg-[rgba(139,92,246,0.1)] rounded-[8px] transition-colors focus-visible"
                    onClick={() => {
                      alert('Recurso da fase de Estúdio. O texto seria enviado para o input gerador!');
                    }}
                  >
                    <Send size={14} /> Usar no Estúdio
                  </button>
                  <button
                    onClick={() => deleteNote(activeNote.id)}
                    className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[rgba(248,113,113,0.1)] text-[var(--color-text-secondary)] hover:text-[var(--color-danger)] transition-colors focus-visible"
                    aria-label="Excluir Nota"
                    title="Excluir Nota"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              {/* Área de Texto */}
              <div className="flex-1 overflow-y-auto p-8 md:p-12 max-w-[800px] mx-auto w-full">
                <input
                  type="text"
                  placeholder="Título da nota"
                  value={activeNote.title}
                  onChange={(e) => updateActiveNote({ title: e.target.value })}
                  className="w-full text-[32px] md:text-[40px] font-bold text-[var(--color-text-primary)] bg-transparent outline-none mb-6 placeholder:text-[var(--color-text-secondary)] placeholder:opacity-50"
                  style={{ fontFamily: 'var(--font-display)' }}
                />
                
                <textarea
                  placeholder="Comece a digitar os pontos principais da sua mensagem..."
                  value={activeNote.body}
                  onChange={(e) => updateActiveNote({ body: e.target.value })}
                  className="w-full h-full min-h-[400px] text-[16px] leading-[1.8] text-[var(--color-text-primary)] bg-transparent outline-none resize-none placeholder:text-[var(--color-text-secondary)] placeholder:opacity-50"
                />
              </div>
            </>
          ) : (
            /* EMPTY STATE */
            <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
              <div className="w-24 h-24 mb-6 rounded-full bg-[rgba(139,92,246,0.05)] flex items-center justify-center text-[var(--color-accent)]">
                <FileText size={40} strokeWidth={1.5} />
              </div>
              <h3 className="text-[24px] font-semibold text-[var(--color-text-primary)] mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                Nenhuma nota selecionada
              </h3>
              <p className="text-[15px] text-[var(--color-text-secondary)] max-w-[320px] mb-8">
                Selecione uma nota na lista lateral ou crie uma nova para começar a escrever sua mensagem.
              </p>
              <button
                onClick={createNote}
                className="flex items-center gap-2 font-semibold text-[15px] rounded-[14px] px-6 py-3 transition-all duration-150 text-[var(--color-accent-contrast)] focus-visible"
                style={{
                  background: 'linear-gradient(100deg, var(--color-accent-hover), var(--color-accent))',
                  boxShadow: 'var(--shadow-btn)'
                }}
              >
                <Plus size={18} />
                Criar primeira nota
              </button>
            </div>
          )}

        </div>
      </div>
    </AppShell>
  );
}

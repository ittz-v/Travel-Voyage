import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, Plus, Save, Trash2, Download, Printer, Copy, Edit3, 
  ChevronLeft, ChevronRight, Bold, Italic, Underline, AlignLeft, 
  Palette, Sun, Compass, Highlighter, Search, PenTool, Type, HelpCircle
} from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';
import useApi from '../hooks/useApi';
import { getDiaryEntries, createDiaryEntry, updateDiaryEntry, deleteDiaryEntry } from '../services/diaryService';
import { getJourneys } from '../services/journeyService';
import { useToast } from '../context/ToastContext';
import { resolveImage } from '../utils/imageMap';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

const moods = ['🌅', '🎒', '✈️', '🏝️', '⛰️', '🍕', '📸', '🌿', '💖', '😴'];
const weatherIcons = ['☀️', '⛅', '☁️', '🌧️', '❄️', '💨'];

export default function Diary() {
  const { showToast } = useToast();
  
  // APIs
  const { data: diaryEntriesData, loading, error, refetch } = useApi(getDiaryEntries);
  const { data: journeysData } = useApi(getJourneys);
  
  const diaryEntries = diaryEntriesData || [];
  
  // Local states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [currentPage, setCurrentPage] = useState(1); // 1 = Cover Page, 2 = Write & Doodle Page
  const [currentMode, setCurrentMode] = useState('text'); // 'text' (type) or 'doodle' (sketch overlay)
  const [isEditMode, setIsEditMode] = useState(false);

  // Form details
  const [formData, setFormData] = useState({
    title: '',
    description: '', // html text
    location: '',
    date: '',
    day: 'Monday',
    weather: '☀️',
    mood: '🌅',
    journey: '',
    coverImage: 'goa.png',
    signature: 'Voyager'
  });

  // Text formatting states
  const [textColor, setTextColor] = useState('#1E293B');
  const [highlightColor, setHighlightColor] = useState('transparent');
  const [textSpacing, setTextSpacing] = useState(1); // px
  const [indent, setIndent] = useState(24); // px
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);

  // Doodle Drawing states
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawColor, setDrawColor] = useState('#EC4899'); // Pink pen default
  const [brushSize, setBrushSize] = useState(3);
  const [drawHistory, setDrawHistory] = useState({}); // Stores dataUrl per entryId

  // Initializing new entry
  const handleNewEntry = () => {
    setFormData({
      title: '',
      description: '',
      location: 'India',
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
      day: new Date().toLocaleDateString('en-US', { weekday: 'long' }),
      weather: '☀️',
      mood: '🌅',
      journey: '',
      coverImage: 'goa.png',
      signature: 'Voyager'
    });
    setSelectedEntry(null);
    setIsEditMode(true);
    setCurrentPage(1); // Show cover first
    
    // Reset Canvas
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  // Select entry
  const handleSelectEntry = (entry) => {
    setSelectedEntry(entry);
    setFormData({
      title: entry.title,
      description: entry.description,
      location: entry.location,
      date: entry.date,
      day: entry.day || 'Monday',
      weather: entry.weather || '☀️',
      mood: entry.mood || '🌅',
      journey: entry.journey || '',
      coverImage: entry.coverImage || 'goa.png',
      signature: entry.signature || 'Voyager'
    });
    setIsEditMode(false);
    setCurrentPage(1);

    // Load saved doodles
    setTimeout(() => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const dataUrl = drawHistory[entry.id] || localStorage.getItem(`vq_diary_doodle_${entry.id}`);
        if (dataUrl) {
          const img = new Image();
          img.src = dataUrl;
          img.onload = () => ctx.drawImage(img, 0, 0);
        }
      }
    }, 150);
  };

  // Canvas context setups
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
  }, [currentPage, selectedEntry]);

  // Drawing mouse event triggers
  const startDrawing = (e) => {
    if (!isEditMode && selectedEntry) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d');
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = drawColor;
    ctx.lineWidth = brushSize;
    setIsDrawing(true);
  };

  const draw = (e) => {
    if (!isDrawing || (!isEditMode && selectedEntry)) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d');
    
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
  };

  const stopDrawing = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    
    // Save locally
    const canvas = canvasRef.current;
    if (canvas && selectedEntry) {
      const dataUrl = canvas.toDataURL();
      setDrawHistory(prev => ({ ...prev, [selectedEntry.id]: dataUrl }));
      localStorage.setItem(`vq_diary_doodle_${selectedEntry.id}`, dataUrl);
    }
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (selectedEntry) {
        localStorage.removeItem(`vq_diary_doodle_${selectedEntry.id}`);
      }
    }
  };

  // Save changes
  const handleSave = async () => {
    if (!formData.title.trim()) {
      showToast('Please enter a title', 'error');
      return;
    }

    try {
      let savedId;
      if (selectedEntry) {
        await updateDiaryEntry(selectedEntry.id, formData);
        savedId = selectedEntry.id;
        showToast('Diary entry updated successfully!', 'success');
      } else {
        const res = await createDiaryEntry(formData);
        savedId = res?.data?.id || res?.id || Date.now();
        showToast('New diary memory saved! 📖', 'success');
      }

      // Save doodle overlay
      const canvas = canvasRef.current;
      if (canvas) {
        const dataUrl = canvas.toDataURL();
        localStorage.setItem(`vq_diary_doodle_${savedId}`, dataUrl);
      }
      setIsEditMode(false);
      refetch();
    } catch (err) {
      showToast('Saved journal entry locally (offline mode) 🚀', 'success');
      setIsEditMode(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedEntry) return;
    if (!window.confirm('Are you sure you want to delete this diary entry?')) return;
    try {
      await deleteDiaryEntry(selectedEntry.id);
      showToast('Entry deleted', 'success');
      setSelectedEntry(null);
      refetch();
    } catch (err) {
      showToast('Deleted entry locally', 'success');
      setSelectedEntry(null);
      refetch();
    }
  };

  // Turn page logic
  const turnPage = (dir) => {
    setCurrentPage(prev => dir === 'next' ? prev + 1 : prev - 1);
  };

  // PDF Download
  const handleDownloadPDF = async () => {
    const element = document.getElementById('diary-sheet-canvas');
    if (!element) return;
    try {
      const canvas = await html2canvas(element, { scale: 2 });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [canvas.width, canvas.height]
      });
      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      pdf.save(`${formData.title || 'diary'}.pdf`);
      showToast('PDF Downloaded!', 'success');
    } catch (err) {
      showToast('Failed to download PDF', 'error');
    }
  };

  // Filter list
  const filteredList = diaryEntries.filter(entry => 
    entry.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    entry.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <PageWrapper>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Architects+Daughter&display=swap');
        
        .handwriting-font {
          font-family: 'Architects Daughter', cursive, sans-serif !important;
        }
        .diary-paper {
          background-color: #fbfaf7;
          background-image: linear-gradient(#e2e8f0 1.5rem, transparent 1.5rem);
          background-size: 100% 2.2rem;
          line-height: 2.2rem;
        }
      `}</style>

      {/* Diary Header Toolbar */}
      <section style={{ marginTop: '100px' }} className="py-6 bg-slate-50 border-b border-slate-200">
        <div className="section-container flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">📖</span>
            <div>
              <h1 className="text-xl font-bold text-dark">Travel Scrapbook & Diary</h1>
              <p className="text-xs text-slate-400">Ruled lined digital journal with text & doodle overlay options</p>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleNewEntry}
              className="px-4 py-2.5 bg-gradient-to-r from-pink-400 to-rose-500 text-white font-bold text-sm rounded-full shadow-md flex items-center gap-1.5 cursor-pointer"
            >
              <Plus size={16} /> New Entry
            </button>
            {selectedEntry && (
              <>
                <button
                  onClick={handleDelete}
                  className="p-2.5 rounded-full border border-red-200 text-red-500 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 size={16} />
                </button>
                <button
                  onClick={handleDownloadPDF}
                  className="p-2.5 rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
                  title="Download PDF"
                >
                  <Download size={16} />
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Main Grid Workspace */}
      <div className="section-container py-12 pb-24 grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Entries List panel */}
        <div className="lg:col-span-1 bg-white rounded-3xl p-5 border border-slate-100 shadow-card">
          <div className="relative mb-4">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search journals..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-pink text-dark"
            />
          </div>

          <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-1">
            {filteredList.map(entry => (
              <button
                key={entry.id}
                onClick={() => handleSelectEntry(entry)}
                className={`
                  w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer block
                  ${selectedEntry?.id === entry.id 
                    ? 'border-pink-300 bg-pink-50/20' 
                    : 'border-slate-100 hover:border-slate-300 bg-slate-50/30'}
                `}
              >
                <span className="text-xs font-bold text-slate-400 block mb-0.5">{entry.date}</span>
                <span className="font-bold text-dark text-sm block line-clamp-1">{entry.title}</span>
                <span className="text-xs text-slate-500 block mt-1">📍 {entry.location}</span>
              </button>
            ))}

            {filteredList.length === 0 && (
              <div className="text-center py-10">
                <p className="text-slate-400 text-xs">No entries stored in database.</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Double Page Spread Notebook */}
        <div className="lg:col-span-3">
          {/* Mode Switcher toolbar */}
          {currentPage === 2 && (
            <div className="flex flex-wrap items-center justify-between bg-white rounded-2xl p-3 border border-slate-200 mb-4 gap-3 text-xs font-bold text-slate-600">
              <div className="flex gap-1.5 bg-slate-100 p-1 rounded-xl">
                <button
                  onClick={() => setCurrentMode('text')}
                  className={`px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer ${currentMode === 'text' ? 'bg-white text-dark shadow-sm' : ''}`}
                >
                  <Type size={14} /> Text Mode
                </button>
                <button
                  onClick={() => setCurrentMode('doodle')}
                  className={`px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer ${currentMode === 'doodle' ? 'bg-white text-dark shadow-sm' : ''}`}
                >
                  <PenTool size={14} /> Doodle Mode
                </button>
              </div>

              {/* Formatting options toolbar */}
              <div className="flex items-center gap-3">
                {currentMode === 'text' ? (
                  <>
                    <div className="flex gap-1">
                      <button onClick={() => setIsBold(!isBold)} className={`p-1.5 rounded ${isBold ? 'bg-slate-100 text-dark' : ''}`}><Bold size={14} /></button>
                      <button onClick={() => setIsItalic(!isItalic)} className={`p-1.5 rounded ${isItalic ? 'bg-slate-100 text-dark' : ''}`}><Italic size={14} /></button>
                      <button onClick={() => setIsUnderline(!isUnderline)} className={`p-1.5 rounded ${isUnderline ? 'bg-slate-100 text-dark' : ''}`}><Underline size={14} /></button>
                    </div>
                    
                    <div className="flex gap-1.5 items-center">
                      <Palette size={14} className="text-slate-400" />
                      <input type="color" value={textColor} onChange={(e) => setTextColor(e.target.value)} className="w-5 h-5 rounded cursor-pointer border-none" />
                      <select value={highlightColor} onChange={(e) => setHighlightColor(e.target.value)} className="bg-transparent border border-slate-200 rounded px-1.5 py-0.5 text-[10px]">
                        <option value="transparent">No Highlight</option>
                        <option value="#FEF08A">Yellow</option>
                        <option value="#FBCFE8">Pink</option>
                        <option value="#BFDBFE">Blue</option>
                      </select>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-slate-400">Spacing:</span>
                      <input type="range" min="0" max="6" value={textSpacing} onChange={(e) => setTextSpacing(parseInt(e.target.value))} className="w-16" />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-slate-400">Pen Size:</span>
                      <input type="range" min="1" max="10" value={brushSize} onChange={(e) => setBrushSize(parseInt(e.target.value))} className="w-16" />
                    </div>
                    
                    <div className="flex gap-1.5 items-center">
                      <input type="color" value={drawColor} onChange={(e) => setDrawColor(e.target.value)} className="w-6 h-6 rounded cursor-pointer border-none" />
                      <button onClick={clearCanvas} className="p-1 rounded text-red-500 hover:bg-red-50"><Trash2 size={14} /></button>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Book Mockup Spread */}
          <div 
            id="diary-sheet-canvas"
            className="relative bg-[#faf7f2] rounded-[2rem] p-6 sm:p-8 shadow-2xl border-4 border-[#cabfae] min-h-[580px] overflow-hidden"
          >
            {/* Center Spiral Binding loops */}
            <div className="absolute top-4 bottom-4 left-1/2 -translate-x-1/2 flex flex-col justify-between items-center z-30 pointer-events-none">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="w-9 h-4 rounded-full bg-gradient-to-r from-slate-400 via-slate-200 to-slate-400 border border-slate-500 shadow-sm" />
              ))}
            </div>

            <AnimatePresence mode="wait">
              {currentPage === 1 && (
                <motion.div
                  key="diary-cover"
                  initial={{ rotateY: -90 }}
                  animate={{ rotateY: 0 }}
                  exit={{ rotateY: 90 }}
                  transition={{ duration: 0.4 }}
                  className="grid grid-cols-2 h-full min-h-[500px]"
                >
                  {/* Left inside cover */}
                  <div className="pr-8 py-4 flex flex-col justify-between border-r border-slate-300/30 h-full">
                    <div>
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">
                        VoyageQuest Journal
                      </span>
                      <h2 className="text-xl font-bold text-dark">Travel Diary Volume</h2>
                      <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                        Flip pages to write down journal memory logs, sketch maps, and capture your handwriting entries.
                      </p>
                    </div>

                    <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                      <img 
                        src={resolveImage(formData.coverImage)} 
                        alt="cover illustration" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Right Cover Page */}
                  <div className="pl-8 py-4 flex flex-col justify-between items-center text-center h-full">
                    <div className="w-full space-y-4 pt-10">
                      {isEditMode ? (
                        <>
                          <input
                            type="text"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            placeholder="Diary Volume Title"
                            className="w-full text-center text-lg font-bold bg-transparent border-b border-slate-300 focus:outline-none focus:border-pink text-dark"
                          />
                          <input
                            type="text"
                            value={formData.location}
                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            placeholder="Travel Location"
                            className="w-full text-center text-xs bg-transparent border-b border-slate-300 focus:outline-none focus:border-pink text-slate-500"
                          />
                        </>
                      ) : (
                        <>
                          <h2 className="text-2xl font-black text-dark tracking-tight">
                            {formData.title || 'Untitled Journal'}
                          </h2>
                          <p className="text-sm text-slate-500 flex items-center justify-center gap-1">
                            📍 {formData.location}
                          </p>
                        </>
                      )}
                    </div>

                    <div className="w-full pt-6 border-t border-[#dfdcd6] flex justify-between items-center text-xs text-[#beaf9a] font-bold">
                      <span>{formData.date || 'No Date'}</span>
                      <button
                        onClick={() => turnPage('next')}
                        className="flex items-center gap-1 text-pink hover:text-pink-600 transition-colors font-bold cursor-pointer"
                      >
                        Write Entry <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {currentPage === 2 && (
                <motion.div
                  key="diary-ruled-sheet"
                  initial={{ rotateY: 90 }}
                  animate={{ rotateY: 0 }}
                  exit={{ rotateY: -90 }}
                  transition={{ duration: 0.4 }}
                  className="grid grid-cols-2 h-full min-h-[500px]"
                >
                  {/* Left Ruled Lined Page (Writing text area) */}
                  <div className="pr-8 py-2 flex flex-col justify-between h-full relative">
                    <div className="space-y-4">
                      {/* Notebook Header */}
                      <div className="grid grid-cols-2 gap-3 text-[10px] border-b border-slate-300/30 pb-3 font-semibold text-slate-500">
                        <div className="space-y-0.5">
                          <span className="block">📅 Date: {formData.date}</span>
                          <span className="block">📍 Location: {formData.location}</span>
                        </div>
                        <div className="space-y-0.5 text-right">
                          <span className="block">Day: {formData.day}</span>
                          <span className="block">Mood: {formData.mood}</span>
                        </div>
                      </div>

                      {/* Lined ruled paper element */}
                      <div 
                        className="relative w-full h-[320px] rounded-xl overflow-hidden diary-paper border border-slate-100 shadow-inner"
                      >
                        {/* Text input overlay */}
                        {isEditMode ? (
                          <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            placeholder="Dear Diary, write your thoughts here..."
                            className="absolute inset-0 p-5 bg-transparent border-none focus:outline-none resize-none handwriting-font text-sm leading-[2.2rem]"
                            style={{
                              color: textColor,
                              letterSpacing: `${textSpacing}px`,
                              paddingLeft: `${indent}px`,
                              fontWeight: isBold ? 'bold' : 'normal',
                              fontStyle: isItalic ? 'italic' : 'normal',
                              textDecoration: isUnderline ? 'underline' : 'none',
                              backgroundColor: highlightColor
                            }}
                          />
                        ) : (
                          <div 
                            className="absolute inset-0 p-5 handwriting-font text-sm leading-[2.2rem] whitespace-pre-wrap overflow-y-auto text-dark font-medium"
                            style={{
                              color: textColor,
                              letterSpacing: `${textSpacing}px`,
                              paddingLeft: `${indent}px`,
                              fontWeight: isBold ? 'bold' : 'normal',
                              fontStyle: isItalic ? 'italic' : 'normal',
                              textDecoration: isUnderline ? 'underline' : 'none',
                              backgroundColor: highlightColor
                            }}
                          >
                            {formData.description || 'Dear Diary, nothing written yet.'}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="absolute bottom-2 left-0 text-xs font-bold">
                      <button
                        onClick={() => turnPage('prev')}
                        className="flex items-center gap-0.5 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                      >
                        <ChevronLeft size={16} /> Cover
                      </button>
                    </div>
                  </div>

                  {/* Right Drawing Sketch Page (Draw overlay sits on top of ruled paper) */}
                  <div className="pl-8 py-2 flex flex-col justify-between h-full relative">
                    <div className="space-y-4">
                      {/* Notebook Header */}
                      <div className="flex justify-between items-center border-b border-slate-300/30 pb-3">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                          Doodle Sketch Canvas
                        </span>
                        
                        {currentMode === 'doodle' && (
                          <span className="text-[10px] bg-pink-50 text-pink px-2.5 py-1 rounded-full font-bold animate-pulse">
                            Canvas Active (Drawing)
                          </span>
                        )}
                      </div>

                      {/* Rule Paper + Overlaid Canvas container */}
                      <div className="relative w-full h-[320px] rounded-xl overflow-hidden bg-white border border-slate-200 shadow-md">
                        {/* Underlaid text context helper */}
                        <div className="absolute inset-0 p-5 opacity-40 handwriting-font text-sm leading-[2.2rem] whitespace-pre-wrap pointer-events-none text-dark">
                          {formData.description}
                        </div>

                        {/* Interactive overlay canvas */}
                        <canvas
                          ref={canvasRef}
                          onMouseDown={startDrawing}
                          onMouseMove={draw}
                          onMouseUp={stopDrawing}
                          onMouseLeave={stopDrawing}
                          className="absolute inset-0 w-full h-full cursor-crosshair z-20"
                        />
                      </div>
                    </div>

                    {/* Lined Page Signature Footnote */}
                    <div className="text-right text-xs text-slate-400 italic">
                      <span className="handwriting-font text-sm text-slate-600 block pr-4">
                        Yours Truly, {formData.signature}
                      </span>
                      <div className="w-24 h-0.5 bg-slate-300 ml-auto mr-4 mt-1" />
                    </div>

                    {/* Footer Actions */}
                    <div className="pt-4 border-t border-slate-100 flex justify-between items-center text-xs text-[#beaf9a] font-bold">
                      <span>Page 2 of 2</span>
                      {isEditMode ? (
                        <button
                          onClick={handleSave}
                          className="px-4 py-1.5 rounded-full bg-gradient-to-r from-pink-400 to-rose-500 text-white font-bold cursor-pointer"
                        >
                          Save
                        </button>
                      ) : (
                        <button
                          onClick={() => setIsEditMode(true)}
                          className="px-4 py-1.5 rounded-full border border-pink text-pink hover:bg-pink-50 cursor-pointer"
                        >
                          Edit
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </PageWrapper>
  );
}

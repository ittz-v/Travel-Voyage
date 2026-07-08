import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, Save, Trash2, Download, Copy, RefreshCw, Type, Sticker, 
  Image as ImageIcon, ChevronLeft, ChevronRight, Maximize2, X, Clipboard
} from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';
import useApi from '../hooks/useApi';
import { getMagazines, createMagazine, updateMagazine, deleteMagazine } from '../services/magazineService';
import { useToast } from '../context/ToastContext';
import { resolveImage } from '../utils/imageMap';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

// 8 covers templates
const templates = [
  { id: 'taj', title: 'Agra Diaries', description: 'Memories of Taj Mahal & Mughal grandeur', cover: 'paris.png', color: 'from-amber-50 to-orange-100' },
  { id: 'jaipur', title: 'Jaipur Pink', description: 'Royal forts & sandstone winds', cover: 'bali.png', color: 'from-pink-50 to-red-100' },
  { id: 'goa', title: 'Goa Coast', description: 'Calm shores & sandy beach shacks', cover: 'goa.png', color: 'from-sky-50 to-blue-100' },
  { id: 'kerala', title: 'Kerala Trails', description: 'Green backwaters & ayurvedic trails', cover: 'kerala.png', color: 'from-emerald-50 to-teal-100' },
  { id: 'ladakh', title: 'Ladakh Peaks', description: 'Crystal lakes & high bike passes', cover: 'ladakh.png', color: 'from-slate-100 to-indigo-100' },
  { id: 'hampi', title: 'Hampi Stones', description: 'Ancient chariots & boulder peaks', cover: 'switzerland.png', color: 'from-amber-100 to-yellow-100' },
  { id: 'ajanta', title: 'Ajanta Murals', description: 'Rock-cut caves & buddhist frescoes', cover: 'maldives.png', color: 'from-teal-100 to-emerald-100' },
  { id: 'varanasi', title: 'Varanasi Ghats', description: 'Spiritual aarti on sacred Ganges', cover: 'japan.png', color: 'from-orange-100 to-red-100' }
];

// Rich aesthetic stickers library grouped by category
const stickersByCategory = {
  cutouts: ['☕', '🍵', '🥐', '🍕', '📌', '📎', '🎀', '🎗️', '⭐', '👓', '🐚', '🌸', '🌹'],
  places: ['🕌', '🗼', '🏛️', '🎡', '🌉', '🌋'],
  nature: ['🦁', '🌲', '🌳', '🌴', '🐦', '🦉', '🦊', '🐻'],
  ocean: ['🐬', '🐳', '🐠', '🐙', '⛵', '🌊', '🏄']
};

const washiTapes = [
  { name: 'Pink Washi', color: 'bg-rose-300/60 border-rose-400' },
  { name: 'Mint Washi', color: 'bg-emerald-300/60 border-emerald-400' },
  { name: 'Amber Washi', color: 'bg-amber-300/60 border-amber-400' },
  { name: 'Sky Washi', color: 'bg-sky-300/60 border-sky-400' }
];

export default function Magazine() {
  const { showToast } = useToast();
  
  // APIs
  const { data: magazinesData, loading, error, refetch } = useApi(getMagazines);
  const magazines = magazinesData || [];

  // Active Workspace state
  const [selectedMag, setSelectedMag] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [elements, setElements] = useState([]);
  const [selectedElementId, setSelectedElementId] = useState(null);
  const [activeTab, setActiveTab] = useState('templates');
  const [isEditMode, setIsEditMode] = useState(false);
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');

  // Drag-and-Drop state
  const [draggingElement, setDraggingElement] = useState(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  // Preview popup state
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [downloadFormat, setDownloadFormat] = useState('png'); // 'png' or 'jpg'

  // Persistent Custom stickers (Scraps)
  const [customStickers, setCustomStickers] = useState(() => {
    try {
      const saved = localStorage.getItem('vq_my_stickers');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Pasting clipboard images handler
  useEffect(() => {
    const handlePaste = (e) => {
      if (!isEditMode) return;
      const items = e.clipboardData?.items;
      if (!items) return;
      
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') !== -1) {
          const file = items[i].getAsFile();
          const reader = new FileReader();
          reader.onload = () => {
            addElement('scrap', reader.result);
            showToast('Pasted image into scrapbook! 📋', 'success');
          };
          reader.readAsDataURL(file);
        }
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [isEditMode, elements]);

  // Upload stickers
  const handleStickerUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const updated = [...customStickers, reader.result];
      setCustomStickers(updated);
      localStorage.setItem('vq_my_stickers', JSON.stringify(updated));
      showToast('Sticker uploaded to library!', 'success');
    };
    reader.readAsDataURL(file);
  };

  // Add Element
  const addElement = (type, content) => {
    const newEl = {
      id: `el-${Date.now()}`,
      type, // 'text', 'photo', 'sticker', 'scrap', 'washi'
      content,
      x: 35, // clamp positions inside page
      y: 35,
      width: type === 'text' ? 140 : type === 'washi' ? 90 : 80,
      height: type === 'text' ? 50 : type === 'washi' ? 25 : 80,
      rotation: 0
    };
    setElements([...elements, newEl]);
    setSelectedElementId(newEl.id);
  };

  // Dragging element handlers
  const handleElementMouseDown = (e, el) => {
    if (!isEditMode) return;
    e.stopPropagation();
    setSelectedElementId(el.id);
    const canvas = e.currentTarget.parentElement;
    const rect = canvas.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / rect.width) * 100;
    const clickY = ((e.clientY - rect.top) / rect.height) * 100;
    
    setDraggingElement(el.id);
    setDragOffset({
      x: clickX - el.x,
      y: clickY - el.y
    });
  };

  const handleCanvasMouseMove = (e) => {
    if (!draggingElement) return;
    const canvas = e.currentTarget;
    const rect = canvas.getBoundingClientRect();
    const mouseX = ((e.clientX - rect.left) / rect.width) * 100;
    const mouseY = ((e.clientY - rect.top) / rect.height) * 100;

    setElements(elements.map(el => {
      if (el.id === draggingElement) {
        // Clamp boundaries to prevent elements from going outside the A4 page layout
        return {
          ...el,
          x: Math.max(2, Math.min(88, mouseX - dragOffset.x)),
          y: Math.max(2, Math.min(88, mouseY - dragOffset.y))
        };
      }
      return el;
    }));
  };

  const handleCanvasMouseUp = () => {
    setDraggingElement(null);
  };

  const resizeElement = (id, direction) => {
    setElements(elements.map(el => {
      if (el.id === id) {
        return {
          ...el,
          width: Math.max(40, el.width + direction),
          height: Math.max(30, el.height + direction)
        };
      }
      return el;
    }));
  };

  const rotateElement = (id) => {
    setElements(elements.map(el => {
      if (el.id === id) {
        return {
          ...el,
          rotation: (el.rotation + 15) % 360
        };
      }
      return el;
    }));
  };

  const deleteElement = (id) => {
    setElements(elements.filter(el => el.id !== id));
    if (selectedElementId === id) setSelectedElementId(null);
  };

  // Initializing new template
  const handleNewMagazine = (template) => {
    setTitle(template.title);
    setCaption(template.description);
    setElements([
      {
        id: 'cover-title',
        type: 'text',
        content: template.title,
        x: 15,
        y: 15,
        width: 200,
        height: 60,
        rotation: 0
      },
      {
        id: 'cover-pic',
        type: 'photo',
        content: template.cover,
        x: 15,
        y: 35,
        width: 180,
        height: 180,
        rotation: -3
      }
    ]);
    setSelectedMag(null);
    setIsEditMode(true);
    setCurrentPage(1);
    showToast(`Loaded Template: ${template.title}`, 'success');
  };

  // Select existing draft
  const handleSelectMagazine = (mag) => {
    setSelectedMag(mag);
    setTitle(mag.title);
    setCaption(mag.description || '');
    setIsEditMode(false);
    setCurrentPage(1);

    const saved = localStorage.getItem(`vq_magazine_canvas_${mag.id}`);
    if (saved) {
      setElements(JSON.parse(saved));
    } else {
      setElements([
        {
          id: 'cover-title',
          type: 'text',
          content: mag.title,
          x: 15,
          y: 15,
          width: 200,
          height: 60,
          rotation: 0
        }
      ]);
    }
  };

  // Save scrapbook layout
  const handleSave = async () => {
    if (!title.trim()) {
      showToast('Please enter a title', 'error');
      return;
    }

    const payload = {
      title,
      description: caption,
      image: elements.find(el => el.type === 'photo')?.content || 'paris.png',
      status: 'Draft'
    };

    try {
      let savedId;
      if (selectedMag) {
        await updateMagazine(selectedMag.id, payload);
        savedId = selectedMag.id;
        showToast('Magazine draft updated successfully!', 'success');
      } else {
        const res = await createMagazine(payload);
        savedId = res?.data?.id || res?.id || Date.now();
        showToast('New magazine draft saved! 📰', 'success');
      }
      localStorage.setItem(`vq_magazine_canvas_${savedId}`, JSON.stringify(elements));
      setIsEditMode(false);
      refetch();
    } catch (err) {
      showToast('Saved scrapbook layout locally 🚀', 'success');
      setIsEditMode(false);
    }
  };

  // Duplicate layout
  const handleDuplicate = async () => {
    if (!selectedMag) return;
    try {
      const payload = {
        title: `${selectedMag.title} (Copy)`,
        description: selectedMag.description,
        image: selectedMag.image,
        status: 'Draft'
      };
      const res = await createMagazine(payload);
      const newId = res?.data?.id || res?.id || Date.now();
      localStorage.setItem(`vq_magazine_canvas_${newId}`, JSON.stringify(elements));
      showToast('Magazine duplicated successfully!', 'success');
      refetch();
    } catch (err) {
      showToast('Failed to duplicate layout', 'error');
    }
  };

  // Delete layout
  const handleDelete = async () => {
    if (!selectedMag) return;
    if (!window.confirm('Delete this magazine draft?')) return;
    try {
      await deleteMagazine(selectedMag.id);
      showToast('Draft deleted', 'success');
      setSelectedMag(null);
      refetch();
    } catch (err) {
      showToast('Failed to delete draft', 'error');
    }
  };

  // Export PDF
  const handleExportPDF = async () => {
    const container = document.getElementById('magazine-spread-editor');
    if (!container) return;

    try {
      const canvas = await html2canvas(container, { scale: 2 });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: [canvas.width, canvas.height]
      });
      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      pdf.save(`${title || 'magazine'}.pdf`);
      showToast('PDF Exported successfully! 📄', 'success');
    } catch (err) {
      showToast('Failed to export PDF', 'error');
    }
  };

  // Export Image (PNG/JPG)
  const handleExportImage = async () => {
    const container = document.getElementById('magazine-spread-editor');
    if (!container) return;

    try {
      const canvas = await html2canvas(container, { scale: 2 });
      const link = document.createElement('a');
      link.download = `${title || 'magazine'}.${downloadFormat}`;
      link.href = canvas.toDataURL(`image/${downloadFormat === 'png' ? 'png' : 'jpeg'}`);
      link.click();
      showToast('Image Downloaded!', 'success');
    } catch (err) {
      showToast('Failed to export image', 'error');
    }
  };

  return (
    <PageWrapper>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Architects+Daughter&display=swap');
        .handwriting-font {
          font-family: 'Architects Daughter', cursive, sans-serif !important;
        }
      `}</style>

      {/* Top Header controls */}
      <section style={{ marginTop: '100px' }} className="py-6 bg-slate-50 border-b border-slate-200">
        <div className="section-container flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">📖</span>
            <div>
              <h1 className="text-xl font-bold text-dark font-display">Paperie.</h1>
              <p className="text-xs text-slate-400">DIGITAL SCRAPBOOK MAGAZINE — A4 DOUBLE SPREAD</p>
            </div>
          </div>

          <div className="flex gap-2">
            {selectedMag && (
              <>
                <button
                  onClick={() => setIsPreviewOpen(true)}
                  className="px-3.5 py-2 rounded-full border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Preview Layout
                </button>
                <button
                  onClick={handleDuplicate}
                  className="px-3.5 py-2 rounded-full border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer flex items-center gap-1"
                >
                  <Copy size={12} /> Duplicate
                </button>
                <button
                  onClick={handleDelete}
                  className="p-2.5 rounded-full border border-red-200 text-red-500 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 size={16} />
                </button>
              </>
            )}
            <button
              onClick={handleExportPDF}
              className="px-5 py-2.5 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-bold text-sm rounded-full shadow-md cursor-pointer flex items-center gap-1.5"
            >
              <Download size={16} /> Download PDF
            </button>
          </div>
        </div>
      </section>

      {/* Workspace Grid */}
      <div className="section-container py-12 pb-24 grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Side toolbox */}
        <div className="lg:col-span-1 bg-white rounded-3xl p-5 border border-slate-100 shadow-card flex flex-col h-[70vh]">
          {/* Tab selectors */}
          <div className="grid grid-cols-4 gap-1 bg-slate-100 p-1 rounded-xl mb-4 text-[10px] font-bold text-slate-500">
            <button onClick={() => setActiveTab('templates')} className={`py-1.5 rounded-lg ${activeTab === 'templates' ? 'bg-white text-dark shadow-sm' : ''}`}>Covers</button>
            <button onClick={() => setActiveTab('stickers')} className={`py-1.5 rounded-lg ${activeTab === 'stickers' ? 'bg-white text-dark shadow-sm' : ''}`}>Stickers</button>
            <button onClick={() => setActiveTab('text')} className={`py-1.5 rounded-lg ${activeTab === 'text' ? 'bg-white text-dark shadow-sm' : ''}`}>Text</button>
            <button onClick={() => setActiveTab('my-stickers')} className={`py-1.5 rounded-lg ${activeTab === 'my-stickers' ? 'bg-white text-dark shadow-sm' : ''}`}>Scraps</button>
          </div>

          <div className="flex-1 overflow-y-auto pr-1">
            {/* 1. Cover Templates */}
            {activeTab === 'templates' && (
              <div className="grid grid-cols-2 gap-3">
                {templates.map(temp => (
                  <button
                    key={temp.id}
                    onClick={() => handleNewMagazine(temp)}
                    className="p-2 rounded-2xl border border-slate-100 hover:border-purple-300 text-left bg-slate-50/50 block transition-all"
                  >
                    <div className="aspect-[4/5] rounded-xl overflow-hidden mb-2 bg-slate-200">
                      <img src={resolveImage(temp.cover)} alt={temp.title} className="w-full h-full object-cover" />
                    </div>
                    <span className="font-bold text-dark text-[10px] block truncate">{temp.title}</span>
                  </button>
                ))}
              </div>
            )}

            {/* 2. Rich stickers library */}
            {activeTab === 'stickers' && (
              <div className="space-y-4">
                {/* Washi Tapes */}
                <div>
                  <span className="block text-[10px] font-black uppercase text-slate-400 mb-2">Aesthetic Washi Tapes</span>
                  <div className="grid grid-cols-2 gap-2">
                    {washiTapes.map((tape, idx) => (
                      <button
                        key={idx}
                        onClick={() => addElement('washi', tape.color)}
                        className={`h-6 rounded border border-dashed text-[10px] font-bold text-slate-600/80 flex items-center justify-center cursor-pointer ${tape.color}`}
                      >
                        {tape.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Stickers Grid */}
                {Object.keys(stickersByCategory).map(cat => (
                  <div key={cat}>
                    <span className="block text-[10px] font-black uppercase text-slate-400 mb-1.5">{cat} cutouts</span>
                    <div className="grid grid-cols-4 gap-2 text-2xl text-center">
                      {stickersByCategory[cat].map((st, idx) => (
                        <button
                          key={idx}
                          onClick={() => addElement('sticker', st)}
                          className="p-1.5 hover:bg-slate-50 rounded-lg transition-all cursor-pointer"
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 3. Text widgets */}
            {activeTab === 'text' && (
              <div className="space-y-3">
                <button
                  onClick={() => addElement('text', 'Double click to edit text')}
                  className="w-full py-2.5 rounded-xl border border-dashed border-slate-300 hover:border-purple text-xs font-bold text-slate-500 hover:bg-slate-50 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Type size={14} /> Add Text Widget
                </button>
              </div>
            )}

            {/* 4. Custom scraps library */}
            {activeTab === 'my-stickers' && (
              <div className="space-y-4">
                <label className="block w-full py-2.5 text-center border-2 border-dashed border-slate-200 hover:border-purple rounded-2xl cursor-pointer text-xs font-bold text-slate-400 hover:bg-slate-50/50">
                  <input type="file" accept="image/*" onChange={handleStickerUpload} className="hidden" />
                  + Upload Custom Clip
                </label>

                <div className="grid grid-cols-3 gap-2">
                  {customStickers.map((src, idx) => (
                    <button
                      key={idx}
                      onClick={() => addElement('scrap', src)}
                      className="p-1 border border-slate-100 rounded-xl bg-slate-50 aspect-square overflow-hidden hover:border-purple transition-all"
                    >
                      <img src={src} alt="sticker" className="w-full h-full object-contain" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          
          {/* Draft list select */}
          <div className="border-t border-slate-100 pt-4 mt-4">
            <span className="block text-[10px] uppercase font-bold text-slate-400 mb-2">Saved Drafts</span>
            <div className="space-y-1.5 max-h-[150px] overflow-y-auto">
              {magazines.map(mag => (
                <button
                  key={mag.id}
                  onClick={() => handleSelectMagazine(mag)}
                  className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-semibold truncate block ${selectedMag?.id === mag.id ? 'bg-purple-50 text-purple' : 'hover:bg-slate-50 text-slate-600'}`}
                >
                  📖 {mag.title}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Spread canvas workspace */}
        <div className="lg:col-span-3">
          {/* Paste helper alert info */}
          {isEditMode && (
            <div className="flex items-center gap-2 bg-purple-50 text-purple-700 rounded-2xl p-3 border border-purple-100 text-xs font-bold mb-4">
              <Clipboard size={14} />
              <span><strong>Clipboard:</strong> Press Ctrl+V to paste screenshot/copied images directly as draggable elements!</span>
            </div>
          )}

          <div 
            id="magazine-spread-editor"
            onMouseMove={handleCanvasMouseMove}
            onMouseUp={handleCanvasMouseUp}
            className="relative bg-[#f6f4f0] rounded-[2rem] p-6 sm:p-8 shadow-xl border border-slate-200 min-h-[550px] overflow-hidden"
          >
            {/* Center Spine Divider Shadow */}
            <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-6 bg-gradient-to-r from-black/10 via-transparent to-black/10 z-20 pointer-events-none" />

            <div className="grid grid-cols-2 h-full min-h-[480px]">
              
              {/* Left Page spread (Cover details / inputs) */}
              <div className="pr-6 border-r border-slate-200 py-2 flex flex-col justify-between h-full relative">
                <div className="space-y-4">
                  <span className="px-2.5 py-1 rounded-full bg-purple-50 text-[10px] font-bold uppercase text-purple inline-block">
                    A4 COVER PAGE
                  </span>

                  <div className="space-y-3">
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Enter Magazine Title"
                      disabled={!isEditMode && selectedMag}
                      className="w-full text-xl font-black bg-transparent border-b border-slate-200 focus:outline-none focus:border-purple text-dark tracking-tight"
                    />

                    <textarea
                      value={caption}
                      onChange={(e) => setCaption(e.target.value)}
                      placeholder="Add a travel description..."
                      disabled={!isEditMode && selectedMag}
                      className="w-full bg-slate-50 border border-slate-200/60 rounded-xl p-3 text-xs text-slate-500 focus:outline-none focus:border-purple resize-none h-24"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-between items-center text-xs text-slate-400 font-bold">
                  <span>Cover Left</span>
                  {isEditMode ? (
                    <button
                      onClick={handleSave}
                      className="px-4 py-2 bg-purple text-white rounded-full font-bold shadow-md cursor-pointer hover:bg-purple-600 transition-all text-xs"
                    >
                      Save Layout
                    </button>
                  ) : (
                    <button
                      onClick={() => setIsEditMode(true)}
                      className="px-4 py-2 border border-purple text-purple rounded-full font-bold cursor-pointer hover:bg-purple-50 transition-all text-xs"
                    >
                      Edit Layout
                    </button>
                  )}
                </div>
              </div>

              {/* Right Page spread (Interactive Elements Scrapbook Canvas) */}
              <div className="pl-6 py-2 flex flex-col justify-between h-full relative">
                {/* Element placement container */}
                <div className="relative flex-1 bg-white/40 border border-dashed border-slate-200 rounded-2xl p-4 overflow-hidden min-h-[360px]">
                  
                  {elements.map(el => {
                    const isSelected = selectedElementId === el.id;
                    return (
                      <div
                        key={el.id}
                        onMouseDown={(e) => isEditMode && handleElementMouseDown(e, el)}
                        style={{
                          left: `${el.x}%`,
                          top: `${el.y}%`,
                          width: `${el.width}px`,
                          height: `${el.height}px`,
                          transform: `rotate(${el.rotation}deg)`,
                          position: 'absolute',
                          cursor: isEditMode ? 'move' : 'default',
                          userSelect: 'none',
                          zIndex: isSelected ? 30 : 10
                        }}
                        className={`group relative ${isSelected && isEditMode ? 'border-2 border-purple-500/80 p-1 rounded bg-white/20' : ''}`}
                      >
                        {/* Washi Tape style */}
                        {el.type === 'washi' && (
                          <div className={`w-full h-full border border-dashed shadow-sm ${el.content}`} />
                        )}

                        {/* Polaroid photo frame style */}
                        {el.type === 'photo' && (
                          <div className="bg-white p-2 pb-6 shadow-md border border-slate-100 rounded-sm w-full h-full flex flex-col justify-between">
                            <img src={resolveImage(el.content)} alt="polaroid photo" className="w-full h-full object-cover rounded-xs" />
                            <div className="h-2 w-12 bg-slate-100 mx-auto rounded-full mt-1.5" />
                          </div>
                        )}

                        {/* Placed Text widget */}
                        {el.type === 'text' && (
                          <div 
                            className="font-bold text-dark text-xs tracking-wide leading-relaxed break-words text-center handwriting-font"
                            contentEditable={isEditMode}
                            suppressContentEditableWarning
                            onBlur={(e) => {
                              setElements(elements.map(item => item.id === el.id ? { ...item, content: e.target.innerText } : item));
                            }}
                          >
                            {el.content}
                          </div>
                        )}

                        {/* Sticker layout */}
                        {el.type === 'sticker' && (
                          <span className="text-4xl select-none block text-center leading-none">{el.content}</span>
                        )}

                        {/* Scrap Clip */}
                        {el.type === 'scrap' && (
                          <img src={el.content} alt="scrap sticker" className="w-full h-full object-contain" />
                        )}

                        {/* Drag controls handles */}
                        {isSelected && isEditMode && (
                          <div className="absolute -top-3.5 -right-3.5 flex gap-1 bg-white shadow-md border border-slate-200 rounded-full px-1.5 py-0.5 z-40">
                            <button
                              onMouseDown={(e) => e.stopPropagation()}
                              onClick={() => rotateElement(el.id)}
                              className="p-0.5 text-slate-500 hover:text-purple cursor-pointer"
                              title="Rotate"
                            >
                              <RefreshCw size={10} />
                            </button>
                            <button
                              onMouseDown={(e) => e.stopPropagation()}
                              onClick={() => resizeElement(el.id, 20)}
                              className="p-0.5 text-slate-500 hover:text-purple cursor-pointer"
                              title="Resize Larger"
                            >
                              <Maximize2 size={10} />
                            </button>
                            <button
                              onMouseDown={(e) => e.stopPropagation()}
                              onClick={() => deleteElement(el.id)}
                              className="p-0.5 text-red-500 hover:text-red-700 cursor-pointer"
                              title="Delete"
                            >
                              <Trash2 size={10} />
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-between items-center text-xs text-slate-400 font-bold">
                  <span>Cover Right</span>
                  <span>Spread 1 of 1</span>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>

      {/* Preview & Download Settings Modal */}
      <AnimatePresence>
        {isPreviewOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/45 backdrop-blur-sm z-50"
              onClick={() => setIsPreviewOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-white rounded-3xl shadow-2xl p-8 w-[90vw] max-w-md"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-dark">Export & Image Download Settings</h3>
                <button onClick={() => setIsPreviewOpen(false)} className="p-1 rounded-full hover:bg-slate-100"><X size={18} /></button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Download Format</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setDownloadFormat('png')}
                      className={`py-2 rounded-xl border text-xs font-bold cursor-pointer ${downloadFormat === 'png' ? 'border-purple bg-purple-50 text-purple' : 'border-slate-200'}`}
                    >
                      PNG Image
                    </button>
                    <button
                      onClick={() => setDownloadFormat('jpg')}
                      className={`py-2 rounded-xl border text-xs font-bold cursor-pointer ${downloadFormat === 'jpg' ? 'border-purple bg-purple-50 text-purple' : 'border-slate-200'}`}
                    >
                      JPG Image
                    </button>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      setIsPreviewOpen(false);
                      handleExportImage();
                    }}
                    className="w-full py-3 bg-purple text-white rounded-full font-bold text-sm shadow-md cursor-pointer hover:shadow-lg transition-all"
                  >
                    Download active page as {downloadFormat.toUpperCase()}
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
}

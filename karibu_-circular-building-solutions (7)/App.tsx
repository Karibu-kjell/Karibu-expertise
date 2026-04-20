
import React, { useState, useEffect } from 'react';
import { Material, SiteAnalysis } from './types';
import { generateReuseIdeas } from './geminiService';
import IdeaCard from './components/IdeaCard';
import ScheduleModal from './components/ScheduleModal';

const INITIAL_MATERIALS: Material[] = [
  { id: '1', name: 'Raw Timber Beams', category: 'Structural', quantity: '32 units', condition: 'Excellent' },
];

const QUICK_MATERIALS = [
  { name: 'Masonry Bricks', category: 'Structural' },
  { name: 'Roof Tiles', category: 'Finishing' },
  { name: 'Masonry Slabs', category: 'Finishing' },
  { name: 'Excavated Soil', category: 'Raw' },
  { name: 'Wood Floors', category: 'Finishing' }
];

const REUSE_INSPIRATION = [
  {
    category: 'reuse of masonry',
    title: 'Project Maur',
    images: [
      'https://www.dropbox.com/scl/fi/3glxy0bnww3g78mrt491r/IMG_6179.JPG?rlkey=j4os3axo4okydenpa00bdd32n&st=xtz3x2lw&dl=1',
      'https://www.dropbox.com/scl/fi/405yta1of8g4i7vlzo3qz/IMG_7010.JPG?rlkey=b7wavjq0xexd83ha92dbma98r&st=kxyej0fn&dl=1'
    ]
  },
  {
    category: 'reuse of wood',
    title: 'Project Bara',
    images: [
      'https://www.dropbox.com/scl/fi/uv5fg3xow2pory0pzfmfa/IMG_2596.JPG?rlkey=ol2le04cpkkjy3bmdrlu4z594&st=04phphg9&dl=1',
      'https://www.dropbox.com/scl/fi/ln4napnujxsu0veaqmn3e/evenbeeld-veldhuis-BARA-28.jpg?rlkey=m62s3x72mdz9vd6p8vj8bcwwg&st=ltf2s1ui&dl=1'
    ]
  }
];

const MAUR_RESULT_IMAGE = 'https://www.dropbox.com/scl/fi/sb4hhids61r8qzhjiz12v/IMG_9313.JPG?rlkey=qyb3d9le8fs4zq32o5fvvjh41&st=sx5nooob&dl=1';

const ImageCarousel: React.FC<{ images: string[] }> = ({ images }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="relative aspect-[4/5] bg-slate-100 overflow-hidden mb-6 group cursor-pointer" onClick={() => setIndex((prev) => (prev + 1) % images.length)}>
      {images.map((img, i) => (
        <img
          key={i}
          src={img}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${i === index ? 'opacity-100' : 'opacity-0'}`}
          alt="Architectural inspiration"
        />
      ))}
      <div className="absolute bottom-4 right-4 flex gap-1">
        {images.map((_, i) => (
          <div key={i} className={`w-1 h-1 rounded-full transition-all ${i === index ? 'bg-white w-4' : 'bg-white/40'}`} />
        ))}
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [materials, setMaterials] = useState<Material[]>(INITIAL_MATERIALS);
  const [analysis, setAnalysis] = useState<SiteAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);
  const [newMaterial, setNewMaterial] = useState<Partial<Material>>({
    name: '',
    category: 'Structural',
    quantity: '',
    condition: 'Good'
  });

  const quickAdd = (name: string, category: any) => {
    const m: Material = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      category,
      quantity: 'Estimate Pending',
      condition: 'Good',
    };
    setMaterials([...materials, m]);
  };

  const handleAddMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMaterial.name || !newMaterial.quantity) return;
    const m: Material = {
      id: Math.random().toString(36).substr(2, 9),
      name: newMaterial.name!,
      category: newMaterial.category as any,
      quantity: newMaterial.quantity!,
      condition: newMaterial.condition as any,
    };
    setMaterials([...materials, m]);
    setNewMaterial({ name: '', category: 'Structural', quantity: '', condition: 'Good' });
    setShowAddForm(false);
  };

  const removeMaterial = (id: string) => {
    setMaterials(materials.filter(m => m.id !== id));
  };

  const runAnalysis = async () => {
    if (materials.length === 0) return;
    setIsAnalyzing(true);
    try {
      const result = await generateReuseIdeas(materials);
      setAnalysis(result);
      document.getElementById('studio-results')?.scrollIntoView({ behavior: 'smooth' });
    } catch (error) {
      console.error(error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <ScheduleModal isOpen={isScheduleOpen} onClose={() => setIsScheduleOpen(false)} />

      {/* Navigation */}
      <nav className="h-24 flex items-center px-8 max-w-[1440px] mx-auto justify-between bg-white/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="flex flex-col">
          <span className="font-karibu text-3xl text-[#1A1A1A] uppercase tracking-tighter">Karibu</span>
          <span className="text-[8px] uppercase tracking-[0.4em] text-[#D4B08C] font-bold">Circular Building Solutions</span>
        </div>
        <button onClick={() => setIsScheduleOpen(true)} className="btn-rounded btn-sage px-8 py-3">Schedule a Visit</button>
      </nav>

      {/* Hero Section */}
      <header className="py-24 md:py-40 bg-white overflow-hidden border-b border-slate-50">
        <div className="max-w-[1440px] mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            
            {/* Text Content */}
            <div className="max-w-4xl">
              <p className="text-[10px] uppercase tracking-[0.5em] font-bold text-[#608C83] mb-8">Architectural Asset Strategy</p>
              <h1 className="text-7xl md:text-[8rem] font-serif text-black mb-12 leading-[0.85] tracking-tight">Reuse Your Value.</h1>
              <p className="text-2xl text-slate-500 font-light leading-relaxed max-w-2xl mb-16">
                Inventory your site to <span className="text-black font-semibold">maximise the reuse</span> of materials. <span className="italic text-[#D4B08C]">Minimise waste. Maximise profit.</span>
              </p>
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => document.getElementById('passport')?.scrollIntoView({ behavior: 'smooth' })}
                  className="btn-rounded btn-sage px-12 py-5 text-sm"
                >
                  Get my report
                </button>
                <button onClick={() => setIsScheduleOpen(true)} className="btn-rounded btn-outline px-12 py-5 text-sm">
                  Schedule a visit
                </button>
              </div>
            </div>

            {/* Visual Column */}
            <div className="relative group">
              <div className="aspect-[4/3] overflow-hidden shadow-2xl border border-slate-100">
                <img 
                  src="https://www.dropbox.com/scl/fi/yfvsv7y2rd7d25ggmxg68/DSC_0135.jpg?rlkey=n8jx059roi8qbec3n4q3yhels&st=p1ocrv6h&dl=1" 
                  className="w-full h-full object-cover transition-all duration-700"
                  alt="Site photograph showing circular architectural materials"
                />
              </div>
              <div className="mt-8 flex items-center gap-4 text-slate-300">
                <div className="h-[1px] w-12 bg-slate-100"></div>
                <span className="text-[9px] uppercase tracking-[0.3em] font-bold">after analysis reuse of wooden floor and bricks / ref. HUID</span>
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* Section 2 */}
      <section className="bg-[#FAF9F6] py-24 border-b border-slate-100">
        <div className="max-w-[1200px] mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <h2 className="text-4xl md:text-5xl font-serif text-black leading-tight">If we anticipate and inventorise, we can retain more materials in our project instead of demolishing them.</h2>
          <p className="text-xl text-slate-600 font-light leading-relaxed">
            Standard demolition is waste. Karibu transforms your site into a resource bank, identifying architectural value before the first brick is moved.
          </p>
        </div>
      </section>

      {/* Material Passport / Inventory */}
      <section id="passport" className="py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-5">
              <div className="bg-[#FAF9F6] p-10 border border-slate-100">
                <h4 className="text-xl font-serif mb-6 italic text-black">Site Inventory</h4>
                
                {/* Quick Add Section */}
                <div className="mb-8">
                  <p className="text-[9px] uppercase tracking-widest font-bold text-slate-400 mb-4">Quick Add Assets</p>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_MATERIALS.map((item) => (
                      <button 
                        key={item.name}
                        onClick={() => quickAdd(item.name, item.category)}
                        className="px-3 py-1.5 border border-slate-200 text-[9px] uppercase tracking-widest font-bold text-slate-600 hover:border-black hover:text-black transition-all bg-white"
                      >
                        + {item.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 mb-10">
                  {materials.map(m => (
                    <div key={m.id} className="flex justify-between items-center bg-white p-4 border border-slate-50">
                       <span className="text-sm font-medium text-black">{m.name} <span className="text-slate-400 font-light text-xs">— {m.quantity}</span></span>
                       <button onClick={() => removeMaterial(m.id)} className="text-slate-200 hover:text-red-400">
                         <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" strokeWidth={2}/></svg>
                       </button>
                    </div>
                  ))}
                </div>

                {!showAddForm ? (
                  <button onClick={() => setShowAddForm(true)} className="w-full py-4 border border-dashed border-slate-300 text-[10px] uppercase font-bold tracking-widest text-black hover:bg-white transition-all">
                    + Custom Entry
                  </button>
                ) : (
                  <form onSubmit={handleAddMaterial} className="bg-white p-6 border border-slate-100 space-y-4 shadow-sm animate-in fade-in">
                     <input placeholder="Material Name" className="w-full border-b border-slate-200 py-2 text-sm outline-none focus:border-black text-black" autoFocus value={newMaterial.name} onChange={e => setNewMaterial({...newMaterial, name: e.target.value})}/>
                     <input placeholder="Quantity" className="w-full border-b border-slate-200 py-2 text-sm outline-none focus:border-black text-black" value={newMaterial.quantity} onChange={e => setNewMaterial({...newMaterial, quantity: e.target.value})}/>
                     <div className="flex gap-4">
                       <button type="submit" className="flex-1 btn-rounded btn-sage py-3">Log Asset</button>
                       <button type="button" onClick={() => setShowAddForm(false)} className="px-6 border border-slate-200 text-[10px] font-bold uppercase text-black">Cancel</button>
                     </div>
                  </form>
                )}

                <button 
                  onClick={runAnalysis} 
                  disabled={isAnalyzing || materials.length === 0} 
                  className={`w-full mt-10 py-5 btn-rounded ${isAnalyzing ? 'bg-slate-200 text-slate-400' : 'btn-sage'}`}
                >
                  {isAnalyzing ? 'Analyzing...' : 'Start valorizing your waste'}
                </button>
              </div>
            </div>

            <div className="lg:col-span-7" id="studio-results">
               {isAnalyzing ? (
                 <div className="h-full bg-slate-50 flex items-center justify-center border border-dashed border-slate-200 min-h-[500px]">
                    <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Analysing Material Potential...</p>
                 </div>
               ) : !analysis ? (
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                   {REUSE_INSPIRATION.map((item, i) => (
                     <div key={i} className="group">
                        <ImageCarousel images={item.images} />
                        <p className="text-[9px] uppercase tracking-widest text-[#608C83] font-bold mb-2">{item.category}</p>
                        <h5 className="text-2xl font-serif text-black italic mb-2">{item.title}</h5>
                     </div>
                   ))}
                 </div>
               ) : (
                 <div className="space-y-0 animate-in fade-in slide-in-from-bottom-4">
                    {/* Portrait Hero with Overlaid Bold Pure White Typography */}
                    <div className="relative aspect-[3/4] w-full bg-slate-900 overflow-hidden shadow-2xl border border-slate-100 group">
                      <img 
                        src={MAUR_RESULT_IMAGE} 
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105 brightness-[1.15] contrast-[1.05]" 
                        alt="Strategy Hero Visual"
                      />
                      
                      {/* Moderate dark overlays to ensure white text pops on a slightly lightened image */}
                      <div className="absolute inset-0 bg-black/25"></div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/25"></div>
                      
                      {/* Top Header Overlay - !text-white to override global black color rule */}
                      <div className="absolute top-0 left-0 p-12 w-full">
                         <p className="text-[9px] uppercase tracking-[0.4em] font-bold text-white mb-4 italic drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">Project Strategy Report</p>
                         <h2 className="text-6xl font-serif !text-white mb-0 leading-none italic drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)]">{analysis.projectTitle || "Project MAUR"}</h2>
                      </div>

                      {/* Overlaid Data - !text-white used on serif elements (percentages and quote) */}
                      <div className="absolute inset-0 p-12 flex flex-col justify-end">
                        <div className="mb-12 border-b border-white/30 pb-8">
                           <p className="text-[10px] uppercase tracking-[0.4em] text-white font-bold mb-4 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">Strategic Recommendation</p>
                           <p className="text-3xl font-serif !text-white italic leading-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]">
                             "reuse recovered bricks for new walls"
                           </p>
                        </div>

                        <div className="grid grid-cols-2 gap-x-12 gap-y-10">
                          <div>
                             <p className="text-[10px] uppercase tracking-[0.3em] text-white font-bold mb-2 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">Reuse in Situ</p>
                             <p className="text-5xl font-serif !text-white font-bold drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">27%</p>
                          </div>
                          <div>
                             <p className="text-[10px] uppercase tracking-[0.3em] text-white font-bold mb-2 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">Volume Maintained</p>
                             <p className="text-5xl font-serif !text-white font-bold drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">54%</p>
                          </div>
                          <div>
                             <p className="text-[10px] uppercase tracking-[0.3em] text-white font-bold mb-2 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">Reuse ex-situ</p>
                             <p className="text-5xl font-serif !text-white font-bold drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">37%</p>
                          </div>
                          <div>
                             <p className="text-[10px] uppercase tracking-[0.3em] text-white font-bold mb-2 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">CO2 Reduction</p>
                             <p className="text-5xl font-serif !text-white font-bold drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">12%</p>
                          </div>
                          <div className="col-span-2 pt-8 border-t border-white/30">
                             <p className="text-[10px] uppercase tracking-[0.3em] text-white font-bold mb-2 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">Waste cost reduction</p>
                             <p className="text-7xl font-serif !text-white font-bold tracking-tight drop-shadow-[0_4px_15px_rgba(0,0,0,0.6)]">42%</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-16 bg-white p-10 border border-slate-100 border-l-4 border-l-[#608C83]">
                      <h4 className="text-[10px] uppercase tracking-widest font-bold text-[#608C83] mb-4">Implementation Note</h4>
                      <p className="text-slate-600 font-light leading-relaxed text-lg italic">
                        By integrating reused masonry directly into the building envelope, we reduce high transport emissions and eliminate disposal costs, thereby enhancing the value of the site's existing physical heritage. In addition, we save CO2 emissions for the production of new bricks and the processing of old ones.
                      </p>
                    </div>
                 </div>
               )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-24 text-center">
        <div className="max-w-[1000px] mx-auto px-8">
          <h2 className="text-5xl font-serif !text-white mb-12">Valorize your project legacy.</h2>
          <button onClick={() => setIsScheduleOpen(true)} className="btn-rounded btn-sage px-16 py-6 text-sm">Schedule a visit</button>
          <div className="mt-32 pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest font-bold">
            <div className="flex flex-col items-start text-left">
               <span className="font-karibu text-3xl">Karibu</span>
               <span className="text-[#D4B08C]">Circular Building Solutions</span>
            </div>
            <p className="text-slate-700 font-normal mt-8 md:mt-0">© 2025 Karibu Circular Systems</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;

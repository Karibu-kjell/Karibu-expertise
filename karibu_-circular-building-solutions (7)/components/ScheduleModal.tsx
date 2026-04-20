
import React, { useState } from 'react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const ScheduleModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const [selectedSlot, setSelectedSlot] = useState<{ date: Date, time: string } | null>(null);
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  // Generate the next 4 Thursdays
  const getNextThursdays = () => {
    const dates = [];
    let curr = new Date();
    while (dates.length < 4) {
      curr.setDate(curr.getDate() + 1);
      if (curr.getDay() === 4) { // 4 is Thursday
        dates.push(new Date(curr));
      }
    }
    return dates;
  };

  const thursdays = getNextThursdays();
  // Thursday morning hours
  const timeSlots = ["08:30", "09:30", "10:30", "11:30"];

  const formatGoogleCalendarUrl = () => {
    if (!selectedSlot) return "";
    
    const [hours, minutes] = selectedSlot.time.split(':').map(Number);
    const startDate = new Date(selectedSlot.date);
    startDate.setHours(hours, minutes, 0);
    
    const endDate = new Date(startDate);
    endDate.setHours(startDate.getHours() + 1);

    const formatISO = (date: Date) => date.toISOString().replace(/-|:|\.\d\d\d/g, "");
    
    const title = encodeURIComponent("Karibu Site Visit | Professional Evaluation");
    const details = encodeURIComponent("Site evaluation for circular building solutions. Strategy report to follow. \n\nPrep brief: https://karibu.archi/prep");
    const location = encodeURIComponent("Your Site Address");
    const dates = `${formatISO(startDate)}/${formatISO(endDate)}`;

    return `https://www.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
  };

  const handleConfirm = () => {
    if (!email || !selectedSlot) return;
    setIsSubmitting(true);
    // Simulate API connection and email dispatch
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  const handleClose = () => {
    setIsSuccess(false);
    setSelectedSlot(null);
    setEmail('');
    onClose();
  };

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-xl overflow-hidden shadow-2xl">
        <div className="p-8 md:p-12">
          <div className="flex justify-between items-start mb-12">
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-[#D4B08C] mb-2">Site Visit Booking</p>
              <h2 className="text-4xl font-serif text-black italic">Professional Evaluation</h2>
            </div>
            <button onClick={handleClose} className="text-slate-300 hover:text-black transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" strokeWidth={1.5} /></svg>
            </button>
          </div>

          {!isSuccess ? (
            <>
              <div className="flex justify-between items-start mb-10 gap-8">
                <div className="flex-1">
                  <p className="text-slate-500 font-light leading-relaxed italic mb-2">
                    Our architectural strategists conduct on-site evaluations every <span className="text-black font-semibold">Thursday morning</span>.
                  </p>
                  <p className="text-[11px] font-bold text-black uppercase tracking-wider">
                    Synced with Google Agenda.
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-[9px] uppercase tracking-widest font-bold text-slate-400">Consultation Fee</p>
                  <p className="text-2xl font-serif text-black italic">€395,- <span className="text-xs font-sans not-italic text-slate-400">/ 1hr</span></p>
                </div>
              </div>

              <div className="space-y-8 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
                {thursdays.map((date, idx) => (
                  <div key={idx} className="border-t border-slate-100 pt-6 first:border-t-0 first:pt-0">
                    <p className="text-[9px] uppercase tracking-widest font-bold text-slate-400 mb-4">
                      {date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                    <div className="grid grid-cols-4 gap-3">
                      {timeSlots.map(time => {
                        const isSelected = selectedSlot?.date.toDateString() === date.toDateString() && selectedSlot?.time === time;
                        return (
                          <button
                            key={time}
                            onClick={() => setSelectedSlot({ date, time })}
                            className={`py-3 text-[10px] font-bold tracking-widest border transition-all ${
                              isSelected 
                              ? 'bg-black text-white border-black shadow-lg' 
                              : 'bg-white text-slate-600 border-slate-200 hover:border-black'
                            }`}
                          >
                            {time}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 border-t border-slate-100 pt-8">
                <p className="text-[9px] uppercase tracking-widest font-bold text-slate-400 mb-4">Contact Details</p>
                <input 
                  type="email" 
                  placeholder="Enter your professional email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border-b border-slate-200 py-3 text-sm outline-none focus:border-black transition-colors text-black placeholder:text-slate-300 font-light"
                />
              </div>

              <div className="mt-12 flex gap-4">
                <button 
                  disabled={!selectedSlot || !isEmailValid || isSubmitting}
                  onClick={handleConfirm}
                  className={`flex-1 btn-rounded py-5 text-sm ${(!selectedSlot || !isEmailValid) ? 'bg-slate-100 text-slate-300 cursor-not-allowed' : 'btn-sage'}`}
                >
                  {isSubmitting ? 'Dispatching confirmation...' : 'Confirm Site Visit'}
                </button>
              </div>
            </>
          ) : (
            <div className="py-20 text-center animate-in zoom-in-95 duration-500">
              <div className="relative w-20 h-20 mx-auto mb-8">
                <div className="absolute inset-0 bg-[#608C83] rounded-full animate-ping opacity-20"></div>
                <div className="relative w-20 h-20 bg-[#608C83] rounded-full flex items-center justify-center">
                   <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeWidth={2.5} /></svg>
                </div>
              </div>
              <h3 className="text-3xl font-serif text-black italic mb-4">Visit Request Confirmed</h3>
              <p className="text-slate-500 font-light mb-2">The slot has been reserved for your project.</p>
              <div className="inline-block bg-[#FAF9F6] px-4 py-2 border border-slate-100 mb-12">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  Confirmation sent to: <span className="text-black lowercase">{email}</span>
                </p>
              </div>
              
              <div className="space-y-4">
                <a 
                  href={formatGoogleCalendarUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-white border border-slate-200 px-8 py-4 btn-rounded text-black hover:bg-slate-50 transition-all w-full justify-center shadow-sm"
                >
                  <img src="https://www.gstatic.com/images/branding/product/1x/calendar_2020q4_48dp.png" className="w-5 h-5" alt="Google Agenda" />
                  <span>Sync with Google Agenda</span>
                </a>
                <button 
                  onClick={handleClose}
                  className="block w-full text-[10px] uppercase tracking-widest font-bold text-slate-400 hover:text-black transition-colors py-4"
                >
                  Close Window
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScheduleModal;

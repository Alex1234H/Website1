import React, { useState, useEffect } from 'react';
import { BookingSlot, SiteContent } from '../types';
import { storage } from '../services/storage';

interface AdminDashboardProps {
  initialContent?: SiteContent;
  onUpdateContent?: (newContent: SiteContent) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ initialContent, onUpdateContent }) => {
  const [activeTab, setActiveTab] = useState<'bookings' | 'content'>('bookings');
  
  // Bookings State
  const [slots, setSlots] = useState<BookingSlot[]>([]);
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('');
  const [isLoadingBookings, setIsLoadingBookings] = useState(false);

  // Content State
  const [content, setContent] = useState<SiteContent | null>(null);
  const [saveStatus, setSaveStatus] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const loadSlots = async () => {
    setIsLoadingBookings(true);
    try {
      const loaded = await storage.getSlots();
      loaded.sort((a, b) => new Date(a.datetime).getTime() - new Date(b.datetime).getTime());
      setSlots(loaded);
    } catch (e) {
      console.error("Failed to load slots", e);
    } finally {
      setIsLoadingBookings(false);
    }
  };

  useEffect(() => {
    loadSlots();
    if (initialContent) {
      setContent(initialContent);
    } else {
      // Async fetch if prop not provided (fallback)
      storage.getContent().then(setContent);
    }
  }, [initialContent]);

  // --- Booking Handlers ---

  const handleCreateSlot = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDate || !newTime) return;

    const datetime = new Date(`${newDate}T${newTime}`);
    const newSlot: BookingSlot = {
      id: Date.now().toString(),
      datetime: datetime.toISOString(),
      isBooked: false,
    };

    const updatedSlots = [...slots, newSlot];
    updatedSlots.sort((a, b) => new Date(a.datetime).getTime() - new Date(b.datetime).getTime());
    
    // Optimistic update
    setSlots(updatedSlots);
    setNewDate('');
    setNewTime('');

    await storage.saveSlots(updatedSlots);
  };

  const handleDeleteSlot = async (id: string) => {
    if (window.confirm('Möchten Sie diesen Termin wirklich löschen?')) {
      const updatedSlots = slots.filter(s => s.id !== id);
      setSlots(updatedSlots);
      await storage.saveSlots(updatedSlots);
    }
  };

  const handleCancelBooking = async (id: string) => {
    if (window.confirm('Möchten Sie diese Buchung stornieren und den Termin freigeben?')) {
      const updatedSlots = slots.map(s => {
        if (s.id === id) {
          return { ...s, isBooked: false, bookedBy: undefined, reason: undefined, notes: undefined };
        }
        return s;
      });
      setSlots(updatedSlots);
      await storage.saveSlots(updatedSlots);
    }
  };

  // --- Content Handlers ---

  const handleContentChange = (section: keyof SiteContent, field: string, value: any) => {
    if (!content) return;
    setContent({
      ...content,
      [section]: {
        ...content[section],
        [field]: value
      }
    });
  };

  const handleSaveContent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (content) {
      setIsSaving(true);
      setSaveStatus('Speichere...');
      try {
        await storage.saveContent(content);
        if (onUpdateContent) onUpdateContent(content);
        setSaveStatus('Änderungen erfolgreich gespeichert!');
      } catch (e) {
        setSaveStatus('Fehler beim Speichern.');
      } finally {
        setIsSaving(false);
        setTimeout(() => setSaveStatus(''), 3000);
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-secondary">Admin Dashboard</h1>
        <div className="flex space-x-2 bg-white p-1 rounded-lg shadow-sm border border-gray-200">
           <button 
             onClick={() => setActiveTab('bookings')}
             className={`px-4 py-2 rounded-md text-sm font-medium transition ${activeTab === 'bookings' ? 'bg-secondary text-white shadow' : 'text-gray-600 hover:bg-gray-100'}`}
           >
             Termine verwalten
           </button>
           <button 
             onClick={() => setActiveTab('content')}
             className={`px-4 py-2 rounded-md text-sm font-medium transition ${activeTab === 'content' ? 'bg-secondary text-white shadow' : 'text-gray-600 hover:bg-gray-100'}`}
           >
             Webseiten Inhalte
           </button>
        </div>
      </div>

      {activeTab === 'bookings' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Create Slots */}
          <div className="bg-white p-6 rounded-xl shadow-md h-fit">
            <h2 className="text-xl font-semibold mb-4 text-primary">Neuen Termin anlegen</h2>
            <form onSubmit={handleCreateSlot} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Datum</label>
                <input 
                  type="date" 
                  required
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full border border-gray-300 rounded-md p-2 focus:ring-primary focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Uhrzeit</label>
                <input 
                  type="time" 
                  required
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="w-full border border-gray-300 rounded-md p-2 focus:ring-primary focus:border-primary"
                />
              </div>
              <button 
                type="submit" 
                className="w-full bg-primary text-white py-2 rounded-md hover:bg-teal-600 transition"
              >
                Termin hinzufügen
              </button>
            </form>
          </div>

          {/* List Slots */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-semibold text-secondary">Aktuelle Termine & Buchungen</h2>
                  {isLoadingBookings && <span className="text-xs text-gray-500 animate-pulse">Lade Daten...</span>}
              </div>
              
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Datum & Zeit</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Details (Kunde/Grund)</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Aktionen</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {slots.map((slot) => {
                      const date = new Date(slot.datetime);
                      const isPast = date < new Date();
                      
                      return (
                        <tr key={slot.id} className={isPast ? 'opacity-50 bg-gray-50' : ''}>
                          <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                            <div className="font-bold">{date.toLocaleDateString('de-DE')}</div>
                            <div className="text-gray-500">{date.toLocaleTimeString('de-DE', {hour: '2-digit', minute:'2-digit'})} Uhr</div>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            {slot.isBooked ? (
                              <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                Gebucht
                              </span>
                            ) : (
                              <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">
                                Frei
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-4 text-sm text-gray-500">
                            {slot.isBooked ? (
                              <div className="max-w-xs">
                                  <div className="font-bold text-gray-800">{slot.bookedBy || 'Unbekannt'}</div>
                                  <div className="text-xs italic truncate" title={slot.reason}>{slot.reason || '-'}</div>
                              </div>
                            ) : '-'}
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                            {slot.isBooked && !isPast && (
                               <button onClick={() => handleCancelBooking(slot.id)} className="text-orange-600 hover:text-orange-900 bg-orange-50 px-2 py-1 rounded">Storno</button>
                            )}
                            <button onClick={() => handleDeleteSlot(slot.id)} className="text-red-600 hover:text-red-900 bg-red-50 px-2 py-1 rounded">Löschen</button>
                          </td>
                        </tr>
                      );
                    })}
                    {slots.length === 0 && !isLoadingBookings && (
                      <tr>
                        <td colSpan={4} className="px-6 py-4 text-center text-sm text-gray-500">Keine Termine vorhanden</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Content Management Tab */
        <div className="bg-white rounded-xl shadow-md p-6">
           {content && (
             <form onSubmit={handleSaveContent} className="space-y-8">
               
               {/* Hero Section */}
               <div className="border-b pb-6">
                 <h2 className="text-xl font-bold text-primary mb-4">Startseite (Hero Bereich)</h2>
                 <div className="grid gap-4">
                   <div>
                     <label className="block text-sm font-medium text-gray-700">Überschrift</label>
                     <input type="text" className="mt-1 w-full border rounded-md p-2" 
                            value={content.hero.title} 
                            onChange={(e) => handleContentChange('hero', 'title', e.target.value)} />
                   </div>
                   <div>
                     <label className="block text-sm font-medium text-gray-700">Untertitel</label>
                     <textarea className="mt-1 w-full border rounded-md p-2" rows={2}
                            value={content.hero.subtitle} 
                            onChange={(e) => handleContentChange('hero', 'subtitle', e.target.value)} />
                   </div>
                   <div>
                     <label className="block text-sm font-medium text-gray-700">Hintergrundbild URL</label>
                     <input type="text" className="mt-1 w-full border rounded-md p-2 bg-gray-50 font-mono text-xs" 
                            value={content.hero.imageUrl} 
                            onChange={(e) => handleContentChange('hero', 'imageUrl', e.target.value)} />
                   </div>
                 </div>
               </div>

               {/* Info Section */}
               <div className="border-b pb-6">
                 <h2 className="text-xl font-bold text-primary mb-4">Bereich: Was ist systemische Beratung?</h2>
                 <div className="grid gap-4">
                   <div>
                     <label className="block text-sm font-medium text-gray-700">Titel</label>
                     <input type="text" className="mt-1 w-full border rounded-md p-2" 
                            value={content.info.title} 
                            onChange={(e) => handleContentChange('info', 'title', e.target.value)} />
                   </div>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Text Absatz 1</label>
                        <textarea className="mt-1 w-full border rounded-md p-2" rows={4}
                                value={content.info.text1} 
                                onChange={(e) => handleContentChange('info', 'text1', e.target.value)} />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Text Absatz 2</label>
                        <textarea className="mt-1 w-full border rounded-md p-2" rows={4}
                                value={content.info.text2} 
                                onChange={(e) => handleContentChange('info', 'text2', e.target.value)} />
                      </div>
                   </div>
                   <div>
                     <label className="block text-sm font-medium text-gray-700">Bild URL</label>
                     <input type="text" className="mt-1 w-full border rounded-md p-2 bg-gray-50 font-mono text-xs" 
                            value={content.info.imageUrl} 
                            onChange={(e) => handleContentChange('info', 'imageUrl', e.target.value)} />
                   </div>
                 </div>
               </div>

               {/* About Section */}
               <div className="border-b pb-6">
                 <h2 className="text-xl font-bold text-primary mb-4">Bereich: Über Mich</h2>
                 <div className="grid gap-4">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Name</label>
                        <input type="text" className="mt-1 w-full border rounded-md p-2" 
                                value={content.about.name} 
                                onChange={(e) => handleContentChange('about', 'name', e.target.value)} />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Rolle / Qualifikation</label>
                        <input type="text" className="mt-1 w-full border rounded-md p-2" 
                                value={content.about.role} 
                                onChange={(e) => handleContentChange('about', 'role', e.target.value)} />
                      </div>
                   </div>
                   <div>
                     <label className="block text-sm font-medium text-gray-700">Beschreibung</label>
                     <textarea className="mt-1 w-full border rounded-md p-2" rows={3}
                            value={content.about.description} 
                            onChange={(e) => handleContentChange('about', 'description', e.target.value)} />
                   </div>
                   <div>
                     <label className="block text-sm font-medium text-gray-700">Zitat</label>
                     <input type="text" className="mt-1 w-full border rounded-md p-2 italic" 
                            value={content.about.quote} 
                            onChange={(e) => handleContentChange('about', 'quote', e.target.value)} />
                   </div>
                   <div>
                     <label className="block text-sm font-medium text-gray-700">Profilbild URL</label>
                     <input type="text" className="mt-1 w-full border rounded-md p-2 bg-gray-50 font-mono text-xs" 
                            value={content.about.imageUrl} 
                            onChange={(e) => handleContentChange('about', 'imageUrl', e.target.value)} />
                   </div>
                 </div>
               </div>

               {/* Footer Section */}
               <div className="border-b pb-6">
                 <h2 className="text-xl font-bold text-primary mb-4">Fußzeile (Footer)</h2>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Firmenname</label>
                        <input type="text" className="mt-1 w-full border rounded-md p-2" 
                                value={content.footer?.companyName || ''} 
                                onChange={(e) => handleContentChange('footer', 'companyName', e.target.value)} />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">E-Mail Kontakt (Öffentlich)</label>
                        <input type="text" className="mt-1 w-full border rounded-md p-2" 
                                value={content.footer?.email || ''} 
                                onChange={(e) => handleContentChange('footer', 'email', e.target.value)} />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Adresse</label>
                        <input type="text" className="mt-1 w-full border rounded-md p-2" 
                                value={content.footer?.address || ''} 
                                onChange={(e) => handleContentChange('footer', 'address', e.target.value)} />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Copyright Text</label>
                        <input type="text" className="mt-1 w-full border rounded-md p-2" 
                                value={content.footer?.copyright || ''} 
                                onChange={(e) => handleContentChange('footer', 'copyright', e.target.value)} />
                    </div>
                 </div>
               </div>

               {/* Settings Section */}
               <div className="pb-6">
                 <h2 className="text-xl font-bold text-primary mb-4">Einstellungen & Benachrichtigungen</h2>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">E-Mail für Admin Benachrichtigungen</label>
                        <p className="text-xs text-gray-500 mb-1">An diese Adresse werden Infos über neue Buchungen gesendet.</p>
                        <input type="email" className="mt-1 w-full border rounded-md p-2" 
                                value={content.settings?.notificationEmail || ''} 
                                onChange={(e) => handleContentChange('settings', 'notificationEmail', e.target.value)} />
                    </div>
                 </div>
               </div>

               <div className="flex items-center gap-4 pt-4 border-t">
                 <button 
                    type="submit" 
                    disabled={isSaving}
                    className="bg-primary text-white px-6 py-2 rounded-md hover:bg-teal-700 transition shadow disabled:opacity-50"
                 >
                   {isSaving ? 'Speichere...' : 'Änderungen speichern'}
                 </button>
                 {saveStatus && <span className={`font-medium animate-pulse ${saveStatus.includes('Fehler') ? 'text-red-600' : 'text-green-600'}`}>{saveStatus}</span>}
               </div>

             </form>
           )}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;

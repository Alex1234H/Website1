import React, { useState, useEffect } from 'react';
import { BookingSlot, User } from '../types';
import { storage } from '../services/storage';

interface BookingViewProps {
  currentUser: User | null;
  onNavigateLogin: () => void;
}

const BookingView: React.FC<BookingViewProps> = ({ currentUser, onNavigateLogin }) => {
  const [availableSlots, setAvailableSlots] = useState<BookingSlot[]>([]);
  const [myBookings, setMyBookings] = useState<BookingSlot[]>([]);
  const [successMsg, setSuccessMsg] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isBooking, setIsBooking] = useState(false);
  
  // Modal State
  const [selectedSlot, setSelectedSlot] = useState<BookingSlot | null>(null);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [bookingReason, setBookingReason] = useState('');

  const loadSlots = async () => {
    setIsLoading(true);
    try {
        const allSlots = await storage.getSlots();
        const now = new Date();
        
        // 1. Filter Available Slots (Future, Unbooked)
        const futureSlots = allSlots.filter(s => !s.isBooked && new Date(s.datetime) > now);
        futureSlots.sort((a, b) => new Date(a.datetime).getTime() - new Date(b.datetime).getTime());
        setAvailableSlots(futureSlots);

        // 2. Identify "My Bookings" for guests based on local browser storage
        const myBookingIdsString = localStorage.getItem('my_guest_bookings');
        const myBookingIds: string[] = myBookingIdsString ? JSON.parse(myBookingIdsString) : [];
        
        const mySlots = allSlots.filter(s => myBookingIds.includes(s.id));
        // Sort descending to show newest requests first
        mySlots.sort((a, b) => new Date(b.datetime).getTime() - new Date(a.datetime).getTime());
        setMyBookings(mySlots);

    } catch (e) {
        console.error("Failed to load slots", e);
    } finally {
        setIsLoading(false);
    }
  };

  useEffect(() => {
    loadSlots();
  }, [successMsg]); // Reload when a booking is successful

  const openBookingModal = (slot: BookingSlot) => {
    setSelectedSlot(slot);
    // Pre-fill name if logged in as admin (though admin usually doesn't book for themselves here)
    if (currentUser) {
        setGuestName(currentUser.name);
    } else {
        setGuestName('');
    }
    setGuestEmail('');
    setBookingReason('');
  };

  const closeBookingModal = () => {
    setSelectedSlot(null);
    setGuestName('');
    setGuestEmail('');
    setBookingReason('');
  };

  const handleBookSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot || !guestName.trim() || !bookingReason.trim() || !guestEmail.trim()) return;

    setIsBooking(true);
    
    // Fetch latest state to ensure no conflicts (simple version)
    const allSlots = await storage.getSlots();
    
    const updatedSlots = allSlots.map(slot => {
      if (slot.id === selectedSlot.id) {
        return { 
            ...slot, 
            isBooked: true, 
            bookedBy: guestName,
            reason: bookingReason
        };
      }
      return slot;
    });

    await storage.saveSlots(updatedSlots);
    
    const bookingDetails = {
        name: guestName,
        date: new Date(selectedSlot.datetime).toLocaleString('de-DE'),
        reason: bookingReason
    };

    // Send Notification to Admin
    await storage.sendBookingNotification(bookingDetails);

    // Send Confirmation to User
    await storage.sendUserConfirmation(guestEmail, bookingDetails);

    // Save ID to local storage so user can see their own request
    const myBookingIdsString = localStorage.getItem('my_guest_bookings');
    const myBookingIds: string[] = myBookingIdsString ? JSON.parse(myBookingIdsString) : [];
    if (!myBookingIds.includes(selectedSlot.id)) {
        myBookingIds.push(selectedSlot.id);
        localStorage.setItem('my_guest_bookings', JSON.stringify(myBookingIds));
    }

    setIsBooking(false);
    
    closeBookingModal();
    setSuccessMsg(`Termin am ${new Date(selectedSlot.datetime).toLocaleDateString('de-DE')} erfolgreich angefragt! Eine Bestätigung wurde an ${guestEmail} gesendet.`);
    
    setTimeout(() => setSuccessMsg(''), 5000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-secondary mb-4">Terminbuchung</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Wählen Sie hier einen passenden Termin für Ihr Erstgespräch oder eine Folgeberatung.
          Keine Registrierung erforderlich.
        </p>
      </div>

      {successMsg && (
        <div className="mb-8 p-4 bg-green-50 border border-green-200 text-green-800 rounded-lg text-center font-medium shadow-sm animate-fade-in-down">
          {successMsg}
        </div>
      )}

      {isLoading ? (
          <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary mb-2"></div>
              <p className="text-gray-500">Lade verfügbare Termine...</p>
          </div>
      ) : (
        <>
            {/* Available Slots Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
                {availableSlots.map(slot => {
                const date = new Date(slot.datetime);
                return (
                    <div key={slot.id} className="bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 p-6 flex flex-col items-center text-center">
                    <div className="text-primary font-bold text-lg mb-1">
                        {date.toLocaleDateString('de-DE', { weekday: 'short', day: '2-digit', month: 'long' })}
                    </div>
                    <div className="text-3xl font-light text-gray-800 mb-6">
                        {date.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })}
                    </div>
                    <button
                        onClick={() => openBookingModal(slot)}
                        className="w-full bg-secondary text-white py-2 px-4 rounded-md hover:bg-opacity-90 transition font-medium"
                    >
                        Termin wählen
                    </button>
                    </div>
                );
                })}
                
                {availableSlots.length === 0 && (
                <div className="col-span-full text-center py-16 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                    <p className="text-gray-500 text-lg">Derzeit sind keine Online-Termine verfügbar.</p>
                    <p className="text-gray-400 mt-2">Bitte versuchen Sie es später erneut oder kontaktieren Sie uns telefonisch.</p>
                </div>
                )}
            </div>

            {/* My Requests Section */}
            {myBookings.length > 0 && (
                <div className="mt-12 pt-12 border-t border-gray-200">
                    <h3 className="text-2xl font-bold text-gray-800 mb-6">Meine Anfragen</h3>
                    <div className="bg-white rounded-xl shadow overflow-hidden border border-gray-100">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Termin</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Anliegen</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {myBookings.map(slot => (
                                    <tr key={slot.id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {new Date(slot.datetime).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' })} um {new Date(slot.datetime).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })} Uhr
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {slot.isBooked ? (
                                                <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                                                    Angefragt / Reserviert
                                                </span>
                                            ) : (
                                                <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">
                                                    Storniert / Frei
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500">
                                            {slot.reason}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="text-xs text-gray-400 mt-2 italic">* Diese Liste wird nur in diesem Browser gespeichert.</p>
                </div>
            )}
        </>
      )}

      {/* Booking Modal */}
      {selectedSlot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-scale-in">
                <div className="bg-secondary p-4 text-white flex justify-between items-center">
                    <h3 className="font-bold text-lg">Termin bestätigen</h3>
                    <button onClick={closeBookingModal} className="text-white/80 hover:text-white">&times;</button>
                </div>
                
                <form onSubmit={handleBookSubmit} className="p-6 space-y-4">
                    <div className="bg-gray-50 p-3 rounded-md border border-gray-200 mb-4 text-center">
                        <span className="block text-xs text-gray-500 uppercase tracking-wide">Gewählter Termin</span>
                        <span className="block text-xl font-bold text-primary">
                            {new Date(selectedSlot.datetime).toLocaleDateString('de-DE', { weekday: 'long', day: '2-digit', month: 'long' })}
                        </span>
                        <span className="block text-lg text-gray-700">
                             {new Date(selectedSlot.datetime).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })} Uhr
                        </span>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Ihr Name *</label>
                        <input 
                            type="text" 
                            required
                            className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                            placeholder="Vor- und Nachname"
                            value={guestName}
                            onChange={e => setGuestName(e.target.value)}
                            disabled={isBooking}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Ihre E-Mail Adresse *</label>
                        <input 
                            type="email" 
                            required
                            className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                            placeholder="beispiel@email.de"
                            value={guestEmail}
                            onChange={e => setGuestEmail(e.target.value)}
                            disabled={isBooking}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Anliegen / Grund der Buchung *</label>
                        <textarea 
                            required
                            rows={3}
                            className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none"
                            placeholder="Worum geht es kurz?"
                            value={bookingReason}
                            onChange={e => setBookingReason(e.target.value)}
                            disabled={isBooking}
                        />
                    </div>

                    <div className="flex gap-3 pt-2">
                        <button 
                            type="button" 
                            onClick={closeBookingModal}
                            disabled={isBooking}
                            className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-md font-medium hover:bg-gray-200 transition disabled:opacity-50"
                        >
                            Abbrechen
                        </button>
                        <button 
                            type="submit" 
                            disabled={isBooking}
                            className="flex-1 px-4 py-3 bg-primary text-white rounded-md font-bold hover:bg-teal-600 transition shadow-md disabled:opacity-50 flex items-center justify-center gap-2"
                        >
                            {isBooking && <div className="w-4 h-4 border-2 border-white/50 border-t-white rounded-full animate-spin"></div>}
                            Verbindlich buchen
                        </button>
                    </div>
                </form>
            </div>
        </div>
      )}
    </div>
  );
};

export default BookingView;
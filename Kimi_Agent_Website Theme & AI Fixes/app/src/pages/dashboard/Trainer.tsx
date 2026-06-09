import { useState } from 'react';
import { Star, Filter, Check, X, Calendar, Clock } from 'lucide-react';

interface Trainer {
  id: number;
  name: string;
  gender: string;
  specialty: string;
  rating: number;
  reviews: number;
  experience: number;
  certifications: string[];
  price: number;
  avatar: string;
  color: string;
}

const trainers: Trainer[] = [
  {
    id: 1,
    name: 'Coach Rajesh',
    gender: 'Men',
    specialty: 'Strength & Conditioning',
    rating: 4.9,
    reviews: 127,
    experience: 8,
    certifications: ['NASM-CPT', 'CrossFit L2', 'Sports Nutrition'],
    price: 1500,
    avatar: 'R',
    color: 'from-blue-500 to-blue-600',
  },
  {
    id: 2,
    name: 'Coach Priya',
    gender: 'Women',
    specialty: 'Yoga & Pilates',
    rating: 4.8,
    reviews: 98,
    experience: 6,
    certifications: ['RYT-500', 'Pilates Mat', 'Meditation'],
    price: 1200,
    avatar: 'P',
    color: 'from-pink-500 to-pink-600',
  },
  {
    id: 3,
    name: 'Coach Arjun',
    gender: 'Men',
    specialty: 'HIIT & Functional Training',
    rating: 4.7,
    reviews: 86,
    experience: 5,
    certifications: ['ACE-CPT', 'TRX', 'Kettlebell'],
    price: 1300,
    avatar: 'A',
    color: 'from-indigo-500 to-indigo-600',
  },
  {
    id: 4,
    name: 'Coach Sarah',
    gender: 'Women',
    specialty: 'Weight Loss & Cardio',
    rating: 4.9,
    reviews: 156,
    experience: 7,
    certifications: ['ACSM-CPT', 'Nutrition Coach', 'Zumba'],
    price: 1400,
    avatar: 'S',
    color: 'from-rose-500 to-rose-600',
  },
  {
    id: 5,
    name: 'Coach Vikram',
    gender: 'Men',
    specialty: 'Bodybuilding & Powerlifting',
    rating: 4.8,
    reviews: 112,
    experience: 10,
    certifications: ['NSCA-CSCS', 'Powerlifting', 'Nutrition'],
    price: 1600,
    avatar: 'V',
    color: 'from-amber-500 to-amber-600',
  },
  {
    id: 6,
    name: 'Coach Ananya',
    gender: 'Women',
    specialty: 'Dance Fitness & Cardio',
    rating: 4.7,
    reviews: 74,
    experience: 4,
    certifications: ['Zumba Pro', 'Aerobics', 'Group Fitness'],
    price: 1100,
    avatar: 'A',
    color: 'from-teal-500 to-teal-600',
  },
];

const filters = ['All Trainers', 'Men Trainers', 'Women Trainers'];

export default function Trainer() {
  const [activeFilter, setActiveFilter] = useState('All Trainers');
  const [bookingModal, setBookingModal] = useState<Trainer | null>(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  const filteredTrainers = activeFilter === 'All Trainers'
    ? trainers
    : trainers.filter(t =>
        activeFilter === 'Men Trainers' ? t.gender === 'Men' : t.gender === 'Women'
      );

  const handleBook = () => {
    if (selectedDate && selectedTime) {
      setBookingSuccess(true);
      setTimeout(() => {
        setBookingSuccess(false);
        setBookingModal(null);
        setSelectedDate('');
        setSelectedTime('');
      }, 2000);
    }
  };

  const timeSlots = ['06:00 AM', '07:00 AM', '08:00 AM', '05:00 PM', '06:00 PM', '07:00 PM'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black mb-2">
          PERSONAL <span className="text-red-500">TRAINER</span>
        </h1>
        <p className="text-gray-400">Book a certified personal trainer for men or women.</p>
      </div>

      {/* Filters */}
      <div className="flex gap-3">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
              activeFilter === filter
                ? 'bg-red-500 text-white'
                : 'bg-[#111] border border-[#222] text-gray-400 hover:border-red-500/30 hover:text-white'
            }`}
          >
            <Filter size={14} />
            {filter}
          </button>
        ))}
      </div>

      {/* Trainer Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filteredTrainers.map((trainer) => (
          <div
            key={trainer.id}
            className="bg-[#111] border border-[#222] rounded-xl p-6 hover:border-red-500/20 transition-all duration-300"
          >
            <div className="flex items-start gap-4">
              {/* Avatar */}
              <div className={`w-16 h-16 bg-gradient-to-br ${trainer.color} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                <span className="text-2xl font-black text-white">{trainer.avatar}</span>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="font-bold text-lg">{trainer.name}</h3>
                  <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
                    trainer.gender === 'Men' ? 'bg-blue-500/10 text-blue-400' : 'bg-pink-500/10 text-pink-400'
                  }}`}>
                    {trainer.gender.toUpperCase()}
                  </span>
                </div>
                <p className="text-sm text-gray-400 mb-2">{trainer.specialty}</p>

                <div className="flex items-center gap-4 mb-3">
                  <span className="flex items-center gap-1 text-sm">
                    <Star size={14} className="text-yellow-400 fill-yellow-400" />
                    <span className="font-semibold">{trainer.rating}</span>
                  </span>
                  <span className="text-sm text-gray-500">({trainer.reviews} reviews)</span>
                  <span className="text-sm text-gray-500">{trainer.experience} yrs exp</span>
                </div>

                {/* Certifications */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {trainer.certifications.map((cert, i) => (
                    <span key={i} className="px-3 py-1 bg-[#0a0a0a] rounded-full text-xs text-gray-400 border border-[#222]">
                      {cert}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <p className="text-lg font-bold">
                    <span className="text-red-400">₹{trainer.price}</span>
                    <span className="text-sm text-gray-500 font-normal">/session</span>
                  </p>
                  <button
                    onClick={() => setBookingModal(trainer)}
                    className="px-6 py-2.5 bg-red-500 hover:bg-red-600 rounded-lg text-sm font-semibold transition-all duration-200"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Booking Modal */}
      {bookingModal && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => !bookingSuccess && setBookingModal(null)}
        >
          <div
            className="bg-[#111] border border-[#222] rounded-2xl max-w-md w-full p-6"
            onClick={e => e.stopPropagation()}
          >
            {bookingSuccess ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check size={32} className="text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-green-400 mb-2">Booking Confirmed!</h3>
                <p className="text-gray-400">Your session with {bookingModal.name} has been booked.</p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold">Book Session</h3>
                  <button
                    onClick={() => setBookingModal(null)}
                    className="w-8 h-8 bg-[#1a1a1a] rounded-full flex items-center justify-center hover:bg-[#222]"
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="flex items-center gap-3 mb-6 p-4 bg-[#0a0a0a] rounded-xl">
                  <div className={`w-12 h-12 bg-gradient-to-br ${bookingModal.color} rounded-xl flex items-center justify-center`}>
                    <span className="text-lg font-bold text-white">{bookingModal.avatar}</span>
                  </div>
                  <div>
                    <p className="font-semibold">{bookingModal.name}</p>
                    <p className="text-sm text-gray-500">{bookingModal.specialty}</p>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <label className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                      <Calendar size={14} /> Select Date
                    </label>
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full bg-[#0a0a0a] border border-[#222] rounded-lg py-3 px-4 text-white focus:outline-none focus:border-red-500"
                    />
                  </div>

                  <div>
                    <label className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                      <Clock size={14} /> Select Time
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {timeSlots.map((time) => (
                        <button
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          className={`py-2.5 rounded-lg text-sm font-medium transition-all ${
                            selectedTime === time
                              ? 'bg-red-500 text-white'
                              : 'bg-[#0a0a0a] border border-[#222] text-gray-400 hover:border-red-500/30'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-4 p-4 bg-[#0a0a0a] rounded-xl">
                  <span className="text-gray-400">Session Price</span>
                  <span className="text-xl font-bold text-red-400">₹{bookingModal.price}</span>
                </div>

                <button
                  onClick={handleBook}
                  disabled={!selectedDate || !selectedTime}
                  className="w-full py-3 gradient-btn rounded-lg font-bold text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  Confirm Booking
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

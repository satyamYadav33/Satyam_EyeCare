
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, User, Phone, ClipboardList, CheckCircle2, ChevronRight, AlertCircle, MapPin } from 'lucide-react';
import { DOCTORS, TIME_SLOTS } from '../constants';
import { useStore } from '../store/useStore';
import { toast } from 'react-hot-toast';

const BookAppointment: React.FC = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    age: '',
    doctor: DOCTORS[0].name,
    date: new Date().toISOString().split('T')[0],
    slot: '',
    symptoms: [] as string[]
  });

  const bookAppointment = useStore(state => state.bookAppointment);

  const symptomOptions = ["Blurred Vision", "Headaches", "Eye Strain", "Difficulty at Night", "Dry Eyes", "Routine Checkup"];

  const handleSymptomToggle = (symptom: string) => {
    setFormData(prev => ({
      ...prev,
      symptoms: prev.symptoms.includes(symptom)
        ? prev.symptoms.filter(s => s !== symptom)
        : [...prev.symptoms, symptom]
    }));
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.slot) return toast.error('Please select a time slot');
    
    bookAppointment({
      name: formData.name,
      phone: formData.phone,
      age: parseInt(formData.age),
      symptoms: formData.symptoms,
      date: formData.date,
      slot: formData.slot,
      doctor: formData.doctor
    });
    setStep(4);
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-12 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress Bar */}
        <div className="mb-12 flex justify-between items-center max-w-sm mx-auto">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${step >= s ? 'blue-gradient text-white shadow-lg' : 'bg-slate-200 text-slate-500'}`}>
                {step > s ? <CheckCircle2 className="w-6 h-6" /> : s}
              </div>
              {s < 3 && <div className={`w-16 h-1 bg-slate-200 mx-2 rounded-full overflow-hidden`}><div className={`h-full blue-gradient transition-all duration-500 ${step > s ? 'w-full' : 'w-0'}`} /></div>}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
          <div className="grid grid-cols-1 md:grid-cols-5">
            {/* Sidebar Info */}
            <div className="md:col-span-2 blue-gradient p-10 text-white">
              <h1 className="text-3xl font-extrabold mb-6">Clinic Booking</h1>
              <p className="text-blue-100 mb-10 leading-relaxed">
                Experience high-precision eye assessment at our Ludhiana flagship clinic.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 text-blue-300 mt-1" />
                  <div>
                    <p className="font-bold">Our Location</p>
                    <p className="text-sm text-blue-200">123 Civil Lines, Near Fountain Chowk, Ludhiana</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Clock className="w-6 h-6 text-blue-300 mt-1" />
                  <div>
                    <p className="font-bold">Clinic Hours</p>
                    <p className="text-sm text-blue-200">Mon - Sat: 10AM - 8PM<br />Sunday: Closed</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <AlertCircle className="w-6 h-6 text-blue-300 mt-1" />
                  <div>
                    <p className="font-bold">Free First Checkup</p>
                    <p className="text-sm text-blue-200">New patients get a complete digital refraction test for free.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Steps */}
            <div className="md:col-span-3 p-10">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div 
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center">
                      <User className="w-6 h-6 mr-3 text-blue-600" />
                      Personal Details
                    </h2>
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                        <input 
                          type="text" 
                          required
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-600 transition-all"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          placeholder="Ex: Arjun Singh"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-bold text-slate-700 mb-2">Mobile Number</label>
                          <input 
                            type="tel" 
                            className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-600 transition-all"
                            value={formData.phone}
                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
                            placeholder="+91..."
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-slate-700 mb-2">Age</label>
                          <input 
                            type="number" 
                            className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-600 transition-all"
                            value={formData.age}
                            onChange={(e) => setFormData({...formData, age: e.target.value})}
                          />
                        </div>
                      </div>
                      <button 
                        disabled={!formData.name || !formData.phone}
                        onClick={() => setStep(2)}
                        className="w-full blue-gradient text-white py-4 rounded-xl font-bold flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
                      >
                        <span>Continue</span>
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div 
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center">
                      <ClipboardList className="w-6 h-6 mr-3 text-blue-600" />
                      Eye Symptoms
                    </h2>
                    <p className="text-sm text-slate-500 mb-6">Select all that apply for a better diagnosis.</p>
                    <div className="grid grid-cols-2 gap-3 mb-10">
                      {symptomOptions.map(option => (
                        <button
                          key={option}
                          onClick={() => handleSymptomToggle(option)}
                          className={`p-4 rounded-xl border-2 text-sm font-bold transition-all text-left ${formData.symptoms.includes(option) ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-inner' : 'border-slate-100 hover:border-slate-200 text-slate-600'}`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                    <div className="flex space-x-4">
                      <button onClick={() => setStep(1)} className="flex-1 py-4 font-bold text-slate-500">Back</button>
                      <button onClick={() => setStep(3)} className="flex-[2] blue-gradient text-white py-4 rounded-xl font-bold flex items-center justify-center space-x-2 hover:shadow-lg">
                        <span>Pick Slot</span>
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div 
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center">
                      <Calendar className="w-6 h-6 mr-3 text-blue-600" />
                      Select Slot
                    </h2>
                    
                    <div className="space-y-8">
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-3">Choose Specialist</label>
                        <select 
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                          value={formData.doctor}
                          onChange={(e) => setFormData({...formData, doctor: e.target.value})}
                        >
                          {DOCTORS.map(doc => <option key={doc.name} value={doc.name}>{doc.name} ({doc.specialty})</option>)}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-3">Preferred Date</label>
                        <input 
                          type="date" 
                          min={new Date().toISOString().split('T')[0]}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                          value={formData.date}
                          onChange={(e) => setFormData({...formData, date: e.target.value})}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-3">Available Slots</label>
                        <div className="grid grid-cols-3 gap-2">
                          {TIME_SLOTS.map(slot => (
                            <button
                              key={slot}
                              onClick={() => setFormData({...formData, slot})}
                              className={`py-3 rounded-lg text-xs font-bold transition-all border-2 ${formData.slot === slot ? 'bg-amber-500 border-amber-600 text-white shadow-md' : 'bg-white border-slate-100 text-slate-600 hover:border-slate-300'}`}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      </div>

                      <button 
                        onClick={handleFinalSubmit}
                        className="w-full blue-gradient text-white py-5 rounded-xl font-extrabold text-lg flex items-center justify-center space-x-2 hover:shadow-2xl transition-all"
                      >
                        <span>Confirm Appointment</span>
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center py-10"
                  >
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                      <CheckCircle2 className="w-12 h-12" />
                    </div>
                    <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Slot Confirmed!</h2>
                    <p className="text-slate-600 mb-8 px-4">
                      Your booking with <strong>{formData.doctor}</strong> on <strong>{formData.date}</strong> at <strong>{formData.slot}</strong> is confirmed. A confirmation SMS has been sent to <strong>{formData.phone}</strong>.
                    </p>
                    <div className="flex flex-col space-y-4 px-10">
                      <button className="gold-gradient text-slate-900 py-4 rounded-xl font-bold hover:shadow-xl">Add to Google Calendar</button>
                      <button 
                        onClick={() => window.location.href = '/'} 
                        className="text-blue-600 font-bold"
                      >
                        Return Home
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookAppointment;

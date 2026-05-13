import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Calendar, Users, Minus, Plus, Loader2, CheckCircle2, FileText, CreditCard, Wallet, Smartphone } from 'lucide-react'
import { db } from '../firebase'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'

const BookingModal = ({ isOpen, onClose, selectedPackage }) => {
  // State para sa kasalukuyang step ng booking (1: Info, 2: Payment)
  const [step, setStep] = useState(1)
  // State para sa loading indicator kapag nagsesave ng booking
  const [loading, setLoading] = useState(false)
  // State para ipakita ang success message pagkatapos ng booking
  const [success, setSuccess] = useState(false)
  
  // State para sa lahat ng data na kailangan sa booking form
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    checkIn: '',
    checkInTime: '',
    checkOut: '',
    checkOutTime: '',
    notes: '',
    paymentMethod: 'GCASH',
    referenceNumber: '',
    guests: {
      adults: 1,
      children: 0,
      seniors: 0,
      pwds: 0
    }
  })

  // Pag-calculate ng kabuuang bilang ng mga bisita
  const totalGuests = Object.values(formData.guests).reduce((acc, curr) => acc + curr, 0)
  
  // Logic para sa pag-calculate ng presyo na may 40% discount para sa Seniors at PWDs
  const basePrice = selectedPackage.price || 0
  const seniorPwdDiscount = 0.4 // 40% discount
  const discountedRate = basePrice * (1 - seniorPwdDiscount)
  
  // Kabuuang halaga na babayaran ng guest
  const totalAmount = (formData.guests.adults * basePrice) + 
                      (formData.guests.children * basePrice) + 
                      (formData.guests.seniors * discountedRate) + 
                      (formData.guests.pwds * discountedRate)

  // Function para dagdagan o bawasan ang bilang ng mga bisita base sa kategorya
  const handleGuestChange = (type, operation) => {
    setFormData(prev => ({
      ...prev,
      guests: {
        ...prev.guests,
        [type]: operation === 'add' ? prev.guests[type] + 1 : Math.max(0, prev.guests[type] - 1)
      }
    }))
  }

  // Function para sa pag-validate ng impormasyon bago mag-proceed sa payment step
  const handleNextStep = () => {
    const { name, email, checkIn, checkInTime, checkOut, checkOutTime } = formData
    if (!name || !email || !checkIn || !checkInTime || !checkOut || !checkOutTime) {
      alert("Mangyaring kumpletuhin muna ang lahat ng impormasyon (Name, Email, Dates, at Times) bago mag-proceed sa payment.")
      return
    }
    
    // Basic validation para sa format ng email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      alert("Mangyaring maglagay ng valid na email address.")
      return
    }

    setStep(2)
  }

  // Function para i-save ang booking data sa Firebase Firestore
  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await addDoc(collection(db, 'bookings'), {
        ...formData,
        totalGuests,
        totalAmount,
        package: selectedPackage.title,
        status: 'PENDING',
        createdAt: serverTimestamp()
      })
      setSuccess(true)
      // Pagkatapos ng 3 segundo, isasara ang modal at ibabalik sa normal ang state
      setTimeout(() => {
        setSuccess(false)
        onClose()
      }, 3000)
    } catch (error) {
      console.error("Error saving booking:", error)
      alert("Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Background Overlay: Ginagawang blurred ang background kapag bukas ang modal */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-river-dark/60 backdrop-blur-sm"
      />

      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white w-full max-w-2xl rounded-[40px] shadow-2xl relative overflow-hidden z-10 flex flex-col max-h-[90vh]"
      >
        {/* Modal Header: Nagpapakita ng pangalan ng package at close button */}
        <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-[#FAF8F2]">
          <div className="space-y-1">
            <p className="text-river-gold font-black tracking-[0.3em] text-[10px] uppercase">Reservation</p>
            <h3 className="text-3xl font-serif italic font-bold text-river-gold">{selectedPackage.title}</h3>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white rounded-full transition-colors">
            <X className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          {success ? (
            /* Success View: Ipinapakita kapag matagumpay ang booking */
            <div className="h-full flex flex-col items-center justify-center space-y-6 py-12 text-center">
              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center text-green-500">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                <h4 className="text-3xl font-serif italic font-bold text-river-gold">Booking Received</h4>
                <p className="text-gray-500 font-medium">We've sent a confirmation request to your email.</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              {step === 1 ? (
                /* Step 1: Guest Information and Schedule Selection */
                <div className="space-y-8">
                  {/* Personal Info Area */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <label className="text-river-gold font-black tracking-[0.2em] text-[9px] uppercase ml-4">Full Name</label>
                      <input 
                        type="text" 
                        required
                        placeholder="GUEST NAME"
                        className="w-full bg-[#F8F9FA] border-none rounded-2xl px-6 py-4 text-xs font-bold tracking-widest focus:ring-2 focus:ring-river-gold/20 transition-all"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-river-gold font-black tracking-[0.2em] text-[9px] uppercase ml-4">Email Address</label>
                      <input 
                        type="email" 
                        required
                        placeholder="EMAIL@EXAMPLE.COM"
                        className="w-full bg-[#F8F9FA] border-none rounded-2xl px-6 py-4 text-xs font-bold tracking-widest focus:ring-2 focus:ring-river-gold/20 transition-all"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                  </div>

                  {/* Date and Time Selection Area */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-6">
                      <div className="space-y-3">
                        <label className="text-river-gold font-black tracking-[0.2em] text-[9px] uppercase ml-4">Check In Date</label>
                        <div className="relative">
                          <Calendar className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-river-gold opacity-50" />
                          <input 
                            type="date" 
                            required
                            className="w-full bg-[#F8F9FA] border-none rounded-2xl pl-14 pr-6 py-4 text-xs font-bold tracking-widest focus:ring-2 focus:ring-river-gold/20 transition-all"
                            value={formData.checkIn}
                            onChange={(e) => setFormData({...formData, checkIn: e.target.value})}
                          />
                        </div>
                      </div>
                      <div className="space-y-3">
                        <label className="text-river-gold font-black tracking-[0.2em] text-[9px] uppercase ml-4">Check In Time</label>
                        <input 
                          type="time" 
                          required
                          className="w-full bg-[#F8F9FA] border-none rounded-2xl px-6 py-4 text-xs font-bold tracking-widest focus:ring-2 focus:ring-river-gold/20 transition-all"
                          value={formData.checkInTime}
                          onChange={(e) => setFormData({...formData, checkInTime: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div className="space-y-3">
                        <label className="text-river-gold font-black tracking-[0.2em] text-[9px] uppercase ml-4">Check Out Date</label>
                        <div className="relative">
                          <Calendar className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-river-gold opacity-50" />
                          <input 
                            type="date" 
                            required
                            className="w-full bg-[#F8F9FA] border-none rounded-2xl pl-14 pr-6 py-4 text-xs font-bold tracking-widest focus:ring-2 focus:ring-river-gold/20 transition-all"
                            value={formData.checkOut}
                            onChange={(e) => setFormData({...formData, checkOut: e.target.value})}
                          />
                        </div>
                      </div>
                      <div className="space-y-3">
                        <label className="text-river-gold font-black tracking-[0.2em] text-[9px] uppercase ml-4">Check Out Time</label>
                        <input 
                          type="time" 
                          required
                          className="w-full bg-[#F8F9FA] border-none rounded-2xl px-6 py-4 text-xs font-bold tracking-widest focus:ring-2 focus:ring-river-gold/20 transition-all"
                          value={formData.checkOutTime}
                          onChange={(e) => setFormData({...formData, checkOutTime: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Guest Categories Selection: Pagpili kung ilan ang Adults, Children, Seniors, at PWDs */}
                  <div className="space-y-6">
                    <div className="flex justify-between items-center px-4">
                      <label className="text-river-gold font-black tracking-[0.2em] text-[9px] uppercase">Guest Selection</label>
                      <div className="flex flex-col items-end">
                        <div className="flex items-center gap-2">
                          <Users className="w-3 h-3 text-river-gold" />
                          <span className="text-[10px] font-black tracking-widest text-river-dark uppercase">Total Guests: {totalGuests}</span>
                        </div>
                        <p className="text-[9px] font-bold text-river-gold uppercase tracking-widest mt-1">40% Discount for Seniors/PWDs</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {[
                        { label: 'Adults', key: 'adults' },
                        { label: 'Children', key: 'children' },
                        { label: 'Seniors', key: 'seniors' },
                        { label: 'PWDs', key: 'pwds' }
                      ].map((item) => (
                        <div key={item.key} className="bg-[#FAF8F2] p-6 rounded-3xl flex flex-col items-center gap-4">
                          <span className="text-[10px] font-black tracking-widest text-river-dark/40 uppercase">{item.label}</span>
                          <div className="flex items-center gap-4">
                            <button 
                              type="button"
                              onClick={() => handleGuestChange(item.key, 'remove')}
                              className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-river-gold hover:bg-river-gold hover:text-white transition-all shadow-sm"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xl font-serif font-bold text-river-dark">{formData.guests[item.key]}</span>
                            <button 
                              type="button"
                              onClick="{() => handleGuestChange(item.key, 'add')}"
                              className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-river-gold hover:bg-river-gold hover:text-white transition-all shadow-sm"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Additional Notes: Dito pwedeng ilagay ang special requests */}
                  <div className="space-y-3">
                    <label className="text-river-gold font-black tracking-[0.2em] text-[9px] uppercase ml-4">Additional Notes</label>
                    <div className="relative group">
                      <FileText className="absolute left-6 top-6 w-4 h-4 text-river-gold opacity-50 group-focus-within:opacity-100 transition-opacity" />
                      <textarea 
                        placeholder="Any special requests or details..."
                        className="w-full bg-[#FAF8F2] border-none rounded-[32px] pl-14 pr-8 py-6 text-river-dark font-medium text-xs placeholder:text-gray-300 focus:ring-2 focus:ring-river-gold/20 transition-all resize-none min-h-[120px]"
                        value={formData.notes}
                        onChange={(e) => setFormData({...formData, notes: e.target.value})}
                      ></textarea>
                    </div>
                  </div>

                  <button 
                    type="button"
                    onClick={handleNextStep}
                    className="w-full bg-river-dark text-white py-8 rounded-[32px] font-black tracking-[0.3em] text-[11px] uppercase hover:bg-river-gold transition-all duration-500 shadow-xl shadow-river-dark/10 flex items-center justify-center gap-4"
                  >
                    PROCEED TO PAYMENT
                  </button>
                </div>
              ) : (
                /* Step 2: Order Summary and Payment Details */
                <div className="space-y-10">
                  {/* Order Summary Recap: Pag-review sa mga detalye bago magbayad */}
                  <div className="bg-[#FAF8F2] rounded-[40px] p-10 space-y-6">
                    <div className="flex flex-col gap-4 pb-6 border-b border-river-gold/10">
                      <div className="flex justify-between items-center">
                        <span className="text-river-gold font-black tracking-[0.2em] text-[9px] uppercase">Reservation Recap</span>
                        <span className="text-river-dark font-black tracking-widest text-[10px] uppercase">{formData.checkIn} — {formData.checkOut}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-river-gold font-black tracking-[0.2em] text-[9px] uppercase">Scheduled Time</span>
                        <span className="text-river-dark font-black tracking-widest text-[10px] uppercase">{formData.checkInTime} — {formData.checkOutTime}</span>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex justify-between text-[11px] font-bold text-river-gold uppercase tracking-widest">
                        <span>{selectedPackage.title} (x{totalGuests})</span>
                        <span className="text-river-dark/60">₱{totalAmount.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center pt-4 border-t border-river-gold/10">
                        <span className="text-river-dark font-black tracking-[0.2em] text-[10px] uppercase">Final Amount</span>
                        <span className="text-4xl font-serif italic font-bold text-river-dark">₱{totalAmount.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Payment Method Selection: Pagpili kung GCash, Paymaya, o Card */}
                  <div className="space-y-6">
                    <label className="text-river-gold font-black tracking-[0.2em] text-[9px] uppercase ml-4">Select Payment Method</label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {[
                        { id: 'GCASH', label: 'GCash', icon: <Smartphone className="w-5 h-5" /> },
                        { id: 'PAYMAYA', label: 'Paymaya', icon: <Wallet className="w-5 h-5" /> },
                        { id: 'CARD', label: 'Credit Card', icon: <CreditCard className="w-5 h-5" /> }
                      ].map((method) => (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setFormData({ ...formData, paymentMethod: method.id })}
                          className={`flex flex-col items-center gap-4 p-8 rounded-[40px] border-2 transition-all ${
                            formData.paymentMethod === method.id 
                            ? 'border-river-gold bg-river-gold/5 text-river-dark shadow-xl shadow-river-gold/10' 
                            : 'border-transparent bg-[#FAF8F2] text-gray-400 hover:bg-white hover:border-gray-100'
                          }`}
                        >
                          <div className={`${formData.paymentMethod === method.id ? 'text-river-gold' : 'text-gray-300'}`}>
                            {method.icon}
                          </div>
                          <span className="text-[11px] font-black tracking-widest uppercase">{method.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* GCash Payment Details: Ipinapakita lang kapag GCash ang napili */}
                  {formData.paymentMethod === 'GCASH' && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white border border-river-gold/10 rounded-[40px] p-8 space-y-8 flex flex-col items-center text-center shadow-xl shadow-river-gold/5"
                    >
                      <div className="space-y-2">
                        <p className="text-river-gold font-black tracking-[0.3em] text-[10px] uppercase">Scan to Pay via GCash</p>
                        <div className="w-48 h-48 bg-gray-50 rounded-3xl flex items-center justify-center border-4 border-[#FAF8F2] overflow-hidden">
                          <img 
                            src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=GCash-RicoHaw-09123456789" 
                            alt="GCash QR Code" 
                            className="w-full h-full object-cover p-4 opacity-80"
                          />
                        </div>
                      </div>

                      <div className="bg-[#FAF8F2] w-full rounded-3xl p-6 space-y-2">
                        <p className="text-river-gold font-black tracking-[0.2em] text-[9px] uppercase">Admin Account Details</p>
                        <h4 className="text-xl font-serif italic font-bold text-river-dark">RICO HAW</h4>
                        <p className="text-sm font-black tracking-[0.2em] text-river-dark/60">0912 345 6789</p>
                      </div>

                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest max-w-[280px] leading-relaxed">
                        Open your GCash app and scan this QR code to settle the amount of <span className="text-river-dark">₱{totalAmount.toLocaleString()}</span>
                      </p>

                      <div className="space-y-3 w-full">
                         <label className="text-river-gold font-black tracking-[0.2em] text-[9px] uppercase">GCash Account Number</label>
                         <input 
                           type="text" 
                           placeholder="+63 9XX XXX XXXX"
                           className="w-full bg-[#F8F9FA] border-none rounded-2xl px-6 py-4 text-xs font-bold tracking-widest focus:ring-2 focus:ring-river-gold/20 transition-all text-center"
                           value={formData.gcashNumber || ''}
                           onChange={(e) => setFormData({...formData, gcashNumber: e.target.value})}
                           required={formData.paymentMethod === 'GCASH'}
                         />
                       </div>

                       <div className="space-y-3 w-full">
                         <label className="text-river-gold font-black tracking-[0.2em] text-[9px] uppercase">Transaction Reference Number</label>
                         <input 
                           type="text" 
                           placeholder="REF NO. 1234 567 890"
                           className="w-full bg-[#F8F9FA] border-none rounded-2xl px-6 py-4 text-xs font-bold tracking-widest focus:ring-2 focus:ring-river-gold/20 transition-all text-center"
                           value={formData.referenceNumber}
                           onChange={(e) => setFormData({...formData, referenceNumber: e.target.value})}
                           required={formData.paymentMethod === 'GCASH'}
                         />
                       </div>
                     </motion.div>
                   )}

                  {/* Paymaya Payment Details: Ipinapakita lang kapag Paymaya ang napili */}
                  {formData.paymentMethod === 'PAYMAYA' && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white border border-river-gold/10 rounded-[40px] p-8 space-y-8 flex flex-col items-center text-center shadow-xl shadow-river-gold/5"
                    >
                      <div className="space-y-2">
                        <p className="text-river-gold font-black tracking-[0.3em] text-[10px] uppercase">Scan to Pay via Paymaya</p>
                        <div className="w-48 h-48 bg-gray-50 rounded-3xl flex items-center justify-center border-4 border-[#FAF8F2] overflow-hidden">
                          <img 
                            src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=Paymaya-RicoHaw-09123456789" 
                            alt="Paymaya QR Code" 
                            className="w-full h-full object-cover p-4 opacity-80"
                          />
                        </div>
                      </div>

                      <div className="bg-[#FAF8F2] w-full rounded-3xl p-6 space-y-2">
                        <p className="text-river-gold font-black tracking-[0.2em] text-[9px] uppercase">Admin Account Details</p>
                        <h4 className="text-xl font-serif italic font-bold text-river-dark">RICO HAW</h4>
                        <p className="text-sm font-black tracking-[0.2em] text-river-dark/60">0912 345 6789</p>
                      </div>

                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest max-w-[280px] leading-relaxed">
                        Open your Paymaya app and scan this QR code to settle the amount of <span className="text-river-dark">₱{totalAmount.toLocaleString()}</span>
                      </p>

                      <div className="space-y-3 w-full">
                         <label className="text-river-gold font-black tracking-[0.2em] text-[9px] uppercase">Paymaya Account Number</label>
                         <input 
                           type="text" 
                           placeholder="+63 9XX XXX XXXX"
                           className="w-full bg-[#F8F9FA] border-none rounded-2xl px-6 py-4 text-xs font-bold tracking-widest focus:ring-2 focus:ring-river-gold/20 transition-all text-center"
                           value={formData.paymayaNumber || ''}
                           onChange={(e) => setFormData({...formData, paymayaNumber: e.target.value})}
                           required={formData.paymentMethod === 'PAYMAYA'}
                         />
                       </div>

                       <div className="space-y-3 w-full">
                         <label className="text-river-gold font-black tracking-[0.2em] text-[9px] uppercase">Transaction Reference Number</label>
                         <input 
                           type="text" 
                           placeholder="REF NO. 1234 567 890"
                           className="w-full bg-[#F8F9FA] border-none rounded-2xl px-6 py-4 text-xs font-bold tracking-widest focus:ring-2 focus:ring-river-gold/20 transition-all text-center"
                           value={formData.referenceNumber}
                           onChange={(e) => setFormData({...formData, referenceNumber: e.target.value})}
                           required={formData.paymentMethod === 'PAYMAYA'}
                         />
                       </div>
                     </motion.div>
                   )}

                  {/* Credit Card Payment Details: Ipinapakita lang kapag Credit Card ang napili */}
                  {formData.paymentMethod === 'CARD' && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white border border-river-gold/10 rounded-[40px] p-8 space-y-8 shadow-xl shadow-river-gold/5"
                    >
                      <div className="text-center space-y-2">
                        <p className="text-river-gold font-black tracking-[0.3em] text-[10px] uppercase">Credit Card Details</p>
                        <div className="flex justify-center gap-4">
                          <div className="w-12 h-8 bg-[#FAF8F2] rounded-md flex items-center justify-center opacity-50"><CreditCard className="w-5 h-5" /></div>
                          <div className="w-12 h-8 bg-[#FAF8F2] rounded-md flex items-center justify-center opacity-50 font-bold text-[8px]">VISA</div>
                          <div className="w-12 h-8 bg-[#FAF8F2] rounded-md flex items-center justify-center opacity-50 font-bold text-[8px]">MC</div>
                        </div>
                      </div>

                      <div className="space-y-6">
                        <div className="space-y-3">
                          <label className="text-river-gold font-black tracking-[0.2em] text-[9px] uppercase ml-4">Card Number</label>
                          <input 
                            type="text" 
                            placeholder="0000 0000 0000 0000"
                            className="w-full bg-[#F8F9FA] border-none rounded-2xl px-6 py-4 text-xs font-bold tracking-widest focus:ring-2 focus:ring-river-gold/20 transition-all"
                            value={formData.cardNumber || ''}
                            onChange={(e) => setFormData({...formData, cardNumber: e.target.value})}
                            required={formData.paymentMethod === 'CARD'}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <label className="text-river-gold font-black tracking-[0.2em] text-[9px] uppercase ml-4">Expiry Date</label>
                            <input 
                              type="text" 
                              placeholder="MM/YY"
                              className="w-full bg-[#F8F9FA] border-none rounded-2xl px-6 py-4 text-xs font-bold tracking-widest focus:ring-2 focus:ring-river-gold/20 transition-all"
                              value={formData.cardExpiry || ''}
                              onChange={(e) => setFormData({...formData, cardExpiry: e.target.value})}
                              required={formData.paymentMethod === 'CARD'}
                            />
                          </div>
                          <div className="space-y-3">
                            <label className="text-river-gold font-black tracking-[0.2em] text-[9px] uppercase ml-4">CVV</label>
                            <input 
                              type="password" 
                              placeholder="***"
                              className="w-full bg-[#F8F9FA] border-none rounded-2xl px-6 py-4 text-xs font-bold tracking-widest focus:ring-2 focus:ring-river-gold/20 transition-all"
                              value={formData.cardCvv || ''}
                              onChange={(e) => setFormData({...formData, cardCvv: e.target.value})}
                              required={formData.paymentMethod === 'CARD'}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="bg-[#FAF8F2] rounded-3xl p-6 text-center">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-relaxed">
                          Secure payment processing powered by <span className="text-river-dark">PayGate</span>
                        </p>
                      </div>
                    </motion.div>
                  )}

                  <div className="flex gap-4">
                    <button 
                      type="button"
                      onClick={() => setStep(1)}
                      className="flex-1 bg-gray-50 text-gray-400 py-8 rounded-[32px] font-black tracking-[0.3em] text-[11px] uppercase hover:bg-gray-100 transition-all"
                    >
                      GO BACK
                    </button>
                    <button 
                      type="submit"
                      disabled={loading}
                      className="flex-[2] bg-river-dark text-white py-8 rounded-[32px] font-black tracking-[0.3em] text-[11px] uppercase hover:bg-river-gold transition-all duration-500 shadow-xl shadow-river-dark/10 flex items-center justify-center gap-4 disabled:opacity-50"
                    >
                      {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'COMPLETE RESERVATION'}
                    </button>
                  </div>
                </div>
              )}
            </form>
          )}
        </div>
      </motion.div>
    </div>
  )
}

export default BookingModal

import React, { useMemo, useState } from 'react'

const BookingCalculator = () => {

    const roomTypes = [
        { id: 'standard', name: 'Standard Room', pricePerNight: 1500 },
        { id: 'deluxe', name: 'Deluxe Suite', pricePerNight: 2500 },
        { id: 'presidential', name: 'Presidential Suite', pricePerNight: 5000 },
    ];
    const [night, setNight] = useState(1)
    const [selectedRoomId, setSelectedRoomId] = useState(roomTypes[0].id)
    
    const selectedRoom = useMemo(()=>roomTypes.find(room=> room.id === selectedRoomId),[selectedRoomId]);

    const totalPrice = useMemo(() => {
        if(!selectedRoom) return 0;
        return selectedRoom.pricePerNight * night
}, [night, selectedRoom])


  return (
    <>
  <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl p-8 space-y-6 border border-gray-100">
      {/* Header */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-gray-800">Booking Calculator</h2>
        <p className="text-gray-600 text-sm">Calculate your stay cost</p>
      </div>

      {/* Room Selection */}
      <div className="space-y-3">
        <label htmlFor="room" className="block text-sm font-semibold text-gray-700">
          Select Room Type
        </label>
        <div className="relative">
          <select
            name="room"
            value={selectedRoomId}
            id="room"
            onChange={(e) => setSelectedRoomId(e.target.value)}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 appearance-none cursor-pointer text-gray-800 font-medium"
          >
            {roomTypes.map((room) => (
              <option key={room.id} value={room.id}>
                {room.name} - ₦{room.pricePerNight.toLocaleString()}
              </option>
            ))}
          </select>
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Night Selection */}
      <div className="space-y-3">
        <label htmlFor="night" className="block text-sm font-semibold text-gray-700">
          Number of Nights
        </label>
        <div className="relative">
          <input
            type="number"
            name="night"
            id="night"
            value={night}
            onChange={(e) => {
              const value = e.target.value
              setNight(value === "" ? "" : Math.max(1, Number.parseInt(value) || 1))
            }}
            onBlur={() => {
              if (night === "") setNight(1)
            }}
            min="1"
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 text-gray-800 font-medium"
            placeholder="Enter number of nights"
          />
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Booking Summary */}
      <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-4 border border-emerald-100">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-600">Booking Summary</span>
          <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
        </div>
        <div className="text-gray-800 font-medium">
          {selectedRoom?.name} × {night} night{night > 1 ? "s" : ""}
        </div>
      </div>

      {/* Total Price */}
      <div className="bg-gray-900 rounded-xl p-6 text-center">
        <div className="space-y-2">
          <p className="text-gray-400 text-sm font-medium">Total Amount</p>
          <h3 className="text-3xl font-bold text-white">₦{totalPrice.toLocaleString()}</h3>
          <div className="inline-flex items-center px-3 py-1 bg-amber-100 text-amber-800 text-xs font-semibold rounded-full">
            <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            Premium Rate
          </div>
        </div>
      </div>

      {/* Book Now Button */}
      <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-[1.02] focus:ring-4 focus:ring-emerald-200 shadow-lg">
        Book Now
      </button>
    </div>

    </>
  )
}

export default BookingCalculator
import React from 'react';
import { Truck, Clock, ShieldCheck, MapPin, CheckCircle } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen flex flex-col font-body bg-base text-brand overflow-x-hidden">
      {/* Navbar section - simple branding */}
      <header className="fixed top-0 w-full glass z-50 transition-all duration-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0 flex items-center">
              <span className="font-heading font-bold text-2xl text-primary tracking-tight">Wash<span className="text-brand">master</span></span>
            </div>
            <div className="flex items-center space-x-4">
              <a href="#booking" className="hidden sm:block text-sm font-semibold text-brand hover:text-primary transition-colors">Book Now</a>
              <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" className="bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-full font-medium text-sm shadow-md transition-all transform hover:scale-105 active:scale-95">
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-grow pt-24 pb-12 sm:pt-32 sm:pb-16 flex items-center bg-gradient-to-br from-base via-white to-blue-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            {/* Left Content */}
            <div className="text-center md:text-left space-y-8 animate-in fade-in slide-in-from-bottom-5 duration-700">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                <div className="inline-flex items-center space-x-2 bg-blue-100 text-brand px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide">
                  <MapPin className="w-3 h-3 text-primary" />
                  <span>Serving Ahmedabad City</span>
                </div>
                <div className="inline-flex items-center space-x-2 bg-orange-100 text-primary px-3 py-1 rounded-full text-sm font-bold tracking-wide">
                  <span>✨ Kapda saaf, tension half!</span>
                </div>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-slate-900 leading-tight">
                Ahmedabad's <span className="text-primary">Fastest</span> Laundry Pickup
              </h1>
              
              <p className="text-lg sm:text-xl text-slate-600 max-w-lg mx-auto md:mx-0 font-medium">
                Book in 30 seconds. We pick up from your doorstep. Enjoy same-day delivery across major areas.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-2">
                <a href="#booking" className="bg-primary hover:bg-primary-hover text-white text-lg font-semibold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 active:scale-95 flex items-center justify-center space-x-2">
                  <span>Schedule Pickup</span>
                  <Truck className="w-5 h-5" />
                </a>
                <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" className="bg-white hover:bg-gray-50 text-brand border border-gray-200 text-lg font-semibold py-4 px-8 rounded-full shadow-sm hover:shadow-md transition-all flex items-center justify-center space-x-2">
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              {/* Conversion Boosters (Scrolling Marquee) */}
              <div className="pt-6 border-t border-gray-200 mt-8 max-w-md mx-auto md:mx-0">
                <div className="overflow-hidden relative flex bg-gray-50/50 py-2 rounded-lg border border-gray-100">
                  {/* Fade-out effect left and right edges */}
                  <div className="absolute top-0 left-0 w-8 h-full bg-gradient-to-r from-base to-transparent z-10 pointer-events-none"></div>
                  <div className="absolute top-0 right-0 w-8 h-full bg-gradient-to-l from-base to-transparent z-10 pointer-events-none"></div>

                  <div className="flex w-max animate-marquee">
                    {/* First copy */}
                    <div className="flex gap-8 px-4 items-center shrink-0">
                      <div className="flex items-center space-x-2 text-sm text-slate-600">
                        <Clock className="w-5 h-5 text-green-500" />
                        <span className="font-semibold">Same Day Pickup</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-slate-600">
                        <ShieldCheck className="w-5 h-5 text-blue-500" />
                        <span className="font-semibold">Trusted by 100+ Customers</span>
                      </div>
                    </div>
                    {/* Second copy for infinite illusion */}
                    <div className="flex gap-8 px-4 items-center shrink-0">
                      <div className="flex items-center space-x-2 text-sm text-slate-600">
                        <Clock className="w-5 h-5 text-green-500" />
                        <span className="font-semibold">Same Day Pickup</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-slate-600">
                        <ShieldCheck className="w-5 h-5 text-blue-500" />
                        <span className="font-semibold">Trusted by 100+ Customers</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Image/Graphic Area (Placeholder/CSS Art) */}
            <div className="relative hidden md:block">
              {/* Decorative blobs */}
              <div className="absolute top-0 -left-4 w-72 h-72 bg-primary/20 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob"></div>
              <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-300/40 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob animation-delay-2000"></div>
              <div className="absolute -bottom-8 left-20 w-72 h-72 bg-orange-200/40 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob animation-delay-4000"></div>
              
              <div className="relative bg-white p-8 rounded-3xl shadow-2xl border border-gray-100 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <div className="space-y-6">
                  <div className="flex items-center space-x-4 border-b border-gray-100 pb-4">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">Order Confirmed</p>
                      <p className="text-sm text-slate-500">Pickup scheduled for today</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 border-b border-gray-100 pb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <Truck className="w-6 h-6 text-brand" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">Out for Pickup</p>
                      <p className="text-sm text-slate-500">Arriving in 15 mins (Satellite)</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                      <span className="text-2xl">✨</span>
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">Fresh & Clean</p>
                      <p className="text-sm text-slate-500">Returned to you in 24 hrs</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>

      {/* Services Section */}
      <section className="py-20 bg-white" id="services">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-2">Our Services</h2>
            <h3 className="text-3xl md:text-4xl font-heading font-bold text-slate-900">Premium Care for Your Clothes</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Service 1 */}
            <div className="bg-base rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-all transform hover:-translate-y-1 group">
              <div className="w-14 h-14 bg-blue-100 text-brand rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="text-3xl">🧺</span>
              </div>
              <h4 className="text-xl font-bold font-heading text-slate-800 mb-2">Wash & Fold</h4>
              <p className="text-slate-600 text-sm">Everyday wear, expertly washed, dried, and neatly folded.</p>
            </div>
            {/* Service 2 */}
            <div className="bg-base rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-all transform hover:-translate-y-1 group">
              <div className="w-14 h-14 bg-orange-100 text-primary rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="text-3xl">👔</span>
              </div>
              <h4 className="text-xl font-bold font-heading text-slate-800 mb-2">Steam Ironing</h4>
              <p className="text-slate-600 text-sm">Crisp, wrinkle-free clothes ready for your office or special events.</p>
            </div>
            {/* Service 3 */}
            <div className="bg-base rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-all transform hover:-translate-y-1 group">
              <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="text-3xl">✨</span>
              </div>
              <h4 className="text-xl font-bold font-heading text-slate-800 mb-2">Dry Cleaning</h4>
              <p className="text-slate-600 text-sm">Specialized care for suits, silk, designer wear, and delicate fabrics.</p>
            </div>
            {/* Service 4 */}
            <div className="bg-base rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-all transform hover:-translate-y-1 group">
              <div className="w-14 h-14 bg-red-100 text-red-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Clock className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold font-heading text-slate-800 mb-2">Express Service</h4>
              <p className="text-slate-600 text-sm">Need it urgently? Try our 12-hour super-fast turnaround service.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-base" id="how-it-works">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-2">Simple Process</h2>
            <h3 className="text-3xl md:text-4xl font-heading font-bold text-slate-900">How It Works</h3>
          </div>

          <div className="relative">
            {/* Connecting Line (desktop only) */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -translate-y-1/2 z-0"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
              {/* Step 1 */}
              <div className="text-center group">
                <div className="w-20 h-20 mx-auto bg-white border-4 border-primary text-primary rounded-full flex items-center justify-center text-2xl font-bold mb-6 shadow-md group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  1
                </div>
                <h4 className="text-xl font-bold font-heading text-slate-800 mb-3">Book Online</h4>
                <p className="text-slate-600 text-sm px-4">Fill out the simple form below or send us a quick WhatsApp message.</p>
              </div>
              {/* Step 2 */}
              <div className="text-center group">
                <div className="w-20 h-20 mx-auto bg-white border-4 border-brand text-brand rounded-full flex items-center justify-center text-2xl font-bold mb-6 shadow-md group-hover:bg-brand group-hover:text-white transition-colors duration-300">
                  2
                </div>
                <h4 className="text-xl font-bold font-heading text-slate-800 mb-3">We Pick Up</h4>
                <p className="text-slate-600 text-sm px-4">Our delivery partner arrives at your doorstep at the scheduled time.</p>
              </div>
              {/* Step 3 */}
              <div className="text-center group">
                <div className="w-20 h-20 mx-auto bg-white border-4 border-green-500 text-green-500 rounded-full flex items-center justify-center text-2xl font-bold mb-6 shadow-md group-hover:bg-green-500 group-hover:text-white transition-colors duration-300">
                  3
                </div>
                <h4 className="text-xl font-bold font-heading text-slate-800 mb-3">Clean & Deliver</h4>
                <p className="text-slate-600 text-sm px-4">Fresh, clean clothes are delivered back to you within the promised time.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50 relative" id="booking">
        {/* Decorative background circle */}
        <div className="absolute top-10 left-10 w-96 h-96 bg-primary/5 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-brand/5 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100/50 ring-1 ring-gray-900/5">
            <div className="grid grid-cols-1 md:grid-cols-5">
              
              {/* Left Side - Info */}
              <div className="bg-brand text-white p-10 md:col-span-2 hidden md:flex flex-col justify-between">
                <div>
                  <h3 className="text-3xl font-bold font-heading mb-4">Book Your Pickup</h3>
                  <p className="text-blue-100 mb-8">Fill the form, and our delivery partner will be at your door. Hassle-free laundry in Ahmedabad.</p>
                  
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <Clock className="w-6 h-6 text-primary" />
                      <div>
                        <p className="font-semibold">Turnaround Time</p>
                        <p className="text-sm text-blue-200">24 Hrs (Standard) | 12 Hrs (Express)</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <MapPin className="w-6 h-6 text-primary" />
                      <div>
                        <p className="font-semibold">Serving Areas</p>
                        <p className="text-sm text-blue-200">Satellite, Bopal, Prahlad Nagar, SG Highway, Vastrapur, Navrangpura</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8">
                  <p className="text-2xl font-bold text-primary font-heading">Kapda saaf, tension half!</p>
                </div>
              </div>

              {/* Right Side - Form */}
              <div className="p-8 sm:p-10 md:col-span-3">
                <form className="space-y-6" onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.target);
                  const data = Object.fromEntries(formData.entries());
                  
                  const message = `*New Pickup Request* 🧺\n\n*Name:* ${data.name}\n*Phone:* ${data.phone}\n*Area:* ${data.area}\n*Address:* ${data.address}\n*Date:* ${data.date} at ${data.time}\n*Service:* ${data.service}\n*Notes:* ${data.notes || 'None'}\n\nPlease confirm my booking!`;
                  
                  const encodedMessage = encodeURIComponent(message);
                  const waUrl = `https://wa.me/919999999999?text=${encodedMessage}`;
                  window.open(waUrl, '_blank');
                }}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Full Name *</label>
                      <input type="text" name="name" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white" placeholder="Rahul Patel" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number *</label>
                      <input type="tel" name="phone" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white" placeholder="+91" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Area in Ahmedabad *</label>
                    <select name="area" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white">
                      <option value="">Select your area</option>
                      <option value="Satellite">Satellite</option>
                      <option value="Bopal">Bopal</option>
                      <option value="Prahlad Nagar">Prahlad Nagar</option>
                      <option value="SG Highway">SG Highway</option>
                      <option value="Vastrapur">Vastrapur</option>
                      <option value="Navrangpura">Navrangpura</option>
                      <option value="Other">Other (Please specify in notes)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Full Address *</label>
                    <textarea name="address" required rows="2" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white" placeholder="House/Flat No, Building Name, Street"></textarea>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Pickup Date *</label>
                      <input type="date" name="date" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Preferred Time *</label>
                      <input type="time" name="time" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Service Required *</label>
                    <select name="service" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white">
                      <option value="Wash & Fold">Wash & Fold</option>
                      <option value="Steam Ironing">Steam Ironing</option>
                      <option value="Dry Cleaning">Dry Cleaning</option>
                      <option value="Express Service (12 Hrs)">Express Service (12 Hrs)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Additional Notes (Optional)</label>
                    <input type="text" name="notes" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white" placeholder="e.g. Call before coming, delicate fabrics..." />
                  </div>

                  <button type="submit" className="w-full bg-primary hover:bg-primary-hover text-white text-lg font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 active:scale-95 flex justify-center items-center space-x-2">
                    <span>Schedule Pickup via WhatsApp</span>
                  </button>
                  <p className="text-center text-xs text-slate-500 mt-3">You will be redirected to WhatsApp to confirm your booking.</p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand border-t border-brand/80 text-blue-100 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 pb-8 border-b border-blue-900/50">
            <div>
              <span className="font-heading font-bold text-2xl text-white tracking-tight mb-4 inline-block">Wash<span className="text-primary">master</span></span>
              <p className="text-sm text-blue-200">Ahmedabad's fastest and most reliable laundry pickup service. Kapda saaf, tension half.</p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-blue-200">
                <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
                <li><a href="#how-it-works" className="hover:text-primary transition-colors">How It Works</a></li>
                <li><a href="#booking" className="hover:text-primary transition-colors">Book a Pickup</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Contact Info</h4>
              <ul className="space-y-2 text-sm text-blue-200">
                <li>+91 99999 99999</li>
                <li>hello@washmaster.in</li>
                <li>Ahmedabad, Gujarat</li>
              </ul>
            </div>
          </div>
          <div className="text-center text-xs text-blue-300">
            &copy; {new Date().getFullYear()} Washmaster. Serving Ahmedabad.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

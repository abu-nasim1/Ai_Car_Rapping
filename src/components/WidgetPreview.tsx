// // // // import React, { useState, useRef, useEffect } from 'react';
// // // // import { Upload, Download, Share2, Menu, HelpCircle, ArrowUp } from 'lucide-react';

// // // // const WidgetPreview = () => {
// // // //       const [sliderPosition, setSliderPosition] = useState(50);
// // // //       const [selectedColor, setSelectedColor] = useState('#8B5CF6');
// // // //       const [wrapStyle, setWrapStyle] = useState('');
// // // //       const [isDragging, setIsDragging] = useState(false);
// // // //       const containerRef = useRef<HTMLDivElement>(null);

// // // //       const colors = [
// // // //             { id: 1, color: '#8B5CF6', name: 'Purple' },
// // // //             { id: 2, color: '#3B82F6', name: 'Blue' },
// // // //             { id: 3, color: '#10B981', name: 'Green' },
// // // //             { id: 4, color: '#1F2937', name: 'Dark' },
// // // //             { id: 5, color: '#EF4444', name: 'Red' },
// // // //             { id: 6, color: '#F59E0B', name: 'Orange' },
// // // //       ];

// // // //       const handleMouseMove = (e: { clientX: number; }) => {
// // // //             if (!isDragging || !containerRef.current) return;

// // // //             const rect = containerRef.current.getBoundingClientRect();
// // // //             const x = e.clientX - rect.left;
// // // //             const percentage = (x / rect.width) * 100;
// // // //             setSliderPosition(Math.max(0, Math.min(100, percentage)));
// // // //       };

// // // //       const handleMouseDown = () => {
// // // //             setIsDragging(true);
// // // //       };

// // // //       const handleMouseUp = () => {
// // // //             setIsDragging(false);
// // // //       };

// // // //       useEffect(() => {
// // // //             const handleGlobalMouseUp = () => setIsDragging(false);
// // // //             document.addEventListener('mouseup', handleGlobalMouseUp);
// // // //             return () => document.removeEventListener('mouseup', handleGlobalMouseUp);
// // // //       }, []);

// // // //       return (
// // // //             <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
// // // //                   {/* Header */}
// // // //                   <header className="bg-white shadow-sm border-b border-gray-200">
// // // //                         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// // // //                               <div className="flex justify-between items-center h-16">
// // // //                                     <div className="flex items-center">
// // // //                                           <h1 className="text-2xl font-bold">
// // // //                                                 <span className="text-red-500">wrap</span>
// // // //                                                 <span className="text-blue-500">my</span>
// // // //                                                 <span className="text-green-500">ride</span>
// // // //                                                 <span className="text-gray-700">.ai</span>
// // // //                                           </h1>
// // // //                                     </div>
// // // //                                     <div className="flex items-center space-x-4">
// // // //                                           <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
// // // //                                                 Publish Update
// // // //                                           </button>
// // // //                                           <div className="flex items-center space-x-2">
// // // //                                                 <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
// // // //                                                       <div className="w-6 h-6 bg-gray-400 rounded"></div>
// // // //                                                 </button>
// // // //                                                 <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
// // // //                                                       <div className="w-6 h-6 bg-gray-400 rounded border-2 border-gray-400"></div>
// // // //                                                 </button>
// // // //                                           </div>
// // // //                                     </div>
// // // //                               </div>
// // // //                         </div>
// // // //                   </header>

// // // //                   {/* Main Content */}
// // // //                   <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
// // // //                         <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

// // // //                               {/* Color Picker Sidebar */}
// // // //                               <div className="">
// // // //                                     <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
// // // //                                           <h3 className="text-lg font-semibold text-gray-900 mb-6">Wrap Colors</h3>
// // // //                                           <div className="space-y-4">
// // // //                                                 {colors.map((color) => (
// // // //                                                       <button
// // // //                                                             key={color.id}
// // // //                                                             onClick={() => setSelectedColor(color.color)}
// // // //                                                             className={`w-14 h-14 rounded-full border-4 transition-all duration-200 hover:scale-110 ${selectedColor === color.color
// // // //                                                                   ? 'border-gray-900 shadow-lg ring-4 ring-gray-200'
// // // //                                                                   : 'border-gray-200 hover:border-gray-300'
// // // //                                                                   }`}
// // // //                                                             style={{ backgroundColor: color.color }}
// // // //                                                             title={color.name}
// // // //                                                       />
// // // //                                                 ))}
// // // //                                           </div>
// // // //                                           <div className="mt-8 pt-6 border-t border-gray-200">
// // // //                                                 <button className="w-full flex items-center justify-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors py-2">
// // // //                                                       <ArrowUp className="w-4 h-4" />
// // // //                                                       <span className="text-sm font-medium">More Colors</span>
// // // //                                                 </button>
// // // //                                           </div>
// // // //                                     </div>
// // // //                               </div>

// // // //                              ç
// // // //                               <div className="lg:col-span-3">
// // // //                                     <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">

// // // //                                           {/* Comparison Container */}
// // // //                                           <div className="relative h-96 md:h-[500px] bg-gradient-to-br from-gray-100 to-gray-200">
// // // //                                                 <div
// // // //                                                       ref={containerRef}
// // // //                                                       className="relative w-full h-full cursor-col-resize"
// // // //                                                       onMouseMove={handleMouseMove}
// // // //                                                       onMouseDown={handleMouseDown}
// // // //                                                       onMouseUp={handleMouseUp}
// // // //                                                 >
// // // //                                                       {/* Original Car */}
// // // //                                                       <div className="absolute inset-0 overflow-hidden">
// // // //                                                             <div className="w-full h-full flex items-center justify-center">
// // // //                                                                   <svg width="400" height="200" viewBox="0 0 400 200" className="drop-shadow-lg">
// // // //                                                                         {/* Car Body */}
// // // //                                                                         <path d="M50 120 Q50 110 60 110 L90 110 Q100 100 110 100 L290 100 Q300 100 310 110 L340 110 Q350 110 350 120 L350 140 Q350 150 340 150 L320 150 Q320 160 310 160 L290 160 Q280 160 280 150 L120 150 Q120 160 110 160 L90 160 Q80 160 80 150 L60 150 Q50 150 50 140 Z" fill="#D1D5DB" stroke="#9CA3AF" strokeWidth="2" />

// // // //                                                                         {/* Windows */}
// // // //                                                                         <path d="M110 110 Q120 90 130 90 L270 90 Q280 90 290 110 L280 110 Q270 100 260 100 L140 100 Q130 100 120 110 Z" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth="1" />

// // // //                                                                         {/* Wheels */}
// // // //                                                                         <circle cx="100" cy="150" r="20" fill="#374151" stroke="#1F2937" strokeWidth="2" />
// // // //                                                                         <circle cx="100" cy="150" r="12" fill="#6B7280" />
// // // //                                                                         <circle cx="300" cy="150" r="20" fill="#374151" stroke="#1F2937" strokeWidth="2" />
// // // //                                                                         <circle cx="300" cy="150" r="12" fill="#6B7280" />

// // // //                                                                         {/* Details */}
// // // //                                                                         <rect x="80" y="125" width="15" height="8" fill="#FCD34D" rx="2" />
// // // //                                                                         <rect x="305" y="125" width="15" height="8" fill="#FCD34D" rx="2" />
// // // //                                                                   </svg>
// // // //                                                             </div>
// // // //                                                       </div>

// // // //                                                       {/* Wrapped Car */}
// // // //                                                       <div
// // // //                                                             className="absolute inset-0 overflow-hidden"
// // // //                                                             style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
// // // //                                                       >
// // // //                                                             <div className="w-full h-full flex items-center justify-center">
// // // //                                                                   <svg width="400" height="200" viewBox="0 0 400 200" className="drop-shadow-lg">
// // // //                                                                         {/* Car Body with Gradient */}
// // // //                                                                         <defs>
// // // //                                                                               <linearGradient id="carGradient" x1="0%" y1="0%" x2="100%" y2="100%">
// // // //                                                                                     <stop offset="0%" style={{ stopColor: selectedColor, stopOpacity: 1 }} />
// // // //                                                                                     <stop offset="100%" style={{ stopColor: selectedColor, stopOpacity: 0.7 }} />
// // // //                                                                               </linearGradient>
// // // //                                                                               <pattern id="wrapPattern" patternUnits="userSpaceOnUse" width="20" height="20">
// // // //                                                                                     <rect width="20" height="20" fill={selectedColor} opacity="0.1" />
// // // //                                                                                     <path d="M0,20 L20,0 M5,25 L25,5 M-5,-5 L15,15" stroke={selectedColor} strokeWidth="1" opacity="0.3" />
// // // //                                                                               </pattern>
// // // //                                                                         </defs>

// // // //                                                                         <path d="M50 120 Q50 110 60 110 L90 110 Q100 100 110 100 L290 100 Q300 100 310 110 L340 110 Q350 110 350 120 L350 140 Q350 150 340 150 L320 150 Q320 160 310 160 L290 160 Q280 160 280 150 L120 150 Q120 160 110 160 L90 160 Q80 160 80 150 L60 150 Q50 150 50 140 Z" fill="url(#carGradient)" stroke={selectedColor} strokeWidth="2" />

// // // //                                                                         {/* Pattern Overlay */}
// // // //                                                                         <path d="M50 120 Q50 110 60 110 L90 110 Q100 100 110 100 L290 100 Q300 100 310 110 L340 110 Q350 110 350 120 L350 140 Q350 150 340 150 L320 150 Q320 160 310 160 L290 160 Q280 160 280 150 L120 150 Q120 160 110 160 L90 160 Q80 160 80 150 L60 150 Q50 150 50 140 Z" fill="url(#wrapPattern)" />

// // // //                                                                         {/* Windows */}
// // // //                                                                         <path d="M110 110 Q120 90 130 90 L270 90 Q280 90 290 110 L280 110 Q270 100 260 100 L140 100 Q130 100 120 110 Z" fill="#1F2937" stroke="#374151" strokeWidth="1" />

// // // //                                                                         {/* Wheels */}
// // // //                                                                         <circle cx="100" cy="150" r="20" fill="#1F2937" stroke="#111827" strokeWidth="2" />
// // // //                                                                         <circle cx="100" cy="150" r="12" fill="#374151" />
// // // //                                                                         <circle cx="300" cy="150" r="20" fill="#1F2937" stroke="#111827" strokeWidth="2" />
// // // //                                                                         <circle cx="300" cy="150" r="12" fill="#374151" />

// // // //                                                                         {/* Details */}
// // // //                                                                         <rect x="80" y="125" width="15" height="8" fill="#FCD34D" rx="2" />
// // // //                                                                         <rect x="305" y="125" width="15" height="8" fill="#FCD34D" rx="2" />
// // // //                                                                   </svg>
// // // //                                                             </div>
// // // //                                                       </div>

// // // //                                                       {/* Slider Line */}
// // // //                                                       <div
// // // //                                                             className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg z-10"
// // // //                                                             style={{ left: `${sliderPosition}%` }}
// // // //                                                       >
// // // //                                                             <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-xl border-2 border-gray-300 cursor-col-resize flex items-center justify-center hover:scale-110 transition-transform">
// // // //                                                                   <div className="flex space-x-0.5">
// // // //                                                                         <div className="w-0.5 h-4 bg-gray-400 rounded"></div>
// // // //                                                                         <div className="w-0.5 h-4 bg-gray-400 rounded"></div>
// // // //                                                                         <div className="w-0.5 h-4 bg-gray-400 rounded"></div>
// // // //                                                                   </div>
// // // //                                                             </div>
// // // //                                                       </div>


// // // //                                                 </div>
// // // //                                           </div>

// // // //                                           {/* Controls */}
// // // //                                           <div className="p-6 bg-gray-50 border-t border-gray-200">
// // // //                                                 <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0 md:space-x-4">

// // // //                                                       {/* Upload Button */}
// // // //                                                       <button className="flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-3 rounded-full font-medium hover:from-orange-600 hover:to-orange-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
// // // //                                                             <Upload className="w-5 h-5" />
// // // //                                                             <span>Upload Car Photo</span>
// // // //                                                       </button>

// // // //                                                       {/* Style Input */}
// // // //                                                       <div className="flex-1 max-w-md">
// // // //                                                             <input
// // // //                                                                   type="text"
// // // //                                                                   placeholder="Describe the wrap style..."
// // // //                                                                   value={wrapStyle}
// // // //                                                                   onChange={(e) => setWrapStyle(e.target.value)}
// // // //                                                                   className="w-full px-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white shadow-sm"
// // // //                                                             />
// // // //                                                       </div>

// // // //                                                       {/* Action Buttons */}
// // // //                                                       <div className="flex items-center space-x-2">
// // // //                                                             <button className="p-3 hover:bg-gray-200 rounded-full transition-colors">
// // // //                                                                   <Download className="w-5 h-5 text-gray-600" />
// // // //                                                             </button>
// // // //                                                             <button className="p-3 hover:bg-gray-200 rounded-full transition-colors">
// // // //                                                                   <Share2 className="w-5 h-5 text-gray-600" />
// // // //                                                             </button>
// // // //                                                             <button className="p-3 hover:bg-gray-200 rounded-full transition-colors">
// // // //                                                                   <Menu className="w-5 h-5 text-gray-600" />
// // // //                                                             </button>
// // // //                                                             <button className="p-3 hover:bg-gray-200 rounded-full transition-colors">
// // // //                                                                   <HelpCircle className="w-5 h-5 text-gray-600" />
// // // //                                                             </button>
// // // //                                                       </div>
// // // //                                                 </div>
// // // //                                           </div>
// // // //                                     </div>


// // // //                               </div>
// // // //                         </div>
// // // //                   </div>
// // // //             </div>
// // // //       );
// // // // };

// // // // export default WidgetPreview;



// // // import React, { useState, useRef, useEffect } from 'react';
// // // import { Upload, Download, Share2, Menu, HelpCircle, ArrowUp } from 'lucide-react';

// // // const WidgetPreview = () => {
// // //       const [sliderPosition, setSliderPosition] = useState(50);
// // //       const [selectedColor, setSelectedColor] = useState('#8B5CF6');
// // //       const [wrapStyle, setWrapStyle] = useState('');
// // //       const [isDragging, setIsDragging] = useState(false);
// // //       const containerRef = useRef<HTMLDivElement>(null);

// // //       const colors = [
// // //             { id: 1, color: '#8B5CF6', name: 'Purple' },
// // //             { id: 2, color: '#3B82F6', name: 'Blue' },
// // //             { id: 3, color: '#10B981', name: 'Green' },
// // //             { id: 4, color: '#1F2937', name: 'Dark' },
// // //             { id: 5, color: '#EF4444', name: 'Red' },
// // //             { id: 6, color: '#F59E0B', name: 'Orange' },
// // //       ];

// // //       const handleMouseMove = (e: { clientX: number; }) => {
// // //             if (!isDragging || !containerRef.current) return;

// // //             const rect = containerRef.current.getBoundingClientRect();
// // //             const x = e.clientX - rect.left;
// // //             const percentage = (x / rect.width) * 100;
// // //             setSliderPosition(Math.max(0, Math.min(100, percentage)));
// // //       };

// // //       const handleMouseDown = () => {
// // //             setIsDragging(true);
// // //       };

// // //       const handleMouseUp = () => {
// // //             setIsDragging(false);
// // //       };

// // //       useEffect(() => {
// // //             const handleGlobalMouseUp = () => setIsDragging(false);
// // //             document.addEventListener('mouseup', handleGlobalMouseUp);
// // //             return () => document.removeEventListener('mouseup', handleGlobalMouseUp);
// // //       }, []);

// // //       return (
// // //             <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
// // //                   {/* Header */}
// // //                   <header className="bg-white shadow-sm border-b border-gray-200">
// // //                         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// // //                               <div className="flex justify-between items-center h-16">
// // //                                     <div className="flex items-center">
// // //                                           <h1 className="text-2xl font-bold">
// // //                                                 <span className="text-red-500">wrap</span>
// // //                                                 <span className="text-blue-500">my</span>
// // //                                                 <span className="text-green-500">ride</span>
// // //                                                 <span className="text-gray-700">.ai</span>
// // //                                           </h1>
// // //                                     </div>
// // //                                     <div className="flex items-center space-x-4">
// // //                                           <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
// // //                                                 Publish Update
// // //                                           </button>
// // //                                           <div className="flex items-center space-x-2">
// // //                                                 <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
// // //                                                       <div className="w-6 h-6 bg-gray-400 rounded"></div>
// // //                                                 </button>
// // //                                                 <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
// // //                                                       <div className="w-6 h-6 bg-gray-400 rounded border-2 border-gray-400"></div>
// // //                                                 </button>
// // //                                           </div>
// // //                                     </div>
// // //                               </div>
// // //                         </div>
// // //                   </header>

// // //                   {/* Main Content */}
// // //                   <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
// // //                         <div className="grid grid-cols-1">
// // //                               {/* Main Comparison Area */}
// // //                               <div className="">
// // //                                     <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
// // //                                           {/* Comparison Container */}
// // //                                           <div className="relative h-[500px] bg-gradient-to-br from-gray-100 to-gray-200">
// // //                                                 <div
// // //                                                       ref={containerRef}
// // //                                                       className="relative w-full h-full cursor-col-resize"
// // //                                                       onMouseMove={handleMouseMove}
// // //                                                       onMouseDown={handleMouseDown}
// // //                                                       onMouseUp={handleMouseUp}
// // //                                                 >
// // //                                                       {/* Color Picker Sidebar */}
// // //                                                       <div className="absolute left-0 top-0 bottom-0 w-20 bg-white bg-opacity-80 backdrop-blur-sm z-10 p-4 flex flex-col items-center space-y-4 border-r border-gray-200">
// // //                                                             <h3 className="text-xs font-semibold text-gray-900 text-center">Wrap Colors</h3>
// // //                                                             <div className="space-y-3">
// // //                                                                   {colors.map((color) => (
// // //                                                                         <button
// // //                                                                               key={color.id}
// // //                                                                               onClick={() => setSelectedColor(color.color)}
// // //                                                                               className={`w-10 h-10 rounded-full border-2 transition-all duration-200 hover:scale-110 ${selectedColor === color.color
// // //                                                                                           ? 'border-gray-900 shadow-md'
// // //                                                                                           : 'border-gray-200 hover:border-gray-300'
// // //                                                                                     }`}
// // //                                                                               style={{ backgroundColor: color.color }}
// // //                                                                               title={color.name}
// // //                                                                         />
// // //                                                                   ))}
// // //                                                             </div>
// // //                                                             <button className="text-xs text-gray-600 hover:text-gray-900 transition-colors flex items-center flex-col">
// // //                                                                   <ArrowUp className="w-4 h-4" />
// // //                                                                   <span>More</span>
// // //                                                             </button>
// // //                                                       </div>

// // //                                                       {/* Original Car */}
// // //                                                       <div className="absolute inset-0 overflow-hidden">
// // //                                                             <div className="w-full h-full flex items-center justify-center">
// // //                                                                   <img
// // //                                                                         src="https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
// // //                                                                         alt="Original Car"
// // //                                                                         className="h-full object-contain"
// // //                                                                   />
// // //                                                             </div>
// // //                                                       </div>

// // //                                                       {/* Wrapped Car */}
// // //                                                       <div
// // //                                                             className="absolute inset-0 overflow-hidden"
// // //                                                             style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
// // //                                                       >
// // //                                                             <div className="w-full h-full flex items-center justify-center relative">
// // //                                                                   <img
// // //                                                                         src="https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
// // //                                                                         alt="Wrapped Car"
// // //                                                                         className="h-full object-contain"
// // //                                                                   />
// // //                                                                   <div
// // //                                                                         className="absolute inset-0 mix-blend-multiply"
// // //                                                                         style={{ backgroundColor: selectedColor, opacity: 0.5 }}
// // //                                                                   />
// // //                                                                   <div
// // //                                                                         className="absolute inset-0"
// // //                                                                         style={{
// // //                                                                               backgroundImage: `linear-gradient(45deg, ${selectedColor} 25%, transparent 25%, transparent 75%, ${selectedColor} 75%, ${selectedColor}),
// // //                                           linear-gradient(45deg, ${selectedColor} 25%, transparent 25%, transparent 75%, ${selectedColor} 75%, ${selectedColor})`,
// // //                                                                               backgroundSize: '20px 20px',
// // //                                                                               backgroundPosition: '0 0, 10px 10px',
// // //                                                                               opacity: 0.3
// // //                                                                         }}
// // //                                                                   />
// // //                                                             </div>
// // //                                                       </div>

// // //                                                       {/* Slider Line */}
// // //                                                       <div
// // //                                                             className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg z-10"
// // //                                                             style={{ left: `${sliderPosition}%` }}
// // //                                                       >
// // //                                                             <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-xl border-2 border-gray-300 cursor-col-resize flex items-center justify-center hover:scale-110 transition-transform">
// // //                                                                   <div className="flex space-x-0.5">
// // //                                                                         <div className="w-0.5 h-4 bg-gray-400 rounded"></div>
// // //                                                                         <div className="w-0.5 h-4 bg-gray-400 rounded"></div>
// // //                                                                         <div className="w-0.5 h-4 bg-gray-400 rounded"></div>
// // //                                                                   </div>
// // //                                                             </div>
// // //                                                       </div>
// // //                                                 </div>
// // //                                           </div>

// // //                                           {/* Controls */}
// // //                                           <div className="p-6 bg-gray-50 border-t border-gray-200">
// // //                                                 <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0 md:space-x-4">
// // //                                                       {/* Upload Button */}
// // //                                                       <button className="flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-3 rounded-full font-medium hover:from-orange-600 hover:to-orange-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
// // //                                                             <Upload className="w-5 h-5" />
// // //                                                             <span>Upload Car Photo</span>
// // //                                                       </button>

// // //                                                       {/* Style Input */}
// // //                                                       <div className="flex-1 max-w-md">
// // //                                                             <input
// // //                                                                   type="text"
// // //                                                                   placeholder="Describe the wrap style..."
// // //                                                                   value={wrapStyle}
// // //                                                                   onChange={(e) => setWrapStyle(e.target.value)}
// // //                                                                   className="w-full px-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white shadow-sm"
// // //                                                             />
// // //                                                       </div>

// // //                                                       {/* Action Buttons */}
// // //                                                       <div className="flex items-center space-x-2">
// // //                                                             <button className="p-3 hover:bg-gray-200 rounded-full transition-colors">
// // //                                                                   <Download className="w-5 h-5 text-gray-600" />
// // //                                                             </button>
// // //                                                             <button className="p-3 hover:bg-gray-200 rounded-full transition-colors">
// // //                                                                   <Share2 className="w-5 h-5 text-gray-600" />
// // //                                                             </button>
// // //                                                             <button className="p-3 hover:bg-gray-200 rounded-full transition-colors">
// // //                                                                   <Menu className="w-5 h-5 text-gray-600" />
// // //                                                             </button>
// // //                                                             <button className="p-3 hover:bg-gray-200 rounded-full transition-colors">
// // //                                                                   <HelpCircle className="w-5 h-5 text-gray-600" />
// // //                                                             </button>
// // //                                                       </div>
// // //                                                 </div>
// // //                                           </div>
// // //                                     </div>
// // //                               </div>
// // //                         </div>
// // //                   </div>
// // //             </div>
// // //       );
// // // };

// // // export default WidgetPreview;


// // import React, { useState, useRef, useEffect } from 'react';
// // import { Upload, Download, Share2, Menu, HelpCircle, ArrowUp } from 'lucide-react';

// // const WidgetPreview: React.FC = () => {
// //       const [sliderPosition, setSliderPosition] = useState(50);
// //       const [selectedColor, setSelectedColor] = useState('#3B82F6'); // Default to blue
// //       const [wrapStyle, setWrapStyle] = useState('');
// //       const [isDragging, setIsDragging] = useState(false);
// //       const containerRef = useRef<HTMLDivElement>(null);

// //       const colors = [
// //             { id: 1, color: '#8B5CF6', name: 'Purple' },
// //             { id: 2, color: '#3B82F6', name: 'Blue' },
// //             { id: 3, color: '#10B981', name: 'Green' },
// //             { id: 4, color: '#1F2937', name: 'Dark' },
// //             { id: 5, color: '#EF4444', name: 'Red' },
// //             { id: 6, color: '#F59E0B', name: 'Orange' },
// //       ];

// //       const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
// //             if (!isDragging || !containerRef.current) return;

// //             const rect = containerRef.current.getBoundingClientRect();
// //             const x = e.clientX - rect.left;
// //             const percentage = (x / rect.width) * 100;
// //             setSliderPosition(Math.max(0, Math.min(100, percentage)));
// //       };

// //       const handleMouseDown = () => {
// //             setIsDragging(true);
// //       };

// //       const handleMouseUp = () => {
// //             setIsDragging(false);
// //       };

// //       useEffect(() => {
// //             const handleGlobalMouseUp = () => setIsDragging(false);
// //             document.addEventListener('mouseup', handleGlobalMouseUp);
// //             return () => document.removeEventListener('mouseup', handleGlobalMouseUp);
// //       }, []);

// //       return (
// //             <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
// //                   {/* Header */}
// //                   <header className="bg-white shadow-sm border-b border-gray-200">
// //                         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //                               <div className="flex justify-between items-center h-16">
// //                                     <div className="flex items-center">
// //                                           <h1 className="text-2xl font-bold">
// //                                                 <span className="text-red-500">wrap</span>
// //                                                 <span className="text-blue-500">my</span>
// //                                                 <span className="text-green-500">ride</span>
// //                                                 <span className="text-gray-700">.ai</span>
// //                                           </h1>
// //                                     </div>
// //                                     <div className="flex items-center space-x-4">
// //                                           <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
// //                                                 Publish Update
// //                                           </button>
// //                                           <div className="flex items-center space-x-2">
// //                                                 <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
// //                                                       <div className="w-6 h-6 bg-gray-400 rounded"></div>
// //                                                 </button>
// //                                                 <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
// //                                                       <div className="w-6 h-6 bg-gray-400 rounded border-2 border-gray-400"></div>
// //                                                 </button>
// //                                           </div>
// //                                     </div>
// //                               </div>
// //                         </div>
// //                   </header>

// //                   {/* Main Content */}
// //                   <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
// //                         <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
// //                               {/* Main Comparison Area with Color Picker Sidebar */}
// //                               <div className="lg:col-span-3">
// //                                     <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
// //                                           {/* Comparison Container */}
// //                                           <div className="relative h-96 md:h-[500px] bg-gradient-to-br from-gray-100 to-gray-200">
// //                                                 <div
// //                                                       ref={containerRef}
// //                                                       className="relative w-full h-full cursor-col-resize"
// //                                                       onMouseMove={handleMouseMove}
// //                                                       onMouseDown={handleMouseDown}
// //                                                       onMouseUp={handleMouseUp}
// //                                                 >
// //                                                       {/* Original Car */}
// //                                                       <div className="absolute inset-0 overflow-hidden">
// //                                                             <div className="w-full h-full flex items-center justify-center">
// //                                                                   <img
// //                                                                         src="https://images.unsplash.com/photo-1603584220992-697e8e0e9086?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80"
// //                                                                         alt="Original Car"
// //                                                                         className="car-image h-4/5 object-contain"
// //                                                                         style={{ filter: `hue-rotate(${selectedColor === '#3B82F6' ? 0 : 180}deg) brightness(1)` }}
// //                                                                   />
// //                                                             </div>
// //                                                       </div>

// //                                                       {/* Wrapped Car */}
// //                                                       <div
// //                                                             className="absolute inset-0 overflow-hidden"
// //                                                             style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
// //                                                       >
// //                                                             <div className="w-full h-full flex items-center justify-center">
// //                                                                   <img
// //                                                                         src="https://images.unsplash.com/photo-1603584220992-697e8e0e9086?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80"
// //                                                                         alt="Wrapped Car"
// //                                                                         className="car-image h-4/5 object-contain"
// //                                                                         style={{ filter: `hue-rotate(0deg) brightness(1) sepia(0.5) saturate(2) hue-rotate(${selectedColor === '#3B82F6' ? 0 : 180}deg)` }}
// //                                                                   />
// //                                                             </div>
// //                                                       </div>

// //                                                       {/* Slider Line */}
// //                                                       <div
// //                                                             className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg z-10"
// //                                                             style={{ left: `${sliderPosition}%` }}
// //                                                       >
// //                                                             <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-xl border-2 border-gray-300 cursor-col-resize flex items-center justify-center hover:scale-110 transition-transform">
// //                                                                   <div className="flex space-x-0.5">
// //                                                                         <div className="w-0.5 h-4 bg-gray-400 rounded"></div>
// //                                                                         <div className="w-0.5 h-4 bg-gray-400 rounded"></div>
// //                                                                         <div className="w-0.5 h-4 bg-gray-400 rounded"></div>
// //                                                                   </div>
// //                                                             </div>
// //                                                       </div>
// //                                                 </div>
// //                                           </div>

// //                                           {/* Controls */}
// //                                           <div className="p-6 bg-gray-50 border-t border-gray-200">
// //                                                 <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0 md:space-x-4">
// //                                                       {/* Upload Button */}
// //                                                       <button className="flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-3 rounded-full font-medium hover:from-orange-600 hover:to-orange-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
// //                                                             <Upload className="w-5 h-5" />
// //                                                             <span>Upload Car Photo</span>
// //                                                       </button>

// //                                                       {/* Style Input */}
// //                                                       <div className="flex-1 max-w-md">
// //                                                             <input
// //                                                                   type="text"
// //                                                                   placeholder="Describe the wrap style..."
// //                                                                   value={wrapStyle}
// //                                                                   onChange={(e) => setWrapStyle(e.target.value)}
// //                                                                   className="w-full px-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white shadow-sm"
// //                                                             />
// //                                                       </div>

// //                                                       {/* Action Buttons */}
// //                                                       <div className="flex items-center space-x-2">
// //                                                             <button className="p-3 hover:bg-gray-200 rounded-full transition-colors">
// //                                                                   <Download className="w-5 h-5 text-gray-600" />
// //                                                             </button>
// //                                                             <button className="p-3 hover:bg-gray-200 rounded-full transition-colors">
// //                                                                   <Share2 className="w-5 h-5 text-gray-600" />
// //                                                             </button>
// //                                                             <button className="p-3 hover:bg-gray-200 rounded-full transition-colors">
// //                                                                   <Menu className="w-5 h-5 text-gray-600" />
// //                                                             </button>
// //                                                             <button className="p-3 hover:bg-gray-200 rounded-full transition-colors">
// //                                                                   <HelpCircle className="w-5 h-5 text-gray-600" />
// //                                                             </button>
// //                                                       </div>
// //                                                 </div>
// //                                           </div>
// //                                     </div>
// //                               </div>

// //                               {/* Color Picker Sidebar */}
// //                               <div className="">
// //                                     <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
// //                                           <h3 className="text-lg font-semibold text-gray-900 mb-6">Wrap Colors</h3>
// //                                           <div className="space-y-4">
// //                                                 {colors.map((color) => (
// //                                                       <button
// //                                                             key={color.id}
// //                                                             onClick={() => setSelectedColor(color.color)}
// //                                                             className={`w-14 h-14 rounded-full border-4 transition-all duration-200 hover:scale-110 ${selectedColor === color.color
// //                                                                         ? 'border-gray-900 shadow-lg ring-4 ring-gray-200'
// //                                                                         : 'border-gray-200 hover:border-gray-300'
// //                                                                   }`}
// //                                                             style={{ backgroundColor: color.color }}
// //                                                             title={color.name}
// //                                                       />
// //                                                 ))}
// //                                           </div>
// //                                           <div className="mt-8 pt-6 border-t border-gray-200">
// //                                                 <button className="w-full flex items-center justify-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors py-2">
// //                                                       <ArrowUp className="w-4 h-4" />
// //                                                       <span className="text-sm font-medium">More Colors</span>
// //                                                 </button>
// //                                           </div>
// //                                     </div>
// //                               </div>
// //                         </div>
// //                   </div>
// //             </div>
// //       );
// // };

// // export default WidgetPreview;


// import React, { useState } from 'react';

// const WidgetPreview: React.FC = () => {
//       const [activeDevice, setActiveDevice] = useState<'desktop' | 'mobile'>('desktop');
//       const [activeColor, setActiveColor] = useState<number>(0);

//       const colorOptions = [
//             { id: 1, color: 'bg-purple-600 border-purple-400', borderClass: 'border-purple-400' },
//             { id: 2, color: 'bg-blue-600 border-blue-400', borderClass: 'border-blue-400' },
//             { id: 3, color: 'bg-gradient-to-br from-yellow-400 via-red-500 to-pink-500', borderClass: 'border-yellow-400' },
//             { id: 4, color: 'bg-black border-gray-700', borderClass: 'border-gray-700' },
//       ];

//       return (
//             <div className="bg-white p-6 rounded-2xl shadow-sm">
//                   {/* Header */}
//                   <div className="flex items-center justify-between mb-4">
//                         <h2 className="text-2xl font-medium">Widget Preview</h2>
//                         <div className="flex items-center gap-4">
//                               <button className="text-black font-medium">
//                                     Publish Update
//                               </button>

//                               {/* Device Toggle */}
//                               <div className="bg-gray-100 p-0.5 rounded-full flex items-center border border-gray-200">
//                                     <button
//                                           className={`p-2 rounded-full ${activeDevice === 'desktop' ? 'bg-gray-500 text-white' : ''}`}
//                                           onClick={() => setActiveDevice('desktop')}
//                                     >
//                                           <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                                                 <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
//                                                 <line x1="8" y1="21" x2="16" y2="21"></line>
//                                                 <line x1="12" y1="17" x2="12" y2="21"></line>
//                                           </svg>
//                                     </button>
//                                     <button
//                                           className={`p-2 rounded-full ${activeDevice === 'mobile' ? 'bg-gray-500 text-white' : ''}`}
//                                           onClick={() => setActiveDevice('mobile')}
//                                     >
//                                           <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                                                 <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
//                                                 <line x1="12" y1="18" x2="12.01" y2="18"></line>
//                                           </svg>
//                                     </button>
//                               </div>

//                               {/* Expand Button */}
//                               <button className="p-2 rounded-full hover:bg-gray-100">
//                                     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                                           <polyline points="15 3 21 3 21 9"></polyline>
//                                           <polyline points="9 21 3 21 3 15"></polyline>
//                                           <line x1="21" y1="3" x2="14" y2="10"></line>
//                                           <line x1="3" y1="21" x2="10" y2="14"></line>
//                                     </svg>
//                               </button>
//                         </div>
//                   </div>

//                   {/* Preview Container */}
//                   <div className="w-full h-[350px] bg-gray-100 rounded-lg overflow-hidden border border-gray-300 relative">
//                         {/* Top Bar */}
//                         <div className="absolute top-2.5 left-[33px] bg-white rounded-[20px] flex items-center justify-between w-[580px] px-3 py-1">
//                               <div className="text-[#FF6347] font-bold text-lg">
//                                     <span className="text-[#FF6347]">wrap</span>
//                                     <span className="text-[#4169E1]">my</span>
//                                     <span className="text-[#FF6347]">ride</span>
//                                     <span className="text-[#4169E1]">.ai</span>
//                               </div>
//                               <div className="flex items-center gap-1">
//                                     <button className="bg-white text-xs px-2 py-1 rounded-lg border border-gray-200 flex items-center gap-1">
//                                           Download
//                                           <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                                                 <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
//                                                 <polyline points="7 10 12 15 17 10"></polyline>
//                                                 <line x1="12" y1="15" x2="12" y2="3"></line>
//                                           </svg>
//                                     </button>
//                                     <button className="bg-white p-1 rounded-lg border border-gray-200">
//                                           <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                                                 <circle cx="18" cy="5" r="3"></circle>
//                                                 <circle cx="6" cy="12" r="3"></circle>
//                                                 <circle cx="18" cy="19" r="3"></circle>
//                                                 <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
//                                                 <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
//                                           </svg>
//                                     </button>
//                               </div>
//                         </div>

//                         {/* Car Image */}
//                         <div className="absolute top-[42px] left-14 w-[488px] h-[173px] border-b border-white/30">
//                               <div className="relative w-96 h-[297px] -top-4 left-[105px]">
//                                     <img
//                                           src="https://c.animaapp.com/mcwaavj7bFwdYd/img/screenshot-2025-07-09-at-4-19-32-am.png"
//                                           alt="Purple wrapped sports car"
//                                           className="w-[380px] h-auto object-contain"
//                                     />

//                                     {/* Vertical slider line */}
//                                     <div className="absolute top-4 left-0 w-3 h-[281px] flex flex-col items-center justify-center bg-gradient-to-r from-yellow-400/0 via-yellow-400/8 to-red-600/0">
//                                           <div className="h-[72px] w-full"></div>
//                                           <div className="w-[12px] h-[12px] bg-black/20 rounded-full border border-white backdrop-blur-[0.5px] flex items-center justify-center">
//                                                 <div className="flex">
//                                                       <svg xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                                                             <polyline points="15 18 9 12 15 6"></polyline>
//                                                       </svg>
//                                                       <svg xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                                                             <polyline points="9 18 15 12 9 6"></polyline>
//                                                       </svg>
//                                                 </div>
//                                           </div>
//                                           <div className="flex-1 w-full"></div>
//                                     </div>
//                               </div>
//                         </div>

//                         {/* Color Options Sidebar */}
//                         <div className="absolute top-[100px] left-2.5 bg-white rounded-[20px] p-1 shadow-md flex flex-col gap-2">
//                               {colorOptions.map((option, index) => (
//                                     <button
//                                           key={option.id}
//                                           className={`w-5 h-5 rounded-full ${option.color} border ${activeColor === index ? 'ring-2 ring-offset-2 ring-gray-400' : ''}`}
//                                           onClick={() => setActiveColor(index)}
//                                     />
//                               ))}
//                               <button className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center mt-2">
//                                     <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                                           <line x1="12" y1="5" x2="12" y2="19"></line>
//                                           <line x1="5" y1="12" x2="19" y2="12"></line>
//                                     </svg>
//                               </button>
//                         </div>

//                         {/* Bottom Input Bar */}
//                         <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-white rounded-[12px] border border-gray-200 shadow-sm w-[350px] h-[26px] flex items-center px-1 gap-1">
//                               <div className="w-5 h-5 rounded-full overflow-hidden border border-gray-300">
//                                     <div className="w-full h-full bg-gradient-to-br from-orange-400 to-red-500"></div>
//                               </div>

//                               <button className="flex items-center gap-1 bg-gray-100 text-xs px-2 py-1 rounded-full border border-gray-200">
//                                     <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                                           <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
//                                           <polyline points="17 8 12 3 7 8"></polyline>
//                                           <line x1="12" y1="3" x2="12" y2="15"></line>
//                                     </svg>
//                                     Upload Car Photo
//                               </button>

//                               <div className="flex-1 bg-gray-100 rounded-full px-2 py-1 text-xs text-gray-400 border border-gray-200">
//                                     Describe the wrap style
//                               </div>

//                               <button className="w-5 h-5 bg-gray-800 rounded-full flex items-center justify-center">
//                                     <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                                           <line x1="22" y1="2" x2="11" y2="13"></line>
//                                           <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
//                                     </svg>
//                               </button>
//                         </div>

//                         {/* Help Button */}
//                         <button className="absolute bottom-4 right-4 w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-sm">
//                               <span className="text-xs font-medium">?</span>
//                         </button>

//                         {/* Menu Button */}
//                         <button className="absolute bottom-4 left-4 w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-sm">
//                               <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                                     <line x1="3" y1="12" x2="21" y2="12"></line>
//                                     <line x1="3" y1="6" x2="21" y2="6"></line>
//                                     <line x1="3" y1="18" x2="21" y2="18"></line>
//                               </svg>
//                         </button>
//                   </div>
//             </div>
//       );
// };

// export default WidgetPreview;


import CarWrapDesigner from '@/pages/partnerdashboard/CarWrapDesigner';
import { SetStateAction, useState } from 'react';

const WidgetPreview = () => {
      // @ts-ignore
      const [selectedColor, setSelectedColor] = useState('#000000'); // Default color
      // @ts-ignore
      const [carImage, setCarImage] = useState(
            'https://c.animaapp.com/mcwav1diwoeEXo/img/car-sport-mockup---no-wrap.png'
      );

      // Color options with their corresponding image URLs
      // @ts-ignore
      const colorOptions = [
            {
                  color: '#000000',
                  image: 'https://c.animaapp.com/mcwav1diwoeEXo/img/car-sport-mockup---no-wrap.png',
                  thumbnail: 'https://c.animaapp.com/mcwav1diwoeEXo/img/image-20.png'
            },
            {
                  color: '#FF0000',
                  image: 'https://c.animaapp.com/mcwav1diwoeEXo/img/red-car.png', // Replace with actual red car image URL
                  thumbnail: 'https://c.animaapp.com/mcwav1diwoeEXo/img/image-23.png'
            },
            {
                  color: '#00FF00',
                  image: 'https://c.animaapp.com/mcwav1diwoeEXo/img/green-car.png', // Replace with actual green car image URL
                  thumbnail: 'https://c.animaapp.com/mcwav1diwoeEXo/img/image-22.png'
            },
            {
                  color: '#0000FF',
                  image: 'https://c.animaapp.com/mcwav1diwoeEXo/img/blue-car.png', // Replace with actual blue car image URL
                  thumbnail: 'https://c.animaapp.com/mcwav1diwoeEXo/img/image-21.png'
            }
      ];
      // @ts-ignore
      const handleColorSelect = (color: SetStateAction<string>, image: SetStateAction<string>) => {
            setSelectedColor(color);
            setCarImage(image);
      };

      return (
            <div className="w-full bg-white rounded-lg shadow-sm border border-gray-200">
                  <div className="p-6">
                        <div className="flex items-center gap-6 mb-4">
                              <h3 className="flex-1 font-medium text-xl tracking-[0.40px] leading-[22px]">
                                    Widget Preview
                              </h3>
                              <div className="flex items-center gap-[13px]">
                                    <div className="flex items-center justify-center gap-2">
                                          <span className="font-medium text-black text-base whitespace-nowrap">
                                                Publish Update
                                          </span>
                                    </div>
                                    {/* Toggle Group replacement */}
                                    <div className="bg-neutral-100 rounded-[100px] border border-solid border-[#0000001f] p-0.5 flex">
                                          {/* Desktop toggle */}
                                          <button
                                                className="bg-[#00000080] rounded-[100px] p-2 flex items-center justify-center"
                                          >
                                                <img
                                                      className="w-[18px] h-[18px]"
                                                      alt="Monitor"
                                                      src="https://c.animaapp.com/mcwav1diwoeEXo/img/monitor.svg"
                                                />
                                          </button>
                                          {/* Mobile toggle */}
                                          <button
                                                className="rounded-[100px] p-2 flex items-center justify-center"
                                          >
                                                <img
                                                      className="w-[18px] h-[18px]"
                                                      alt="Smartphone"
                                                      src="https://c.animaapp.com/mcwav1diwoeEXo/img/smartphone.svg"
                                                />
                                          </button>
                                    </div>
                                    {/* Button replacement */}
                                    <button className="p-2 rounded-[100px] bg-transparent hover:bg-gray-100">
                                          <ExpandIcon className="w-6 h-6" />
                                    </button>
                              </div>
                        </div>

                        <div className="relative w-full h-110 bg-neutral-100 rounded-lg overflow-hidden border-[0.83px] border-solid border-[#2c2c2c5c]">
                              <CarWrapDesigner />

                        </div>
                  </div>
            </div>
      );
};

// You'll need to define this or import it from your icons
const ExpandIcon = ({ className }: { className?: string }) => (
      <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 8L8 4M8 4L12 8M8 4V10M20 16L16 20M16 20L12 16M16 20V14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
);

export default WidgetPreview;

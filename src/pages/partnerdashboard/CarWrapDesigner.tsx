import { Download, Share2, Sparkles, Upload } from "lucide-react"
import { useState, useRef, useCallback, useEffect } from "react"

const colors = [
      { name: "Purple", value: "#8B5CF6", rgb: [139, 92, 246] },
      { name: "Blue", value: "#3B82F6", rgb: [59, 130, 246] },
      { name: "Green", value: "#10B981", rgb: [16, 185, 129] },
      { name: "Orange", value: "#F59E0B", rgb: [245, 158, 11] },
      { name: "Red", value: "#EF4444", rgb: [239, 68, 68] },
      { name: "Black", value: "#1F2937", rgb: [31, 41, 55] },
]

export default function CarWrapDesigner() {
      const [selectedColor, setSelectedColor] = useState(colors[0])
      const [uploadedImage, setUploadedImage] = useState<string | null>(null)
      const [sliderPosition, setSliderPosition] = useState(0)
      const [isDragging, setIsDragging] = useState(false)
      const [wrapDescription, setWrapDescription] = useState("")
      const containerRef = useRef<HTMLDivElement>(null)
      const canvasRef = useRef<HTMLCanvasElement>(null)
      const originalCanvasRef = useRef<HTMLCanvasElement>(null)
      const fileInputRef = useRef<HTMLInputElement>(null)
      const [imageLoaded, setImageLoaded] = useState(false)

      const processImage = useCallback(() => {
            if (!uploadedImage || !canvasRef.current || !originalCanvasRef.current) return

            const canvas = canvasRef.current
            const originalCanvas = originalCanvasRef.current
            const ctx = canvas.getContext("2d")
            const originalCtx = originalCanvas.getContext("2d")

            if (!ctx || !originalCtx) return

            const img = new Image()
            img.crossOrigin = "anonymous"
            img.onload = () => {
                  const containerWidth = 800 // Max width for the canvas
                  const containerHeight = 500 // Max height for the canvas

                  let canvasWidth = img.width
                  let canvasHeight = img.height

                  if (canvasWidth > containerWidth || canvasHeight > containerHeight) {
                        const widthRatio = containerWidth / canvasWidth
                        const heightRatio = containerHeight / canvasHeight
                        const ratio = Math.min(widthRatio, heightRatio)

                        canvasWidth = canvasWidth * ratio
                        canvasHeight = canvasHeight * ratio
                  }

                  canvas.width = canvasWidth
                  canvas.height = canvasHeight
                  originalCanvas.width = canvasWidth
                  originalCanvas.height = canvasHeight

                  ctx.drawImage(img, 0, 0, canvasWidth, canvasHeight)
                  originalCtx.drawImage(img, 0, 0, canvasWidth, canvasHeight)

                  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
                  const data = imageData.data

                  for (let i = 0; i < data.length; i += 4) {
                        const r = data[i]
                        const g = data[i + 1]
                        const b = data[i + 2]
                        const a = data[i + 3]

                        if (a < 50 || (r > 240 && g > 240 && b > 240)) {
                              continue
                        }

                        const brightness = (r + g + b) / 3
                        const factor = brightness / 255

                        data[i] = selectedColor.rgb[0] * factor
                        data[i + 1] = selectedColor.rgb[1] * factor
                        data[i + 2] = selectedColor.rgb[2] * factor
                  }

                  ctx.putImageData(imageData, 0, 0)
                  setImageLoaded(true)
            }
            img.src = uploadedImage
      }, [uploadedImage, selectedColor])

      useEffect(() => {
            if (uploadedImage) {
                  processImage()
            }
      }, [processImage])

      const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
            const file = event.target.files?.[0]
            if (file) {
                  const reader = new FileReader()
                  reader.onload = (e) => {
                        setUploadedImage(e.target?.result as string)
                        setImageLoaded(false)
                  }
                  reader.readAsDataURL(file)
            }
      }

      const handleMouseDown = useCallback((e: React.MouseEvent) => {
            setIsDragging(true)
            const container = containerRef.current
            if (container) {
                  const rect = container.getBoundingClientRect()
                  const newPosition = ((e.clientX - rect.left) / rect.width) * 100
                  setSliderPosition(Math.max(0, Math.min(100, newPosition)))
            }
      }, [])

      const handleMouseMove = useCallback(
            (e: MouseEvent) => {
                  if (!isDragging) return

                  const container = containerRef.current
                  if (container) {
                        const rect = container.getBoundingClientRect()
                        const newPosition = ((e.clientX - rect.left) / rect.width) * 100
                        setSliderPosition(Math.max(0, Math.min(100, newPosition)))
                  }
            },
            [isDragging],
      )

      const handleMouseUp = useCallback(() => {
            setIsDragging(false)
      }, [])

      useEffect(() => {
            if (isDragging) {
                  document.addEventListener("mousemove", handleMouseMove)
                  document.addEventListener("mouseup", handleMouseUp)
                  return () => {
                        document.removeEventListener("mousemove", handleMouseMove)
                        document.removeEventListener("mouseup", handleMouseUp)
                  }
            }
      }, [isDragging, handleMouseMove, handleMouseUp])

     
      return (
            <div className=" bg-gray-100 p-4">
                  {/* Header */}
                  <div className="flex bg-white rounded-full px-2 pl-6 py-2 -mt-2 justify-between items-center mb-6">
                      
                        <img className="" src="../src/assets/Widgetsetting/logo.png" alt="" />
                        <div className="">
                              <div className="flex bg-gray-200 rounded-full px-2 py-1  gap-2">
                                    <button className="flex bg-white items-center space-x-2 px-4 py-1 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors duration-200">

                                          <span className="text-sm font-medium">Download</span>
                                          <Download className="size-4" />
                                    </button>

                                    {/* Share Button */}
                                    <button className="flex bg-white items-center space-x-2 px-2 py-1 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors duration-200">
                                          <Share2 className="size-4" />

                                    </button>
                              </div>
                        </div>
                  </div>

                  <div className="flex gap-6  mx-auto">
                        {/* Color Selection Panel */}
                        <div className="w-14 pl-2.5 py-2 h-60 mt-8  flex bg-white rounded-full flex-col gap-1">
                              {colors.map((color, index) => (
                                    <button
                                          key={index}
                                          onClick={() => setSelectedColor(color)}
                                          className={`w-8.5 h-14  rounded-full border-2 transition-all duration-200 ${selectedColor.value === color.value
                                                ? "border-white shadow-lg scale-110"
                                                : "border-gray-300 hover:border-gray-400"
                                                }`}
                                          style={{ backgroundColor: color.value }}
                                          title={color.name}
                                    />
                              ))}
                        </div>

                        {/* Main Canvas Area */}
                        <div className="flex-1">
                              <div
                                    ref={containerRef}
                                    className="relative  rounded-lg  overflow-hidden cursor-crosshair"
                                    style={{ height: "270px" }}
                                    onMouseDown={handleMouseDown}
                              >
                                    {uploadedImage ? (
                                          <>
                                                {/* Hidden canvases for image processing */}
                                                <canvas ref={originalCanvasRef} className="hidden" />
                                                <canvas ref={canvasRef} className="hidden" />

                                                {/* Container for both images */}
                                                <div className="absolute inset-0 flex items-center justify-center">
                                                      {/* Original Image */}
                                                      <div
                                                            className="absolute -mt-20 inset-0 flex items-center justify-center"
                                                            style={{
                                                                  clipPath: `polygon(${sliderPosition}% 0, 100% 0, 100% 100%, ${sliderPosition}% 100%)`,
                                                            }}
                                                      >
                                                            <img
                                                                  src={uploadedImage || "/placeholder.svg"}
                                                                  alt="Car Original"
                                                                  className="max-w-full max-h-full object-contain"
                                                                  draggable={false}
                                                            />
                                                      </div>

                                                      {/* Colored Image */}
                                                      {imageLoaded && (
                                                            <div
                                                                  className="absolute -mt-20 inset-0 flex items-center justify-center"
                                                                  style={{
                                                                        clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`,
                                                                  }}
                                                            >
                                                                  <img
                                                                        src={canvasRef.current?.toDataURL() || "/placeholder.svg"}
                                                                        alt="Car Colored"
                                                                        className="max-w-full max-h-full object-contain"
                                                                        draggable={false}
                                                                  />
                                                            </div>
                                                      )}
                                                </div>

                                                {/* Slider Line */}
                                                <div
                                                      className="absolute top-0 bottom-0 w-1 bg-white shadow-lg cursor-ew-resize z-10"
                                                      style={{ left: `${sliderPosition}%` }}
                                                >
                                                      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full shadow-md border-2 border-gray-300 flex items-center justify-center">
                                                            <div className="w-2 h-2 bg-gray-400 rounded-full" />
                                                      </div>
                                                </div>
                                          </>
                                    ) : (
                                          <div className="flex items-center justify-center h-full text-gray-500">
                                                <div className="text-center">
                                                      <p className="text-lg">Upload a car image to start designing</p>
                                                </div>
                                          </div>
                                    )}
                              </div>

                              {/* Bottom Controls */}
                              {/* <div className="flex gap-4 mt-6">
                                    <button
                                          onClick={() => fileInputRef.current?.click()}
                                          className="bg-orange-500 hover:bg-orange-600 text-white"
                                    >
                                          Upload Car Photo
                                    </button>

                                    <input
                                          placeholder="Describe the wrap style"
                                          value={wrapDescription}
                                          onChange={(e) => setWrapDescription(e.target.value)}
                                          className="flex-1"
                                    />

                                    <button className="btn-outline">Generate</button>
                              </div>

                              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" /> */}

                              {/* Controls */}
                              <div className="flex items-center w-220 h-12 gap-4 bg-white rounded-2xl shadow-lg p-4">
                                    {/* Upload Button */}
                                    <button
                                          onClick={() => fileInputRef.current?.click()}
                                          className="flex items-center gap-3 w-60 h-4 px-2  py-4 bg-gradient-to-r bg-gray-50  border-gray-200 border rounded-xl font-medium transition-all duration-200 shadow-md text-gray-800 hover:shadow-lg"
                                    >
                                          <Upload className="size-4 ml-6" />
                                          Upload Car Photo
                                    </button>

                                    {/* Description Input */}
                                    <div className="flex-1  relative ">
                                          <input
                                                type="text"
                                                placeholder="Describe the wrap style..."
                                                value={wrapDescription}
                                                onChange={(e) => setWrapDescription(e.target.value)}
                                                className=" px-6 w-120 h-8 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-400"
                                          />
                                    </div>

                                   <img src="../src/assets/Widgetsetting/Send.png" alt="" />
                              </div>

                              {/* Hidden File Input */}
                              <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageUpload}
                                    className="hidden"
                              />
                        
                        </div>
                  </div>

                  {/* Instructions */}
                  <div className="mt-8 text-center text-gray-600">
                        <p>
                              Select a color from the left panel, upload your car image, and drag the slider to preview the wrap effect!
                        </p>
                  </div>
            </div>
      )
}

export default function LivePreview() {
  return (
    <div className="w-full bg-white p-6 rounded-2xl shadow-md border">

      {/* Header Section */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Live Preview</h2>
        <div className="flex items-center gap-1">
          <span className="h-3 w-3 bg-red-500 rounded-full"></span>
          <span className="text-red-600 font-semibold">Live</span>
        </div>
      </div>

      {/* Preview Screen Container */}
      <div className="w-full rounded-xl overflow-hidden border bg-black">

        {/* -------- REGION 1 -------- */}
        <div className="relative w-full h-56">
          <img
            src="https://images.unsplash.com/photo-1518791841217-8f162f1e1131?q=80&w=1200&auto=format&fit=crop"
            alt="Flamingo"
            className="w-full h-full object-cover"
          />

          {/* Region Label */}
          <div className="absolute top-3 left-3 bg-red-600 text-white px-4 py-1 rounded-full text-sm">
            REGION 1
          </div>

          {/* ON Button */}
          <button className="absolute top-3 right-3 bg-green-600 text-white px-4 py-1 rounded-full text-sm">
            ON
          </button>

          {/* Content Box */}
          <div className="absolute inset-x-0 bottom-4 mx-4 bg-black/70 px-5 py-3 rounded-xl">
            <p className="text-white text-sm font-medium">Flamingo sjdjsj</p>
            <p className="text-gray-300 text-xs">3/3 • Playing</p>
          </div>
        </div>

        {/* -------- REGION 2 -------- */}
        <div className="relative w-full h-56 mt-2">
          <img
            src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop"
            alt="Technology motherboard"
            className="w-full h-full object-cover"
          />

          {/* Region Label */}
          <div className="absolute top-3 left-3 bg-red-600 text-white px-4 py-1 rounded-full text-sm">
            REGION 2
          </div>

          {/* ON Button */}
          <button className="absolute top-3 right-3 bg-green-600 text-white px-4 py-1 rounded-full text-sm">
            ON
          </button>

          {/* Content Box */}
          <div className="absolute inset-x-0 bottom-4 mx-4 bg-black/70 px-5 py-3 rounded-xl">
            <p className="text-white text-sm font-medium">Technology</p>
            <p className="text-gray-300 text-xs">3/3 • Playing</p>
          </div>

          {/* MEDIA Button */}
          <button className="absolute bottom-5 right-5 bg-red-700 text-white px-4 py-1 rounded-full text-sm">
            MEDIA
          </button>
        </div>
      </div>

      {/* Bottom Info Row */}
      <div className="flex justify-between text-gray-700 text-sm mt-5 px-2">
        <div className="flex gap-5">
          <span>• Grid: 2×1</span>
          <span>• Duration: 5 seconds</span>
          <span>• Effect: fade-in</span>
        </div>

        <span className="font-semibold">MORIX DISPLAY</span>
      </div>

    </div>
  );
}

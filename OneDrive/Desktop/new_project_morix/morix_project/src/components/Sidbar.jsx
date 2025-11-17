import React, { useState } from "react";

const Section = ({ title, children }) => (
  <div className="bg-white p-5 rounded-2xl shadow-sm border">
    <h2 className="text-gray-700 font-semibold mb-3 flex items-center gap-2 text-sm">
      <span className="w-1.5 h-4 bg-red-600 rounded"></span>
      {title}
    </h2>
    {children}
  </div>
);

export default function Sidebar() {
  const [tab, setTab] = useState("general");

  const [orientation, setOrientation] = useState("landscape");
  const [transition, setTransition] = useState("fade-in");
  const [duration, setDuration] = useState(5);
  const [durationUnit, setDurationUnit] = useState("seconds");
  const [contentMode, setContentMode] = useState("overwrite");
  const [imageMode, setImageMode] = useState("all-series");

  const [tickerEnabled, setTickerEnabled] = useState(true);
  const [tickerSource, setTickerSource] = useState("rss");
  const [tickerText, setTickerText] = useState("");
  const [tickerAnimation, setTickerAnimation] = useState("slide");
  const [fontSize, setFontSize] = useState(26);
  const [speed, setSpeed] = useState("medium");
  const [fontColor, setFontColor] = useState("#FFFFFF");
  const [bgColor, setBgColor] = useState("#000000");
  const [direction, setDirection] = useState("ltr");

  const [brandColor, setBrandColor] = useState("#D12027");
  const [watermark, setWatermark] = useState(true);
  const [wmText, setWmText] = useState("MORIX");
  const [wmPosition, setWmPosition] = useState("bottom-right");
  const [wmSize, setWmSize] = useState("medium");

  const OptionButton = ({ value, label }) => {
    const active = orientation === value;
    return (
      <button
        type="button"
        onClick={() => setOrientation(value)}
        className={
          `flex items-center justify-between w-full px-4 py-3 rounded-xl border transition ` +
          (active
            ? "border-red-500 bg-red-50 text-red-700"
            : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50")
        }
      >
        <span>{label}</span>
        <span
          className={
            `w-6 h-6 rounded-full border ` +
            (active ? "bg-red-500 border-red-500" : "bg-gray-200 border-gray-300")
          }
        />
      </button>
    );
  };

  const onSubmit = (e) => {
    e.preventDefault();
    console.log({
      orientation,
      transition,
      duration,
      durationUnit,
      contentMode,
      imageMode,
      ticker: {
        enabled: tickerEnabled,
        source: tickerSource,
        text: tickerText,
        animation: tickerAnimation,
        fontSize,
        speed,
        fontColor,
        bgColor,
        direction,
      },
      branding: {
        brandColor,
        watermark,
        text: wmText,
        position: wmPosition,
        size: wmSize,
      },
    });
  };

  return (
    <form
      onSubmit={onSubmit}
      className="w-[360px] bg-white p-6 shadow-lg overflow-y-auto space-y-6 border-r"
    >
      {/* Brand + quick actions */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-red-600">MORIX</h1>
          <p className="text-xs text-gray-500 -mt-1">Display Control Center</p>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center">⟳</button>
          <button type="button" className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center">⚙</button>
          <button type="button" className="w-9 h-9 rounded-full bg-red-600 text-white flex items-center justify-center">⏻</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setTab("general")}
          className={
            `px-4 py-2 rounded-full font-semibold ` +
            (tab === "general" ? "bg-red-600 text-white" : "border border-gray-300 text-gray-700")
          }
        >
          GENERAL
        </button>
        <button
          type="button"
          onClick={() => setTab("multi")}
          className={
            `px-4 py-2 rounded-full ` +
            (tab === "multi" ? "bg-red-600 text-white" : "border border-gray-300 text-gray-700")
          }
        >
          MULTI REGION
        </button>
      </div>

      {tab === "general" && (
        <div className="space-y-6">
          {/* Screen Orientation */}
          <Section title="Screen Orientation">
            <div className="grid gap-3">
              <OptionButton value="landscape" label="LANDSCAPE" />
              <OptionButton value="portrait" label="PORTRAIT" />
              <OptionButton value="reverse-landscape" label="REVERSE LANDSCAPE" />
              <OptionButton value="reverse-portrait" label="REVERSE PORTRAIT" />
            </div>
          </Section>

          {/* Transition Effect */}
          <Section title="Transition Effect">
            <select
              value={transition}
              onChange={(e) => setTransition(e.target.value)}
              className="w-full p-3 border rounded-xl bg-gray-50"
            >
              <option value="fade-in">Fade In</option>
              <option value="slide">Slide</option>
              <option value="none">None</option>
            </select>
          </Section>

          {/* Display Duration */}
          <Section title="Display Duration">
            <div className="grid grid-cols-[1fr_auto] gap-3">
              <input
                type="number"
                min={0}
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="w-full p-3 border rounded-xl bg-gray-50"
                placeholder="s"
              />
              <select
                value={durationUnit}
                onChange={(e) => setDurationUnit(e.target.value)}
                className="p-3 border rounded-xl bg-gray-50"
              >
                <option value="seconds">Seconds</option>
                <option value="minutes">Minutes</option>
              </select>
            </div>
          </Section>

          {/* Content Mode */}
          <Section title="Content Mode">
            <select
              value={contentMode}
              onChange={(e) => setContentMode(e.target.value)}
              className="w-full p-3 border rounded-xl bg-gray-50"
            >
              <option value="overwrite">Overwrite</option>
              <option value="append">Append</option>
              <option value="merge">Merge</option>
            </select>
          </Section>

          {/* Image Display Mode */}
          <Section title="Image Display Mode">
            <select
              value={imageMode}
              onChange={(e) => setImageMode(e.target.value)}
              className="w-full p-3 border rounded-xl bg-gray-50"
            >
              <option value="all-series">All Series</option>
              <option value="featured">Featured Only</option>
              <option value="selected">Selected Series</option>
            </select>
          </Section>

          {/* Ticker Settings */}
          <Section title="Ticker settings">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-600">Enable</span>
              <button
                type="button"
                onClick={() => setTickerEnabled((v) => !v)}
                className={`w-10 h-6 rounded-full border transition ${tickerEnabled ? "bg-red-500 border-red-500" : "bg-gray-300 border-gray-300"}`}
                aria-pressed={tickerEnabled}
              />
            </div>
            <div className="grid gap-3">
              <label className="text-xs text-gray-500">Source</label>
              <select
                value={tickerSource}
                onChange={(e) => setTickerSource(e.target.value)}
                className="w-full p-3 border rounded-xl bg-gray-50"
              >
                <option value="rss">RSS feed</option>
                <option value="custom">Custom</option>
              </select>

              <label className="text-xs text-gray-500">Ticker text</label>
              <input
                type="text"
                value={tickerText}
                onChange={(e) => setTickerText(e.target.value)}
                placeholder="Enter ticker text..."
                className="w-full p-3 border rounded-xl bg-gray-50"
              />

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-gray-500">Animation</label>
                  <select
                    value={tickerAnimation}
                    onChange={(e) => setTickerAnimation(e.target.value)}
                    className="w-full p-3 border rounded-xl bg-gray-50"
                  >
                    <option value="slide">Slide</option>
                    <option value="scroll">Scroll</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-500">speed</label>
                  <select
                    value={speed}
                    onChange={(e) => setSpeed(e.target.value)}
                    className="w-full p-3 border rounded-xl bg-gray-50"
                  >
                    <option value="slow">Slow</option>
                    <option value="medium">Medium</option>
                    <option value="fast">Fast</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-gray-500">Font size</label>
                  <input
                    type="number"
                    min={8}
                    max={72}
                    value={fontSize}
                    onChange={(e) => setFontSize(Number(e.target.value))}
                    className="w-full p-3 border rounded-xl bg-gray-50"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500">Direction</label>
                  <select
                    value={direction}
                    onChange={(e) => setDirection(e.target.value)}
                    className="w-full p-3 border rounded-xl bg-gray-50"
                  >
                    <option value="ltr">Left to Right</option>
                    <option value="rtl">Right to Left</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-gray-500">Font color</label>
                  <input
                    type="color"
                    value={fontColor}
                    onChange={(e) => setFontColor(e.target.value)}
                    className="w-full h-10 border rounded-xl"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500">BG color</label>
                  <input
                    type="color"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="w-full h-10 border rounded-xl"
                  />
                </div>
              </div>
            </div>
          </Section>

          {/* Theme & Branding */}
          <Section title="Theme & Branding">
            <div className="grid gap-3">
              <label className="text-xs text-gray-500">Brand Color</label>
              <div className="grid grid-cols-[40px_1fr] gap-3">
                <input
                  type="color"
                  value={brandColor}
                  onChange={(e) => setBrandColor(e.target.value)}
                  className="w-10 h-10 border rounded-xl"
                />
                <input
                  type="text"
                  value={brandColor}
                  onChange={(e) => setBrandColor(e.target.value)}
                  className="w-full p-3 border rounded-xl bg-gray-50"
                />
              </div>

              <div className="flex items-center justify-between">
                <label className="text-sm text-gray-600">Watermark</label>
                <button
                  type="button"
                  onClick={() => setWatermark((v) => !v)}
                  className={`w-10 h-6 rounded-full border transition ${watermark ? "bg-red-500 border-red-500" : "bg-gray-300 border-gray-300"}`}
                  aria-pressed={watermark}
                />
              </div>

              <label className="text-xs text-gray-500">Text</label>
              <input
                type="text"
                value={wmText}
                onChange={(e) => setWmText(e.target.value)}
                className="w-full p-3 border rounded-xl bg-gray-50"
              />

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-gray-500">Position</label>
                  <select
                    value={wmPosition}
                    onChange={(e) => setWmPosition(e.target.value)}
                    className="w-full p-3 border rounded-xl bg-gray-50"
                  >
                    <option value="bottom-right">Bottom Right</option>
                    <option value="bottom-left">Bottom Left</option>
                    <option value="top-right">Top Right</option>
                    <option value="top-left">Top Left</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-500">Size</label>
                  <select
                    value={wmSize}
                    onChange={(e) => setWmSize(e.target.value)}
                    className="w-full p-3 border rounded-xl bg-gray-50"
                  >
                    <option value="small">Small</option>
                    <option value="medium">Medium</option>
                    <option value="large">Large</option>
                  </select>
                </div>
              </div>
            </div>
          </Section>

          {/* Update Settings */}
          <button
            type="submit"
            className="w-full bg-red-600 text-white py-3 rounded-xl font-semibold"
          >
            UPDATE SETTINGS
          </button>
        </div>
      )}
    </form>
  );
}
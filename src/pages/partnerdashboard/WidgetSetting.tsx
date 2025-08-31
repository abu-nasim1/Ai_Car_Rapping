import { useState } from 'react';
import { Download, Upload, Copy, Palette, Code, Save } from 'lucide-react';
import WidgetPreview from '@/components/WidgetPreview';


function WidgetSetting() {
  const [title, setTitle] = useState('');
  const [primaryColor, setPrimaryColor] = useState('#3B82F6');
  const [accentColor, setAccentColor] = useState('#071725');
  const [roundness, setRoundness] = useState('no-round');
  const [useDefaultBackground, setUseDefaultBackground] = useState(true);
  const [embedCode] = useState('<script src="https://wrapmyride.ai/widget.js" data-widget="YOUR_WIDGET_ID"></script>');

  type LeadFieldKey = 'name' | 'email' | 'phone' | 'location' | 'carName' | 'customMessage';

  const [leadFields, setLeadFields] = useState<Record<LeadFieldKey, boolean>>({
    name: true,
    email: true,
    phone: false,
    location: false,
    carName: false,
    customMessage: false
  });

  const handleFieldChange = (field: LeadFieldKey) => {
    setLeadFields(prev => ({
      ...prev,
      [field]: !prev[field]
    }));
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(embedCode);
  };
  // @ts-ignore
  const getRoundnessClass = () => {
    switch (roundness) {
      case 'medium': return 'rounded-md';
      case 'full': return 'rounded-full';
      default: return 'rounded-none';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 mx-auto px-4 sm:px-6 sm:-ml-6 lg:-ml-10">
      {/* Header */}
      <div className="pt-6 pb-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">Dashboard Overview</h1>
            <p className="text-sm sm:text-base text-gray-600">Welcome back, Apex Auto Wraps! Here's a quick look at your performance.</p>
          </div>
          <button className="bg-gray-800 text-white min-w-max px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-700 w-full sm:w-auto lg:w-84 h-full sm:h-auto lg:h-14 justify-center">
            <Download className="w-4 h-4" />
            <span className="text-sm sm:text-base">DOWNLOAD LEADS REPORT</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 pb-6">
        {/* Left Panel */}
        <div className="w-full lg:w-1/3 space-y-6">
          {/* Branding Section */}
          <div className="bg-white h-[546px] rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
            <div className="flex items-center gap-2 mb-4">
              <img src="../src/assets/WidgetSetting/Icon 5/branding.png" alt="" className="w-5 h-5" />
              <h2 className="text-lg font-bold text-black">Branding</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 py-3">Business Logo</label>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                  <img src="../src/assets/WidgetSetting/Icon 5/image.png" alt="" />
                  <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                    <Upload size={16} />
                    Upload Logo
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 py-3 sm:py-6">Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter widget title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 py-3 mb-2">Custom Background</label>
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full"></div>
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-red-500 rounded-full"></div>
                  <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                    <Upload size={16} />
                    Upload Background
                  </button>
                </div>

                <label className="flex items-center pt-4 sm:pt-6 gap-2">
                  <button
                    type="button"
                    onClick={() => setUseDefaultBackground(!useDefaultBackground)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${useDefaultBackground ? 'bg-yellow-300' : 'bg-gray-200'}`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-black transition-transform ${useDefaultBackground ? 'translate-x-6' : 'translate-x-1'}`}
                    />
                  </button>
                  <span className="text-sm text-gray-700">Use Default Background</span>
                </label>
              </div>
            </div>
          </div>

          {/* Appearance Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
            <div className="flex items-center gap-2 mb-4">
              <Palette size={20} className="text-gray-700" />
              <h2 className="text-lg font-semibold text-gray-900">Appearance</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 py-4">Primary Color</label>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full border-2 border-white shadow-md cursor-pointer"
                    style={{ backgroundColor: primaryColor }}
                    onClick={() => document.getElementById('primary-color')?.click()}
                  ></div>
                  <input
                    id="primary-color"
                    type="color"
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    className="hidden"
                  />
                  <span className="text-sm text-gray-600 font-mono">{primaryColor}</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Accent Color</label>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full border-2 border-white shadow-md cursor-pointer"
                    style={{ backgroundColor: accentColor }}
                    onClick={() => document.getElementById('accent-color')?.click()}
                  ></div>
                  <input
                    id="accent-color"
                    type="color"
                    value={accentColor}
                    onChange={(e) => setAccentColor(e.target.value)}
                    className="hidden"
                  />
                  <span className="text-sm text-gray-600 font-mono">{accentColor}</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700  py-3">Roundness</label>
                <div className="flex flex-wrap gap-2">
                  {[
                    { value: 'no-round', label: 'No Round' },
                    { value: 'medium', label: 'Medium' },
                    { value: 'full', label: 'Full' }
                  ].map((option) => (
                    <label key={option.value} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="roundness"
                        value={option.value}
                        checked={roundness === option.value}
                        onChange={(e) => setRoundness(e.target.value)}
                        className="text-blue-500 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Lead Capture Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
            <div className="flex items-center gap-2 mb-4">
              <img src="../src/assets/WidgetSetting/Icon 5/archive.png" alt="" className="w-5 h-5" />
              <h2 className="text-lg font-semibold text-gray-900">Lead Capture</h2>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-4">Which fields are required?</p>
              <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-1 gap-3">
                {[
                  { key: 'name', label: 'Name' },
                  { key: 'email', label: 'Email' },
                  { key: 'phone', label: 'Phone(Optional)' },
                  { key: 'location', label: 'Location' },
                  { key: 'carName', label: 'Car Name' },
                  { key: 'customMessage', label: 'Custom Message' }
                ].map((field) => (
                  <label key={field.key} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={leadFields[field.key as keyof typeof leadFields]}
                      onChange={() => handleFieldChange(field.key as LeadFieldKey)}
                      className="rounded border-gray-300 text-blue-500 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">{field.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        {/* Widget Preview */}
        <div className="w-full lg:w-2/3 space-y-6">

          {/* <div className="bg-white  rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-semibold text-gray-900">Widget Preview</h2>
              </div>
              <div className="flex items-center gap-2">
                <button className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm hover:bg-gray-200 transition-colors">
                  Publish Update
                </button>
                <button className="p-1 hover:bg-gray-100 rounded">
                  <Settings size={16} className="text-gray-500" />
                </button>
              </div>
            </div>

            <div className="border-2 border-gray-200 rounded-lg p-4 sm:p-8 bg-gray-50">
              <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 mx-auto max-w-2xl">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4 sm:mb-6">
                  <div className="text-red-500 font-bold text-lg sm:text-xl">wrapmyride.ai</div>
                  <div className="text-xs sm:text-sm text-gray-500">Select A Color</div>
                </div>

                <div className="relative mb-4 sm:mb-6">
                  <img
                    src="https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Sports car"
                    className={`w-full h-40 sm:h-48 object-cover ${getRoundnessClass()}`}
                  />
                </div>

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4">
                  <div className="flex gap-2">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: primaryColor }}></div>
                    <div className="w-4 h-4 rounded-full bg-blue-400"></div>
                    <div className="w-4 h-4 rounded-full bg-yellow-400"></div>
                    <div className="w-4 h-4 rounded-full bg-black"></div>
                  </div>
                  <div className="text-xs sm:text-sm text-gray-500">
                    <span className="text-orange-500">■</span> Upload your car
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-xs sm:text-sm text-gray-600 mb-2">Visualize your car instantly</div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full mx-auto"></div>
                </div>
              </div>
            </div>
          </div>  */}
          <WidgetPreview />

          {/* Embed Code Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
            <div className="flex items-center gap-2 mb-4">
              <Code size={20} className="text-gray-700" />
              <h2 className="text-lg font-semibold text-gray-900">Your Embed Code</h2>
            </div>

            <p className="text-sm text-gray-600 mb-4">
              Copy and paste this code into your website HTML where you want the visualizer to appear. It's compatible with most CMS platforms.
            </p>

            <p className='underline pb-4 text-sm sm:text-base'>Read our detailed embeding guide</p>

            <div className="relative">
              <pre className="bg-gray-50 border h-26 border-gray-200 rounded-lg p-3 sm:p-4 text-xs sm:text-sm text-gray-800 overflow-x-auto">
                <code>{embedCode}</code>
              </pre>
            </div>
            <button
              onClick={copyToClipboard}
              className="mt-4 sm:mt-6 flex items-center justify-center gap-1 px-4 py-2 sm:px-6 sm:py-3 bg-gray-800 text-white rounded-full text-sm sm:text-base hover:bg-gray-700 transition-colors w-full sm:w-auto"
            >
              <Copy size={16} />
              Copy
            </button>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="pb-10 flex justify-center lg:justify-start">
        <button className="bg-gray-800 text-white px-6 py-3 rounded-full flex items-center gap-2 hover:bg-gray-700 transition-colors shadow-lg">
          <Save size={16} />
          Save Changes
        </button>
      </div>
    </div>
  );
}

export default WidgetSetting;

import { useState } from "react";
import { FiChevronRight, FiMoon, FiGlobe, FiShield, FiBell, FiMail, FiMonitor, FiSmartphone } from "react-icons/fi";

export default function Settings() {
  const [appearance, setAppearance] = useState("Light");
  const [language, setLanguage] = useState("English");

  const [twoFA, setTwoFA] = useState(true);
  const [mobileNotif, setMobileNotif] = useState(true);
  const [desktopNotif, setDesktopNotif] = useState(true);
  const [emailNotif, setEmailNotif] = useState(true);

  return (
    <div className="flex-1 p-8 bg-gray-50/50 min-h-screen w-full font-sans">
      {/* HEADER */}
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
        <p className="text-gray-500 mb-8">Manage your account preferences and notification settings.</p>

        <div className="space-y-8">
          
          {/* SECTION: GENERAL */}
          <section>
            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4 ml-1">General Appearance</h2>
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden divide-y divide-gray-100">
              {/* <SettingRow 
                icon={<FiMoon className="text-purple-500" />}
                title="Appearance"
                description="Customize how your theme looks on your device"
                action={
                  <button className="flex items-center gap-2 px-4 py-1.5 bg-gray-50 border border-gray-200 rounded-full text-sm font-medium hover:bg-gray-100 transition">
                    {appearance} <FiChevronRight size={14} />
                  </button>
                }
              /> */}
              <SettingRow 
                icon={<FiGlobe className="text-blue-500" />}
                title="Language"
                description="Select your preferred language"
                action={
                  <button className="flex items-center gap-2 px-4 py-1.5 bg-gray-50 border border-gray-200 rounded-full text-sm font-medium hover:bg-gray-100 transition">
                    {language} <FiChevronRight size={14} />
                  </button>
                }
              />
            </div>
          </section>

          {/* SECTION: SECURITY */}
          <section>
            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4 ml-1">Security</h2>
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden divide-y divide-gray-100">
              <SettingRow 
                icon={<FiShield className="text-red-500" />}
                title="Two-factor Authentication"
                description="Keep your account secure by enabling 2FA via mail"
                action={<Toggle enabled={twoFA} setEnabled={setTwoFA} />}
              />
            </div>
          </section>

          {/* SECTION: NOTIFICATIONS */}
          <section>
            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4 ml-1">Notification Preferences</h2>
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden divide-y divide-gray-100">
              <SettingRow 
                icon={<FiSmartphone className="text-orange-500" />}
                title="Mobile Push Notifications"
                description="Receive alerts on your mobile device"
                action={<Toggle enabled={mobileNotif} setEnabled={setMobileNotif} />}
              />
              <SettingRow 
                icon={<FiMonitor className="text-indigo-500" />}
                title="Desktop Notifications"
                description="Receive push notifications on your browser"
                action={<Toggle enabled={desktopNotif} setEnabled={setDesktopNotif} />}
              />
              <SettingRow 
                icon={<FiMail className="text-emerald-500" />}
                title="Email Notifications"
                description="Weekly updates and security alerts"
                action={<Toggle enabled={emailNotif} setEnabled={setEmailNotif} />}
              />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

/* ---- REUSABLE SETTING ROW COMPONENT ---- */
function SettingRow({ icon, title, description, action }: { icon: any, title: string, description: string, action: any }) {
  return (
    <div className="flex justify-between items-center px-6 py-5 hover:bg-gray-50/50 transition duration-200 group">
      <div className="flex items-start gap-4">
        <div className="mt-1 p-2 bg-gray-50 rounded-lg group-hover:bg-white transition shadow-sm border border-gray-100">
          {icon}
        </div>
        <div>
          <p className="font-semibold text-gray-800">{title}</p>
          <p className="text-gray-500 text-sm">{description}</p>
        </div>
      </div>
      <div>{action}</div>
    </div>
  );
}

/* ---- CUSTOM TOGGLE COMPONENT ---- */
function Toggle({ enabled, setEnabled }: { enabled: boolean; setEnabled: any }) {
  return (
    <button
      onClick={() => setEnabled(!enabled)}
      className={`w-12 h-6 rounded-full flex items-center px-1 transition-all duration-300 shadow-inner ${
        enabled ? "bg-red-500" : "bg-gray-300"
      }`}
    >
      <span
        className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform duration-300 ${
          enabled ? "translate-x-6" : "translate-x-0"
        }`}
      ></span>
    </button>
  );
}
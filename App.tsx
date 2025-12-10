import React, { useState, useEffect, useRef } from 'react';
import { View, ChatMessage, MacConfig, ServerStatus } from './types';
import { sendMessageToGemini } from './services/geminiService';
import { 
  Terminal, 
  Settings, 
  BookOpen, 
  MessageSquare, 
  Server, 
  Download, 
  Cpu, 
  Monitor,
  Command,
  ChevronRight,
  Play
} from './components/Icons';

// --- Helper Components ---

const SidebarItem = ({ 
  icon: Icon, 
  label, 
  active, 
  onClick 
}: { 
  icon: React.ElementType, 
  label: string, 
  active: boolean, 
  onClick: () => void 
}) => (
  <button
    onClick={onClick}
    className={`flex items-center w-full px-4 py-3 mb-2 rounded-lg transition-all duration-200 group ${
      active 
        ? 'bg-cyan-900/40 text-cyan-300 border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.15)]' 
        : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
    }`}
  >
    <Icon className={`w-5 h-5 mr-3 ${active ? 'text-cyan-400' : 'text-slate-500 group-hover:text-slate-300'}`} />
    <span className="font-medium text-sm">{label}</span>
    {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />}
  </button>
);

const Card: React.FC<{ children?: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <div className={`bg-slate-900/60 backdrop-blur-md border border-slate-700/50 rounded-xl p-6 ${className}`}>
    {children}
  </div>
);

const StatusBadge = ({ status }: { status: ServerStatus['status'] }) => {
  const colors = {
    Online: 'bg-green-500/10 text-green-400 border-green-500/20',
    Offline: 'bg-red-500/10 text-red-400 border-red-500/20',
    Maintenance: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  };
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${colors[status]} flex items-center gap-1.5`}>
      <span className={`w-1.5 h-1.5 rounded-full ${status === 'Online' ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`} />
      {status}
    </span>
  );
};

// --- Main Views ---

const DashboardView = () => {
  const [realms] = useState<ServerStatus[]>([
    { name: 'Warmane (Icecrown)', status: 'Online', players: 11453, latency: 45 },
    { name: 'Warmane (Lordaeron)', status: 'Online', players: 5231, latency: 42 },
    { name: 'Winterspring Local', status: 'Offline', players: 0, latency: 0 },
  ]);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="relative overflow-hidden rounded-2xl border border-cyan-500/20 bg-gradient-to-r from-slate-900 to-slate-800 shadow-2xl">
        <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
          <Command size={200} className="text-cyan-400 transform rotate-12" />
        </div>
        <div className="p-8 relative z-10">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-medium mb-4">
            <span className="mr-2">✨</span> Winterspring Protocol Active
          </div>
          <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">
            Warmane for <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">macOS</span>
          </h1>
          <p className="text-slate-400 max-w-xl text-lg mb-6">
            Configure, patch, and optimize the modern World of Warcraft client to play 3.3.5a on Apple Silicon.
          </p>
          <div className="flex gap-3">
             <button className="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg font-medium transition-colors shadow-lg shadow-cyan-900/20 flex items-center gap-2">
              <Play className="w-4 h-4" /> Launch Proxy
             </button>
             <button className="px-6 py-2.5 bg-slate-700/50 hover:bg-slate-700 text-white rounded-lg font-medium transition-colors border border-slate-600">
              Read Guide
             </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
           <h2 className="text-xl font-semibold text-white flex items-center gap-2">
             <Server className="w-5 h-5 text-cyan-400" /> Realm Status
           </h2>
           <div className="grid gap-4">
             {realms.map((realm) => (
               <Card key={realm.name} className="flex items-center justify-between py-4 group hover:border-cyan-500/30 transition-colors">
                 <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center border border-slate-700 group-hover:border-cyan-500/20">
                     <Monitor className="w-5 h-5 text-slate-400 group-hover:text-cyan-400" />
                   </div>
                   <div>
                     <h3 className="font-medium text-white">{realm.name}</h3>
                     <p className="text-xs text-slate-500">Protocol 3.3.5a (12340)</p>
                   </div>
                 </div>
                 <div className="text-right flex items-center gap-6">
                    <div className="hidden sm:block">
                      <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Players</p>
                      <p className="text-sm font-mono text-white">{realm.players.toLocaleString()}</p>
                    </div>
                    <div className="hidden sm:block">
                      <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Latency</p>
                      <p className="text-sm font-mono text-green-400">{realm.latency}ms</p>
                    </div>
                    <StatusBadge status={realm.status} />
                 </div>
               </Card>
             ))}
           </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-white flex items-center gap-2">
            <Download className="w-5 h-5 text-cyan-400" /> Quick Resources
          </h2>
          <Card className="h-full space-y-4">
            <div className="space-y-3">
              {[
                { label: 'Download Hermes Proxy', size: '12 MB', v: 'v1.4.2' },
                { label: 'Arctium WoW Launcher', size: '45 MB', v: 'Classic' },
                { label: 'Warmane Connection Patcher', size: '2 MB', v: 'Beta' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-cyan-500/30 cursor-pointer transition-colors group">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-slate-200 group-hover:text-cyan-300">{item.label}</span>
                    <span className="text-xs text-slate-500">{item.v} • {item.size}</span>
                  </div>
                  <Download className="w-4 h-4 text-slate-500 group-hover:text-cyan-400" />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

const GuideView = () => (
  <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div className="mb-8">
      <h1 className="text-3xl font-bold text-white mb-2">Installation Guide</h1>
      <p className="text-slate-400">
        How to run Warmane (3.3.5a) using the modern Mac client (10.x.x) via Winterspring/Hermes.
      </p>
    </div>

    {[
      {
        step: 1,
        title: "Download Modern Client",
        desc: "You need a specific build of the modern macOS client that supports the proxy hook.",
        content: "Download the World of Warcraft 10.1.7 (or compatible) client. Do NOT use the official Battle.net launcher as it will update the game to a version that breaks the proxy."
      },
      {
        step: 2,
        title: "Install Hermes Proxy",
        desc: "The bridge between the modern client packets and the 3.3.5a server.",
        content: "Extract 'HermesProxy.zip' to your Applications folder. Ensure you grant it executable permissions via terminal: `chmod +x HermesProxy`."
      },
      {
        step: 3,
        title: "Configure Realmlist",
        desc: "Redirecting traffic to localhost.",
        content: "In your modern client's `WTF/Config.wtf` file, set the realmlist to `127.0.0.1`. The Proxy will handle the actual connection to Warmane."
      },
      {
        step: 4,
        title: "Launch",
        desc: "The startup sequence is critical.",
        content: "1. Start Hermes Proxy.\n2. Wait for 'Ready to accept connections'.\n3. Launch 'World of Warcraft.app' directly (or via Arctium)."
      }
    ].map((item) => (
      <Card key={item.step} className="group hover:border-cyan-500/40 transition-all">
        <div className="flex gap-4">
          <div className="flex-shrink-0 w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-xl text-cyan-400 group-hover:scale-110 transition-transform shadow-[0_0_10px_rgba(34,211,238,0.1)]">
            {item.step}
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-white">{item.title}</h3>
            <p className="text-cyan-200/80 font-medium text-sm">{item.desc}</p>
            <p className="text-slate-400 text-sm leading-relaxed whitespace-pre-line">{item.content}</p>
          </div>
        </div>
      </Card>
    ))}
  </div>
);

const ConfigGeneratorView = () => {
  const [config, setConfig] = useState<MacConfig>({
    architecture: 'ARM64',
    resolution: '2560x1440',
    renderScale: 1,
    useMetal: true,
    windowed: true,
    realmlist: 'logon.warmane.com'
  });

  const generatedConfig = `
# Winterspring / Hermes Generated Config
SET portal "${config.realmlist}"
SET textLocale "enUS"
SET audioLocale "enUS"
SET agentUID "wow"
${config.useMetal ? 'SET gxApi "MTL"' : 'SET gxApi "GL"'}
${config.architecture === 'ARM64' ? 'SET gxAdapter "Apple M1/M2/M3"' : ''}
SET gxWindow "${config.windowed ? '1' : '0'}"
SET gxMaximize "1"
SET graphicsQuality "7"
SET raidGraphicsQuality "5"
SET ResampleQuality "${config.renderScale}"
  `.trim();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Config Generator</h1>
          <p className="text-slate-400">Generate an optimized <code className="bg-slate-800 px-1 py-0.5 rounded text-cyan-300">Config.wtf</code> for Apple Silicon.</p>
        </div>

        <Card className="space-y-6">
          <div className="space-y-4">
            <label className="block">
              <span className="text-sm font-medium text-slate-300 mb-1 block">Architecture</span>
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setConfig({...config, architecture: 'ARM64'})}
                  className={`py-3 px-4 rounded-lg border text-sm font-medium transition-all flex items-center justify-center gap-2 ${config.architecture === 'ARM64' ? 'bg-cyan-900/40 border-cyan-500/50 text-cyan-300' : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700'}`}
                >
                  <Cpu className="w-4 h-4" /> Apple Silicon (M1/M2/M3)
                </button>
                <button 
                  onClick={() => setConfig({...config, architecture: 'INTEL'})}
                  className={`py-3 px-4 rounded-lg border text-sm font-medium transition-all flex items-center justify-center gap-2 ${config.architecture === 'INTEL' ? 'bg-cyan-900/40 border-cyan-500/50 text-cyan-300' : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700'}`}
                >
                  <Cpu className="w-4 h-4" /> Intel Mac
                </button>
              </div>
            </label>

            <div className="grid grid-cols-2 gap-4">
               <label className="block">
                <span className="text-sm font-medium text-slate-300 mb-2 block">Graphics API</span>
                <select 
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                  value={config.useMetal ? 'Metal' : 'OpenGL'}
                  onChange={(e) => setConfig({...config, useMetal: e.target.value === 'Metal'})}
                >
                  <option value="Metal">Metal (Recommended)</option>
                  <option value="OpenGL">OpenGL (Legacy)</option>
                </select>
              </label>
              
              <label className="block">
                <span className="text-sm font-medium text-slate-300 mb-2 block">Render Scale</span>
                <input 
                  type="number" 
                  step="0.1"
                  min="0.5"
                  max="2.0"
                  value={config.renderScale}
                  onChange={(e) => setConfig({...config, renderScale: parseFloat(e.target.value)})}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                />
              </label>
            </div>

            <label className="block">
              <span className="text-sm font-medium text-slate-300 mb-2 block">Target Realm</span>
              <input 
                type="text" 
                value={config.realmlist}
                onChange={(e) => setConfig({...config, realmlist: e.target.value})}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
              />
            </label>
            
            <div className="flex items-center gap-3 p-3 bg-blue-900/20 border border-blue-500/20 rounded-lg">
               <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
               <p className="text-xs text-blue-200">
                 Note: For Winterspring/Hermes, usually you set the realmlist to 127.0.0.1 in the generated file, but configure the proxy itself to connect to {config.realmlist}.
               </p>
            </div>
          </div>
        </Card>
      </div>

      <div className="flex flex-col h-full">
         <h2 className="text-xl font-semibold text-white mb-3 flex items-center gap-2">
            <Terminal className="w-5 h-5 text-cyan-400" /> Output
         </h2>
         <div className="flex-1 bg-slate-950 rounded-xl border border-slate-800 p-4 font-mono text-sm relative overflow-hidden shadow-inner">
           <div className="absolute top-0 right-0 p-2">
             <button 
               onClick={() => navigator.clipboard.writeText(generatedConfig)}
               className="text-xs bg-slate-800 hover:bg-slate-700 text-cyan-400 px-3 py-1.5 rounded border border-slate-700 transition-colors"
             >
               Copy Text
             </button>
           </div>
           <pre className="text-slate-300 whitespace-pre-wrap pt-6">{generatedConfig}</pre>
         </div>
         <p className="text-xs text-slate-500 mt-2 text-center">
           Paste this content into <code>/Applications/World of Warcraft/WTF/Config.wtf</code>
         </p>
      </div>
    </div>
  );
};

const ChatView = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Greetings, traveler. I am the Winterspring Technomancer. I can assist you with setting up WoW 3.3.5a on your Mac, troubleshooting Metal API errors, or configuring Hermes Proxy. How may I aid you?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const stream = await sendMessageToGemini(userMsg.text);
      
      const modelMsgId = (Date.now() + 1).toString();
      setMessages(prev => [...prev, {
        id: modelMsgId,
        role: 'model',
        text: '', // Start empty
        timestamp: new Date()
      }]);

      let fullText = '';
      for await (const chunk of stream) {
        fullText += chunk;
        setMessages(prev => prev.map(msg => 
          msg.id === modelMsgId ? { ...msg, text: fullText } : msg
        ));
      }

    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col animate-in fade-in zoom-in-95 duration-300">
      <div className="flex-1 bg-slate-900/60 backdrop-blur-md rounded-t-xl border border-slate-700/50 p-6 overflow-y-auto space-y-6">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] rounded-2xl p-4 ${
              msg.role === 'user' 
                ? 'bg-cyan-600/90 text-white shadow-lg shadow-cyan-900/20 rounded-tr-sm' 
                : 'bg-slate-800/90 text-slate-200 border border-slate-700/50 rounded-tl-sm'
            }`}>
              {msg.role === 'model' && (
                <div className="flex items-center gap-2 mb-2 text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                  <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_cyan]" />
                  Technomancer AI
                </div>
              )}
              <div className="prose prose-invert prose-sm whitespace-pre-wrap leading-relaxed">
                {msg.text}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
             <div className="bg-slate-800/50 rounded-2xl p-4 flex gap-2 items-center border border-slate-700/30">
               <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
               <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
               <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="bg-slate-800 border-t border-slate-700 p-4 rounded-b-xl flex gap-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask about Hermes setup, graphic glitches, or connection issues..."
          className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 placeholder-slate-500"
          disabled={isLoading}
        />
        <button
          onClick={handleSend}
          disabled={isLoading || !input.trim()}
          className="bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2 shadow-lg shadow-cyan-900/20"
        >
          Send <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

// --- Main App Shell ---

export default function App() {
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);

  return (
    <div className="min-h-screen flex bg-[#0f172a] text-slate-200 selection:bg-cyan-500/30">
      {/* Sidebar */}
      <div className="w-72 bg-slate-900 border-r border-slate-800 flex flex-col p-4 fixed h-full z-20">
        <div className="mb-8 px-4 flex items-center gap-3">
           <div className="w-8 h-8 rounded bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.4)]">
             <span className="font-bold text-white text-lg">W</span>
           </div>
           <h1 className="text-xl font-bold tracking-tight text-white">Winterspring</h1>
        </div>

        <nav className="flex-1 space-y-1">
          <SidebarItem 
            icon={Monitor} 
            label="Dashboard" 
            active={currentView === View.DASHBOARD} 
            onClick={() => setCurrentView(View.DASHBOARD)} 
          />
          <SidebarItem 
            icon={BookOpen} 
            label="Setup Guide" 
            active={currentView === View.GUIDE} 
            onClick={() => setCurrentView(View.GUIDE)} 
          />
          <SidebarItem 
            icon={Settings} 
            label="Config Generator" 
            active={currentView === View.CONFIG_GEN} 
            onClick={() => setCurrentView(View.CONFIG_GEN)} 
          />
          <SidebarItem 
            icon={MessageSquare} 
            label="AI Support" 
            active={currentView === View.AI_SUPPORT} 
            onClick={() => setCurrentView(View.AI_SUPPORT)} 
          />
        </nav>

        <div className="mt-auto pt-6 border-t border-slate-800">
           <div className="px-4 py-3 bg-slate-800/50 rounded-lg border border-slate-700/50">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-semibold text-slate-300">System Ready</span>
              </div>
              <p className="text-[10px] text-slate-500">
                v2.1.0 • Apple Silicon Supported
              </p>
           </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 ml-72 p-8 relative overflow-hidden min-h-screen">
        {/* Background Ambient Effects */}
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-700/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          {currentView === View.DASHBOARD && <DashboardView />}
          {currentView === View.GUIDE && <GuideView />}
          {currentView === View.CONFIG_GEN && <ConfigGeneratorView />}
          {currentView === View.AI_SUPPORT && <ChatView />}
        </div>
      </main>
    </div>
  );
}
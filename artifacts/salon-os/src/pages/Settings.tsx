import { motion, AnimatePresence } from 'framer-motion';
import {
  Scissors, ArrowLeft, User, MessageSquare, CheckCircle2,
  Send, Eye, EyeOff, Save, AlertCircle, Loader2, ExternalLink,
} from 'lucide-react';
import { Link } from 'wouter';
import { useState, useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import {
  useGetSettings,
  useUpdateSettings,
  useTestWhatsappConfig,
  getGetSettingsQueryKey,
} from '@workspace/api-client-react';

type Tab = 'profile' | 'whatsapp';

export default function Settings() {
  const [tab, setTab] = useState<Tab>('profile');
  const [showToken, setShowToken] = useState(false);
  const [saved, setSaved] = useState<Tab | null>(null);
  const [testTo, setTestTo] = useState('');
  const [testResult, setTestResult] = useState<{ success: boolean; msg: string } | null>(null);

  const { data: settings, isLoading } = useGetSettings();
  const updateSettings = useUpdateSettings();
  const sendTest = useTestWhatsappConfig();

  // Profile form state
  const [profile, setProfile] = useState({
    salonName: '', adminName: '', adminEmail: '', adminPhone: '',
  });

  // WhatsApp form state
  const [wa, setWa] = useState({
    twilioAccountSid: '', twilioAuthToken: '', whatsappFrom: '',
  });

  // Seed form from fetched settings
  useEffect(() => {
    if (!settings) return;
    setProfile({
      salonName: settings.salonName,
      adminName: settings.adminName,
      adminEmail: settings.adminEmail,
      adminPhone: settings.adminPhone,
    });
    setWa((prev) => ({
      ...prev,
      twilioAccountSid: settings.twilioAccountSid,
      whatsappFrom: settings.whatsappFrom,
      // Never pre-fill auth token — it's write-only
    }));
  }, [settings]);

  const handleSaveProfile = async () => {
    setSaved(null);
    await updateSettings.mutateAsync({ data: profile });
    setSaved('profile');
    setTimeout(() => setSaved(null), 3000);
  };

  const handleSaveWhatsApp = async () => {
    setSaved(null);
    const payload: Record<string, string> = {
      twilioAccountSid: wa.twilioAccountSid,
      whatsappFrom: wa.whatsappFrom,
    };
    if (wa.twilioAuthToken) payload.twilioAuthToken = wa.twilioAuthToken;
    await updateSettings.mutateAsync({ data: payload });
    setSaved('whatsapp');
    setTimeout(() => setSaved(null), 3000);
  };

  const handleTest = async () => {
    setTestResult(null);
    if (!testTo) {
      setTestResult({ success: false, msg: 'Enter a phone number to test.' });
      return;
    }
    // Save credentials first so the server uses the latest
    await handleSaveWhatsApp();
    try {
      const r = await sendTest.mutateAsync({
        data: { to: testTo.startsWith('+') ? testTo : `+${testTo}` },
      });
      setTestResult(
        r.success
          ? { success: true, msg: `✅ Message sent! SID: ${r.messageSid}` }
          : { success: false, msg: `❌ ${r.error ?? 'Send failed.'}` },
      );
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unknown error';
      setTestResult({ success: false, msg: `❌ ${msg}` });
    }
  };

  const inputCls =
    'w-full bg-secondary/50 border border-border/60 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all';
  const labelCls = 'text-sm font-medium mb-1.5 block';

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-6 h-6 text-muted-foreground animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background px-6 py-12 relative overflow-hidden">
      <div className="absolute top-[-20%] right-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-3xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm">
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div className="flex items-center gap-2">
              <div className="bg-primary/10 p-2 rounded-xl">
                <Scissors className="w-5 h-5 text-primary" />
              </div>
              <span className="text-xl font-bold">Salon<span className="text-primary">OS</span></span>
            </div>
          </div>
          <h1 className="text-xl font-semibold hidden sm:block">Admin Settings</h1>
        </div>

        {/* Status bar */}
        <div className="flex flex-wrap gap-3 mb-8">
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border ${
            settings?.isOnboarded
              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
              : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
          }`}>
            {settings?.isOnboarded ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
            {settings?.isOnboarded ? 'Profile complete' : 'Profile incomplete'}
          </div>
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border ${
            settings?.hasWhatsappConfigured
              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
              : 'bg-secondary/50 text-muted-foreground border-border/50'
          }`}>
            <MessageSquare className="w-3.5 h-3.5" />
            {settings?.hasWhatsappConfigured ? 'WhatsApp connected' : 'WhatsApp not set up'}
          </div>
        </div>

        {/* Tab bar */}
        <div className="flex bg-secondary/40 rounded-xl p-1 mb-8 w-fit">
          {([ 
            { id: 'profile' as Tab, label: 'Salon Profile', icon: <User className="w-4 h-4" /> },
            { id: 'whatsapp' as Tab, label: 'WhatsApp', icon: <MessageSquare className="w-4 h-4" /> },
          ]).map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                tab === t.id
                  ? 'bg-card shadow text-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* ── Profile tab ── */}
          {tab === 'profile' && (
            <motion.div key="profile" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
              className="bg-card border border-border/50 rounded-3xl p-8">
              <h2 className="text-xl font-semibold mb-6">Salon Profile</h2>
              <div className="space-y-5">
                <div>
                  <label className={labelCls}>Salon name</label>
                  <input type="text" className={inputCls} placeholder="Luxe Beauty Studio"
                    value={profile.salonName} onChange={(e) => setProfile({ ...profile, salonName: e.target.value })} />
                </div>
                <div>
                  <label className={labelCls}>Admin name</label>
                  <input type="text" className={inputCls} placeholder="Jane Smith"
                    value={profile.adminName} onChange={(e) => setProfile({ ...profile, adminName: e.target.value })} />
                </div>
                <div>
                  <label className={labelCls}>Work email</label>
                  <input type="email" className={inputCls} placeholder="jane@mysalon.com"
                    value={profile.adminEmail} onChange={(e) => setProfile({ ...profile, adminEmail: e.target.value })} />
                </div>
                <div>
                  <label className={labelCls}>Phone number</label>
                  <input type="tel" className={inputCls} placeholder="+1 555 000 0000"
                    value={profile.adminPhone} onChange={(e) => setProfile({ ...profile, adminPhone: e.target.value })} />
                </div>
              </div>

              <div className="mt-8 flex items-center gap-4">
                <button onClick={handleSaveProfile} disabled={updateSettings.isPending}
                  className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:bg-primary/90 transition-all disabled:opacity-60">
                  {updateSettings.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  Save changes
                </button>
                <AnimatePresence>
                  {saved === 'profile' && (
                    <motion.span initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
                      className="flex items-center gap-1.5 text-sm text-emerald-400">
                      <CheckCircle2 className="w-4 h-4" /> Saved!
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {/* ── WhatsApp tab ── */}
          {tab === 'whatsapp' && (
            <motion.div key="whatsapp" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
              className="bg-card border border-border/50 rounded-3xl p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h2 className="text-xl font-semibold">WhatsApp via Twilio</h2>
                    {settings?.hasWhatsappConfigured && (
                      <span className="flex items-center gap-1 text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" /> Active
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    SalonOS uses your salon's Twilio account to send WhatsApp messages for bookings, reminders, and marketing.
                  </p>
                </div>
                <a href="https://console.twilio.com" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs text-primary hover:underline shrink-0 ml-4">
                  Twilio Console <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* How it works */}
              <div className="mb-6 p-4 rounded-2xl bg-primary/5 border border-primary/15 text-sm text-muted-foreground">
                <p className="font-medium text-foreground mb-1">How it works</p>
                <p>Enter your Twilio credentials below. SalonOS stores them securely and uses your WhatsApp Business number as the sender for all client messages — appointment confirmations, reminders, and marketing campaigns.</p>
              </div>

              <div className="space-y-5">
                <div>
                  <label className={labelCls}>Twilio Account SID</label>
                  <input type="text" className={inputCls} placeholder="ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                    value={wa.twilioAccountSid} onChange={(e) => setWa({ ...wa, twilioAccountSid: e.target.value })} />
                  <p className="text-xs text-muted-foreground mt-1">Found on your Twilio Console dashboard home page</p>
                </div>
                <div>
                  <label className={labelCls}>
                    Auth Token
                    {settings?.hasWhatsappConfigured && (
                      <span className="ml-2 text-xs text-muted-foreground font-normal">(leave blank to keep existing token)</span>
                    )}
                  </label>
                  <div className="relative">
                    <input type={showToken ? 'text' : 'password'} className={`${inputCls} pr-11`}
                      placeholder={settings?.hasWhatsappConfigured ? '••••••••••••••• (stored)' : '••••••••••••••••••••••••••••••••'}
                      value={wa.twilioAuthToken} onChange={(e) => setWa({ ...wa, twilioAuthToken: e.target.value })} />
                    <button type="button" onClick={() => setShowToken(!showToken)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                      {showToken ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Never displayed after saving — write-only for security</p>
                </div>
                <div>
                  <label className={labelCls}>WhatsApp Business number</label>
                  <input type="text" className={inputCls} placeholder="+14155238886"
                    value={wa.whatsappFrom} onChange={(e) => setWa({ ...wa, whatsappFrom: e.target.value })} />
                  <p className="text-xs text-muted-foreground mt-1">
                    The Twilio number approved for WhatsApp (E.164 format, e.g. +14155238886).
                    {' '}<a href="https://www.twilio.com/en-us/whatsapp/sandbox" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                      Get a WhatsApp sandbox number →
                    </a>
                  </p>
                </div>
              </div>

              <div className="mt-8 flex items-center gap-4">
                <button onClick={handleSaveWhatsApp} disabled={updateSettings.isPending}
                  className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:bg-primary/90 transition-all disabled:opacity-60">
                  {updateSettings.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  Save credentials
                </button>
                <AnimatePresence>
                  {saved === 'whatsapp' && (
                    <motion.span initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
                      className="flex items-center gap-1.5 text-sm text-emerald-400">
                      <CheckCircle2 className="w-4 h-4" /> Saved!
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>

              {/* Test message */}
              <div className="mt-8 p-5 rounded-2xl border border-border/50 bg-secondary/20">
                <p className="text-sm font-semibold mb-1">Send a test message</p>
                <p className="text-xs text-muted-foreground mb-4">
                  Verify your credentials by sending a WhatsApp message to any number. Credentials are saved automatically before sending.
                </p>
                <div className="flex gap-2">
                  <input type="tel" className={`${inputCls} flex-1`} placeholder="+919876543210 (recipient number)"
                    value={testTo} onChange={(e) => setTestTo(e.target.value)} />
                  <button onClick={handleTest} disabled={sendTest.isPending || updateSettings.isPending}
                    className="shrink-0 flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-green-500/15 text-green-400 border border-green-500/20 hover:bg-green-500/25 transition-colors text-sm font-medium disabled:opacity-50">
                    {sendTest.isPending
                      ? <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      : <Send className="w-3.5 h-3.5" />}
                    {sendTest.isPending ? 'Sending…' : 'Test'}
                  </button>
                </div>
                {testResult && (
                  <motion.p initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
                    className={`text-xs mt-3 font-medium ${testResult.success ? 'text-emerald-400' : 'text-destructive'}`}>
                    {testResult.msg}
                  </motion.p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer nav */}
        <div className="mt-6 text-center">
          <Link href="/onboarding" className="text-sm text-muted-foreground hover:text-primary transition-colors">
            Re-run setup wizard →
          </Link>
        </div>
      </div>
    </div>
  );
}

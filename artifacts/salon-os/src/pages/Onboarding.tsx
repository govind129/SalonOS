import { motion, AnimatePresence } from 'framer-motion';
import { Scissors, ArrowRight, ArrowLeft, CheckCircle2, MessageSquare, User, Zap, Send, Eye, EyeOff } from 'lucide-react';
import { Link, useLocation } from 'wouter';
import { useState } from 'react';
import { useUpdateSettings, useTestWhatsappConfig } from '@workspace/api-client-react';

type Step = 'profile' | 'whatsapp' | 'done';

interface ProfileData {
  salonName: string;
  adminName: string;
  adminEmail: string;
  adminPhone: string;
}

interface WhatsAppData {
  twilioAccountSid: string;
  twilioAuthToken: string;
  whatsappFrom: string;
}

const STEPS: { id: Step; label: string; icon: React.ReactNode }[] = [
  { id: 'profile', label: 'Salon Profile', icon: <User className="w-4 h-4" /> },
  { id: 'whatsapp', label: 'WhatsApp Setup', icon: <MessageSquare className="w-4 h-4" /> },
  { id: 'done', label: 'Ready to go', icon: <Zap className="w-4 h-4" /> },
];

export default function Onboarding() {
  const [, navigate] = useLocation();
  const [step, setStep] = useState<Step>('profile');
  const [showToken, setShowToken] = useState(false);

  const [profile, setProfile] = useState<ProfileData>({
    salonName: '',
    adminName: '',
    adminEmail: '',
    adminPhone: '',
  });

  const [wa, setWa] = useState<WhatsAppData>({
    twilioAccountSid: '',
    twilioAuthToken: '',
    whatsappFrom: '',
  });

  const [testTo, setTestTo] = useState('');
  const [testResult, setTestResult] = useState<{ success: boolean; msg: string } | null>(null);
  const [profileError, setProfileError] = useState('');
  const [waError, setWaError] = useState('');

  const updateSettings = useUpdateSettings();
  const sendTest = useTestWhatsappConfig();

  const stepIndex = STEPS.findIndex((s) => s.id === step);

  // ── Step 1: Profile save ──────────────────────────────────────
  const handleProfileNext = async () => {
    setProfileError('');
    if (!profile.salonName || !profile.adminName || !profile.adminEmail) {
      setProfileError('Please fill in all required fields.');
      return;
    }
    try {
      await updateSettings.mutateAsync({ data: { ...profile } });
      setStep('whatsapp');
    } catch {
      setProfileError('Failed to save. Please try again.');
    }
  };

  // ── Step 2: WhatsApp save ─────────────────────────────────────
  const handleWhatsAppSave = async (finishOnboarding = false) => {
    setWaError('');
    const payload = {
      twilioAccountSid: wa.twilioAccountSid,
      twilioAuthToken: wa.twilioAuthToken,
      whatsappFrom: wa.whatsappFrom,
      ...(finishOnboarding && { isOnboarded: true }),
    };
    try {
      await updateSettings.mutateAsync({ data: payload });
      if (finishOnboarding) setStep('done');
    } catch {
      setWaError('Failed to save credentials. Please try again.');
    }
  };

  const handleSkip = async () => {
    await updateSettings.mutateAsync({ data: { isOnboarded: true } }).catch(() => {});
    setStep('done');
  };

  // ── Send test message ─────────────────────────────────────────
  const handleTest = async () => {
    setTestResult(null);
    if (!testTo) { setTestResult({ success: false, msg: 'Enter a phone number to test.' }); return; }
    // Save creds first so the server can use them
    await handleWhatsAppSave(false);
    try {
      const r = await sendTest.mutateAsync({
        data: { to: testTo.startsWith('+') ? testTo : `+${testTo}` },
      });
      // use /whatsapp/test equivalent via /whatsapp/send with a fixed body (server already handles test body for /test endpoint)
      setTestResult(r.success
        ? { success: true, msg: `✅ Test sent! Message SID: ${r.messageSid}` }
        : { success: false, msg: `❌ ${r.error ?? 'Failed to send.'}` });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unknown error';
      setTestResult({ success: false, msg: `❌ ${msg}` });
    }
  };

  const inputCls = 'w-full bg-secondary/50 border border-border/60 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all';
  const labelCls = 'text-sm font-medium mb-1.5 block';

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 relative overflow-hidden py-20">
      <div className="absolute top-[-20%] right-[-10%] w-[45%] h-[45%] bg-primary/15 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[40%] h-[40%] bg-accent/10 blur-[120px] rounded-full pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-lg relative z-10"
      >
        {/* Logo */}
        <div className="flex items-center gap-2 mb-10">
          <div className="bg-primary/10 p-2 rounded-xl">
            <Scissors className="w-5 h-5 text-primary" />
          </div>
          <span className="text-xl font-bold">Salon<span className="text-primary">OS</span></span>
        </div>

        {/* Step indicator */}
        {step !== 'done' && (
          <div className="flex items-center gap-2 mb-10">
            {STEPS.map((s, i) => (
              <div key={s.id} className="flex items-center gap-2">
                <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  i === stepIndex ? 'bg-primary text-primary-foreground' :
                  i < stepIndex ? 'bg-primary/20 text-primary' : 'bg-secondary/50 text-muted-foreground'
                }`}>
                  {s.icon} {s.label}
                </div>
                {i < STEPS.length - 1 && (
                  <div className={`h-px w-6 ${i < stepIndex ? 'bg-primary/40' : 'bg-border/40'}`} />
                )}
              </div>
            ))}
          </div>
        )}

        <AnimatePresence mode="wait">
          {/* ── STEP 1: Profile ── */}
          {step === 'profile' && (
            <motion.div key="profile" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h1 className="text-3xl font-bold mb-2">Set up your salon profile</h1>
              <p className="text-muted-foreground mb-8">This is how SalonOS identifies your business and personalises your clients' experience.</p>

              {profileError && (
                <div className="mb-4 px-4 py-3 rounded-xl bg-destructive/10 border border-destructive/30 text-sm text-destructive">{profileError}</div>
              )}

              <div className="space-y-4">
                <div>
                  <label className={labelCls}>Salon name <span className="text-primary">*</span></label>
                  <input type="text" className={inputCls} placeholder="Luxe Beauty Studio" value={profile.salonName}
                    onChange={(e) => setProfile({ ...profile, salonName: e.target.value })} />
                </div>
                <div>
                  <label className={labelCls}>Your name <span className="text-primary">*</span></label>
                  <input type="text" className={inputCls} placeholder="Jane Smith" value={profile.adminName}
                    onChange={(e) => setProfile({ ...profile, adminName: e.target.value })} />
                </div>
                <div>
                  <label className={labelCls}>Work email <span className="text-primary">*</span></label>
                  <input type="email" className={inputCls} placeholder="jane@mysalon.com" value={profile.adminEmail}
                    onChange={(e) => setProfile({ ...profile, adminEmail: e.target.value })} />
                </div>
                <div>
                  <label className={labelCls}>Phone number</label>
                  <input type="tel" className={inputCls} placeholder="+1 555 000 0000" value={profile.adminPhone}
                    onChange={(e) => setProfile({ ...profile, adminPhone: e.target.value })} />
                </div>
              </div>

              <button
                onClick={handleProfileNext}
                disabled={updateSettings.isPending}
                className="mt-8 w-full bg-primary text-primary-foreground rounded-xl py-3.5 font-semibold hover:bg-primary/90 transition-all flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {updateSettings.isPending ? 'Saving…' : <><span>Continue</span> <ArrowRight className="w-4 h-4" /></>}
              </button>
            </motion.div>
          )}

          {/* ── STEP 2: WhatsApp ── */}
          {step === 'whatsapp' && (
            <motion.div key="whatsapp" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 text-green-400 text-sm font-medium mb-6">
                <MessageSquare className="w-4 h-4" /> WhatsApp via Twilio
              </div>
              <h1 className="text-3xl font-bold mb-2">Connect WhatsApp</h1>
              <p className="text-muted-foreground mb-2">
                Enter your Twilio credentials so SalonOS can send booking confirmations, reminders, and marketing messages via WhatsApp.
              </p>
              <a href="https://console.twilio.com" target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline mb-8 inline-block">
                Don't have Twilio credentials? Get them free at console.twilio.com →
              </a>

              {waError && (
                <div className="mb-4 px-4 py-3 rounded-xl bg-destructive/10 border border-destructive/30 text-sm text-destructive">{waError}</div>
              )}

              <div className="space-y-4">
                <div>
                  <label className={labelCls}>Twilio Account SID</label>
                  <input type="text" className={inputCls} placeholder="ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                    value={wa.twilioAccountSid} onChange={(e) => setWa({ ...wa, twilioAccountSid: e.target.value })} />
                  <p className="text-xs text-muted-foreground mt-1">Found on your Twilio Console dashboard</p>
                </div>
                <div>
                  <label className={labelCls}>Auth Token</label>
                  <div className="relative">
                    <input type={showToken ? 'text' : 'password'} className={`${inputCls} pr-11`}
                      placeholder="••••••••••••••••••••••••••••••••"
                      value={wa.twilioAuthToken} onChange={(e) => setWa({ ...wa, twilioAuthToken: e.target.value })} />
                    <button type="button" onClick={() => setShowToken(!showToken)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                      {showToken ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Stored securely — never exposed in the UI after saving</p>
                </div>
                <div>
                  <label className={labelCls}>WhatsApp Business number</label>
                  <input type="text" className={inputCls} placeholder="+14155238886"
                    value={wa.whatsappFrom} onChange={(e) => setWa({ ...wa, whatsappFrom: e.target.value })} />
                  <p className="text-xs text-muted-foreground mt-1">The WhatsApp-enabled number from your Twilio console (E.164 format)</p>
                </div>
              </div>

              {/* Test panel */}
              <div className="mt-6 p-4 rounded-2xl border border-border/50 bg-secondary/20">
                <p className="text-sm font-medium mb-3">Send a test message</p>
                <div className="flex gap-2">
                  <input type="tel" className={`${inputCls} flex-1`} placeholder="+919876543210 (your number)"
                    value={testTo} onChange={(e) => setTestTo(e.target.value)} />
                  <button onClick={handleTest} disabled={sendTest.isPending || updateSettings.isPending}
                    className="shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-xl bg-green-500/15 text-green-400 border border-green-500/20 hover:bg-green-500/25 transition-colors text-sm font-medium disabled:opacity-50">
                    <Send className="w-3.5 h-3.5" />
                    {sendTest.isPending ? 'Sending…' : 'Test'}
                  </button>
                </div>
                {testResult && (
                  <p className={`text-xs mt-2 ${testResult.success ? 'text-green-400' : 'text-destructive'}`}>{testResult.msg}</p>
                )}
              </div>

              <div className="flex gap-3 mt-8">
                <button onClick={() => setStep('profile')} className="flex items-center gap-1.5 px-5 py-3 rounded-xl bg-secondary text-foreground hover:bg-secondary/80 transition-colors text-sm font-medium">
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <button onClick={() => handleWhatsAppSave(true)} disabled={updateSettings.isPending}
                  className="flex-1 bg-primary text-primary-foreground rounded-xl py-3 font-semibold hover:bg-primary/90 transition-all flex items-center justify-center gap-2 disabled:opacity-60">
                  {updateSettings.isPending ? 'Saving…' : <><span>Save &amp; Finish Setup</span> <ArrowRight className="w-4 h-4" /></>}
                </button>
              </div>
              <button onClick={handleSkip} className="mt-3 w-full text-center text-sm text-muted-foreground hover:text-foreground transition-colors">
                Skip for now — set up later in Settings
              </button>
            </motion.div>
          )}

          {/* ── STEP 3: Done ── */}
          {step === 'done' && (
            <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', damping: 12, stiffness: 200 }}
                className="w-20 h-20 bg-primary/15 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle2 className="w-10 h-10 text-primary" />
              </motion.div>
              <h2 className="text-3xl font-bold mb-3">You're all set, {profile.adminName?.split(' ')[0] || 'there'}!</h2>
              <p className="text-muted-foreground mb-8 max-w-sm mx-auto">
                {profile.salonName || 'Your salon'} is configured on SalonOS.
                {wa.twilioAccountSid && wa.whatsappFrom
                  ? ' WhatsApp is connected and ready to send messages.'
                  : ' You can connect WhatsApp anytime from Settings.'}
              </p>
              <div className="flex flex-col gap-3 max-w-xs mx-auto">
                <Link href="/settings"
                  className="w-full bg-primary text-primary-foreground rounded-xl py-3.5 font-semibold hover:bg-primary/90 transition-all flex items-center justify-center gap-2">
                  Go to Settings <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Back to home
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

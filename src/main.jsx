import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import ReactPlayer from "react-player";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import gsap from "gsap";
import Lenis from "lenis";
import "./styles.css";

const Icon = ({ children, size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    {children}
  </svg>
);

const Bookmark = (props) => <Icon {...props}><path d="M6 4h12v17l-6-4-6 4z" /></Icon>;
const BookOpen = (props) => <Icon {...props}><path d="M2 5.5A3.5 3.5 0 0 1 5.5 2H12v18H5.5A3.5 3.5 0 0 0 2 23z" /><path d="M22 5.5A3.5 3.5 0 0 0 18.5 2H12v18h6.5A3.5 3.5 0 0 1 22 23z" /></Icon>;
const Check = (props) => <Icon {...props}><path d="m20 6-11 11-5-5" /></Icon>;
const Clock3 = (props) => <Icon {...props}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l4 2" /></Icon>;
const Edit3 = (props) => <Icon {...props}><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" /></Icon>;
const EyeOff = (props) => <Icon {...props}><path d="m3 3 18 18" /><path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" /><path d="M9.9 4.2A10.5 10.5 0 0 1 12 4c7 0 10 8 10 8a15.5 15.5 0 0 1-3 4.4" /><path d="M6.6 6.6C3.3 8.8 2 12 2 12s3 8 10 8a10.7 10.7 0 0 0 5.4-1.5" /></Icon>;
const Film = (props) => <Icon {...props}><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M7 3v18M17 3v18M3 8h4M17 8h4M3 16h4M17 16h4" /></Icon>;
const Lock = (props) => <Icon {...props}><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></Icon>;
const LogOut = (props) => <Icon {...props}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="m16 17 5-5-5-5" /><path d="M21 12H9" /></Icon>;
const Play = (props) => <Icon {...props}><path d="m8 5 11 7-11 7z" /></Icon>;
const Pause = (props) => <Icon {...props}><rect x="6" y="4" width="4" height="16" rx="1" /><rect x="14" y="4" width="4" height="16" rx="1" /></Icon>;
const Plus = (props) => <Icon {...props}><path d="M12 5v14M5 12h14" /></Icon>;
const Search = (props) => <Icon {...props}><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></Icon>;
const Sparkles = (props) => <Icon {...props}><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" /><path d="M19 3v4M21 5h-4M5 17v4M7 19H3" /></Icon>;
const Trash2 = (props) => <Icon {...props}><path d="M3 6h18" /><path d="M8 6V4h8v2" /><path d="M19 6l-1 15H6L5 6" /><path d="M10 11v6M14 11v6" /></Icon>;
const UserPlus = (props) => <Icon {...props}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M19 8v6M22 11h-6" /></Icon>;
const X = (props) => <Icon {...props}><path d="M18 6 6 18M6 6l12 12" /></Icon>;

const STORAGE = {
  user: "gvcc.user.v2",
  users: "gvcc.users.v2",
  bookmarks: "gvcc.bookmarks.v2",
  progress: "gvcc.progress.v2",
  recent: "gvcc.recent.v2",
  active: "gvcc.active.v2"
};

const lessons = [
  {
    id: "react-complete",
    title: "React Course - Beginner's Tutorial",
    module: "Frontend Development",
    level: "Intermediate",
    minutes: 715,
    accent: "from-cyan-300 to-blue-500",
    youtubeId: "bMknfKXIFA8",
    url: "https://www.youtube.com/watch?v=bMknfKXIFA8",
    cover: "https://img.youtube.com/vi/bMknfKXIFA8/hqdefault.jpg",
    summary: "Build real React fundamentals with components, state, props, hooks, and practical UI patterns."
  },
  {
    id: "javascript-complete",
    title: "JavaScript Programming Full Course",
    module: "Programming Foundations",
    level: "Beginner",
    minutes: 480,
    accent: "from-rose-300 to-orange-400",
    youtubeId: "jS4aFq5-91M",
    url: "https://www.youtube.com/watch?v=jS4aFq5-91M",
    cover: "https://img.youtube.com/vi/jS4aFq5-91M/hqdefault.jpg",
    summary: "Master JavaScript concepts used in modern web apps, from fundamentals to advanced behavior."
  },
  {
    id: "python-data-science",
    title: "Python for Data Science Course",
    module: "Data Analytics",
    level: "Advanced",
    minutes: 720,
    accent: "from-lime-300 to-emerald-500",
    youtubeId: "LHBE6Q9XlzI",
    url: "https://www.youtube.com/watch?v=LHBE6Q9XlzI",
    cover: "https://img.youtube.com/vi/LHBE6Q9XlzI/hqdefault.jpg",
    summary: "Learn practical Python, notebooks, NumPy, pandas, visualization, and analytics workflows."
  },
  {
    id: "node-express-api",
    title: "Node.js and Express.js Full Course",
    module: "Backend Engineering",
    level: "Intermediate",
    minutes: 480,
    accent: "from-violet-300 to-fuchsia-500",
    youtubeId: "Oe421EPjeBE",
    url: "https://www.youtube.com/watch?v=Oe421EPjeBE",
    cover: "https://img.youtube.com/vi/Oe421EPjeBE/hqdefault.jpg",
    summary: "Build scalable backend APIs with Node, Express, routing, middleware, controllers, and services."
  }
];

function App() {
  const [user, setUser] = useLocalState(STORAGE.user, null);
  const [activeLessonId, setActiveLessonId] = useLocalState(STORAGE.active, lessons[0].id);
  const [bookmarks, setBookmarks] = useLocalState(STORAGE.bookmarks, {});
  const [progress, setProgress] = useLocalState(STORAGE.progress, {});
  const [recent, setRecent] = useLocalState(STORAGE.recent, []);
  const [guarded, setGuarded] = useState(false);

  useLenis();
  useScreenshotDeterrence(setGuarded);

  const playerRef = useRef(null);
  const activeLesson = lessons.find((lesson) => lesson.id === activeLessonId) || lessons[0];
  const activeBookmarks = bookmarks[activeLesson.id] || [];

  function jumpTo(time) {
    playerRef.current?.seekTo(time, "seconds");
    window.setTimeout(() => document.querySelector("#watch-studio")?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
  }

  function selectLesson(id) {
    setActiveLessonId(id);
    setRecent((items) => uniqueRecent([id, ...items]));
    window.setTimeout(() => document.querySelector("#watch-studio")?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
  }

  function upsertBookmark(bookmark) {
    setBookmarks((current) => {
      const list = current[bookmark.videoId] || [];
      const next = bookmark.id
        ? list.map((item) => (item.id === bookmark.id ? bookmark : item))
        : [...list, { ...bookmark, id: crypto.randomUUID(), createdAt: new Date().toISOString() }];

      return { ...current, [bookmark.videoId]: next.sort((a, b) => a.timestamp - b.timestamp) };
    });
  }

  function deleteBookmark(videoId, bookmarkId) {
    setBookmarks((current) => ({
      ...current,
      [videoId]: (current[videoId] || []).filter((item) => item.id !== bookmarkId)
    }));
  }

  function updateProgress(videoId, payload) {
    setProgress((current) => ({ ...current, [videoId]: { ...current[videoId], ...payload } }));
    setRecent((items) => uniqueRecent([videoId, ...items]));
  }

  if (!user) {
    return <AuthScreen onAuth={setUser} />;
  }

  return (
    <div className="min-h-screen overflow-hidden bg-premium-gradient text-ink">
      <AnimatedBackdrop />
      <AnimatePresence>{guarded && <ScreenGuard onClose={() => setGuarded(false)} />}</AnimatePresence>

      <Shell user={user} onLogout={() => setUser(null)}>
        <Hero user={user} lesson={activeLesson} progress={progress[activeLesson.id]} />

        <section className="grid gap-5 xl:grid-cols-[1fr_390px]">
          <VideoStudio
            lesson={activeLesson}
            savedProgress={progress[activeLesson.id]}
            bookmarks={activeBookmarks}
            onProgress={updateProgress}
            onSaveBookmark={upsertBookmark}
            playerRef={playerRef}
          />
          <RightRail
            lesson={activeLesson}
            bookmarks={activeBookmarks}
            progress={progress}
            recent={recent}
            onSelectLesson={selectLesson}
            onSaveBookmark={upsertBookmark}
            onDeleteBookmark={deleteBookmark}
            onJump={jumpTo}
          />
        </section>

        <LessonLibrary
          activeLessonId={activeLesson.id}
          progress={progress}
          recent={recent}
          onSelectLesson={selectLesson}
        />
      </Shell>
    </div>
  );
}

function AuthScreen({ onAuth }) {
  const [mode, setMode] = useState("login");
  const [users, setUsers] = useLocalState(STORAGE.users, []);
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "", captcha: "" });
  const [captcha, setCaptcha] = useState(() => createCaptcha());
  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  function switchMode(nextMode) {
    setMode(nextMode);
    setForm({ name: "", email: "", password: "", confirmPassword: "", captcha: "" });
    setMessage({ type: "", text: "" });
    setCaptcha(createCaptcha());
  }

  async function submit(event) {
    event.preventDefault();
    const email = form.email.trim().toLowerCase();
    const password = form.password;
    const existingUser = users.find((item) => item.email === email);
    const captchaResult = validateCaptcha(form.captcha, captcha);

    if (!validateEmail(email)) {
      setMessage({ type: "error", text: "Please enter a valid email address." });
      return;
    }
    if (!password) {
      setMessage({ type: "error", text: "Please enter your password." });
      return;
    }
    if (!captchaResult.ok) {
      setMessage({ type: "error", text: captchaResult.message });
      setCaptcha(createCaptcha());
      setForm((current) => ({ ...current, captcha: "" }));
      return;
    }

    if (mode !== "login") {
      const passwordResult = validatePassword(password);
      if (!passwordResult.ok) {
        setMessage({ type: "error", text: passwordResult.message });
        return;
      }
      if (password !== form.confirmPassword) {
        setMessage({ type: "error", text: "Password and confirmation do not match." });
        return;
      }
    }

    setLoading(true);
    await wait(700);

    if (mode === "signup") {
      if (!form.name.trim()) {
        setLoading(false);
        setMessage({ type: "error", text: "Please enter your full name." });
        return;
      }
      if (existingUser) {
        setLoading(false);
        setMessage({ type: "error", text: "This email is already registered. Please login instead." });
        return;
      }

      const account = {
        id: crypto.randomUUID(),
        name: form.name.trim(),
        email,
        password,
        createdAt: new Date().toISOString()
      };
      setUsers((items) => [...items, account]);
      onAuth({ id: account.id, name: account.name, email: account.email, token: crypto.randomUUID() });
      setLoading(false);
      return;
    }

    if (mode === "forgot") {
      if (!existingUser) {
        setLoading(false);
        setMessage({ type: "error", text: "No account exists with this email. Please sign up first." });
        return;
      }
      setUsers((items) => items.map((item) => (item.email === email ? { ...item, password, updatedAt: new Date().toISOString() } : item)));
      setLoading(false);
      switchMode("login");
      setMessage({ type: "success", text: "Password reset successfully. Login with your new password." });
      return;
    }

    if (!existingUser || existingUser.password !== password) {
      setLoading(false);
      setMessage({ type: "error", text: "Invalid email or password. Please sign up first or reset your password." });
      setCaptcha(createCaptcha());
      setForm((current) => ({ ...current, captcha: "" }));
      return;
    }

    onAuth({ id: existingUser.id, name: existingUser.name, email: existingUser.email, token: crypto.randomUUID() });
    setLoading(false);
  }

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-premium-gradient px-4 py-10 text-ink">
      <AnimatedBackdrop />
      <motion.section
        initial={{ opacity: 0, scale: 0.94, filter: "blur(18px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="glass-panel grid w-full max-w-5xl overflow-hidden lg:grid-cols-[1.1fr_.9fr]"
      >
        <div className="relative min-h-[520px] p-7 sm:p-10">
          <MagneticButton className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-cyan-100">
            <Sparkles size={16} /> Premium learning workspace
          </MagneticButton>
          <h1 className="font-display text-4xl font-black leading-tight sm:text-6xl">
            Learn, bookmark, resume, and protect your course flow.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-mist sm:text-lg">
            A SaaS-quality GVCC portal with animated video learning, timestamp bookmarks, progress intelligence, and modern student experience patterns.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {["Motion UI", "Progress Sync", "Secure View"].map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18 + index * 0.08 }}
                className="rounded-2xl border border-white/10 bg-white/[0.07] p-4"
              >
                <Check className="mb-5 text-lime" />
                <strong>{item}</strong>
              </motion.div>
            ))}
          </div>
        </div>

        <form onSubmit={submit} className="border-t border-white/10 bg-black/20 p-7 backdrop-blur-xl sm:p-10 lg:border-l lg:border-t-0">
          <div className="mb-7 grid grid-cols-3 rounded-2xl bg-white/10 p-1">
            {["login", "signup", "forgot"].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => switchMode(item)}
                className={`flex-1 rounded-xl px-4 py-3 text-sm font-bold capitalize transition ${mode === item ? "bg-white text-night" : "text-mist hover:text-white"}`}
              >
                {item === "forgot" ? "Reset" : item}
              </button>
            ))}
          </div>

          <h2 className="font-display text-3xl font-black">{mode === "login" ? "Welcome back" : mode === "signup" ? "Create account" : "Reset password"}</h2>
          <p className="mt-2 text-sm text-mist">
            {mode === "login" ? "Login only works after signup with the correct password and CAPTCHA." : mode === "signup" ? "Create a secure student account before entering the portal." : "Verify your email and set a new secure password."}
          </p>

          {mode === "signup" && (
            <Field label="Full name" value={form.name} onChange={(name) => setForm({ ...form, name })} icon={<UserPlus size={18} />} />
          )}
          <Field label="Email" type="email" value={form.email} onChange={(email) => setForm({ ...form, email })} icon={<BookOpen size={18} />} />
          <Field label={mode === "forgot" ? "New password" : "Password"} type="password" value={form.password} onChange={(password) => setForm({ ...form, password })} icon={<Lock size={18} />} />

          {mode !== "login" && (
            <>
              <PasswordRules password={form.password} />
              <Field label="Confirm password" type="password" value={form.confirmPassword} onChange={(confirmPassword) => setForm({ ...form, confirmPassword })} icon={<Lock size={18} />} />
            </>
          )}

          <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.07] p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <span className="block text-xs font-black uppercase text-cyan-100">Captcha</span>
                <strong className="font-display text-2xl">{captcha.question}</strong>
              </div>
              <button type="button" onClick={() => setCaptcha(createCaptcha())} className="rounded-xl border border-white/10 px-3 py-2 text-xs font-black text-mist transition hover:text-white">
                Refresh
              </button>
            </div>
            <input
              value={form.captcha}
              onChange={(event) => setForm({ ...form, captcha: event.target.value })}
              className="field mt-3"
              inputMode="numeric"
              placeholder="Enter CAPTCHA answer"
            />
          </div>

          {message.text && (
            <div className={`mt-5 rounded-2xl border px-4 py-3 text-sm font-bold ${message.type === "success" ? "border-lime/40 bg-lime/10 text-lime" : "border-coral/40 bg-coral/10 text-coral"}`}>
              {message.text}
            </div>
          )}

          <MagneticButton className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-4 font-black text-night shadow-glow">
            {loading ? <span className="shimmer h-5 w-28 rounded-full" /> : <><Play size={18} /> {mode === "forgot" ? "Reset password" : mode === "signup" ? "Create account" : "Enter portal"}</>}
          </MagneticButton>

          {mode === "login" && (
            <button type="button" onClick={() => switchMode("forgot")} className="mt-5 w-full text-center text-sm font-bold text-cyan-100 transition hover:text-white">
              Forgot password?
            </button>
          )}
        </form>
      </motion.section>
    </main>
  );
}

function Shell({ user, onLogout, children }) {
  const initials = user.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "US";

  return (
    <div className="relative mx-auto w-full max-w-[1500px] px-4 py-5 sm:px-6 lg:px-8">
      <header className="glass-panel sticky top-4 z-40 mb-6 flex items-center justify-between gap-4 rounded-3xl px-5 py-3">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-tr from-cyan to-blue-500 text-night shadow-glow">
            <Film />
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
            <strong className="font-display text-lg font-black tracking-tight text-white">GVCC Portal</strong>
            <span className="w-fit rounded-full bg-cyan/10 px-2 py-0.5 text-[9px] font-black text-cyan uppercase tracking-wider border border-cyan/20">Scholar</span>
          </div>
        </div>

        <div className="hidden max-w-sm flex-1 items-center gap-2 rounded-2xl border border-white/5 bg-white/[0.04] px-4 py-2.5 text-mist md:flex transition-all hover:bg-white/[0.06] hover:border-white/10">
          <Search size={16} />
          <span className="text-xs">Search lessons, notes, bookmarks...</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 rounded-2xl border border-white/5 bg-white/[0.03] px-3 py-1.5 pl-2">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan to-lime font-display text-sm font-black text-night shadow-sm">
              {initials}
              <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-night bg-lime" />
            </div>
            <div className="hidden text-left sm:block">
              <strong className="block text-xs font-bold leading-tight text-white">{user.name}</strong>
              <span className="block text-[9.5px] leading-none text-mist font-medium mt-0.5">{user.email}</span>
            </div>
          </div>

          <MagneticButton onClick={onLogout} className="rounded-2xl border border-white/10 bg-white/5 p-3 text-mist hover:bg-coral/10 hover:border-coral/20 hover:text-coral transition-all duration-200">
            <LogOut size={18} />
          </MagneticButton>
        </div>
      </header>
      <motion.div initial="hidden" animate="show" variants={stagger}>{children}</motion.div>
    </div>
  );
}

function Hero({ user, lesson, progress }) {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".hero-cover", {
        yPercent: -10,
        ease: "none",
        scrollTrigger: undefined
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <motion.section ref={ref} variants={fadeUp} className="glass-panel relative mb-6 grid min-h-[420px] overflow-hidden rounded-[2rem] lg:grid-cols-[1fr_460px]">
      <div className="relative z-10 p-6 sm:p-9 lg:p-12">
        <span className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-4 py-2 text-sm font-bold text-cyan-100">
          <Sparkles size={16} /> Continue your learning streak
        </span>
        <h1 className="mt-7 max-w-4xl font-display text-4xl font-black leading-[1.02] sm:text-6xl lg:text-7xl">
          {lesson.title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-mist">
          Hi {user.name}, your premium dashboard is ready. Resume exactly where you left off, or jump into your animated bookmark timeline.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Stat icon={<Clock3 />} label="Progress" value={`${percent(progress)}%`} />
          <Stat icon={<Bookmark />} label="Saved moments" value="Multi" />
          <Stat icon={<EyeOff />} label="Protection" value="Active" />
        </div>
      </div>
      <div className="relative min-h-[300px] overflow-hidden">
        <img className="hero-cover absolute inset-0 h-[115%] w-full object-cover opacity-80" src={lesson.cover} alt="" />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-night/10 to-night" />
      </div>
    </motion.section>
  );
}

function VideoStudio({ lesson, savedProgress, bookmarks, onProgress, onSaveBookmark, playerRef }) {
  const [ready, setReady] = useState(false);
  const [played, setPlayed] = useState(0);
  const [seconds, setSeconds] = useState(savedProgress?.seconds || 0);
  const [modal, setModal] = useState(false);
  const [resumeToken, setResumeToken] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setReady(false);
    setPlayed(0);
    setSeconds(savedProgress?.seconds || 0);
    setPlaying(false);
    const timer = setTimeout(() => setReady(true), 500);
    return () => clearTimeout(timer);
  }, [lesson.id, savedProgress?.seconds]);

  useEffect(() => {
    if (ready && savedProgress?.seconds && playerRef.current) {
      playerRef.current.seekTo(savedProgress.seconds, "seconds");
    }
  }, [ready, lesson.id, resumeToken, savedProgress?.seconds]);

  function handleProgress(payload) {
    const currentSeconds = Math.floor(payload.playedSeconds || 0);
    setPlayed(payload.played || 0);
    setSeconds(currentSeconds);
    onProgress(lesson.id, {
      seconds: currentSeconds,
      percent: Math.round((payload.played || 0) * 100),
      updatedAt: new Date().toISOString()
    });
  }

  return (
    <motion.div
      id="watch-studio"
      onMouseEnter={() => { window.isHoveringPlayer = true; }}
      onMouseLeave={() => { window.isHoveringPlayer = false; }}
      variants={fadeUp}
      className="glass-panel scroll-mt-28 overflow-hidden rounded-[2rem]"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 p-5">
        <div>
          <p className="text-sm font-bold uppercase text-cyan-100">{lesson.module}</p>
          <h2 className="font-display text-2xl font-black">{lesson.title}</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <MagneticButton
            onClick={() => {
              if (!playing) {
                setResumeToken((item) => item + 1);
              }
              setPlaying(!playing);
            }}
            className="rounded-2xl bg-white px-4 py-3 font-black text-night flex items-center gap-2 animate-pulse-subtle"
          >
            {playing ? <Pause size={18} /> : <Play size={18} />}
            {playing ? "Pause" : "Play / Continue"}
          </MagneticButton>
          <MagneticButton onClick={() => setModal(true)} className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 font-black text-white flex items-center gap-2">
            <Plus size={18} /> Bookmark
          </MagneticButton>
        </div>
      </div>

      <div className="relative aspect-video bg-black">
        {!ready && <SkeletonPlayer />}
        <ReactPlayer
          ref={playerRef}
          src={lesson.url}
          controls
          width="100%"
          height="100%"
          playing={playing}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onReady={() => setReady(true)}
          onProgress={handleProgress}
          progressInterval={900}
          config={{ file: { attributes: { controlsList: "nodownload", poster: lesson.cover } } }}
        />
        <div className="pointer-events-none absolute bottom-4 right-4 rounded-full border border-white/15 bg-black/30 px-4 py-2 text-xs font-bold text-white/70 backdrop-blur">
          GVCC Secure View - {lesson.id}
        </div>
      </div>

      <div className="p-5">
        <div className="mb-3 flex items-center justify-between text-sm font-bold text-mist">
          <span>{formatTime(seconds)} watched</span>
          <span>{Math.round(played * 100)}%</span>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-white/10">
          <motion.div className={`h-full bg-gradient-to-r ${lesson.accent}`} animate={{ width: `${Math.round(played * 100)}%` }} />
        </div>
      </div>

      <AnimatePresence>
        {modal && (
          <BookmarkModal
            lesson={lesson}
            timestamp={seconds}
            onClose={() => setModal(false)}
            onSave={(bookmark) => {
              onSaveBookmark(bookmark);
              setModal(false);
            }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function RightRail({ lesson, bookmarks, progress, recent, onSelectLesson, onSaveBookmark, onDeleteBookmark, onJump }) {
  const [editing, setEditing] = useState(null);
  const recentLessons = recent.map((id) => lessons.find((lessonItem) => lessonItem.id === id)).filter(Boolean);

  return (
    <motion.aside variants={fadeUp} className="grid gap-5">
      <Panel title="Bookmark Timeline" icon={<Bookmark />}>
        <div className="space-y-3">
          {bookmarks.length === 0 ? (
            <EmptyState text="No saved moments yet. Add a bookmark from the video player." />
          ) : (
            bookmarks.map((bookmark, index) => (
              <motion.article
                key={bookmark.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="group relative rounded-3xl border border-white/10 bg-white/[0.07] p-4 transition-all duration-200 hover:border-cyan/30 hover:bg-white/[0.1]"
              >
                <div className="absolute left-0 top-6 h-10 w-1 rounded-r-full bg-cyan" />
                <div className="flex items-start justify-between gap-3">
                  <button onClick={() => onJump(bookmark.timestamp)} className="text-left flex-1 group/btn">
                    <span className="inline-flex items-center gap-1 text-xs font-black text-cyan-100 group-hover/btn:underline">
                      <Play size={12} className="inline" /> {formatTime(bookmark.timestamp)}
                    </span>
                    <strong className="mt-1 block group-hover/btn:text-cyan-100 transition-colors">{bookmark.title}</strong>
                    <p className="mt-1 text-sm leading-6 text-mist">{bookmark.note || "No note added"}</p>
                  </button>
                  <div className="flex gap-2 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100">
                    <button onClick={() => setEditing(bookmark)} className="icon-action"><Edit3 size={16} /></button>
                    <button onClick={() => onDeleteBookmark(lesson.id, bookmark.id)} className="icon-action text-coral"><Trash2 size={16} /></button>
                  </div>
                </div>
              </motion.article>
            ))
          )}
        </div>
      </Panel>

      <Panel title="Recently Watched" icon={<Clock3 />}>
        <div className="space-y-3">
          {recentLessons.length === 0 ? (
            <EmptyState text="Your recently watched lessons will appear here." />
          ) : (
            recentLessons.slice(0, 3).map((item) => (
              <button key={item.id} onClick={() => onSelectLesson(item.id)} className="tilt-card flex w-full gap-3 rounded-3xl border border-white/10 bg-white/[0.07] p-3 text-left">
                <img src={item.cover} alt="" className="h-16 w-20 rounded-2xl object-cover" />
                <span className="min-w-0 flex-1">
                  <strong className="block truncate">{item.title}</strong>
                  <span className="text-sm text-mist">{percent(progress[item.id])}% complete</span>
                </span>
              </button>
            ))
          )}
        </div>
      </Panel>

      <AnimatePresence>
        {editing && (
          <BookmarkModal
            lesson={lesson}
            timestamp={editing.timestamp}
            bookmark={editing}
            onClose={() => setEditing(null)}
            onSave={(bookmark) => {
              onSaveBookmark(bookmark);
              setEditing(null);
            }}
          />
        )}
      </AnimatePresence>
    </motion.aside>
  );
}

function LessonLibrary({ activeLessonId, progress, recent, onSelectLesson }) {
  return (
    <motion.section variants={fadeUp} className="mt-6">
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-black uppercase text-cyan-100">Course Library</p>
          <h2 className="font-display text-3xl font-black">Choose your next module</h2>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-2 2xl:grid-cols-4">
        {lessons.map((lesson, index) => (
          <TiltCard key={lesson.id} index={index}>
            <button onClick={() => onSelectLesson(lesson.id)} className={`group block h-full w-full overflow-hidden rounded-[2rem] border p-3 text-left transition ${activeLessonId === lesson.id ? "border-cyan/60 bg-cyan/10" : "border-white/10 bg-white/[0.06]"}`}>
              <div className="relative overflow-hidden rounded-[1.4rem] aspect-video">
                <img src={lesson.cover} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute left-3 top-3 rounded-full bg-black/40 px-3 py-1 text-xs font-black backdrop-blur">{lesson.level}</div>
                <div className="absolute inset-0 grid place-items-center bg-black/0 transition group-hover:bg-black/25">
                  <span className="scale-90 rounded-full bg-white px-5 py-3 font-black text-night opacity-0 shadow-glow transition group-hover:scale-100 group-hover:opacity-100">
                    Play course
                  </span>
                </div>
              </div>
              <div className="p-3">
                <p className="text-sm font-bold text-cyan-100">{lesson.module}</p>
                <h3 className="mt-1 font-display text-2xl font-black">{lesson.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-mist">{lesson.summary}</p>
                <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
                  <div className={`h-full bg-gradient-to-r ${lesson.accent}`} style={{ width: `${percent(progress[lesson.id])}%` }} />
                </div>
                <div className="mt-3 flex justify-between text-xs font-bold text-mist">
                  <span>{lesson.minutes} min</span>
                  <span>{recent.includes(lesson.id) ? "Recently watched" : "Start lesson"}</span>
                </div>
              </div>
            </button>
          </TiltCard>
        ))}
      </div>
    </motion.section>
  );
}


function BookmarkModal({ lesson, timestamp, bookmark, onClose, onSave }) {
  const [title, setTitle] = useState(bookmark?.title || `Moment at ${formatTime(timestamp)}`);
  const [note, setNote] = useState(bookmark?.note || "");

  function submit(event) {
    event.preventDefault();
    onSave({
      id: bookmark?.id,
      videoId: lesson.id,
      timestamp,
      title: title.trim() || `Moment at ${formatTime(timestamp)}`,
      note: note.trim()
    });
  }

  return (
    <motion.div className="fixed inset-0 z-50 grid place-items-center bg-night/70 p-4 backdrop-blur-xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.form onSubmit={submit} initial={{ opacity: 0, scale: 0.9, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.94, y: 16 }} className="glass-panel w-full max-w-lg rounded-[2rem] p-6">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-black text-cyan-100">{formatTime(timestamp)} · {lesson.id}</p>
            <h3 className="font-display text-3xl font-black">{bookmark ? "Edit bookmark" : "Create bookmark"}</h3>
          </div>
          <button type="button" onClick={onClose} className="icon-action"><X /></button>
        </div>
        <label className="mb-4 block">
          <span className="mb-2 block text-sm font-bold text-mist">Title</span>
          <input value={title} onChange={(event) => setTitle(event.target.value)} className="field" maxLength={70} />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-bold text-mist">Note</span>
          <textarea value={note} onChange={(event) => setNote(event.target.value)} className="field min-h-28 resize-none" placeholder="Add a quick study note..." />
        </label>
        <MagneticButton className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-4 font-black text-night">
          <Bookmark size={18} /> Save bookmark
        </MagneticButton>
      </motion.form>
    </motion.div>
  );
}

function Panel({ title, icon, children }) {
  return (
    <section className="glass-panel rounded-[2rem] p-5">
      <div className="mb-4 flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white/10 text-cyan-100">{icon}</span>
        <h3 className="font-display text-xl font-black">{title}</h3>
      </div>
      {children}
    </section>
  );
}

function Field({ label, value, onChange, icon, type = "text" }) {
  return (
    <label className="mt-5 block">
      <span className="mb-2 block text-sm font-bold text-mist">{label}</span>
      <span className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.07] px-4 py-3 focus-within:border-cyan/70">
        <span className="text-cyan-100">{icon}</span>
        <input value={value} type={type} onChange={(event) => onChange(event.target.value)} className="w-full bg-transparent text-white outline-none placeholder:text-mist" placeholder={label} />
      </span>
    </label>
  );
}

function PasswordRules({ password }) {
  const rules = [
    ["8+ characters", password.length >= 8],
    ["One uppercase letter", /[A-Z]/.test(password)],
    ["One number", /\d/.test(password)],
    ["One special symbol", /[^A-Za-z0-9]/.test(password)]
  ];

  return (
    <div className="mt-4 grid gap-2 rounded-2xl border border-white/10 bg-white/[0.05] p-4 sm:grid-cols-2">
      {rules.map(([label, passed]) => (
        <span key={label} className={`flex items-center gap-2 text-xs font-bold ${passed ? "text-lime" : "text-mist"}`}>
          <Check size={15} /> {label}
        </span>
      ))}
    </div>
  );
}

function Stat({ icon, label, value }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur">
      <span className="mb-5 block text-cyan-100">{icon}</span>
      <span className="block text-sm text-mist">{label}</span>
      <strong className="font-display text-2xl">{value}</strong>
    </div>
  );
}

function TiltCard({ children, index = 0 }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-80, 80], [8, -8]), { stiffness: 220, damping: 18 });
  const rotateY = useSpring(useTransform(x, [-80, 80], [-8, 8]), { stiffness: 220, damping: 18 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay: index * 0.08 }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        x.set(event.clientX - rect.left - rect.width / 2);
        y.set(event.clientY - rect.top - rect.height / 2);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

function MagneticButton({ children, className = "", onClick }) {
  const ref = useRef(null);

  function move(event) {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    gsap.to(node, {
      x: (event.clientX - rect.left - rect.width / 2) * 0.18,
      y: (event.clientY - rect.top - rect.height / 2) * 0.18,
      duration: 0.25,
      ease: "power2.out"
    });
  }

  function leave() {
    if (ref.current) gsap.to(ref.current, { x: 0, y: 0, duration: 0.45, ease: "elastic.out(1, .45)" });
  }

  return (
    <button ref={ref} onMouseMove={move} onMouseLeave={leave} onClick={onClick} className={`inline-flex items-center justify-center gap-2 transition ${className}`}>
      {children}
    </button>
  );
}

function AnimatedBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-cyan/20 blur-3xl animate-pulse" />
      <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-coral/20 blur-3xl animate-pulse" />
      <div className="absolute bottom-0 left-1/2 h-80 w-80 rounded-full bg-lime/10 blur-3xl animate-pulse" />
    </div>
  );
}

function SkeletonPlayer() {
  return (
    <div className="absolute inset-0 z-10 grid place-items-center bg-night">
      <div className="w-2/3 space-y-4">
        <div className="shimmer h-8 rounded-full" />
        <div className="shimmer h-5 w-3/4 rounded-full" />
        <div className="shimmer h-5 w-1/2 rounded-full" />
      </div>
    </div>
  );
}

function ScreenGuard({ onClose }) {
  return (
    <motion.div className="fixed inset-0 z-[80] grid place-items-center bg-night/90 p-5 text-center backdrop-blur-2xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div initial={{ scale: 0.9, filter: "blur(12px)" }} animate={{ scale: 1, filter: "blur(0px)" }} className="max-w-md">
        <EyeOff className="mx-auto mb-5 h-14 w-14 text-cyan" />
        <h2 className="font-display text-4xl font-black">Content protected</h2>
        <p className="mt-3 text-mist">Return to the learning portal to continue watching. Screenshot prevention is best-effort on the web.</p>
      </motion.div>
    </motion.div>
  );
}

function EmptyState({ text }) {
  return <div className="rounded-3xl border border-dashed border-white/15 bg-white/[0.04] p-5 text-sm leading-6 text-mist">{text}</div>;
}

function useLocalState(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);
}

function useScreenshotDeterrence(setGuarded) {
  useEffect(() => {
    window.isHoveringPlayer = false;
    let showTimeoutId = null;

    const show = () => {
      if (showTimeoutId) clearTimeout(showTimeoutId);
      showTimeoutId = setTimeout(() => {
        // If mouse is hovering over the video player or active element is the iframe, bypass the guard
        if (window.isHoveringPlayer || (document.activeElement && document.activeElement.tagName === "IFRAME")) {
          return;
        }
        setGuarded(true);
      }, 150);
    };

    const hide = () => {
      if (showTimeoutId) clearTimeout(showTimeoutId);
      setTimeout(() => setGuarded(false), 300);
    };

    const block = (event) => {
      const key = event.key.toLowerCase();
      if (
        key === "printscreen" ||
        key === "f12" ||
        (event.ctrlKey && key === "p") ||
        (event.ctrlKey && event.shiftKey && ["i", "j", "c"].includes(key)) ||
        (event.metaKey && event.shiftKey && (key === "s" || key === "3" || key === "4"))
      ) {
        event.preventDefault();
        setGuarded(true);
      }
    };

    document.addEventListener("keydown", block);
    document.addEventListener("contextmenu", prevent);
    document.addEventListener("selectstart", prevent);
    window.addEventListener("blur", show);
    window.addEventListener("focus", hide);
    document.addEventListener("visibilitychange", () => document.hidden && setGuarded(true));

    return () => {
      if (showTimeoutId) clearTimeout(showTimeoutId);
      document.removeEventListener("keydown", block);
      document.removeEventListener("contextmenu", prevent);
      document.removeEventListener("selectstart", prevent);
      window.removeEventListener("blur", show);
      window.removeEventListener("focus", hide);
    };
  }, [setGuarded]);
}

function prevent(event) {
  event.preventDefault();
}

function percent(item) {
  return Math.max(0, Math.min(100, item?.percent || 0));
}

function uniqueRecent(items) {
  return [...new Set(items)].slice(0, 6);
}

function createCaptcha() {
  const left = Math.floor(Math.random() * 8) + 2;
  const right = Math.floor(Math.random() * 7) + 3;
  return {
    question: `${left} + ${right} = ?`,
    answer: left + right
  };
}

function validateCaptcha(answer, captcha) {
  if (Number(answer) !== captcha.answer) {
    return { ok: false, message: "CAPTCHA answer is incorrect. Please try the new challenge." };
  }
  return { ok: true };
}

function validatePassword(password) {
  if (password.length < 8) {
    return { ok: false, message: "Password must be at least 8 characters long." };
  }
  if (!/[A-Z]/.test(password)) {
    return { ok: false, message: "Password must include at least one uppercase letter." };
  }
  if (!/\d/.test(password)) {
    return { ok: false, message: "Password must include at least one numeric digit." };
  }
  if (!/[^A-Za-z0-9]/.test(password)) {
    return { ok: false, message: "Password must include at least one special symbol." };
  }
  return { ok: true };
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function formatTime(totalSeconds) {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds || 0));
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const fadeUp = {
  hidden: { opacity: 0, y: 28, filter: "blur(10px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.55, ease: "easeOut" } }
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11 } }
};

createRoot(document.getElementById("root")).render(<App />);

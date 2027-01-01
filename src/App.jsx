import React, { useState, useRef, useEffect } from 'react';
import {
  Home,
  Mic,
  MicOff,
  PenTool,
  Type,
  Send,
  Sparkles,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Eye,
  Volume2,
  MessageCircle,
  ShieldCheck,
  UserCheck,
  ArrowRight,
  Bell,
  History,
  FileText,
  Eraser,
  RotateCcw,
  HeartHandshake,
  Lock,
  Info,
  Scale,
  Users
} from 'lucide-react';

// ============================================================================
// 1. الهوية البصرية ورموز المشاعر التسعة (SVG مطابقة للشعار المرفق)
// ============================================================================

const EMOTIONS = [
  { id: 'happy', label: 'سعيد', color: '#FDE68A', stroke: '#303337' },
  { id: 'sad', label: 'حزين', color: '#B3D7F7', stroke: '#303337' },
  { id: 'angry', label: 'غاضب', color: '#FCA5A5', stroke: '#303337' },
  { id: 'scared', label: 'خائف', color: '#DDD6FE', stroke: '#303337' },
  { id: 'anxious', label: 'قلق', color: '#FED7AA', stroke: '#303337' },
  { id: 'surprised', label: 'متفاجئ', color: '#FBCFE8', stroke: '#303337' },
  { id: 'confused', label: 'مرتبك', color: '#BFDBFE', stroke: '#303337' },
  { id: 'calm', label: 'مطمئن', color: '#BBF7D0', stroke: '#303337' },
  { id: 'unknown', label: 'لا أعرف شعوري', color: '#E7E5E4', stroke: '#303337' },
];

const GolLogo = ({ size = 48, showText = true, light = false }) => (
  <div className="flex items-center gap-3 select-none" dir="rtl">
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M50 12C28.46 12 11 28.12 11 48C11 67.88 28.46 84 50 84C57.5 84 64.5 82.05 70.45 78.68L85 84L80.8 70.2C85.95 64.15 89 56.42 89 48C89 28.12 71.54 12 50 12Z"
        fill={light ? '#FFFFFF' : '#B3D7F7'}
        stroke={light ? '#B3D7F7' : '#303337'}
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <circle cx="38" cy="45" r="3.8" fill="#303337" />
      <circle cx="62" cy="45" r="3.8" fill="#303337" />
      <path d="M40 55C43 60 57 60 60 55" stroke="#303337" strokeWidth="4" strokeLinecap="round" />
    </svg>
    {showText && (
      <div className="flex flex-col leading-none">
        <span className={`font-black tracking-tight ${light ? 'text-white' : 'text-[#303337]'} text-2xl`}>
          قول
        </span>
        <span className={`font-bold text-xs tracking-widest ${light ? 'text-white/90' : 'text-[#303337]/60'}`}>
          GOL
        </span>
      </div>
    )}
  </div>
);

const EmotionBubble = ({ emotionId, size = 64, selected = false }) => {
  const emotion = EMOTIONS.find((e) => e.id === emotionId) || EMOTIONS[8];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className={`transition-transform duration-200 ${selected ? 'scale-105' : ''}`}
    >
      <path
        d="M50 14C29.5 14 13 29.2 13 48C13 66.8 29.5 82 50 82C57 82 63.5 80.2 69 77L82 82L78 69.5C83.5 63.5 87 56.1 87 48C87 29.2 70.5 14 50 14Z"
        fill={emotion.color}
        stroke={selected ? '#303337' : 'rgba(48,51,55,0.22)'}
        strokeWidth={selected ? '4.5' : '2.5'}
        strokeLinejoin="round"
      />
      {emotionId === 'happy' && (
        <>
          <path d="M33 44C35 39 41 39 43 44" stroke="#303337" strokeWidth="4" strokeLinecap="round" />
          <path d="M57 44C59 39 65 39 67 44" stroke="#303337" strokeWidth="4" strokeLinecap="round" />
          <path d="M39 56C43 63 57 63 61 56" stroke="#303337" strokeWidth="4" strokeLinecap="round" />
        </>
      )}
      {emotionId === 'sad' && (
        <>
          <path d="M33 44C36 47 41 47 43 43" stroke="#303337" strokeWidth="3.8" strokeLinecap="round" />
          <path d="M57 43C59 47 64 47 67 44" stroke="#303337" strokeWidth="3.8" strokeLinecap="round" />
          <path d="M40 60C44 54 56 54 60 60" stroke="#303337" strokeWidth="4" strokeLinecap="round" />
          <path d="M68 50C68 50 73 56 73 60C73 62.8 70.8 65 68 65C65.2 65 63 62.8 63 60C63 56 68 50 68 50Z" fill="#303337" />
        </>
      )}
      {emotionId === 'angry' && (
        <>
          <path d="M31 38L44 43" stroke="#303337" strokeWidth="4" strokeLinecap="round" />
          <path d="M69 38L56 43" stroke="#303337" strokeWidth="4" strokeLinecap="round" />
          <circle cx="38" cy="47" r="3.5" fill="#303337" />
          <circle cx="62" cy="47" r="3.5" fill="#303337" />
          <path d="M39 62C44 56 56 56 61 62" stroke="#303337" strokeWidth="4" strokeLinecap="round" />
        </>
      )}
      {emotionId === 'scared' && (
        <>
          <path d="M31 36C34 33 38 33 41 35" stroke="#303337" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M69 36C66 33 62 33 59 35" stroke="#303337" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="38" cy="45" r="3.8" fill="#303337" />
          <circle cx="62" cy="45" r="3.8" fill="#303337" />
          <ellipse cx="50" cy="60" rx="6" ry="7" stroke="#303337" strokeWidth="3.8" />
        </>
      )}
      {emotionId === 'anxious' && (
        <>
          <path d="M32 39C35 37 39 36 42 38" stroke="#303337" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M68 39C65 37 61 36 58 38" stroke="#303337" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="39" cy="46" r="3.5" fill="#303337" />
          <circle cx="61" cy="46" r="3.5" fill="#303337" />
          <path d="M36 59L41 56L46 61L52 56L58 61L64 57" stroke="#303337" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {emotionId === 'surprised' && (
        <>
          <path d="M33 35C36 32 40 32 43 35" stroke="#303337" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M57 35C60 32 64 32 67 35" stroke="#303337" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="38" cy="44" r="3.5" fill="#303337" />
          <circle cx="62" cy="44" r="3.5" fill="#303337" />
          <circle cx="50" cy="60" r="6" stroke="#303337" strokeWidth="3.8" />
        </>
      )}
      {emotionId === 'confused' && (
        <>
          <path d="M32 38C35 34 40 34 43 37" stroke="#303337" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M57 39L67 39" stroke="#303337" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="39" cy="47" r="3.5" fill="#303337" />
          <circle cx="61" cy="47" r="3.5" fill="#303337" />
          <path d="M40 60L60 56" stroke="#303337" strokeWidth="3.8" strokeLinecap="round" />
        </>
      )}
      {emotionId === 'calm' && (
        <>
          <path d="M32 46C35 50 41 50 44 46" stroke="#303337" strokeWidth="3.8" strokeLinecap="round" />
          <path d="M56 46C59 50 65 50 68 46" stroke="#303337" strokeWidth="3.8" strokeLinecap="round" />
          <path d="M42 58C45 62 55 62 58 58" stroke="#303337" strokeWidth="3.8" strokeLinecap="round" />
        </>
      )}
      {emotionId === 'unknown' && (
        <>
          <circle cx="38" cy="46" r="3.5" fill="#303337" />
          <circle cx="62" cy="46" r="3.5" fill="#303337" />
          <path d="M41 59H59" stroke="#303337" strokeWidth="3.8" strokeLinecap="round" />
          <text x="80" y="30" fontSize="22" fontWeight="900" fill="#303337">؟</text>
        </>
      )}
    </svg>
  );
};

// ============================================================================
// 2. الاتصال بـ Gemini API (فعلي مع fallback محاكاة واضح وصادق)
// ============================================================================

const callGeminiAPI = async (prompt, systemInstruction) => {
  try {
    const response = await fetch('/api/gemini', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, systemInstruction }),
      signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) throw new Error('API unavailable');
    const result = await response.json();
    if (result.text) return { text: result.text, isSimulated: false };
  } catch { /* No key or network: use the clearly labelled demo. */ }
  return { text: null, isSimulated: true };
};

// ============================================================================
// 3. البيانات الافتراضية (الحالة النموذجية: القلمان المتشابهان)
// ============================================================================

const INITIAL_CASE = {
  id: 'GOL-2027-014',
  title: 'موقف القلمين المتشابهين',
  status: 'new', // 'new' | 'reviewed' | 'in_progress' | 'resolved'
  category: 'خلاف حول أداة شخصية متشابهة',
  priority: 'medium', // 'urgent' | 'medium' | 'normal'
  createdAt: 'اليوم - 10:15 ص',
  isRecurring: false,
  childA: {
    id: 'childA',
    name: 'عمر',
    age: '7 سنوات',
    grade: 'الصف الأول الابتدائي',
    specialistRole: 'المرشدة الطلابية',
    emotionsBefore: ['angry', 'sad'],
    emotionsAfter: [],
    storyRaw: 'كنت أرسم بقلمي الأزرق المخطط، ثم قمت لأشرب الماء، وعندما عدت وجدت قلمي على طاولة زميلي. شعرت بالزعل والغضب لأنني أظن أنه أخذه دون إذن.',
    storyOrganized:
      '• ما حدث: ترك عمر قلمه الأزرق المخطط على طاولته وذهب لشرب الماء، وعند عودته رأى قلماً مشابهاً على طاولة زميله.\n• الشعور: شعر بالغضب والحزن.\n• ما يحتاجه: التحقق بهدوء مما إذا كان القلم له، ومعرفة مكان قلمه.',
    expressionMethod: 'كتابة وصوت',
    drawingData: null,
    followUpNote: 'تم الاستماع لك بهدوء، وتُرتّب المرشدة الآن التحقق من القلمين بكل إنصاف.',
  },
  childB: {
    id: 'childB',
    name: 'فيصل',
    age: '7 سنوات',
    grade: 'الصف الأول الابتدائي',
    specialistRole: 'المرشدة الطلابية',
    emotionsBefore: ['surprised', 'confused'],
    emotionsAfter: [],
    storyRaw: 'هذا قلمي الأزرق الذي أحضرته معي من البيت اليوم. تفاجأت عندما قال زميلي إنه قلمه. أنا متأكد أن قلمي يشبهه تماماً وربما سقط قلمه تحت الكرسي.',
    storyOrganized:
      '• ما حدث: كان فيصل يستخدم قلمه الأزرق المشابه، وتفاجأ عندما أخبره عمر أن القلم له.\n• الشعور: شعر بالمفاجأة والارتباك.\n• ما يحتاجه: أن يُسمع كلامه دون اتهام، ومساعدة المرشدة في البحث عن القلم الآخر.',
    expressionMethod: 'صوت',
    drawingData: null,
    followUpNote: 'المرشدة تسمع روايتك باهتمام وستتأكد من الأمر معكما بعدالة.',
  },
  aiComparison:
    'يتشابه الموقفان في وجود قلم أزرق بنفس الشكل لدى الطفلين. يعتقد عمر أن قلمه أُخذ أثناء غيابه، بينما يؤكد فيصل أنه يحمل قلمه الخاص. قد يكون هناك تشابه بين الأدوات؛ هذه روايات افتراضية ولا تكفي لإثبات ما حدث. تعود المراجعة للمختصة.',
  suggestedActions: [
    'التحقق الهادئ مع الطفلين من العلامة الفارقة على كل قلم أو البحث تحت الطاولات.',
    'الاستماع لمشاعر كل طفل على حدة دون إجبار أيٍّ منهما على الاعتذار أو التصالح.',
    'تشجيع فكرة وضع ملصق اسم لكل طفل على أدواته المدرسية لتفادي التكرار مستقبلاً.',
    'الاطمئنان على مشاعر الطفلين بعد إغلاق الموقف.',
  ],
  approvedActions: [],
  parentUpdateDraft:
    'ولي أمر عمر الكريم، نشكركم على تعاونكم. استقبلت المرشدة الطلابية ملاحظة عمر اليوم بخصوص تشابه قلمه مع قلم أحد زملائه. يجري الآن التحقق بهدوء وإنصاف مع احترام خصوصية ومشاعر جميع الأطفال، وسنوافيكم بالنتيجة فور الاطمئنان.',
  parentUpdateApproved: false,
  parentComments: [],
  specialistReminders: [
    { id: 1, text: 'الاطمئنان على عمر وفيصل في الفسحة القادمة', done: false },
    { id: 2, text: 'تأكيد وصول القلم الصحيح لكل طفل قبل الانصراف', done: false },
  ],
  pastLogs: [
    { date: 'قبل أسبوعين', summary: 'تعاون عمر مع زملائه في ترتيب ركن الكتب - مشاعر إيجابية (مطمئن).' },
  ],
};

const OTHER_CASES = [
  { id: 'GOL-2027-011', title: 'انتظار الدور في الأرجوحة', child: 'ليان (6 سنوات - رياض الأطفال)', status: 'in_progress', priority: 'normal', role: 'المعلمة' },
  { id: 'GOL-2027-009', title: 'تلف صفحة من دفتر الرسم', child: 'سعد (8 سنوات - الصف الثاني)', status: 'resolved', priority: 'medium', role: 'المرشدة الطلابية' },
  { id: 'GOL-2027-007', title: 'تكرار عدم المشاركة في النشاط الجماعي', child: 'نورة (6 سنوات - الصف الأول)', status: 'recurring', priority: 'urgent', role: 'المرشدة الطلابية' },
];

// ============================================================================
// 4. مكون لوحة الرسم البسيطة للطفل
// ============================================================================

const DrawingPad = ({ onSave }) => {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState('#303337');

  const getPos = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return { x: clientX - rect.left, y: clientY - rect.top };
  };

  const start = (e) => {
    e.preventDefault();
    const ctx = canvasRef.current.getContext('2d');
    const pos = getPos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
    setIsDrawing(true);
  };

  const move = (e) => {
    if (!isDrawing) return;
    e.preventDefault();
    const ctx = canvasRef.current.getContext('2d');
    const pos = getPos(e);
    ctx.strokeStyle = color;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  };

  const end = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    onSave(canvasRef.current.toDataURL());
  };

  const clear = () => {
    const ctx = canvasRef.current.getContext('2d');
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    onSave(null);
  };

  return (
    <div className="bg-white border-2 border-[#B3D7F7] rounded-2xl p-3 space-y-3">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          {['#303337', '#60A5FA', '#F87171', '#34D399', '#FBBF24'].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)}
              className={`w-7 h-7 rounded-full border-2 ${color === c ? 'border-[#303337] scale-110' : 'border-transparent'}`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={clear}
          className="flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-xl bg-[#FAF6EF] text-[#303337] hover:bg-gray-200"
        >
          <Eraser className="w-4 h-4" /> مسح الرسم
        </button>
      </div>
      <canvas
        ref={canvasRef}
        width={520}
        height={220}
        className="w-full h-48 bg-[#FAF6EF]/60 rounded-xl touch-none cursor-crosshair border border-dashed border-[#B3D7F7]"
        onMouseDown={start}
        onMouseMove={move}
        onMouseUp={end}
        onMouseLeave={end}
        onTouchStart={start}
        onTouchMove={move}
        onTouchEnd={end}
      />
      <p className="text-xs text-[#303337]/60 text-center">ارسم ما حدث أو كيف تشعر بحرية</p>
    </div>
  );
};

// ============================================================================
// 5. التطبيق الرئيسي (قول GOL)
// ============================================================================

export default function App() {
  const [role, setRole] = useState('home'); // 'home' | 'child' | 'specialist' | 'parent'
  const [caseData, setCaseData] = useState(INITIAL_CASE);
  const [toast, setToast] = useState(null);
  const [aiStatusBadge, setAiStatusBadge] = useState('وضع العرض التجريبي (محاكاة)');

  // حالات واجهة الطفل
  const [childStep, setChildStep] = useState('feelings'); // feelings | express | chat | summary | status | rate_after
  const [childEmotions, setChildEmotions] = useState(['angry', 'sad']);
  const [expressMode, setExpressMode] = useState('text'); // text | voice | draw
  const [childStory, setChildStory] = useState(INITIAL_CASE.childA.storyRaw);
  const [isRecording, setIsRecording] = useState(false);
  const [childDrawing, setChildDrawing] = useState(null);
  const [chatMessages, setChatMessages] = useState([
    {
      sender: 'gol',
      text: 'أهلاً بك يا عمر. أنا هنا لأسمعك بهدوء ودون استعجال. هل تحب أن تحكي لي ماذا حدث اليوم مع القلم؟',
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [afterEmotion, setAfterEmotion] = useState(null);

  // حالات واجهة المختصة
  const [specialistTab, setSpecialistTab] = useState('dashboard'); // dashboard | review | reminders | history
  const [showRawA, setShowRawA] = useState(false);
  const [showRawB, setShowRawB] = useState(false);
  const [draftUpdate, setDraftUpdate] = useState(INITIAL_CASE.parentUpdateDraft);

  // حالات واجهة ولي الأمر
  const [parentMessage, setParentMessage] = useState('');
  const [rephrasedMessage, setRephrasedMessage] = useState('');
  const [rephrasing, setRephrasing] = useState(false);
  const [isSimulatedRephrase, setIsSimulatedRephrase] = useState(false);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  // تبديل المشاعر للطفل (اختيار أكثر من شعور)
  const toggleEmotion = (id) => {
    setChildEmotions((prev) =>
      prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id]
    );
  };

  // محاكاة التسجيل الصوتي للطفل
  const handleVoiceToggle = () => {
    if (!isRecording) {
      setIsRecording(true);
      showToast('بدأ الاستماع... تحدّث بهدوء');
    } else {
      setIsRecording(false);
      const voiceText =
        'كنت أرسم بقلمي الأزرق المخطط، ثم ذهبت لأشرب الماء، وعندما عدت وجدته عند زميلي. شعرت بالحزن والغضب.';
      setChildStory(voiceText);
      showToast('تم تحويل صوتك إلى نص (محاكاة تجريبية)');
    }
  };

  // إرسال رسالة في المحادثة الذكية المحايدة للطفل
  const handleChildChatSend = async (customText) => {
    const text = (customText || chatInput).trim();
    if (!text) return;
    setChatMessages((prev) => [...prev, { sender: 'child', text }]);
    setChatInput('');
    setChatLoading(true);

    // كشف فوري لمؤشرات الخطر دون انتظار الذكاء الاصطناعي
    const dangerWords = ['ضربني', 'أذاني', 'خائف جداً', 'يهددني', 'دم'];
    if (dangerWords.some((w) => text.includes(w))) {
      setCaseData((prev) => ({ ...prev, priority: 'urgent' }));
      setChatMessages((prev) => [
        ...prev,
        {
          sender: 'gol',
          text: 'شكرا لأنك أخبرتني. سلامتك مهمة. اطلب مساعدة شخص بالغ تثق به الآن. هذا نموذج تجريبي ولا يرسل تنبيها حقيقيا.',
        },
      ]);
      setChatLoading(false);
      showToast('تم رفع الأولوية داخل العرض التجريبي فقط');
      return;
    }

    const res = await callGeminiAPI(
      `الطفل عمر (7 سنوات) اختار المشاعر: ${childEmotions
        .map((id) => EMOTIONS.find((e) => e.id === id)?.label)
        .join('، ')}. وقال: "${text}". رد عليه بسؤال واحد بسيط ومحايد جداً لمساعدته على وصف مشاعره والموقف دون اتهام أي طفل ودون فرض إجابة.`,
      'أنت "قول"، مساعد تربوي لطيف ومحايد للأطفال من 6 إلى 8 سنوات. استخدم عربية فصحى مبسطة جداً. لا تتهم أحداً، لا تصدر أحكاماً، لا تجبر الطفل على الاعتذار، ولا تستخدم تمارين التنفس أو التأمل. اجعل ردك قصيراً (جملتين كحد أقصى).'
    );

    if (res.text) {
      setAiStatusBadge('متصل فعلياً بـ Gemini AI');
      setChatMessages((prev) => [...prev, { sender: 'gol', text: res.text }]);
    } else {
      setAiStatusBadge('وضع المحاكاة الذكية (للنموذج الأولي)');
      const neutralFollowUps = [
        'شكراً لك لأنك أخبرتني بذلك. ما الجزء الذي أزعجك أكثر في هذا الموقف؟',
        'أنا أسمعك باهتمام. هل تلاحظ أي علامة مميزة على قلمك تساعد المعلمة في التعرف عليه؟',
        'من الطبيعي أن تشعر هكذا عندما تفقد شيئاً تحبه. كيف تود أن نساعدك الآن؟',
      ];
      const nextReply = neutralFollowUps[Math.min(chatMessages.length - 1, neutralFollowUps.length - 1)];
      setChatMessages((prev) => [...prev, { sender: 'gol', text: nextReply }]);
    }
    setChatLoading(false);
  };

  // حفظ رواية الطفل وربطها بلوحة المختصة
  const submitChildStory = async () => {
    const conversation = chatMessages.filter(m => m.sender === 'child').map(m => m.text).join('\n');
    const raw = [childStory, conversation].filter(Boolean).join('\n');
    const feelings = childEmotions.map(id => EMOTIONS.find(e => e.id === id)?.label).join('، ') || 'لا أعرف شعوري';
    const res = await callGeminiAPI('رواية افتراضية: ' + raw + '\nالمشاعر المختارة: ' + feelings, 'لخص الرواية بصيغة محايدة ومختصرة. افصل بين ما قاله الطفل وما اختاره من مشاعر. لا تخترع أحداثا ولا تتهم أحدا ولا تصنف خطورة الموقف. اكتب بلغة عربية بسيطة.');
    setAiStatusBadge(res.text ? 'تم استخدام Gemini AI في التلخيص' : 'وضع العرض التجريبي (محاكاة)');
    setCaseData((prev) => ({
      ...prev,
      status: 'new',
      aiComparison: 'تحتاج الروايتان إلى مراجعة المختصة قبل مقارنة التفاصيل. المقارنة السابقة تخص المثال الافتراضي الأصلي.',
      parentUpdateApproved: false,
      childA: {
        ...prev.childA,
        emotionsBefore: childEmotions.length ? childEmotions : ['unknown'],
        storyRaw: raw,
        storyOrganized: res.text || ('الرواية كما وردت: ' + (raw || 'لم تكتب رواية بعد') + '\nالمشاعر المختارة: ' + feelings + '\nيلزم مراجعة المختصة.'),
        drawingData: childDrawing,
        expressionMethod: expressMode === 'voice' ? 'صوت' : expressMode === 'draw' ? 'رسم' : 'كتابة',
      },
    }));
    setChildStep('summary');
    showToast('تم حفظ روايتك في لوحة المختصة التجريبية');
  };

  // إعادة صياغة رسالة ولي الأمر الغاضبة بأسلوب تربوي ومحايد
  const handleRephraseParentMessage = async () => {
    if (!parentMessage.trim()) {
      showToast('اكتب رسالتك أولاً لإعادة صياغتها');
      return;
    }
    setRephrasing(true);
    const res = await callGeminiAPI(
      `أعد صياغة هذه الرسالة من ولي أمر غاضب لتصبح رسالة تربوية هادئة ومحايدة ومحترمة تحفظ كرامة الطفلين ولا تتهم الطفل الآخر: "${parentMessage}"`,
      'أنت مساعد تواصل تربوي في مدرسة ابتدائية. أعد صياغة رسائل أولياء الأمور بأسلوب عربي فصيح لطيف، مهني، محايد، يركز على سلامة الطفل والتعاون مع المدرسة دون اتهام أو لغة هجومية.'
    );

    if (res.text) {
      setRephrasedMessage(res.text);
      setIsSimulatedRephrase(false);
      setAiStatusBadge('متصل فعلياً بـ Gemini AI');
    } else {
      setRephrasedMessage(
        'السلام عليكم. أشعر بالقلق بشأن موقف تعرض له طفلي، وأرغب في توضيح التفاصيل والتعاون مع المختصة لفهم الموقف ومعالجته بهدوء وإنصاف.'
      );
      setIsSimulatedRephrase(true);
      setAiStatusBadge('وضع المحاكاة الذكية (للنموذج الأولي)');
    }
    setRephrasing(false);
  };

  // إرسال تعليق ولي الأمر المعتمد
  const sendParentComment = (textToSend) => {
    if (!textToSend.trim()) return;
    setCaseData((prev) => ({
      ...prev,
      parentComments: [
        ...prev.parentComments,
        { id: Date.now(), text: textToSend, time: 'الآن', author: 'ولي أمر عمر' },
      ],
    }));
    setParentMessage('');
    setRephrasedMessage('');
    showToast('تم حفظ الرسالة في العرض التجريبي');
  };

  // حفظ تقييم الطفل لمشاعره بعد المعالجة
  const saveAfterEmotion = (emId) => {
    setAfterEmotion(emId);
    setCaseData((prev) => ({
      ...prev,
      childA: { ...prev.childA, emotionsAfter: [emId] },
    }));
    showToast('تم تسجيل شعورك الجديد في العرض التجريبي');
  };

  const statusLabels = {
    new: { label: 'تم الاستلام (جديدة)', color: 'bg-sky-100 text-sky-800' },
    reviewed: { label: 'تمت المراجعة', color: 'bg-indigo-100 text-indigo-800' },
    in_progress: { label: 'قيد المتابعة', color: 'bg-amber-100 text-amber-800' },
    resolved: { label: 'تمت المعالجة', color: 'bg-emerald-100 text-emerald-800' },
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#FAF6EF] text-[#303337] font-sans flex flex-col">
      {/* شريط علوي ثابت */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#B3D7F7]/50 px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          <button
            onClick={() => setRole('home')}
            className="flex items-center gap-2 hover:opacity-85 transition"
          >
            <GolLogo size={42} />
          </button>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[10px] md:text-xs font-bold px-3 py-1.5 rounded-full bg-[#B3D7F7]/30 text-[#303337]">
              <Sparkles className="w-3.5 h-3.5 text-sky-600" />
              {aiStatusBadge}
            </span>
            {role !== 'home' && (
              <button
                onClick={() => setRole('home')}
                className="flex items-center gap-1.5 text-sm font-bold px-4 py-2 rounded-2xl bg-[#FAF6EF] border border-[#B3D7F7] hover:bg-[#B3D7F7]/20 transition"
              >
                <Home className="w-4 h-4" />
                الرئيسية
              </button>
            )}
          </div>
        </div>
      </header>

      {/* إشعار Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#303337] text-white px-5 py-3 rounded-2xl shadow-lg text-sm font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#B3D7F7]" />
          {toast}
        </div>
      )}

      {/* المحتوى الرئيسي */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 md:py-10">
        {/* ================================================================ */}
        {/* أولا: الشاشة الرئيسية                                            */}
        {/* ================================================================ */}
        {role === 'home' && (
          <div className="space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-4">
              <div className="inline-flex justify-center">
                <GolLogo size={76} showText={false} />
              </div>
              <h1 className="text-3xl md:text-4xl font-black text-[#303337]">
                مرحباً بكم في <span className="text-sky-600">قول</span>
              </h1>
              <p className="text-base md:text-lg text-[#303337]/75 leading-relaxed">
                مساعد تربوي ذكي للأطفال من عمر 6 إلى 8 سنوات، يساعد على التعبير عن المشاعر والمواقف اليومية،
                وتحقيق الإنصاف بين الأطفال، وتنظيم المتابعة التربوية والتواصل مع الأسرة.
              </p>
            </div>

            {/* المسارات الثلاثة */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* مسار الطفل */}
              <button
                onClick={() => setRole('child')}
                className="group bg-white rounded-3xl p-7 border-2 border-[#B3D7F7] shadow-sm hover:shadow-md hover:-translate-y-1 transition text-right flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-[#B3D7F7]/30 flex items-center justify-center">
                    <EmotionBubble emotionId="happy" size={48} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-[#303337]">الطفل</h2>
                    <p className="text-sm text-[#303337]/70 mt-2 leading-relaxed">
                      أخبر قول كيف تشعر اليوم، واحكِ موقفك بالصوت أو الكتابة أو الرسم بسهولة وأمان.
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl bg-[#B3D7F7] text-[#303337] font-black text-base group-hover:bg-sky-300 transition">
                  ابدأ يا بطل <ArrowRight className="w-5 h-5 rotate-180" />
                </span>
              </button>

              {/* مسار المختصة التربوية */}
              <button
                onClick={() => setRole('specialist')}
                className="group bg-white rounded-3xl p-7 border-2 border-[#B3D7F7] shadow-sm hover:shadow-md hover:-translate-y-1 transition text-right flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-100 flex items-center justify-center">
                    <UserCheck className="w-8 h-8 text-emerald-700" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-[#303337]">المختصة التربوية</h2>
                    <p className="text-sm text-[#303337]/70 mt-2 leading-relaxed">
                      المعلمة في رياض الأطفال (6 سنوات) والمرشدة الطلابية في الصفوف الأولية (6–8 سنوات) لمراجعة الروايات بإنصاف.
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl bg-[#303337] text-white font-black text-base group-hover:bg-black transition">
                  لوحة المتابعة <ArrowRight className="w-5 h-5 rotate-180" />
                </span>
              </button>

              {/* مسار ولي الأمر */}
              <button
                onClick={() => setRole('parent')}
                className="group bg-white rounded-3xl p-7 border-2 border-[#B3D7F7] shadow-sm hover:shadow-md hover:-translate-y-1 transition text-right flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-amber-100 flex items-center justify-center">
                    <HeartHandshake className="w-8 h-8 text-amber-700" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-[#303337]">ولي الأمر</h2>
                    <p className="text-sm text-[#303337]/70 mt-2 leading-relaxed">
                      متابعة حالة طفلك فقط، والاطلاع على تحديثات المختصة المعتمدة، والتواصل بأسلوب تربوي داعم.
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl bg-[#FAF6EF] border-2 border-[#303337]/15 text-[#303337] font-black text-base group-hover:bg-[#B3D7F7]/30 transition">
                  متابعة طفلي <ArrowRight className="w-5 h-5 rotate-180" />
                </span>
              </button>
            </div>

            {/* شريط الإنصاف والخصوصية */}
            <div className="bg-white rounded-3xl p-5 border border-[#B3D7F7]/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-[#B3D7F7]/30">
                  <ShieldCheck className="w-6 h-6 text-[#303337]" />
                </div>
                <div>
                  <h3 className="font-black text-sm">ميثاق الإنصاف والخصوصية</h3>
                  <p className="text-xs text-[#303337]/70 mt-0.5">
                    لا يُوصف أي طفل بالمذنب • لا عقوبات أو أحكام آلية • خصوصية كاملة لكل أسرة • القرار النهائي للمختصة التربوية.
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold px-3 py-1.5 rounded-xl bg-[#FAF6EF] border border-[#B3D7F7]">
                حالة تجريبية: {caseData.title}
              </span>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* ثانيا: واجهة الطفل                                               */}
        {/* ================================================================ */}
        {role === 'child' && (
          <div className="max-w-3xl mx-auto space-y-6">
            {/* شريط خطوات مبسط للطفل */}
            <div className="bg-white rounded-3xl p-4 border border-[#B3D7F7]/60 flex items-center justify-between gap-2 overflow-x-auto">
              {[
                { key: 'feelings', label: '1. مشاعري' },
                { key: 'express', label: '2. أحكي موقفي' },
                { key: 'chat', label: '3. دردشة مع قول' },
                { key: 'summary', label: '4. روايتي المرتبة' },
                { key: 'status', label: '5. المتابعة والتقييم' },
              ].map((s) => (
                <button
                  key={s.key}
                  onClick={() => setChildStep(s.key)}
                  className={`px-3.5 py-2 rounded-2xl text-xs md:text-sm font-black whitespace-nowrap transition ${
                    childStep === s.key
                      ? 'bg-[#B3D7F7] text-[#303337]'
                      : 'bg-[#FAF6EF] text-[#303337]/60 hover:text-[#303337]'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            {/* الخطوة 1: المشاعر التسعة */}
            {childStep === 'feelings' && (
              <div className="bg-white rounded-3xl p-6 md:p-8 border-2 border-[#B3D7F7]/60 shadow-sm space-y-6 text-center">
                <div className="flex flex-col items-center gap-3">
                  <GolLogo size={68} showText={false} />
                  <h2 className="text-2xl md:text-3xl font-black">أهلاً يا عمر! كيف تشعر اليوم؟</h2>
                  <p className="text-sm text-[#303337]/70">يمكنك اختيار شعور واحد أو أكثر مما تحسّ به الآن.</p>
                </div>

                <div className="grid grid-cols-3 gap-3 md:gap-4">
                  {EMOTIONS.map((em) => {
                    const selected = childEmotions.includes(em.id);
                    return (
                      <button
                        key={em.id}
                        onClick={() => toggleEmotion(em.id)}
                        className={`p-3 md:p-4 rounded-3xl border-2 flex flex-col items-center gap-2 transition ${
                          selected
                            ? 'border-[#303337] bg-[#FAF6EF] shadow-sm scale-[1.02]'
                            : 'border-transparent bg-[#FAF6EF]/50 hover:bg-[#FAF6EF]'
                        }`}
                      >
                        <EmotionBubble emotionId={em.id} size={58} selected={selected} />
                        <span className="text-xs md:text-sm font-black">{em.label}</span>
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() => setChildStep('express')}
                  className="w-full py-4 rounded-2xl bg-[#B3D7F7] hover:bg-sky-300 text-[#303337] font-black text-lg transition"
                >
                  التالي: أخبرني ماذا حدث
                </button>
              </div>
            )}

            {/* الخطوة 2: التعبير بالصوت أو الكتابة أو الرسم */}
            {childStep === 'express' && (
              <div className="bg-white rounded-3xl p-6 md:p-8 border-2 border-[#B3D7F7]/60 shadow-sm space-y-6">
                <div className="text-center space-y-1">
                  <h2 className="text-2xl font-black">كيف تحب أن تحكي موقفك؟</h2>
                  <p className="text-sm text-[#303337]/70">اختر الطريقة التي تريحك: بالكتابة أو الصوت أو الرسم.</p>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'text', label: 'الكتابة', icon: Type },
                    { id: 'voice', label: 'الصوت', icon: Mic },
                    { id: 'draw', label: 'الرسم', icon: PenTool },
                  ].map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setExpressMode(m.id)}
                      className={`p-4 rounded-2xl border-2 flex flex-col items-center gap-2 font-black text-sm transition ${
                        expressMode === m.id
                          ? 'bg-[#B3D7F7]/40 border-[#303337]'
                          : 'bg-[#FAF6EF] border-transparent'
                      }`}
                    >
                      <m.icon className="w-6 h-6" />
                      {m.label}
                    </button>
                  ))}
                </div>

                {expressMode === 'text' && (
                  <textarea
                    value={childStory}
                    onChange={(e) => setChildStory(e.target.value)}
                    rows={4}
                    placeholder="اكتب هنا ماذا حدث..."
                    className="w-full p-4 rounded-2xl bg-[#FAF6EF] border-2 border-[#B3D7F7] focus:outline-none focus:border-[#303337] text-base leading-relaxed"
                  />
                )}

                {expressMode === 'voice' && (
                  <div className="bg-[#FAF6EF] rounded-2xl p-6 text-center space-y-4 border-2 border-dashed border-[#B3D7F7]">
                    <button
                      onClick={handleVoiceToggle}
                      className={`w-20 h-20 rounded-full mx-auto flex items-center justify-center shadow-md transition ${
                        isRecording ? 'bg-red-400 text-white animate-pulse' : 'bg-[#B3D7F7] text-[#303337]'
                      }`}
                    >
                      {isRecording ? <MicOff className="w-9 h-9" /> : <Mic className="w-9 h-9" />}
                    </button>
                    <p className="font-bold text-sm">
                      {isRecording ? 'جارٍ الاستماع لك... اضغط للإيقاف' : 'اضغط على الميكروفون لتحكي قصتك بصوتك'}
                    </p>
                    <p className="text-xs text-[#303337]/60">(تحويل الصوت إلى نص يعمل بوضع المحاكاة في هذا النموذج الأولي)</p>
                  </div>
                )}

                {expressMode === 'draw' && <DrawingPad onSave={setChildDrawing} />}

                <div className="flex gap-3">
                  <button
                    onClick={() => setChildStep('chat')}
                    className="flex-1 py-4 rounded-2xl bg-[#B3D7F7] hover:bg-sky-300 text-[#303337] font-black text-base transition"
                  >
                    الدردشة مع قول
                  </button>
                  <button
                    onClick={submitChildStory}
                    className="flex-1 py-4 rounded-2xl bg-[#303337] text-white font-black text-base transition"
                  >
                    أرسل روايتي للمختصة
                  </button>
                </div>
              </div>
            )}

            {/* الخطوة 3: المحادثة الذكية المحايدة */}
            {childStep === 'chat' && (
              <div className="bg-white rounded-3xl p-6 border-2 border-[#B3D7F7]/60 shadow-sm space-y-5">
                <div className="flex items-center gap-3 border-b border-[#B3D7F7]/40 pb-3">
                  <GolLogo size={40} showText={false} />
                  <div>
                    <h2 className="font-black text-lg">دردشة هادئة مع قول</h2>
                    <p className="text-xs text-[#303337]/60">أسئلة بسيطة ومحايدة تساعدك على التعبير دون ضغط</p>
                  </div>
                </div>

                <div className="space-y-3 max-h-72 overflow-y-auto px-1">
                  {chatMessages.map((msg, i) => (
                    <div
                      key={i}
                      className={`p-4 rounded-2xl text-sm leading-relaxed max-w-[85%] ${
                        msg.sender === 'gol'
                          ? 'bg-[#B3D7F7]/30 text-[#303337] ml-auto rounded-tr-none'
                          : 'bg-[#FAF6EF] border border-[#B3D7F7] text-[#303337] mr-auto rounded-tl-none'
                      }`}
                    >
                      {msg.text}
                    </div>
                  ))}
                  {chatLoading && (
                    <div className="text-xs text-[#303337]/60 font-bold">قول يفكر في سؤال لطيف...</div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {[
                    'وجدت قلمي عند زميلي',
                    'شعرت بالزعل لأنه قلمي المفضل',
                    'أريد أن تساعدني المعلمة',
                  ].map((quick) => (
                    <button
                      key={quick}
                      onClick={() => handleChildChatSend(quick)}
                      className="text-xs font-bold px-3 py-2 rounded-xl bg-[#FAF6EF] border border-[#B3D7F7] hover:bg-[#B3D7F7]/20"
                    >
                      {quick}
                    </button>
                  ))}
                </div>

                <div className="flex gap-2">
                  <input
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleChildChatSend()}
                    placeholder="اكتب إجابتك هنا..."
                    className="flex-1 px-4 py-3 rounded-2xl bg-[#FAF6EF] border border-[#B3D7F7] focus:outline-none text-sm"
                  />
                  <button
                    onClick={() => handleChildChatSend()}
                    className="px-5 py-3 rounded-2xl bg-[#B3D7F7] font-black text-sm flex items-center gap-1"
                  >
                    <Send className="w-4 h-4" /> إرسال
                  </button>
                </div>

                <button
                  onClick={submitChildStory}
                  className="w-full py-3.5 rounded-2xl bg-[#303337] text-white font-black text-sm"
                >
                  رتّب روايتي واطلب مساعدة المختصة
                </button>
              </div>
            )}

            {/* الخطوة 4: ترتيب الرواية */}
            {childStep === 'summary' && (
              <div className="bg-white rounded-3xl p-6 md:p-8 border-2 border-[#B3D7F7]/60 shadow-sm space-y-5">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                  <h2 className="text-2xl font-black">هذه روايتك بعد أن رتبناها معاً</h2>
                </div>

                <div className="flex flex-wrap gap-2">
                  {childEmotions.map((id) => (
                    <span
                      key={id}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF6EF] border border-[#B3D7F7] text-xs font-bold"
                    >
                      <EmotionBubble emotionId={id} size={24} />
                      {EMOTIONS.find((e) => e.id === id)?.label}
                    </span>
                  ))}
                </div>

                <div className="bg-[#FAF6EF] rounded-2xl p-5 space-y-2 text-sm leading-relaxed whitespace-pre-line border border-[#B3D7F7]/50">
                  {caseData.childA.storyOrganized}
                </div>

                {childDrawing && (
                  <div className="space-y-2">
                    <p className="text-xs font-bold">رسمتك المرفقة:</p>
                    <img src={childDrawing} alt="رسمة الطفل" className="rounded-2xl border border-[#B3D7F7] max-h-48" />
                  </div>
                )}

                <button
                  onClick={() => setChildStep('status')}
                  className="w-full py-4 rounded-2xl bg-[#B3D7F7] text-[#303337] font-black text-base"
                >
                  متابعة حالة طلبي وتقييم شعوري
                </button>
              </div>
            )}

            {/* الخطوة 5: حالة المتابعة وتقييم الشعور بعد المعالجة */}
            {childStep === 'status' && (
              <div className="bg-white rounded-3xl p-6 md:p-8 border-2 border-[#B3D7F7]/60 shadow-sm space-y-6 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-100 text-sky-900 font-black text-sm">
                  <Clock className="w-4 h-4" />
                  حالة طلبك: {statusLabels[caseData.status]?.label}
                </div>
                <p className="text-base text-[#303337]/80 leading-relaxed">{caseData.childA.followUpNote}</p>

                <div className="border-t border-[#B3D7F7]/40 pt-6 space-y-4">
                  <h3 className="text-xl font-black">كيف تشعر الآن؟</h3>
                  <div className="flex flex-wrap justify-center gap-3">
                    {EMOTIONS.map(e => e.id).map((id) => (
                      <button
                        key={id}
                        onClick={() => saveAfterEmotion(id)}
                        className={`p-3 rounded-2xl border-2 flex flex-col items-center gap-1 transition ${
                          afterEmotion === id ? 'border-[#303337] bg-[#B3D7F7]/30' : 'border-transparent bg-[#FAF6EF]'
                        }`}
                      >
                        <EmotionBubble emotionId={id} size={48} selected={afterEmotion === id} />
                        <span className="text-xs font-bold">{EMOTIONS.find((e) => e.id === id)?.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================================================================ */}
        {/* ثالثا: واجهة المختصة التربوية                                    */}
        {/* ================================================================ */}
        {role === 'specialist' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-5 border border-[#B3D7F7]/70 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-black">لوحة المختصة التربوية</h1>
                <p className="text-xs text-[#303337]/70 mt-1">
                  المعلمة في رياض الأطفال (6 سنوات) • المرشدة الطلابية في الصفوف الأولية (6–8 سنوات)
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'dashboard', label: 'الحالات', icon: FileText },
                  { id: 'review', label: 'مقارنة الروايات', icon: Scale },
                  { id: 'reminders', label: 'التذكيرات', icon: Bell },
                  { id: 'history', label: 'السجل', icon: History },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setSpecialistTab(tab.id)}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-black transition ${
                      specialistTab === tab.id ? 'bg-[#303337] text-white' : 'bg-[#FAF6EF] text-[#303337]'
                    }`}
                  >
                    <tab.icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {specialistTab === 'dashboard' && (
              <div className="space-y-5">
                {/* إحصائيات سريعة */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { label: 'حالات جديدة', count: 1, color: 'bg-sky-50 border-sky-200' },
                    { label: 'متكررة', count: 1, color: 'bg-red-50 border-red-200' },
                    { label: 'قيد المتابعة', count: 1, color: 'bg-amber-50 border-amber-200' },
                    { label: 'منتهية', count: 1, color: 'bg-emerald-50 border-emerald-200' },
                  ].map((stat) => (
                    <div key={stat.label} className={`rounded-2xl p-4 border ${stat.color}`}>
                      <p className="text-xs font-bold text-[#303337]/70">{stat.label}</p>
                      <p className="text-2xl font-black mt-1">{stat.count}</p>
                    </div>
                  ))}
                </div>

                {/* الحالة النموذجية النشطة */}
                <div className="bg-white rounded-3xl p-6 border-2 border-[#B3D7F7] space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-black">
                        أولوية الحالة التجريبية: {caseData.priority === 'urgent' ? 'عاجلة' : caseData.priority === 'medium' ? 'متوسطة' : 'اعتيادية'}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-black ${statusLabels[caseData.status]?.color}`}>
                        {statusLabels[caseData.status]?.label}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-[#303337]/60">{caseData.id}</span>
                  </div>

                  <div>
                    <h2 className="text-xl font-black">{caseData.title}</h2>
                    <p className="text-sm text-[#303337]/70 mt-1">
                      التصنيف الافتراضي للمثال: <strong>{caseData.category}</strong> • الأطراف: عمر وفيصل (استماع مستقل)
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() => { setSpecialistTab('review'); setCaseData(prev => ({...prev, status: prev.status === 'new' ? 'reviewed' : prev.status})); }}
                      className="px-5 py-2.5 rounded-2xl bg-[#B3D7F7] text-[#303337] font-black text-sm"
                    >
                      مراجعة الروايات والمقارنة
                    </button>
                    <button
                      onClick={() => {
                        setCaseData((prev) => ({ ...prev, status: 'in_progress' }));
                        showToast('تم تحديث الحالة إلى: قيد المتابعة');
                      }}
                      className="px-5 py-2.5 rounded-2xl bg-[#FAF6EF] border border-[#B3D7F7] font-bold text-sm"
                    >
                      تحديث الحالة: قيد المتابعة
                    </button>
                    <button onClick={() => {setCaseData(prev => ({...prev, status: 'resolved'})); showToast('تم إغلاق الحالة التجريبية بقرار المختصة');}} className="px-5 py-2.5 rounded-2xl bg-emerald-100 font-bold text-sm">تمت المعالجة</button>
                  </div>
                </div>

                {/* حالات افتراضية إضافية */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {OTHER_CASES.map((c) => (
                    <div key={c.id} className="bg-white rounded-2xl p-4 border border-[#B3D7F7]/50 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#303337]/60">{c.role}</span>
                        <span className="text-[11px] font-black px-2 py-0.5 rounded-full bg-[#FAF6EF]">
                          {c.priority === 'urgent' ? 'عاجلة' : c.priority === 'medium' ? 'متوسطة' : 'اعتيادية'}
                        </span>
                      </div>
                      <h3 className="font-black text-sm">{c.title}</h3>
                      <p className="text-xs text-[#303337]/70">{c.child}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {specialistTab === 'review' && (
              <div className="space-y-6">
                {/* استماع مستقل لكل طفل */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* رواية عمر */}
                  <div className="bg-white rounded-3xl p-5 border-2 border-[#B3D7F7] space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-black text-lg">رواية الطفل: {caseData.childA.name}</h3>
                      <span className="text-xs px-2.5 py-1 rounded-full bg-[#FAF6EF] font-bold">
                        {caseData.childA.expressionMethod}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <span>المشاعر قبل:</span>
                      {caseData.childA.emotionsBefore.map((id) => (
                        <EmotionBubble key={id} emotionId={id} size={28} />
                      ))}
                      {caseData.childA.emotionsAfter.length > 0 && (
                        <>
                          <span className="mr-3">بعد:</span>
                          {caseData.childA.emotionsAfter.map((id) => (
                            <EmotionBubble key={id} emotionId={id} size={28} />
                          ))}
                        </>
                      )}
                    </div>
                    <div className="bg-[#FAF6EF] rounded-2xl p-4 text-sm leading-relaxed whitespace-pre-line">
                      {showRawA ? caseData.childA.storyRaw : caseData.childA.storyOrganized}
                    </div>
                    <button
                      onClick={() => setShowRawA(!showRawA)}
                      className="text-xs font-black text-sky-700 flex items-center gap-1"
                    >
                      <Eye className="w-4 h-4" />
                      {showRawA ? 'عرض الملخص الذكي' : 'الاطلاع على الرواية الأصلية'}
                    </button>
                  </div>

                  {/* رواية فيصل */}
                  <div className="bg-white rounded-3xl p-5 border-2 border-[#B3D7F7] space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-black text-lg">رواية الطفل: {caseData.childB.name}</h3>
                      <span className="text-xs px-2.5 py-1 rounded-full bg-[#FAF6EF] font-bold">
                        {caseData.childB.expressionMethod}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <span>المشاعر قبل:</span>
                      {caseData.childB.emotionsBefore.map((id) => (
                        <EmotionBubble key={id} emotionId={id} size={28} />
                      ))}
                    </div>
                    <div className="bg-[#FAF6EF] rounded-2xl p-4 text-sm leading-relaxed whitespace-pre-line">
                      {showRawB ? caseData.childB.storyRaw : caseData.childB.storyOrganized}
                    </div>
                    <button
                      onClick={() => setShowRawB(!showRawB)}
                      className="text-xs font-black text-sky-700 flex items-center gap-1"
                    >
                      <Eye className="w-4 h-4" />
                      {showRawB ? 'عرض الملخص الذكي' : 'الاطلاع على الرواية الأصلية'}
                    </button>
                  </div>
                </div>

                {/* مقارنة محايدة دون تحديد المخطئ */}
                <div className="bg-white rounded-3xl p-6 border border-[#B3D7F7] space-y-3">
                  <div className="flex items-center gap-2 text-sky-800 font-black">
                    <Scale className="w-5 h-5" />
                    مقارنة الروايات (مثال توضيحي، دون تحديد مخطئ)
                  </div>
                  <p className="text-sm leading-relaxed">{caseData.aiComparison}</p>
                </div>

                {/* إجراءات تربوية مقترحة */}
                <div className="bg-white rounded-3xl p-6 border border-[#B3D7F7] space-y-4">
                  <h3 className="font-black text-base">إجراءات تربوية مقترحة (قابلة للمراجعة والقرار النهائي لكِ)</h3>
                  <div className="space-y-2">
                    {caseData.suggestedActions.map((act, idx) => (
                      <label key={idx} className="flex items-start gap-3 p-3 rounded-2xl bg-[#FAF6EF] cursor-pointer">
                        <input
                          type="checkbox"
                          className="mt-1 w-4 h-4 accent-[#303337]"
                          checked={caseData.approvedActions.includes(idx)}
                          onChange={() => {
                            setCaseData((prev) => ({
                              ...prev,
                              approvedActions: prev.approvedActions.includes(idx)
                                ? prev.approvedActions.filter((i) => i !== idx)
                                : [...prev.approvedActions, idx],
                            }));
                          }}
                        />
                        <span className="text-sm">{act}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* اعتماد التحديث للأسرة */}
                <div className="bg-white rounded-3xl p-6 border-2 border-emerald-200 space-y-4">
                  <h3 className="font-black text-base flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    اعتماد التحديث قبل إرساله لولي أمر عمر (لا تظهر بيانات الطفل الآخر)
                  </h3>
                  <textarea
                    rows={3}
                    value={draftUpdate}
                    onChange={(e) => setDraftUpdate(e.target.value)}
                    className="w-full p-4 rounded-2xl bg-[#FAF6EF] border border-[#B3D7F7] text-sm"
                  />
                  <button
                    onClick={() => {
                      setCaseData((prev) => ({
                        ...prev,
                        parentUpdateDraft: draftUpdate,
                        parentUpdateApproved: true,
                        status: 'in_progress',
                      }));
                      showToast('تم اعتماد التحديث في العرض التجريبي');
                    }}
                    className="px-6 py-3 rounded-2xl bg-emerald-600 text-white font-black text-sm"
                  >
                    اعتماد وإرسال لولي الأمر
                  </button>
                </div>
              </div>
            )}

            {specialistTab === 'reminders' && (
              <div className="bg-white rounded-3xl p-6 border border-[#B3D7F7] space-y-4">
                <h3 className="font-black text-lg">تذكيرات المتابعة والاطمئنان</h3>
                {caseData.specialistReminders.map((r) => (
                  <label key={r.id} className="flex items-center gap-3 p-4 rounded-2xl bg-[#FAF6EF] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={r.done}
                      onChange={() =>
                        setCaseData((prev) => ({
                          ...prev,
                          specialistReminders: prev.specialistReminders.map((item) =>
                            item.id === r.id ? { ...item, done: !item.done } : item
                          ),
                        }))
                      }
                      className="w-5 h-5 accent-emerald-600"
                    />
                    <span className={`text-sm font-bold ${r.done ? 'line-through opacity-50' : ''}`}>{r.text}</span>
                  </label>
                ))}
              </div>
            )}

            {specialistTab === 'history' && (
              <div className="bg-white rounded-3xl p-6 border border-[#B3D7F7] space-y-4">
                <h3 className="font-black text-lg">سجل المواقف السابقة</h3>
                {caseData.pastLogs.map((log, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-[#FAF6EF] text-sm">
                    <span className="font-black text-sky-700">{log.date}: </span>
                    {log.summary}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ================================================================ */}
        {/* رابعا: واجهة ولي الأمر                                           */}
        {/* ================================================================ */}
        {role === 'parent' && (
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-white rounded-3xl p-6 border-2 border-[#B3D7F7] space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h1 className="text-2xl font-black">متابعة طفلي: {caseData.childA.name}</h1>
                  <p className="text-xs text-[#303337]/70 mt-1 flex items-center gap-1">
                    <Lock className="w-3.5 h-3.5" />
                    في واجهة العرض تظهر بيانات الطفل الافتراضي فقط؛ ليست صلاحيات وصول فعلية.
                  </p>
                </div>
                <span className={`px-3 py-1.5 rounded-full text-xs font-black ${statusLabels[caseData.status]?.color}`}>
                  {statusLabels[caseData.status]?.label}
                </span>
              </div>

              {/* خط زمني مبسط للحالة */}
              <div className="grid grid-cols-4 gap-2 text-center text-[11px] font-bold pt-2">
                {['تم الاستلام', 'تمت المراجعة', 'قيد المتابعة', 'تمت المعالجة'].map((step, i) => {
                  const activeIndex = ['new', 'reviewed', 'in_progress', 'resolved'].indexOf(caseData.status);
                  const active = i <= activeIndex;
                  return (
                    <div
                      key={step}
                      className={`p-2 rounded-xl ${active ? 'bg-[#B3D7F7] text-[#303337]' : 'bg-[#FAF6EF] text-[#303337]/50'}`}
                    >
                      {step}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* تحديثات المختصة المعتمدة */}
            <div className="bg-white rounded-3xl p-6 border border-[#B3D7F7] space-y-3">
              <h2 className="font-black text-lg flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-sky-600" />
                تحديث المختصة التربوية المعتمد
              </h2>
              {caseData.parentUpdateApproved ? (
                <p className="bg-[#FAF6EF] rounded-2xl p-4 text-sm leading-relaxed border border-emerald-200">
                  {caseData.parentUpdateDraft}
                </p>
              ) : (
                <p className="text-sm text-[#303337]/60 bg-[#FAF6EF] rounded-2xl p-4">
                  سيظهر لك التحديث هنا فور مراجعته واعتماده من قبل المختصة التربوية.
                </p>
              )}
            </div>

            {/* مساعد إعادة صياغة الرسائل الغاضبة */}
            <div className="bg-white rounded-3xl p-6 border border-[#B3D7F7] space-y-4">
              <div>
                <h2 className="font-black text-lg">إضافة تعليق أو ملاحظة للمختصة</h2>
                <p className="text-xs text-[#303337]/70 mt-1">
                  يمكنك استخدام مساعد الصياغة الذكي لتحويل أي رسالة متوترة إلى أسلوب تربوي هادئ ومحايد قبل الإرسال.
                </p>
              </div>

              <textarea
                rows={3}
                value={parentMessage}
                onChange={(e) => setParentMessage(e.target.value)}
                placeholder="مثال: أنا غاضب جداً لأن زميل ابني أخذ قلمه، وأريد حلاً فوراً!"
                className="w-full p-4 rounded-2xl bg-[#FAF6EF] border border-[#B3D7F7] text-sm"
              />

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={handleRephraseParentMessage}
                  disabled={rephrasing}
                  className="px-4 py-2.5 rounded-2xl bg-[#B3D7F7] text-[#303337] font-black text-sm flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  {rephrasing ? 'جارٍ إعادة الصياغة...' : 'اقترح صياغة تربوية ومحايدة'}
                </button>
                <button
                  onClick={() => sendParentComment(parentMessage)}
                  className="px-4 py-2.5 rounded-2xl bg-[#FAF6EF] border border-[#B3D7F7] font-bold text-sm"
                >
                  إرسال رسالتي كما هي
                </button>
              </div>

              {rephrasedMessage && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-emerald-800">الرسالة المقترحة:</span>
                    {isSimulatedRephrase && (
                      <span className="text-[10px] font-bold text-emerald-700 bg-white px-2 py-0.5 rounded-full">
                        نموذج رسالة عام (محاكاة)
                      </span>
                    )}
                  </div>
                  <p className="text-sm leading-relaxed">{rephrasedMessage}</p>
                  <button
                    onClick={() => sendParentComment(rephrasedMessage)}
                    className="px-5 py-2 rounded-xl bg-emerald-600 text-white font-black text-xs"
                  >
                    اعتماد وإرسال الرسالة المقترحة
                  </button>
                </div>
              )}

              {caseData.parentComments.length > 0 && (
                <div className="pt-4 border-t border-[#B3D7F7]/40 space-y-2">
                  <p className="text-xs font-black text-[#303337]/60">رسائلك المرسلة:</p>
                  {caseData.parentComments.map((c) => (
                    <div key={c.id} className="bg-[#FAF6EF] rounded-2xl p-3 text-sm">
                      <span className="text-xs font-bold text-sky-700">{c.time}: </span>
                      {c.text}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* تذييل هادئ */}
      <footer className="py-5 text-center text-xs text-[#303337]/55 border-t border-[#B3D7F7]/40 bg-white">
        نموذج أولي تفاعلي لتطبيق <strong>قول | GOL</strong> • بيانات افتراضية فقط. الأدوار والإرسال محاكاة محلية وليست صلاحيات أو إشعارات حقيقية.
      </footer>
    </div>
  );
}
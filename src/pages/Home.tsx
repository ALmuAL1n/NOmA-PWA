import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bell,
  BookMarked,
  BookOpen,
  Bookmark,
  CalendarDays,
  ChartNoAxesCombined,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  CloudUpload,
  Download,
  FilePlus2,
  FileText,
  Filter,
  FolderOpen,
  Globe2,
  GraduationCap,
  LayoutDashboard,
  Library,
  LockKeyhole,
  LogOut,
  Mail,
  Menu,
  Megaphone,
  MoreHorizontal,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Users,
  UserRound,
  X,
  type LucideIcon,
} from 'lucide-react'
import '../App.css'

type Language = 'fa' | 'en'
type View = 'dashboard' | 'courses' | 'library' | 'announcements' | 'profile' | 'admin' | 'course'
type AuthMode = 'login' | 'register' | null
type UploadType = 'notes' | 'assignment' | 'slides' | 'sample'

type Course = {
  id: string
  code: string
  fa: string
  en: string
  facultyFa: string
  facultyEn: string
  professorFa: string
  professorEn: string
  termFa: string
  termEn: string
  progress: number
  resources: number
  color: string
  icon: LucideIcon
  descriptionFa: string
  descriptionEn: string
}

type Material = {
  id: string
  titleFa: string
  titleEn: string
  courseId: string
  typeFa: string
  typeEn: string
  format: string
  size: string
  pages: number
  dateFa: string
  dateEn: string
}

type AddedFile = { id: string; name: string; sourceFileName: string; courseId: string; size: string; date: string; resourceType: UploadType }

const courses: Course[] = [
  {
    id: 'calculus', code: 'MTH 201', fa: 'ریاضی عمومی ۱', en: 'Calculus I', facultyFa: 'علوم پایه', facultyEn: 'Basic Sciences',
    professorFa: 'دکتر نادری', professorEn: 'Dr. Naderi', termFa: 'نیم‌سال اول ۱۴۰۵', termEn: 'Fall 2026', progress: 72, resources: 2,
    color: 'violet', icon: ChartNoAxesCombined,
    descriptionFa: 'مفاهیم پایه حد، پیوستگی، مشتق و کاربردهای آن‌ها به همراه تمرین‌ها و منابع تکمیلی.',
    descriptionEn: 'Core concepts of limits, continuity, derivatives and their applications, with exercises and supplementary resources.',
  },
  {
    id: 'programming', code: 'CSE 102', fa: 'مبانی برنامه‌نویسی', en: 'Programming Fundamentals', facultyFa: 'مهندسی کامپیوتر', facultyEn: 'Computer Engineering',
    professorFa: 'مهندس رضایی', professorEn: 'Eng. Rezaei', termFa: 'نیم‌سال اول ۱۴۰۵', termEn: 'Fall 2026', progress: 48, resources: 1,
    color: 'blue', icon: BookOpen,
    descriptionFa: 'آشنایی با الگوریتم، تفکر محاسباتی و اصول برنامه‌نویسی با مثال‌های کاربردی.',
    descriptionEn: 'An introduction to algorithms, computational thinking and programming principles through practical examples.',
  },
  {
    id: 'physics', code: 'PHY 110', fa: 'فیزیک پایه', en: 'General Physics', facultyFa: 'علوم پایه', facultyEn: 'Basic Sciences',
    professorFa: 'دکتر صالحی', professorEn: 'Dr. Salehi', termFa: 'نیم‌سال اول ۱۴۰۵', termEn: 'Fall 2026', progress: 61, resources: 1,
    color: 'orange', icon: Sparkles,
    descriptionFa: 'مروری بر مکانیک، حرکت، نیرو و انرژی با جزوه‌ها و نمونه‌مسئله‌های منتخب.',
    descriptionEn: 'A review of mechanics, motion, forces and energy with notes and selected problem sets.',
  },
  {
    id: 'discrete', code: 'CSE 214', fa: 'ریاضیات گسسته', en: 'Discrete Mathematics', facultyFa: 'مهندسی کامپیوتر', facultyEn: 'Computer Engineering',
    professorFa: 'دکتر احمدی', professorEn: 'Dr. Ahmadi', termFa: 'نیم‌سال اول ۱۴۰۵', termEn: 'Fall 2026', progress: 35, resources: 1,
    color: 'green', icon: BookMarked,
    descriptionFa: 'منطق، مجموعه‌ها، روابط، شمارش و مبانی نظری موردنیاز علوم کامپیوتر.',
    descriptionEn: 'Logic, sets, relations, counting and theoretical foundations for computer science.',
  },
]

const baseMaterials: Material[] = [
  { id: 'm1', titleFa: 'جزوه جلسه اول تا سوم', titleEn: 'Lecture notes · Chapters 1–3', courseId: 'calculus', typeFa: 'جزوه درس', typeEn: 'Lecture notes', format: 'PDF', size: '2.4 MB', pages: 28, dateFa: '۲ روز پیش', dateEn: '2 days ago' },
  { id: 'm2', titleFa: 'تمرین سری اول', titleEn: 'Problem set 01', courseId: 'programming', typeFa: 'تمرین', typeEn: 'Assignment', format: 'PDF', size: '840 KB', pages: 6, dateFa: '۳ روز پیش', dateEn: '3 days ago' },
  { id: 'm3', titleFa: 'اسلایدهای مبانی مکانیک', titleEn: 'Introduction to Mechanics', courseId: 'physics', typeFa: 'اسلاید آموزشی', typeEn: 'Lecture slides', format: 'PDF', size: '5.1 MB', pages: 42, dateFa: '۵ روز پیش', dateEn: '5 days ago' },
  { id: 'm4', titleFa: 'خلاصه منطق گزاره‌ها', titleEn: 'Propositional Logic Summary', courseId: 'discrete', typeFa: 'خلاصه درس', typeEn: 'Study summary', format: 'PDF', size: '1.2 MB', pages: 14, dateFa: '۱ هفته پیش', dateEn: '1 week ago' },
  { id: 'm5', titleFa: 'نمونه سؤال میان‌ترم', titleEn: 'Midterm sample questions', courseId: 'calculus', typeFa: 'نمونه سؤال', typeEn: 'Sample questions', format: 'PDF', size: '1.8 MB', pages: 9, dateFa: '۱ هفته پیش', dateEn: '1 week ago' },
]

const announcements = [
  { id: 1, tagFa: 'اطلاعیه آموزشی', tagEn: 'Academic notice', titleFa: 'منابع میان‌ترم ریاضی عمومی به‌روزرسانی شد', titleEn: 'Calculus midterm resources updated', bodyFa: 'جزوه‌های فصل دوم و سوم به همراه نمونه سؤال جدید در صفحه درس قرار گرفت.', bodyEn: 'Chapter 2 and 3 notes, plus a new sample question set, are now available on the course page.', dateFa: 'امروز · ۱۰:۳۰', dateEn: 'Today · 10:30 AM', tone: 'blue' },
  { id: 2, tagFa: 'اطلاعیه سامانه', tagEn: 'Platform notice', titleFa: 'راهنمای استفاده از کتابخانه منابع', titleEn: 'Resource library guide', bodyFa: 'برای دسترسی سریع‌تر، می‌توانید منابع را بر اساس نام درس یا نوع فایل جست‌وجو کنید.', bodyEn: 'For quicker access, search resources by course name or file type.', dateFa: 'دیروز · ۱۴:۱۵', dateEn: 'Yesterday · 2:15 PM', tone: 'violet' },
  { id: 3, tagFa: 'یادآوری', tagEn: 'Reminder', titleFa: 'برنامه کلاس‌های نیم‌سال در دسترس است', titleEn: 'Semester class schedule is available', bodyFa: 'برنامه به‌روزشده کلاس‌ها را در بخش اطلاعات آموزشی مشاهده کنید.', bodyEn: 'View the updated class schedule in the academic information section.', dateFa: '۲ روز پیش', dateEn: '2 days ago', tone: 'green' },
]

const uploadTypeLabels: Record<UploadType, { fa: string; en: string }> = {
  notes: { fa: 'جزوه درس', en: 'Lecture notes' },
  assignment: { fa: 'تمرین', en: 'Assignment' },
  slides: { fa: 'اسلاید آموزشی', en: 'Lecture slides' },
  sample: { fa: 'نمونه سؤال', en: 'Sample questions' },
}

function formatBytes(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>
}

function PwaInstallButton({ language }: { language: Language }) {
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null)
  const [isInstalled, setIsInstalled] = useState(false)

  useEffect(() => {
    const checkInstalledState = () => {
      const nav = navigator as Navigator & { standalone?: boolean }
      const standalone = window.matchMedia('(display-mode: standalone)').matches || nav.standalone === true
      setIsInstalled(standalone)
    }

    const handleInstallPrompt = (event: Event) => {
      event.preventDefault()
      setInstallPrompt(event as InstallPromptEvent)
    }

    const handleInstalled = () => {
      setIsInstalled(true)
      setInstallPrompt(null)
    }

    checkInstalledState()
    window.addEventListener('beforeinstallprompt', handleInstallPrompt)
    window.addEventListener('appinstalled', handleInstalled)

    return () => {
      window.removeEventListener('beforeinstallprompt', handleInstallPrompt)
      window.removeEventListener('appinstalled', handleInstalled)
    }
  }, [])

  const handleInstall = async () => {
    if (isInstalled) return

    if (!installPrompt) {
      window.alert(language === 'fa'
        ? 'برای نصب NOMA در Chrome یا Edge منوی مرورگر (⋮) را باز کن و گزینه Install app یا نصب برنامه را بزن. در Safari آیفون، Share و سپس Add to Home Screen را انتخاب کن. نصب PWA به آدرس HTTPS یا localhost نیاز دارد.'
        : 'To install NOMA in Chrome or Edge, open the browser menu (⋮) and choose Install app. On iPhone Safari, tap Share, then Add to Home Screen. PWA installation requires HTTPS or localhost.')
      return
    }

    try {
      await installPrompt.prompt()
      const choice = await installPrompt.userChoice
      if (choice.outcome === 'accepted') setIsInstalled(true)
    } catch {
      window.alert(language === 'fa'
        ? 'فعلاً امکان بازکردن پنجره نصب وجود ندارد. از منوی مرورگر گزینه نصب برنامه را انتخاب کن.'
        : 'The install prompt could not be opened. Please use the browser menu and choose Install app.')
    } finally {
      setInstallPrompt(null)
    }
  }

  const label = language === 'fa'
    ? (isInstalled ? 'نصب‌شده' : 'نصب اپ')
    : (isInstalled ? 'Installed' : 'Install app')

  return (
    <button
      type="button"
      className="pwa-install-button"
      onClick={handleInstall}
      disabled={isInstalled}
      aria-label={label}
      title={label}
    >
      <Download size={15} />
      <span className="pwa-install-label">{label}</span>
    </button>
  )
}

export default function Home() {
  const [language, setLanguage] = useState<Language>('fa')
  const [view, setView] = useState<View>('dashboard')
  const [selectedCourseId, setSelectedCourseId] = useState('calculus')
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [authMode, setAuthMode] = useState<AuthMode>(null)
  const [toast, setToast] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [adminPreviewEnabled, setAdminPreviewEnabled] = useState(false)
  const [addedFiles, setAddedFiles] = useState<AddedFile[]>([])
  const [uploadCourse, setUploadCourse] = useState(courses[0].id)
  const [uploadTitle, setUploadTitle] = useState('')
  const [uploadType, setUploadType] = useState<UploadType>('notes')
  const [uploadFileName, setUploadFileName] = useState('')
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [savedIds, setSavedIds] = useState<string[]>(['m1'])
  const fileInputRef = useRef<HTMLInputElement>(null)
  const isFa = language === 'fa'
  const direction = isFa ? 'rtl' : 'ltr'
  const t = (fa: string, en: string) => isFa ? fa : en

  const allMaterials = useMemo(() => [
    ...addedFiles.map((file): Material => ({
      id: file.id, titleFa: file.name, titleEn: file.name, courseId: file.courseId,
      typeFa: uploadTypeLabels[file.resourceType].fa, typeEn: uploadTypeLabels[file.resourceType].en, format: file.sourceFileName.split('.').pop()?.toUpperCase() || 'FILE',
      size: file.size, pages: 0, dateFa: 'همین حالا', dateEn: 'Just now',
    })),
    ...baseMaterials,
  ], [addedFiles])

  const filteredMaterials = useMemo(() => allMaterials.filter((item) => {
    const course = courses.find((entry) => entry.id === item.courseId)
    const searchText = `${item.titleFa} ${item.titleEn} ${course?.fa ?? ''} ${course?.en ?? ''}`.toLowerCase()
    const matchesSearch = searchText.includes(query.toLowerCase())
    const matchesFilter = filter === 'all' || (filter === 'pdf' ? item.format === 'PDF' : item.typeEn.toLowerCase().includes(filter))
    return matchesSearch && matchesFilter
  }), [allMaterials, filter, query])

  const selectedCourse = courses.find((course) => course.id === selectedCourseId) ?? courses[0]
  const courseMaterials = allMaterials.filter((item) => item.courseId === selectedCourseId)

  const showToast = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 3200)
  }

  const navigate = (nextView: View) => {
    setView(nextView)
    setQuery('')
    setMobileMenuOpen(false)
  }

  const openCourse = (id: string) => {
    setSelectedCourseId(id)
    setView('course')
    setQuery('')
  }

  const handleUpload = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!selectedFile) {
      showToast(t('ابتدا فایل موردنظر را انتخاب کنید.', 'Please choose a file first.'))
      return
    }
    if (selectedFile.size > 20 * 1024 * 1024) {
      showToast(t('حجم فایل نباید بیشتر از ۲۰ مگابایت باشد.', 'The file must be 20 MB or smaller.'))
      return
    }
    if (!/\.(pdf|ppt|pptx|doc|docx)$/i.test(selectedFile.name)) {
      showToast(t('فرمت فایل پشتیبانی نمی‌شود.', 'This file type is not supported.'))
      return
    }
    if (!uploadTitle.trim()) {
      showToast(t('عنوان فایل را وارد کنید.', 'Please enter a file title.'))
      return
    }
    setAddedFiles((previous) => [{
      id: `up-${Date.now()}`, name: uploadTitle.trim(), sourceFileName: selectedFile.name, courseId: uploadCourse, resourceType: uploadType,
      size: formatBytes(selectedFile.size), date: new Date().toLocaleDateString(),
    }, ...previous])
    setSelectedFile(null)
    setUploadFileName('')
    setUploadTitle('')
    if (fileInputRef.current) fileInputRef.current.value = ''
    showToast(t('فایل به فهرست نمایشی اضافه شد؛ هنوز روی سرور ذخیره نشده است.', 'File added to the demo list; it has not been saved to a server.'))
  }

  const toggleSaved = (id: string) => {
    setSavedIds((previous) => previous.includes(id) ? previous.filter((item) => item !== id) : [...previous, id])
  }

  const handleAuthSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    showToast(t('این فرم فقط پیش‌نمایش است؛ برای ورود یا ثبت‌نام واقعی باید سرویس احراز هویت دانشگاه متصل شود.', 'This is a preview form. Real sign-in and registration require the university authentication service.'))
  }

  const courseName = (course: Course) => t(course.fa, course.en)
  const pageTitle: Record<View, string> = {
    dashboard: t('داشبورد دانشجو', 'Student dashboard'),
    courses: t('درس‌های من', 'My courses'),
    library: t('کتابخانه منابع', 'Resource library'),
    announcements: t('اطلاعیه‌ها', 'Announcements'),
    profile: t('حساب کاربری', 'My profile'),
    admin: t('پنل مدیریت', 'Admin workspace'),
    course: courseName(selectedCourse),
  }

  const sidebarItems: { id: View; label: string; en: string; icon: LucideIcon }[] = [
    { id: 'dashboard', label: 'داشبورد', en: 'Dashboard', icon: LayoutDashboard },
    { id: 'courses', label: 'درس‌های من', en: 'My courses', icon: BookOpen },
    { id: 'library', label: 'کتابخانه منابع', en: 'Resource library', icon: Library },
    { id: 'announcements', label: 'اطلاعیه‌ها', en: 'Announcements', icon: Megaphone },
  ]

  const renderMaterialRow = (material: Material) => {
    const course = courses.find((item) => item.id === material.courseId) ?? courses[0]
    const saved = savedIds.includes(material.id)
    return (
      <div className="material-row" key={material.id}>
        <div className={`file-icon ${material.format.toLowerCase() === 'pdf' ? 'pdf' : 'generic'}`}><FileText size={19} /></div>
        <div className="material-info">
          <strong>{t(material.titleFa, material.titleEn)}</strong>
          <span>{courseName(course)} <i /> {t(material.typeFa, material.typeEn)}</span>
        </div>
        <div className="material-meta"><span>{material.format}</span><small>{material.size}</small></div>
        <div className="material-date">{t(material.dateFa, material.dateEn)}</div>
        <div className="material-actions">
          <button className={`icon-button ${saved ? 'is-saved' : ''}`} aria-label={t('ذخیره', 'Save')} onClick={() => toggleSaved(material.id)}><Bookmark size={17} fill={saved ? 'currentColor' : 'none'} /></button>
          <button className="icon-button" aria-label={t('دانلود', 'Download')} onClick={() => showToast(t('فایل نمونه است؛ لینک دانلود پس از اتصال فایل‌های واقعی فعال می‌شود.', 'Demo file only; downloads will work when real files are connected.'))}><Download size={17} /></button>
        </div>
      </div>
    )
  }

  const renderCourseCard = (course: Course, compact = false) => {
    const Icon = course.icon
    return (
      <button className={`course-card ${compact ? 'compact' : ''}`} key={course.id} onClick={() => openCourse(course.id)}>
        <div className="course-card-top">
          <div className={`course-icon ${course.color}`}><Icon size={21} strokeWidth={1.8} /></div>
          <span className="course-code">{course.code}</span>
          <ArrowUpRight className="course-open" size={17} />
        </div>
        <div className="course-card-title">{courseName(course)}</div>
        <div className="course-card-subtitle">{t(course.professorFa, course.professorEn)}</div>
        <div className="course-card-bottom">
          <span><FileText size={14} /> {course.resources} {t('منبع', 'resources')}</span>
          <span>{course.progress}%</span>
        </div>
        <div className="progress-track"><span style={{ width: `${course.progress}%` }} /></div>
      </button>
    )
  }

  const renderDashboard = () => (
    <>
      <section className="welcome-row">
        <div>
          <div className="eyebrow"><span className="eyebrow-dot" /> {t('پورتال آموزشی دانشجویان', 'STUDENT LEARNING PORTAL')}</div>
          <h1>{t('سلام، به فضای یادگیری‌ات خوش آمدی', 'Welcome to your learning space')}</h1>
          <p>{t('همه منابع درسی‌ات، یک‌جا و همیشه در دسترس.', 'All your study resources, organized in one place.')}</p>
        </div>
        <button className="semester-pill" onClick={() => showToast(t('ترم فعال: نیم‌سال اول ۱۴۰۵', 'Active term: Fall 2026'))}>
          <CalendarDays size={16} /><span>{t('نیم‌سال اول ۱۴۰۵', 'Fall semester 2026')}</span><ChevronDown size={15} />
        </button>
      </section>

      <section className="hero-panel">
        <div className="hero-copy">
          <div className="hero-label"><Sparkles size={15} /> {t('شروع یک ترم پربار', 'A fresh semester')}</div>
          <h2>{t('یادگیری منظم،\nنتیجه‌های بهتر.', 'Stay organized.\nLearn with focus.')}</h2>
          <p>{t('درس‌ها و منابع منتخب این نیم‌سال را دنبال کن و همیشه یک قدم جلوتر باش.', 'Keep track of your courses and curated resources throughout the semester.')}</p>
          <button className="hero-button" onClick={() => navigate('courses')}>{t('مشاهده درس‌های من', 'Explore my courses')} {isFa ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}</button>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="hero-book"><BookOpen size={72} strokeWidth={1.15} /></div>
          <div className="floating-note note-top"><span className="note-mark"><Check size={12} /></span>{t('منابع به‌روز', 'Updated resources')}</div>
          <div className="floating-note note-bottom"><span className="note-graphic"><FileText size={15} /></span><span><b>5</b><small>{t('فایل آموزشی', 'Learning files')}</small></span></div>
          <div className="hero-star star-a">✳</div><div className="hero-star star-b">✦</div>
        </div>
        <div className="hero-index">01 <span /> 03</div>
      </section>

      <section className="stat-grid">
        <div className="stat-card"><div className="stat-icon blue"><BookOpen size={19} /></div><div><span>{t('درس‌های فعال', 'Active courses')}</span><strong>۴ <small>{t('درس', 'courses')}</small></strong></div><div className="stat-foot positive"><span>+۲</span> {t('نسبت به ترم قبل', 'vs last term')}</div></div>
        <div className="stat-card"><div className="stat-icon violet"><FolderOpen size={19} /></div><div><span>{t('منابع در دسترس', 'Available resources')}</span><strong>۵ <small>{t('فایل', 'files')}</small></strong></div><div className="stat-foot">{t('در ۴ درس دسته‌بندی شده', 'Across 4 courses')}</div></div>
        <div className="stat-card"><div className="stat-icon orange"><Bell size={19} /></div><div><span>{t('به‌روزرسانی جدید', 'New updates')}</span><strong>۴ <small>{t('مورد', 'updates')}</small></strong></div><div className="stat-foot new-update"><span className="tiny-dot" /> {t('در هفته جاری', 'This week')}</div></div>
      </section>

      <div className="section-heading"><div><div className="section-kicker">{t('مسیر آموزشی', 'YOUR LEARNING PATH')}</div><h2>{t('درس‌های این ترم', 'Your courses')}</h2><p>{t('برای دیدن جزئیات و منابع هر درس، آن را انتخاب کن.', 'Select a course to explore its notes and resources.')}</p></div><button className="text-link" onClick={() => navigate('courses')}>{t('همه درس‌ها', 'All courses')} {isFa ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}</button></div>
      <div className="course-grid">{courses.slice(0, 3).map((course) => renderCourseCard(course))}</div>

      <div className="content-grid lower-grid">
        <section className="surface-card recent-card">
          <div className="card-heading"><div><div className="section-kicker">{t('آخرین بارگذاری‌ها', 'RECENTLY ADDED')}</div><h3>{t('منابع تازه', 'Latest resources')}</h3></div><button className="text-link" onClick={() => navigate('library')}>{t('مشاهده همه', 'View all')} {isFa ? <ChevronLeft size={15} /> : <ChevronRight size={15} />}</button></div>
          <div className="material-list">{allMaterials.slice(0, 4).map(renderMaterialRow)}</div>
        </section>
        <aside className="surface-card notice-card">
          <div className="card-heading"><div><div className="section-kicker">{t('در جریان باش', 'STAY INFORMED')}</div><h3>{t('اطلاعیه‌های مهم', 'Announcements')}</h3></div><button className="more-button" onClick={() => navigate('announcements')}><MoreHorizontal size={19} /></button></div>
          {announcements.slice(0, 2).map((item) => <button className="notice-item" key={item.id} onClick={() => navigate('announcements')}><span className={`notice-dot ${item.tone}`} /><span className="notice-text"><small>{t(item.tagFa, item.tagEn)}</small><b>{t(item.titleFa, item.titleEn)}</b><em>{t(item.dateFa, item.dateEn)}</em></span><ChevronLeft size={15} className="notice-chevron" /></button>)}
          <button className="notice-footer" onClick={() => navigate('announcements')}>{t('همه اطلاعیه‌ها', 'All announcements')} {isFa ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}</button>
        </aside>
      </div>
    </>
  )

  const renderCourses = () => (
    <>
      <div className="page-intro"><div><div className="section-kicker">{t('برنامه آموزشی', 'ACADEMIC OVERVIEW')}</div><h1>{t('درس‌های من', 'My courses')}</h1><p>{t('درس‌ها و منابع آموزشی این نیم‌سال را در یک نگاه دنبال کن.', 'Explore your courses and learning resources for this semester.')}</p></div><span className="count-chip">{courses.length} {t('درس فعال', 'active courses')}</span></div>
      <div className="filter-toolbar"><div className="search-box"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('جست‌وجو در نام درس یا کد درس...', 'Search course name or code...')} /></div><button className="filter-button" onClick={() => setFilter(filter === 'all' ? 'pdf' : 'all')}><Filter size={16} /> {filter === 'all' ? t('همه درس‌ها', 'All courses') : t('نمایش همه', 'Show all')}</button></div>
      <div className="course-grid all-courses">{courses.filter((course) => `${course.fa} ${course.en} ${course.code}`.toLowerCase().includes(query.toLowerCase())).map((course) => renderCourseCard(course))}</div>
      <div className="info-banner"><GraduationCap size={20} /><div><b>{t('به‌روزرسانی منابع با ادمین است', 'Resources are managed by the academic team')}</b><span>{t('جزوه‌ها و فایل‌های هر درس توسط مدیر سامانه منتشر می‌شوند و برای همه دانشجویان همان درس قابل مشاهده‌اند.', 'Course notes and files are published by administrators and made available to enrolled students.')}</span></div></div>
    </>
  )

  const renderLibrary = () => (
    <>
      <div className="page-intro"><div><div className="section-kicker">{t('مرکز فایل‌های آموزشی', 'LEARNING MATERIALS')}</div><h1>{t('کتابخانه منابع', 'Resource library')}</h1><p>{t('جزوه‌ها، تمرین‌ها و مطالب آموزشی درس‌ها را پیدا کن.', 'Find lecture notes, assignments and study materials across your courses.')}</p></div><span className="count-chip">{allMaterials.length} {t('منبع', 'resources')}</span></div>
      <div className="library-tools"><div className="search-box"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('نام جزوه، درس یا کلیدواژه را جست‌وجو کن...', 'Search by file, course or keyword...')} /></div><div className="filter-chips"><button className={filter === 'all' ? 'selected' : ''} onClick={() => setFilter('all')}>{t('همه', 'All')}</button><button className={filter === 'pdf' ? 'selected' : ''} onClick={() => setFilter('pdf')}>PDF</button><button className={filter === 'assignment' ? 'selected' : ''} onClick={() => setFilter('assignment')}>{t('تمرین‌ها', 'Assignments')}</button></div></div>
      <div className="surface-card library-table"><div className="table-header"><span>{t('نام منبع', 'RESOURCE NAME')}</span><span>{t('فرمت / حجم', 'FORMAT / SIZE')}</span><span>{t('تاریخ انتشار', 'PUBLISHED')}</span><span>{t('دریافت', 'ACTIONS')}</span></div>{filteredMaterials.length ? filteredMaterials.map(renderMaterialRow) : <div className="empty-state"><Search size={25} /><b>{t('موردی پیدا نشد', 'No results found')}</b><span>{t('عبارت دیگری را جست‌وجو کن.', 'Try another search term.')}</span></div>}</div>
      <div className="library-note"><ShieldCheck size={18} /><span>{t('تمام فایل‌های این کتابخانه توسط تیم آموزشی دانشگاه بررسی و منتشر می‌شوند.', 'All materials in this library are reviewed and published by the university academic team.')}</span></div>
    </>
  )

  const renderAnnouncements = () => (
    <>
      <div className="page-intro"><div><div className="section-kicker">{t('خبرهای دانشگاه', 'CAMPUS UPDATES')}</div><h1>{t('اطلاعیه‌ها', 'Announcements')}</h1><p>{t('آخرین خبرها و به‌روزرسانی‌های آموزشی را اینجا دنبال کن.', 'Keep up with the latest academic news and platform updates.')}</p></div><span className="count-chip">{announcements.length} {t('اطلاعیه', 'notices')}</span></div>
      <div className="announcement-list">{announcements.map((item) => <article className="surface-card announcement-card" key={item.id}><div className={`announcement-symbol ${item.tone}`}><Megaphone size={20} /></div><div className="announcement-content"><div className="announcement-meta"><span>{t(item.tagFa, item.tagEn)}</span><time>{t(item.dateFa, item.dateEn)}</time></div><h3>{t(item.titleFa, item.titleEn)}</h3><p>{t(item.bodyFa, item.bodyEn)}</p></div><ArrowUpRight size={17} className="announcement-arrow" /></article>)}</div>
    </>
  )

  const renderCourseDetail = () => {
    const Icon = selectedCourse.icon
    return (
      <>
        <button className="back-link" onClick={() => navigate('courses')}>{isFa ? <ArrowRight size={16} /> : <ArrowLeft size={16} />}{t('بازگشت به درس‌ها', 'Back to courses')}</button>
        <section className="course-detail-hero"><div className={`course-icon large ${selectedCourse.color}`}><Icon size={27} /></div><div className="course-detail-heading"><span>{selectedCourse.code} · {t(selectedCourse.facultyFa, selectedCourse.facultyEn)}</span><h1>{courseName(selectedCourse)}</h1><p>{t(selectedCourse.professorFa, selectedCourse.professorEn)} <i /> {t(selectedCourse.termFa, selectedCourse.termEn)}</p></div><div className="detail-resources"><strong>{courseMaterials.length}</strong><span>{t('منبع منتشرشده', 'published resources')}</span></div></section>
        <div className="detail-description"><BookOpen size={18} /><p>{t(selectedCourse.descriptionFa, selectedCourse.descriptionEn)}</p></div>
        <div className="section-heading detail-heading"><div><div className="section-kicker">{t('محتوای آموزشی درس', 'COURSE MATERIALS')}</div><h2>{t('جزوه‌ها و فایل‌ها', 'Notes & files')}</h2><p>{t('همه منابع این درس در این بخش قرار دارند.', 'All available resources for this course are listed here.')}</p></div><span className="count-chip">{courseMaterials.length} {t('فایل', 'files')}</span></div>
        <div className="surface-card library-table">{courseMaterials.length ? courseMaterials.map(renderMaterialRow) : <div className="empty-state"><FolderOpen size={25} /><b>{t('هنوز منبعی منتشر نشده است', 'No resources published yet')}</b></div>}</div>
      </>
    )
  }

  const renderAdmin = () => (
    <>
      <div className="page-intro admin-page-intro"><div><div className="section-kicker">{t('مدیریت محتوای آموزشی', 'CONTENT MANAGEMENT')}</div><h1>{t('پنل مدیریت', 'Admin workspace')}</h1><p>{t('مدیریت درس‌ها و انتشار منابع آموزشی دانشگاه.', 'Manage courses and publish academic resources.')}</p></div><div className="admin-page-actions"><span className="admin-badge"><ShieldCheck size={15} /> {t('نمایش آزمایشی مدیر', 'Admin preview')}</span><button className="secondary-button" onClick={() => { setAdminPreviewEnabled(false); navigate('dashboard') }}>{t('بازگشت به پنل دانشجو', 'Back to student view')}</button></div></div>
      <div className="admin-warning"><ShieldCheck size={18} /><span>{t('این بخش در حال حاضر فقط نمونه رابط کاربری است. نقش ادمین و محدودیت آپلود باید در بک‌اند و سرور اعتبارسنجی شود.', 'This is currently a UI prototype. Admin roles and upload permissions must be enforced by the backend and server.')}</span></div>
      <div className="stat-grid admin-stats"><div className="stat-card"><div className="stat-icon blue"><BookOpen size={19} /></div><div><span>{t('درس‌های ثبت‌شده', 'Listed courses')}</span><strong>۴ <small>{t('درس', 'courses')}</small></strong></div><div className="stat-foot">{t('در ۲ دانشکده', 'Across 2 faculties')}</div></div><div className="stat-card"><div className="stat-icon violet"><FileText size={19} /></div><div><span>{t('منابع منتشرشده', 'Published resources')}</span><strong>{5 + addedFiles.length} <small>{t('فایل', 'files')}</small></strong></div><div className="stat-foot positive">+{addedFiles.length} {t('در این پیش‌نمایش', 'in this preview')}</div></div><div className="stat-card"><div className="stat-icon green"><Users size={19} /></div><div><span>{t('دانشجویان عضو', 'Student members')}</span><strong>۳۸۶ <small>{t('نفر', 'students')}</small></strong></div><div className="stat-foot">{t('آمار نمونه', 'Sample data')}</div></div></div>
      <div className="admin-grid">
        <section className="surface-card upload-card"><div className="card-heading"><div><div className="section-kicker">{t('افزودن محتوای جدید', 'ADD NEW CONTENT')}</div><h3>{t('بارگذاری منبع آموزشی', 'Upload a resource')}</h3></div><div className="stat-icon violet"><CloudUpload size={19} /></div></div>
          <form onSubmit={handleUpload} className="upload-form">
            <label className="field-label">{t('عنوان فایل', 'Resource title')}<input value={uploadTitle} onChange={(event) => setUploadTitle(event.target.value)} placeholder={t('مثلاً: جزوه فصل اول', 'e.g. Chapter 1 lecture notes')} /></label>
            <div className="form-two-col"><label className="field-label">{t('انتخاب درس', 'Select course')}<select value={uploadCourse} onChange={(event) => setUploadCourse(event.target.value)}>{courses.map((course) => <option value={course.id} key={course.id}>{courseName(course)}</option>)}</select></label><label className="field-label">{t('نوع محتوا', 'Resource type')}<select value={uploadType} onChange={(event) => setUploadType(event.target.value as UploadType)}><option value="notes">{t('جزوه درس', 'Lecture notes')}</option><option value="assignment">{t('تمرین', 'Assignment')}</option><option value="slides">{t('اسلاید آموزشی', 'Lecture slides')}</option><option value="sample">{t('نمونه سؤال', 'Sample questions')}</option></select></label></div>
            <button type="button" className={`drop-zone ${selectedFile ? 'has-file' : ''}`} onClick={() => fileInputRef.current?.click()}><span className="drop-icon"><CloudUpload size={22} /></span><b>{selectedFile ? uploadFileName : t('برای انتخاب فایل کلیک کن', 'Click to choose a file')}</b><small>{selectedFile ? formatBytes(selectedFile.size) : t('PDF، PPT، DOCX تا ۲۰ مگابایت', 'PDF, PPT, DOCX up to 20 MB')}</small><input ref={fileInputRef} type="file" accept=".pdf,.ppt,.pptx,.doc,.docx" hidden onChange={(event) => { const file = event.target.files?.[0] ?? null; setSelectedFile(file); setUploadFileName(file?.name ?? '') }} /></button>
            <button className="primary-button full" type="submit"><Plus size={17} /> {t('افزودن به منابع', 'Add to resources')}</button>
            <p className="form-footnote">{t('در این نسخه، فایل فقط به فهرست نمایشی اضافه می‌شود و ذخیره‌سازی سرور فعال نیست.', 'In this prototype, the file is added to the preview list only; server storage is not enabled.')}</p>
          </form>
        </section>
        <section className="surface-card admin-course-card"><div className="card-heading"><div><div className="section-kicker">{t('ساختار آموزشی', 'ACADEMIC STRUCTURE')}</div><h3>{t('مدیریت درس‌ها', 'Course management')}</h3></div><button className="icon-button" onClick={() => showToast(t('افزودن درس در نسخه بعدی پیاده‌سازی می‌شود.', 'Adding courses will be implemented in a later version.'))}><Plus size={18} /></button></div>
          <div className="admin-course-list">{courses.map((course) => <div className="admin-course-row" key={course.id}><div className={`course-icon mini ${course.color}`}><course.icon size={16} /></div><span><b>{courseName(course)}</b><small>{course.code}</small></span><em>{course.resources + addedFiles.filter((file) => file.courseId === course.id).length} {t('منبع', 'files')}</em><button className="icon-button" onClick={() => openCourse(course.id)}><ArrowUpRight size={16} /></button></div>)}</div>
          <button className="secondary-button full" onClick={() => navigate('courses')}>{t('مشاهده همه درس‌ها', 'View all courses')} {isFa ? <ArrowLeft size={15} /> : <ArrowRight size={15} />}</button>
        </section>
      </div>
      <section className="surface-card admin-recent"><div className="card-heading"><div><div className="section-kicker">{t('فعالیت اخیر', 'RECENT ACTIVITY')}</div><h3>{t('فایل‌های اضافه‌شده در این پیش‌نمایش', 'Files added in this preview')}</h3></div><span className="count-chip">{addedFiles.length} {t('فایل', 'files')}</span></div>{addedFiles.length ? addedFiles.map((item) => <div className="admin-course-row" key={item.id}><div className="file-icon pdf"><FileText size={17} /></div><span><b>{item.name}</b><small>{courses.find((course) => course.id === item.courseId)?.[isFa ? 'fa' : 'en']}</small></span><em>{item.size}</em></div>) : <div className="empty-state compact-empty"><FilePlus2 size={23} /><span>{t('فایلی هنوز اضافه نشده است.', 'No files have been added yet.')}</span></div>}</section>
    </>
  )

  const renderProfile = () => (
    <>
      <div className="page-intro"><div><div className="section-kicker">{t('تنظیمات شخصی', 'PERSONAL SETTINGS')}</div><h1>{t('حساب کاربری', 'My profile')}</h1><p>{t('اطلاعات حساب و تنظیمات زبان را مدیریت کن.', 'Manage your account details and language preference.')}</p></div></div>
      <div className="profile-layout"><section className="surface-card profile-card"><div className="profile-cover" /><div className="profile-main"><div className="profile-avatar">A</div><div><h2>{t('دانشجو', 'Student')}</h2><span>{t('حساب دانشجویی · پیش‌نمایش', 'Student account · Preview')}</span></div></div><div className="profile-fields"><div><span>{t('شماره دانشجویی', 'Student ID')}</span><b>۱۴۰۵۱۲۳۴۵</b></div><div><span>{t('ایمیل دانشگاهی', 'University email')}</span><b>student@university.edu</b></div><div><span>{t('رشته تحصیلی', 'Major')}</span><b>{t('مهندسی کامپیوتر', 'Computer Engineering')}</b></div><div><span>{t('نیم‌سال تحصیلی', 'Current semester')}</span><b>{t('نیم‌سال اول ۱۴۰۵', 'Fall 2026')}</b></div></div><button className="secondary-button full" onClick={() => setAuthMode('login')}>{t('ورود با حساب دیگر', 'Sign in with another account')} <LogOut size={15} /></button></section><section className="surface-card settings-card"><div className="card-heading"><div><div className="section-kicker">{t('ترجیحات', 'PREFERENCES')}</div><h3>{t('تنظیمات سامانه', 'Platform preferences')}</h3></div><Settings size={19} /></div><div className="setting-row"><div className="setting-icon"><Globe2 size={18} /></div><span><b>{t('زبان رابط کاربری', 'Interface language')}</b><small>{t('زبان نمایش منوها و محتوا', 'Choose your display language')}</small></span><div className="language-switch small-switch"><button className={isFa ? 'active' : ''} onClick={() => setLanguage('fa')}>فا</button><button className={!isFa ? 'active' : ''} onClick={() => setLanguage('en')}>EN</button></div></div><div className="setting-row"><div className="setting-icon"><Bell size={18} /></div><span><b>{t('اطلاع‌رسانی‌ها', 'Notifications')}</b><small>{t('دریافت خبرهای آموزشی و به‌روزرسانی‌ها', 'Academic news and updates')}</small></span><span className="status-switch"><Check size={12} /></span></div><div className="setting-row"><div className="setting-icon"><ShieldCheck size={18} /></div><span><b>{t('حریم خصوصی', 'Privacy')}</b><small>{t('مدیریت اطلاعات حساب دانشجویی', 'Manage your student account details')}</small></span><ChevronLeft size={16} /></div></section></div>
    </>
  )

  const renderAuth = () => (
    <div className="noma-auth-screen" dir={direction}>
      <header className="noma-auth-topbar">
        <div className="noma-auth-brand">
          <div className="noma-auth-brand-mark"><GraduationCap size={22} /></div>
          <span><b>NOMA</b><small>{t('پورتال منابع دانشگاهی', 'UNIVERSITY RESOURCE PORTAL')}</small></span>
        </div>
        <div className="noma-auth-top-actions">
          <PwaInstallButton language={language} />
          <button type="button" className="noma-auth-back" onClick={() => { setAuthMode(null); navigate('dashboard') }}>
            {isFa ? <ArrowRight size={15} /> : <ArrowLeft size={15} />}
            {t('بازگشت به سامانه', 'Back to portal')}
          </button>
          <div className="language-switch noma-auth-language">
            <button type="button" className={isFa ? 'active' : ''} onClick={() => setLanguage('fa')}>فا</button>
            <button type="button" className={!isFa ? 'active' : ''} onClick={() => setLanguage('en')}>EN</button>
          </div>
        </div>
      </header>

      <main className="noma-auth-main">
        <div className={`noma-auth-container ${authMode === 'register' ? 'is-register' : ''}`}>
          <div className="noma-auth-form-box login">
            <form onSubmit={handleAuthSubmit}>
              <h1>{t('ورود', 'Login')}</h1>
              <div className="noma-auth-input-box">
                <input name="identity" type="text" dir="ltr" autoComplete="username" placeholder={t('شماره دانشجویی یا ایمیل دانشگاهی', 'Student ID or university email')} aria-label={t('شماره دانشجویی یا ایمیل دانشگاهی', 'Student ID or university email')} required />
                <UserRound aria-hidden="true" />
              </div>
              <div className="noma-auth-input-box">
                <input name="password" type="password" dir="ltr" autoComplete="current-password" placeholder={t('رمز عبور', 'Password')} aria-label={t('رمز عبور', 'Password')} required />
                <LockKeyhole aria-hidden="true" />
              </div>
              <div className="noma-auth-forgot-link">
                <button type="button" onClick={() => showToast(t('بازیابی رمز عبور پس از اتصال سرویس دانشگاه فعال می‌شود.', 'Password recovery will be enabled after the university service is connected.'))}>
                  {t('رمز عبور را فراموش کرده‌اید؟', 'Forgot password?')}
                </button>
              </div>
              <button className="noma-auth-submit" type="submit">{t('ورود به سامانه', 'Sign in')}</button>
              <p className="noma-auth-note">{t('دسترسی ویژه دانشجویان دانشگاه', 'Exclusive access for university students')}</p>
            </form>
          </div>

          <div className="noma-auth-form-box register">
            <form onSubmit={handleAuthSubmit}>
              <h1>{t('ثبت‌نام', 'Registration')}</h1>
              <div className="noma-auth-input-box">
                <input name="fullName" type="text" autoComplete="name" placeholder={t('نام و نام خانوادگی', 'Full name')} aria-label={t('نام و نام خانوادگی', 'Full name')} required />
                <UserRound aria-hidden="true" />
              </div>
              <div className="noma-auth-input-box">
                <input name="studentId" type="text" dir="ltr" inputMode="numeric" autoComplete="off" placeholder={t('شماره دانشجویی', 'Student ID')} aria-label={t('شماره دانشجویی', 'Student ID')} required />
                <GraduationCap aria-hidden="true" />
              </div>
              <div className="noma-auth-input-box">
                <input name="email" type="email" dir="ltr" autoComplete="email" placeholder={t('ایمیل دانشگاهی', 'University email')} aria-label={t('ایمیل دانشگاهی', 'University email')} required />
                <Mail aria-hidden="true" />
              </div>
              <div className="noma-auth-input-box">
                <input name="newPassword" type="password" dir="ltr" autoComplete="new-password" minLength={8} placeholder={t('رمز عبور (حداقل ۸ کاراکتر)', 'Password (at least 8 characters)')} aria-label={t('رمز عبور', 'Password')} required />
                <LockKeyhole aria-hidden="true" />
              </div>
              <label className="noma-auth-check">
                <input type="checkbox" required />
                <span>{t('تأیید می‌کنم دانشجوی این دانشگاه هستم.', 'I confirm that I am a student of this university.')}</span>
              </label>
              <button className="noma-auth-submit" type="submit">{t('ایجاد حساب دانشجویی', 'Create student account')}</button>
              <p className="noma-auth-note">{t('تأیید عضویت دانشگاهی در نسخه نهایی انجام می‌شود.', 'University membership will be verified in the production version.')}</p>
            </form>
          </div>

          <div className="noma-auth-title-box">
            <div className="noma-auth-title left">
              <h2>{t('سلام، خوش آمدی!', 'Hello, Welcome!')}</h2>
              <p>{t('هنوز حساب کاربری نداری؟', "Don't have an account?")}</p>
              <button type="button" className="noma-auth-switch-button" onClick={() => setAuthMode('register')}>{t('ثبت‌نام', 'Register')}</button>
            </div>
            <div className="noma-auth-title right">
              <h2>{t('خوش برگشتی!', 'Welcome back!')}</h2>
              <p>{t('قبلاً ثبت‌نام کرده‌ای؟', 'Already have an account?')}</p>
              <button type="button" className="noma-auth-switch-button" onClick={() => setAuthMode('login')}>{t('ورود', 'Login')}</button>
            </div>
          </div>
        </div>
        <p className="noma-auth-footer">© 2026 NOMA · {t('سامانه منابع آموزشی دانشگاه', 'University learning resources')}</p>
      </main>
    </div>
  )

  if (authMode) return <>{renderAuth()}{toast && <div className="toast-message"><Check size={17} />{toast}<button onClick={() => setToast('')}><X size={15} /></button></div>}</>

  return (
    <div className="app-shell" dir={direction}>
      {mobileMenuOpen && <button className="mobile-scrim" aria-label="Close menu" onClick={() => setMobileMenuOpen(false)} />}
      <aside className={`sidebar ${mobileMenuOpen ? 'mobile-open' : ''}`}>
        <div className="brand-lockup"><div className="brand-mark"><GraduationCap size={24} /></div><div><b>NOMA</b><small>{t('پورتال دانشگاهی', 'UNIVERSITY PORTAL')}</small></div><button className="mobile-close icon-button" onClick={() => setMobileMenuOpen(false)}><X size={18} /></button></div>
        <div className="sidebar-label">{t('فضای دانشجو', 'STUDENT SPACE')}</div>
        <nav className="main-nav">{sidebarItems.map((item) => { const Icon = item.icon; return <button key={item.id} className={`nav-item ${view === item.id ? 'active' : ''}`} onClick={() => navigate(item.id)}><Icon size={18} strokeWidth={1.85} /><span>{t(item.label, item.en)}</span>{item.id === 'announcements' && <i className="nav-count">۳</i>}</button> })}</nav>
        {adminPreviewEnabled && <><div className="sidebar-divider" /><div className="sidebar-label">{t('پیش‌نمایش مدیریت', 'ADMIN PREVIEW')}</div><button className={`nav-item admin-nav ${view === 'admin' ? 'active' : ''}`} onClick={() => navigate('admin')}><ShieldCheck size={18} /><span>{t('پنل مدیریت', 'Admin workspace')}</span><span className="demo-tag">DEMO</span></button></>}
        <div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><CircleHelp size={17} /></div><b>{t('نیاز به راهنمایی داری؟', 'Need some help?')}</b><span>{t('راهنمای سامانه را مرور کن.', 'Read the portal guide.')}</span><button onClick={() => showToast(t('راهنمای سامانه در نسخه بعدی اضافه می‌شود.', 'The help guide will be added in a future version.'))}>{t('مرکز راهنما', 'Help center')} {isFa ? <ArrowLeft size={13} /> : <ArrowRight size={13} />}</button></div><button className="nav-item profile-nav" onClick={() => navigate('profile')}><div className="mini-avatar">A</div><span><b>{t('دانشجو', 'Student')}</b><small>{t('حساب دانشگاهی', 'University account')}</small></span><MoreHorizontal size={18} /></button></div>
      </aside>

      <div className="main-column">
        <header className="topbar"><div className="topbar-start"><button className="mobile-menu-button icon-button" onClick={() => setMobileMenuOpen(true)}><Menu size={20} /></button><div className="breadcrumbs"><span>{t('پورتال دانشگاهی', 'University portal')}</span><ChevronLeft size={14} /><b>{pageTitle[view]}</b></div></div><div className="topbar-actions"><label className="top-search"><Search size={16} /><input value={query} onChange={(event) => { setQuery(event.target.value); if (view === 'dashboard') setView('library') }} placeholder={t('جست‌وجو...', 'Search...')} /><kbd>⌘ K</kbd></label><PwaInstallButton language={language} /><div className="language-switch"><button className={isFa ? 'active' : ''} onClick={() => setLanguage('fa')}>فا</button><button className={!isFa ? 'active' : ''} onClick={() => setLanguage('en')}>EN</button></div><button className="icon-button notification-button" onClick={() => navigate('announcements')} aria-label={t('اطلاعیه‌ها', 'Notifications')}><Bell size={18} /><i /></button><button className="top-avatar" onClick={() => navigate('profile')}>A</button></div></header>
        <main className="page-content">
          <div className="demo-strip"><span><Sparkles size={14} /> {t('نسخه نمایشی رابط کاربری', 'UI PREVIEW')}</span><span>{t('داده‌ها نمونه هستند؛ ورود، آپلود و ذخیره‌سازی واقعی بعداً متصل می‌شوند.', 'Sample data only. Real authentication, uploads and storage will be connected later.')}</span><button onClick={() => setAuthMode('login')}>{t('ورود / ثبت‌نام', 'Sign in / Register')} <ArrowUpRight size={14} /></button><button className="demo-admin-button" onClick={() => { setAdminPreviewEnabled(true); navigate('admin') }}>{t('پیش‌نمایش ادمین', 'Admin preview')} <ShieldCheck size={14} /></button></div>
          {view === 'dashboard' && renderDashboard()}
          {view === 'courses' && renderCourses()}
          {view === 'library' && renderLibrary()}
          {view === 'announcements' && renderAnnouncements()}
          {view === 'course' && renderCourseDetail()}
          {view === 'admin' && renderAdmin()}
          {view === 'profile' && renderProfile()}
          <footer className="page-footer"><span>© 2026 NOMA · {t('پورتال منابع آموزشی دانشگاه', 'University learning resources portal')}</span><span>{t('ساخته‌شده برای یادگیری بهتر', 'Designed for better learning')} <span className="footer-spark">✳</span></span></footer>
        </main>
      </div>
      {toast && <div className="toast-message"><Check size={17} />{toast}<button onClick={() => setToast('')}><X size={15} /></button></div>}
    </div>
  )
}

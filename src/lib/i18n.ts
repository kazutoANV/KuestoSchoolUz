export const languages = ["uz", "ru", "en", "kk", "ky", "tg", "tr"] as const;
export type Language = typeof languages[number];
export const dictionaries: Record<Language, Record<string, string>> = {
  uz: {
    navHome:"Bosh sahifa", navFeatures:"Imkoniyatlar", navCompetitions:"Musobaqalar", navNews:"Yangiliklar", navContact:"Aloqa",
    signIn:"Kirish", signUp:"Ro‘yxatdan o‘tish", start:"Boshlash", learnMore:"Imkoniyatlarni ko‘rish",
    heroEyebrow:"Yangi avlod maktab platformasi", heroTitle:"Bilim sari yo‘lingiz shu yerdan boshlanadi.",
    heroText:"Testlar, darslar, musobaqalar va shaxsiy rivojlanish — barchasi yagona, qulay ta’lim muhitida.",
    students:"O‘quvchilar", classes:"Sinflar", teachers:"O‘qituvchilar", xp:"Yig‘ilgan XP",
    featuresTitle:"O‘rganish uchun kerakli barcha imkoniyatlar", featuresText:"Har bir vosita aniq vazifa va haqiqiy foyda uchun yaratilgan.",
    tests:"Bilim testlari", testsDesc:"Fan va mavzu bo‘yicha bilimlaringizni tekshiring.",
    ranking:"Reyting va yutuqlar", rankingDesc:"O‘z rivojlanishingizni kuzating va yutuqlaringizni jamlang.",
    library:"Raqamli kutubxona", libraryDesc:"Darsliklar, konspektlar va o‘quv materiallari.",
    ai:"AI yordamchi", aiDesc:"Mavzularni bosqichma-bosqich tushunishga ko‘mak.",
    competitions:"Sinf musobaqalari", competitionsDesc:"Jamoa bilan sog‘lom va adolatli bellashing.",
    teachersPanel:"O‘qituvchi paneli", teachersPanelDesc:"Test, vazifa va sinf natijalarini boshqaring.",
    footer:"Bilim. Rivojlanish. G‘alaba.", dashboard:"Boshqaruv paneli", welcome:"Xush kelibsiz",
    overview:"Umumiy ko‘rinish", myTests:"Testlarim", schedule:"Dars jadvali", assignments:"Uy vazifalari",
    notifications:"Bildirishnomalar", settings:"Sozlamalar", logout:"Chiqish", totalXp:"Jami XP",
    completedTests:"Bajarilgan testlar", accuracy:"To‘g‘ri javoblar", medals:"Medallar", weekly:"Haftalik faollik",
    quickActions:"Tezkor bo‘limlar", startTest:"Testni boshlash", viewRanking:"Reytingni ko‘rish",
    openLibrary:"Kutubxonani ochish", askAI:"AI yordamchiga savol", loginTitle:"Hisobingizga kiring",
    emailOrUsername:"Email manzilingiz", password:"Parol", remember:"Meni eslab qolish",
    forgot:"Parolni unutdingizmi?", noAccount:"Hisobingiz yo‘qmi?", haveAccount:"Hisobingiz bormi?",
    createAccount:"Hisob yaratish", fullName:"Ism va familiya", username:"Foydalanuvchi nomi",
    schoolCode:"Maktab kodi", className:"Sinf", confirmPassword:"Parolni tasdiqlang",
    loginError:"Kirish amalga oshmadi. Ma’lumotlarni tekshirib, qayta urinib ko‘ring.",
    registerError:"Ro‘yxatdan o‘tish amalga oshmadi. Ma’lumotlarni tekshiring.",
    checkEmail:"Email manzilingizga tasdiqlash havolasi yuborildi.",
    loading:"Yuklanmoqda...", noData:"Hozircha ma’lumot yo‘q."
  },
  ru: {
    navHome:"Главная",navFeatures:"Возможности",navCompetitions:"Соревнования",navNews:"Новости",navContact:"Контакты",signIn:"Войти",signUp:"Регистрация",start:"Начать",learnMore:"Возможности",
    heroEyebrow:"Образовательная платформа нового поколения",heroTitle:"Ваш путь к знаниям начинается здесь.",heroText:"Тесты, уроки, соревнования и личное развитие — в единой образовательной среде.",
    students:"Ученики",classes:"Классы",teachers:"Учителя",xp:"Накоплено XP",featuresTitle:"Всё необходимое для обучения",featuresText:"Каждый инструмент создан для конкретной пользы.",
    tests:"Проверка знаний",testsDesc:"Проверяйте знания по предметам и темам.",ranking:"Рейтинг и достижения",rankingDesc:"Следите за прогрессом и достижениями.",
    library:"Цифровая библиотека",libraryDesc:"Учебники, конспекты и материалы.",ai:"AI-помощник",aiDesc:"Помощь в пошаговом изучении тем.",
    competitions:"Соревнования классов",competitionsDesc:"Соревнуйтесь вместе честно и дружно.",teachersPanel:"Панель учителя",teachersPanelDesc:"Управляйте тестами, заданиями и классами.",
    footer:"Знания. Развитие. Победа.",dashboard:"Панель управления",welcome:"Добро пожаловать",overview:"Обзор",myTests:"Мои тесты",schedule:"Расписание",assignments:"Домашние задания",notifications:"Уведомления",settings:"Настройки",logout:"Выйти",totalXp:"Всего XP",completedTests:"Пройдено тестов",accuracy:"Правильные ответы",medals:"Медали",weekly:"Активность за неделю",quickActions:"Быстрые разделы",startTest:"Начать тест",viewRanking:"Посмотреть рейтинг",openLibrary:"Открыть библиотеку",askAI:"Спросить AI",loginTitle:"Войдите в аккаунт",emailOrUsername:"Email",password:"Пароль",remember:"Запомнить меня",forgot:"Забыли пароль?",noAccount:"Нет аккаунта?",haveAccount:"Уже есть аккаунт?",createAccount:"Создать аккаунт",fullName:"Имя и фамилия",username:"Имя пользователя",schoolCode:"Код школы",className:"Класс",confirmPassword:"Подтвердите пароль",loginError:"Не удалось войти. Проверьте данные.",registerError:"Не удалось зарегистрироваться.",checkEmail:"Ссылка подтверждения отправлена на вашу почту.",loading:"Загрузка...",noData:"Пока нет данных."
  },
  en: {
    navHome:"Home",navFeatures:"Features",navCompetitions:"Competitions",navNews:"News",navContact:"Contact",signIn:"Sign in",signUp:"Create account",start:"Get started",learnMore:"Explore features",
    heroEyebrow:"A next-generation school platform",heroTitle:"Your journey to knowledge starts here.",heroText:"Tests, lessons, competitions and personal growth — together in one learning space.",
    students:"Students",classes:"Classes",teachers:"Teachers",xp:"XP earned",featuresTitle:"Everything you need to learn",featuresText:"Every tool is designed to deliver real value.",
    tests:"Knowledge tests",testsDesc:"Check your knowledge by subject and topic.",ranking:"Rankings & achievements",rankingDesc:"Track your progress and celebrate milestones.",
    library:"Digital library",libraryDesc:"Textbooks, notes and learning resources.",ai:"AI learning assistant",aiDesc:"Get step-by-step help understanding topics.",
    competitions:"Class competitions",competitionsDesc:"Compete fairly and grow together.",teachersPanel:"Teacher workspace",teachersPanelDesc:"Manage tests, assignments and class results.",
    footer:"Knowledge. Growth. Achievement.",dashboard:"Dashboard",welcome:"Welcome back",overview:"Overview",myTests:"My tests",schedule:"Schedule",assignments:"Assignments",notifications:"Notifications",settings:"Settings",logout:"Sign out",totalXp:"Total XP",completedTests:"Tests completed",accuracy:"Correct answers",medals:"Medals",weekly:"Weekly activity",quickActions:"Quick actions",startTest:"Start a test",viewRanking:"View ranking",openLibrary:"Open library",askAI:"Ask AI assistant",loginTitle:"Sign in to your account",emailOrUsername:"Email address",password:"Password",remember:"Remember me",forgot:"Forgot password?",noAccount:"Don't have an account?",haveAccount:"Already have an account?",createAccount:"Create account",fullName:"Full name",username:"Username",schoolCode:"School code",className:"Class",confirmPassword:"Confirm password",loginError:"Sign in failed. Check your details and try again.",registerError:"Registration failed. Check your details.",checkEmail:"A confirmation link has been sent to your email.",loading:"Loading...",noData:"No data yet."
  },
  kk: {
    navHome:"Басты бет",navFeatures:"Мүмкіндіктер",navCompetitions:"Жарыстар",navNews:"Жаңалықтар",navContact:"Байланыс",signIn:"Кіру",signUp:"Тіркелу",start:"Бастау",learnMore:"Мүмкіндіктер",
    heroEyebrow:"Жаңа буын мектеп платформасы",heroTitle:"Білімге жолыңыз осы жерден басталады.",heroText:"Тесттер, сабақтар, жарыстар және жеке даму — бір ортада.",
    students:"Оқушылар",classes:"Сыныптар",teachers:"Мұғалімдер",xp:"Жиналған XP",featuresTitle:"Оқу үшін барлық мүмкіндік",featuresText:"Әр құрал нақты пайда әкелу үшін жасалған.",
    tests:"Білім тесттері",testsDesc:"Пәндер мен тақырыптар бойынша біліміңізді тексеріңіз.",ranking:"Рейтинг және жетістіктер",rankingDesc:"Даму барысын бақылаңыз.",
    library:"Цифрлық кітапхана",libraryDesc:"Оқулықтар мен оқу материалдары.",ai:"AI көмекші",aiDesc:"Тақырыптарды кезең-кезеңімен түсінуге көмек.",
    competitions:"Сынып жарыстары",competitionsDesc:"Әділ жарысып, бірге дамыңыз.",teachersPanel:"Мұғалім панелі",teachersPanelDesc:"Тесттер мен тапсырмаларды басқарыңыз.",
    footer:"Білім. Даму. Жеңіс.",dashboard:"Басқару панелі",welcome:"Қош келдіңіз",overview:"Шолу",myTests:"Тесттерім",schedule:"Сабақ кестесі",assignments:"Үй тапсырмасы",notifications:"Хабарландырулар",settings:"Баптаулар",logout:"Шығу",totalXp:"Жалпы XP",completedTests:"Орындалған тесттер",accuracy:"Дұрыс жауаптар",medals:"Медальдар",weekly:"Апталық белсенділік",quickActions:"Жылдам бөлімдер",startTest:"Тест бастау",viewRanking:"Рейтингті көру",openLibrary:"Кітапхананы ашу",askAI:"AI-дан сұрау",loginTitle:"Аккаунтқа кіріңіз",emailOrUsername:"Email",password:"Құпиясөз",remember:"Мені есте сақтау",forgot:"Құпиясөзді ұмыттыңыз ба?",noAccount:"Аккаунт жоқ па?",haveAccount:"Аккаунтыңыз бар ма?",createAccount:"Аккаунт жасау",fullName:"Аты-жөні",username:"Пайдаланушы аты",schoolCode:"Мектеп коды",className:"Сынып",confirmPassword:"Құпиясөзді растау",loginError:"Кіру сәтсіз аяқталды.",registerError:"Тіркелу сәтсіз аяқталды.",checkEmail:"Растау сілтемесі поштаңызға жіберілді.",loading:"Жүктелуде...",noData:"Әзірге дерек жоқ."
  },
  ky: {
    navHome:"Башкы бет",navFeatures:"Мүмкүнчүлүктөр",navCompetitions:"Мелдештер",navNews:"Жаңылыктар",navContact:"Байланыш",signIn:"Кирүү",signUp:"Катталуу",start:"Баштоо",learnMore:"Мүмкүнчүлүктөр",
    heroEyebrow:"Жаңы муундагы мектеп платформасы",heroTitle:"Билимге болгон жолуңуз ушул жерден башталат.",heroText:"Тесттер, сабактар, мелдештер жана жеке өнүгүү — бирдиктүү чөйрөдө.",
    students:"Окуучулар",classes:"Класстар",teachers:"Мугалимдер",xp:"Топтолгон XP",featuresTitle:"Окуу үчүн бардык мүмкүнчүлүктөр",featuresText:"Ар бир курал пайдалуу болушу үчүн түзүлгөн.",
    tests:"Билим тесттери",testsDesc:"Предметтер жана темалар боюнча билимиңизди текшериңиз.",ranking:"Рейтинг жана жетишкендиктер",rankingDesc:"Өнүгүүңүздү көзөмөлдөңүз.",
    library:"Санарип китепкана",libraryDesc:"Окуу китептери жана материалдар.",ai:"AI жардамчы",aiDesc:"Темаларды этап-этабы менен түшүнүүгө жардам.",
    competitions:"Класстар аралык мелдеш",competitionsDesc:"Адилет атаандашып, чогуу өсүңүз.",teachersPanel:"Мугалим панели",teachersPanelDesc:"Тесттерди жана тапшырмаларды башкарыңыз.",
    footer:"Билим. Өнүгүү. Жеңиш.",dashboard:"Башкаруу панели",welcome:"Кош келиңиз",overview:"Жалпы көрүнүш",myTests:"Тесттерим",schedule:"Сабак жадыбалы",assignments:"Үй тапшырмалары",notifications:"Билдирмелер",settings:"Жөндөөлөр",logout:"Чыгуу",totalXp:"Жалпы XP",completedTests:"Бүткөн тесттер",accuracy:"Туура жооптор",medals:"Медалдар",weekly:"Апталык активдүүлүк",quickActions:"Тез бөлүмдөр",startTest:"Тестти баштоо",viewRanking:"Рейтингди көрүү",openLibrary:"Китепкананы ачуу",askAI:"AI жардамчыдан суроо",loginTitle:"Аккаунтуңузга кириңиз",emailOrUsername:"Email",password:"Сырсөз",remember:"Мени эстеп кал",forgot:"Сырсөздү унуттуңузбу?",noAccount:"Аккаунтуңуз жокпу?",haveAccount:"Аккаунтуңуз барбы?",createAccount:"Аккаунт түзүү",fullName:"Аты-жөнү",username:"Колдонуучу аты",schoolCode:"Мектеп коду",className:"Класс",confirmPassword:"Сырсөздү ырастаңыз",loginError:"Кирүү ишке ашкан жок.",registerError:"Катталуу ишке ашкан жок.",checkEmail:"Ырастоо шилтемеси почтаңызга жөнөтүлдү.",loading:"Жүктөлүүдө...",noData:"Азырынча маалымат жок."
  },
  tg: {
    navHome:"Саҳифаи асосӣ",navFeatures:"Имкониятҳо",navCompetitions:"Мусобиқаҳо",navNews:"Хабарҳо",navContact:"Тамос",signIn:"Вуруд",signUp:"Сабти ном",start:"Оғоз",learnMore:"Имкониятҳо",
    heroEyebrow:"Платформаи насли нави мактабӣ",heroTitle:"Роҳи шумо ба сӯи дониш аз ин ҷо оғоз мешавад.",heroText:"Тестҳо, дарсҳо, мусобиқаҳо ва рушди шахсӣ — дар як муҳит.",
    students:"Хонандагон",classes:"Синфҳо",teachers:"Омӯзгорон",xp:"XP ҷамъшуда",featuresTitle:"Ҳамаи имкониятҳо барои омӯзиш",featuresText:"Ҳар восита барои фоидаи воқеӣ сохта шудааст.",
    tests:"Санҷиши дониш",testsDesc:"Дониши худро аз рӯи фан ва мавзӯъ санҷед.",ranking:"Рейтинг ва дастовардҳо",rankingDesc:"Пешрафти худро пайгирӣ кунед.",
    library:"Китобхонаи рақамӣ",libraryDesc:"Китобҳои дарсӣ ва маводи омӯзишӣ.",ai:"Ёрдамчии AI",aiDesc:"Кӯмак барои фаҳмидани мавзӯъҳо қадам ба қадам.",
    competitions:"Мусобиқаи синфҳо",competitionsDesc:"Одилона рақобат кунед ва якҷоя рушд намоед.",teachersPanel:"Панели омӯзгор",teachersPanelDesc:"Тестҳо ва вазифаҳоро идора кунед.",
    footer:"Дониш. Рушд. Ғалаба.",dashboard:"Панели идоракунӣ",welcome:"Хуш омадед",overview:"Шарҳи умумӣ",myTests:"Тестҳои ман",schedule:"Ҷадвали дарсҳо",assignments:"Вазифаи хонагӣ",notifications:"Огоҳиномаҳо",settings:"Танзимот",logout:"Баромадан",totalXp:"Ҳамагӣ XP",completedTests:"Тестҳои анҷомшуда",accuracy:"Ҷавобҳои дуруст",medals:"Медалҳо",weekly:"Фаъолияти ҳафтаина",quickActions:"Қисмҳои зуд",startTest:"Оғози тест",viewRanking:"Дидани рейтинг",openLibrary:"Кушодани китобхона",askAI:"Савол ба AI",loginTitle:"Ба ҳисоби худ ворид шавед",emailOrUsername:"Email",password:"Рамз",remember:"Маро дар хотир нигоҳ дор",forgot:"Рамзро фаромӯш кардед?",noAccount:"Ҳисоб надоред?",haveAccount:"Аллакай ҳисоб доред?",createAccount:"Эҷоди ҳисоб",fullName:"Ному насаб",username:"Номи корбар",schoolCode:"Рамзи мактаб",className:"Синф",confirmPassword:"Тасдиқи рамз",loginError:"Вуруд ноком шуд.",registerError:"Сабти ном ноком шуд.",checkEmail:"Истиноди тасдиқ ба почтаи шумо фиристода шуд.",loading:"Бор шуда истодааст...",noData:"Ҳоло маълумот нест."
  },
  tr: {
    navHome:"Ana sayfa",navFeatures:"Özellikler",navCompetitions:"Yarışmalar",navNews:"Haberler",navContact:"İletişim",signIn:"Giriş",signUp:"Kayıt ol",start:"Başla",learnMore:"Özellikleri keşfet",
    heroEyebrow:"Yeni nesil okul platformu",heroTitle:"Bilgiye yolculuğunuz burada başlıyor.",heroText:"Testler, dersler, yarışmalar ve kişisel gelişim — tek bir öğrenme ortamında.",
    students:"Öğrenciler",classes:"Sınıflar",teachers:"Öğretmenler",xp:"Kazanılan XP",featuresTitle:"Öğrenmek için ihtiyacınız olan her şey",featuresText:"Her araç gerçek fayda sağlamak için tasarlandı.",
    tests:"Bilgi testleri",testsDesc:"Ders ve konulara göre bilginizi ölçün.",ranking:"Sıralama ve başarılar",rankingDesc:"Gelişiminizi takip edin.",
    library:"Dijital kütüphane",libraryDesc:"Ders kitapları, notlar ve kaynaklar.",ai:"AI öğrenme asistanı",aiDesc:"Konuları adım adım anlamanıza yardımcı olur.",
    competitions:"Sınıf yarışmaları",competitionsDesc:"Adil yarışın ve birlikte gelişin.",teachersPanel:"Öğretmen paneli",teachersPanelDesc:"Testleri ve ödevleri yönetin.",
    footer:"Bilgi. Gelişim. Başarı.",dashboard:"Kontrol paneli",welcome:"Hoş geldiniz",overview:"Genel bakış",myTests:"Testlerim",schedule:"Ders programı",assignments:"Ödevler",notifications:"Bildirimler",settings:"Ayarlar",logout:"Çıkış",totalXp:"Toplam XP",completedTests:"Tamamlanan testler",accuracy:"Doğru cevaplar",medals:"Madalyalar",weekly:"Haftalık etkinlik",quickActions:"Hızlı işlemler",startTest:"Teste başla",viewRanking:"Sıralamayı gör",openLibrary:"Kütüphaneyi aç",askAI:"AI'ya sor",loginTitle:"Hesabınıza giriş yapın",emailOrUsername:"E-posta",password:"Şifre",remember:"Beni hatırla",forgot:"Şifrenizi mi unuttunuz?",noAccount:"Hesabınız yok mu?",haveAccount:"Zaten hesabınız var mı?",createAccount:"Hesap oluştur",fullName:"Ad soyad",username:"Kullanıcı adı",schoolCode:"Okul kodu",className:"Sınıf",confirmPassword:"Şifreyi doğrula",loginError:"Giriş başarısız. Bilgilerinizi kontrol edin.",registerError:"Kayıt başarısız.",checkEmail:"Onay bağlantısı e-postanıza gönderildi.",loading:"Yükleniyor...",noData:"Henüz veri yok."
  }
};
export function translate(lang: Language, key: string) {
  return dictionaries[lang]?.[key] ?? dictionaries.uz[key] ?? key;
}

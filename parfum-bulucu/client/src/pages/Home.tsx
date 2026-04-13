/**
 * Design reminder: Editoryal Art Deco x çağdaş güzellik butiği.
 * Müşteri odaklı, basit ve doğrudan: cinsiyet seç → sorulara cevap ver → sonuç + ürünler.
 */
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, MessageCircle } from "lucide-react";
import { useMemo, useState } from "react";
import productsData from "../products.json";

type ResultKey = "fresh" | "floral" | "woody" | "amber";
type Gender = "erkek" | "kadın";

type Option = {
  label: string;
  scores: Partial<Record<ResultKey, number>>;
};

type Question = {
  id: number;
  title: string;
  options: Option[];
};

type ResultProfile = {
  key: ResultKey;
  title: string;
  summary: string;
  notes: string[];
  recommendedProducts: Array<{ name: string; link: string; description: string }>;
};

const HERO_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663549262463/HmMHUJNjTMYHtZEPTgLwSC/parfum-hero-editorial-W4UGrMf6wGChZg2J45Yysh.webp";
const RESULT_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663549262463/HmMHUJNjTMYHtZEPTgLwSC/parfum-sonuc-kartlari-Tqz28fWRMvzWXxp5cqXWVY.webp";
const BACKDROP_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663549262463/HmMHUJNjTMYHtZEPTgLwSC/parfum-arka-plan-dokusu-Sx2bnx24Mq6emoVd9BNNXS.webp";

// Sorular cinsiyete göre değişecek
const questionsByGender: Record<Gender, Question[]> = {
  erkek: [
    {
      id: 1,
      title: "Hangi tür koku seni çeker?",
      options: [
        { label: "Temiz ve ferah", scores: { fresh: 3, floral: 1 } },
        { label: "Sıcak ve güçlü", scores: { woody: 2, amber: 3 } },
        { label: "Hafif ve doğal", scores: { fresh: 2, woody: 1 } },
        { label: "Derin ve sofistike", scores: { woody: 3, amber: 1 } },
      ],
    },
    {
      id: 2,
      title: "Günlük kullanım için ne tercih edersin?",
      options: [
        { label: "Ofis ve iş ortamı", scores: { fresh: 3, woody: 1 } },
        { label: "Sosyal etkinlikler", scores: { woody: 2, amber: 2 } },
        { label: "Her zaman aynı koku", scores: { woody: 2, fresh: 1, amber: 1 } },
        { label: "Akşam ve özel anlar", scores: { amber: 3, woody: 1 } },
      ],
    },
    {
      id: 3,
      title: "Hangi notalar sana yakın?",
      options: [
        { label: "Bergamot, limon, yeşil çay", scores: { fresh: 3 } },
        { label: "Sedir, vetiver, deri", scores: { woody: 3 } },
        { label: "Vanilya, amber, misk", scores: { amber: 3 } },
        { label: "Baharat ve ağaç", scores: { woody: 2, amber: 1 } },
      ],
    },
    {
      id: 4,
      title: "Seninle ilişkili koku hangisi?",
      options: [
        { label: "Enerjik ve canlı", scores: { fresh: 3, floral: 1 } },
        { label: "Maskülen ve güçlü", scores: { woody: 3, amber: 1 } },
        { label: "Sakin ve rahatlatıcı", scores: { fresh: 2, woody: 1 } },
        { label: "Etkileyici ve sofistike", scores: { amber: 3, woody: 1 } },
      ],
    },
    {
      id: 5,
      title: "Koku seçerken en önemli faktör?",
      options: [
        { label: "Başta verdiği ilk izlenim", scores: { fresh: 3, floral: 1 } },
        { label: "Orta notaların karakteri", scores: { woody: 2, amber: 1 } },
        { label: "Uzun süreli kalıcılık", scores: { amber: 3, woody: 1 } },
        { label: "Genel uyum ve denge", scores: { fresh: 1, woody: 1, amber: 1, floral: 1 } },
      ],
    },
  ],
  kadın: [
    {
      id: 1,
      title: "Hangi tür koku seni çeker?",
      options: [
        { label: "Temiz ve hafif", scores: { fresh: 3, floral: 1 } },
        { label: "Çiçeksi ve yumuşak", scores: { floral: 3, amber: 1 } },
        { label: "Sıcak ve samimi", scores: { amber: 3, floral: 1 } },
        { label: "Derin ve karakterli", scores: { woody: 2, amber: 2 } },
      ],
    },
    {
      id: 2,
      title: "Günlük kullanım için ne tercih edersin?",
      options: [
        { label: "Gündüz ve ofis", scores: { fresh: 3, floral: 1 } },
        { label: "Buluşmalar ve sosyal anlar", scores: { floral: 2, amber: 2 } },
        { label: "Akşam çıkışları", scores: { amber: 3, woody: 1 } },
        { label: "Her zaman aynı koku", scores: { floral: 2, fresh: 1, amber: 1 } },
      ],
    },
    {
      id: 3,
      title: "Hangi notalar sana yakın?",
      options: [
        { label: "Gül, yasemin, şakayık", scores: { floral: 3 } },
        { label: "Bergamot, limon, yeşil çay", scores: { fresh: 3 } },
        { label: "Vanilya, amber, misk", scores: { amber: 3 } },
        { label: "Çiçek ve meyveli karışımlar", scores: { floral: 2, fresh: 1 } },
      ],
    },
    {
      id: 4,
      title: "Seninle ilişkili koku hangisi?",
      options: [
        { label: "Zarif ve sofistike", scores: { floral: 3, amber: 1 } },
        { label: "Canlı ve enerjik", scores: { fresh: 3, floral: 1 } },
        { label: "Romantik ve çekici", scores: { floral: 2, amber: 2 } },
        { label: "Gizemli ve etkileyici", scores: { amber: 3, woody: 1 } },
      ],
    },
    {
      id: 5,
      title: "Koku seçerken en önemli faktör?",
      options: [
        { label: "İlk izlenimde hoşlanma", scores: { fresh: 3, floral: 1 } },
        { label: "Çiçeksi notaların derinliği", scores: { floral: 3, amber: 1 } },
        { label: "Uzun süreli kalıcılık", scores: { amber: 3, woody: 1 } },
        { label: "Genel uyum ve denge", scores: { fresh: 1, woody: 1, amber: 1, floral: 1 } },
      ],
    },
  ],
};

const getQuestions = (gender: Gender | null): Question[] => {
  if (!gender) return [];
  return questionsByGender[gender];
};

const results: ResultProfile[] = [
  {
    key: "fresh",
    title: "Ferah Işıltı",
    summary: "Temiz, canlı ve hafif kokular senin stilin. Gün boyu rahat ve etkileyici.",
    notes: ["narenciye", "yeşil notalar", "beyaz misk"],
    recommendedProducts: [],
  },
  {
    key: "floral",
    title: "Zarif Çiçek",
    summary: "Çiçeksi ve yumuşak kokular sende doğal durur. Zarif ve çekici.",
    notes: ["gül", "yasemin", "şakayık"],
    recommendedProducts: [],
  },
  {
    key: "woody",
    title: "Modern Odunsu",
    summary: "Karakterli ve tok kokular sana yakışır. Güven veren ve sofistike.",
    notes: ["sedir", "vetiver", "sandal ağacı"],
    recommendedProducts: [],
  },
  {
    key: "amber",
    title: "Sıcak Amber",
    summary: "Yoğun ve kalıcı kokular senin alanın. Etkileyici ve unutulmaz.",
    notes: ["amber", "vanilya", "misk"],
    recommendedProducts: [],
  },
];

const scoreResult = (answers: number[], gender: Gender | null) => {
  const scoreMap: Record<ResultKey, number> = {
    fresh: 0,
    floral: 0,
    woody: 0,
    amber: 0,
  };

  const questions = getQuestions(gender);
  answers.forEach((answerIndex, questionIndex) => {
    const answer = questions[questionIndex]?.options[answerIndex];
    if (!answer) return;

    Object.entries(answer.scores).forEach(([key, value]) => {
      if (typeof value === 'number') {
        scoreMap[key as ResultKey] += value;
      }
    });
  });

  const ranked = Object.entries(scoreMap).sort((a, b) => b[1] - a[1]);
  return results.find((item) => item.key === ranked[0][0]) ?? results[0];
};

const getRecommendedProducts = (resultKey: ResultKey, gender: Gender | null) => {
  const categoryData = (productsData as any)[resultKey];
  if (!categoryData || !Array.isArray(categoryData)) return [];

  // Cinsiyete uygun ürünleri filtrele: erkek/kadın/unisex
  const filtered = categoryData.filter((item: any) => {
    const perfumeGender = item[2];
    if (perfumeGender === "unisex") return true;
    if (gender === "erkek" && perfumeGender === "erkek") return true;
    if (gender === "kadın" && perfumeGender === "kadın") return true;
    return false;
  });

  // Listeyi rastgele sıralamak için Fisher-Yates shuffle
  const shuffled = [...filtered];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  // Rastgele seçilen ilk 2 ürünü döndür
  return shuffled.slice(0, 2).map((item: any) => ({ name: item[0], link: item[1], description: item[3] }));
};

export default function Home() {
  const [gender, setGender] = useState<Gender | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);

  const questions = getQuestions(gender);
  const activeQuestion = questions[answers.length];
  const progress = gender ? Math.min((answers.length / questions.length) * 100, 100) : 0;
  
  const resultProfile = useMemo(() => scoreResult(answers, gender), [answers, gender]);
  const profile = useMemo(() => ({
    ...resultProfile,
    recommendedProducts: getRecommendedProducts(resultProfile.key, gender),
  }), [resultProfile, gender]);

  const handleAnswer = (optionIndex: number) => {
    if (!activeQuestion) return;
    const nextAnswers = [...answers, optionIndex];
    setAnswers(nextAnswers);
    if (nextAnswers.length === questions.length) {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setGender(null);
    setAnswers([]);
    setShowResult(false);
  };

  const ctaMessage = encodeURIComponent(`Merhaba, parfüm testinde sonucum *${profile.title}* çıktı. Bana bu profile uygun parfüm önerir misiniz?`);
  const instagramDmLink = `https://ig.me/m/bulutparfum?text=${ctaMessage}`;

  return (
    <div className="relative min-h-screen overflow-hidden text-foreground">
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(9,10,16,0.36), rgba(9,10,16,0.9)), url(${BACKDROP_IMAGE})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <main className="relative">
        <section className="container relative pb-10 pt-6 sm:pt-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="glass-panel overflow-hidden rounded-[2rem] border border-white/12"
          >
            <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="relative flex flex-col justify-between p-5 sm:p-7 lg:p-10">
                <div className="mb-8 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/6 px-3 py-1 text-[0.66rem] font-semibold uppercase tracking-[0.28em] text-[#f3debd]">
                    Bulut Parfüm
                  </span>
                </div>

                <div className="max-w-xl space-y-5">
                  <p className="text-xs uppercase tracking-[0.32em] text-[#d8b67f]">Sana uygun parfümü bul</p>
                  <h1 className="max-w-sm text-5xl leading-[0.92] text-white sm:text-6xl">
                    Koku
                    <span className="gold-stroke block text-[#efd7ad]">tercihini keşfet</span>
                  </h1>
                  <p className="max-w-md text-sm leading-7 text-white/74 sm:text-base">
                    Kısa bir testle sana en uygun parfümü bul. Sonuç ekranında doğrudan ürünleri görebilir ve satın alabilirsin.
                  </p>
                </div>

                <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={() => {
                      setGender(null);
                      setTimeout(() => {
                        document.querySelector('[data-test-section]')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }, 100);
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#e7bd73] px-5 py-3 text-sm font-bold text-[#231a15] transition hover:bg-[#f0ca88]"
                  >
                    Testi Başla <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="relative hidden overflow-hidden rounded-[1.5rem] lg:block">
                <img src={HERO_IMAGE} alt="Parfüm" className="h-full w-full object-cover" />
              </div>
            </div>
          </motion.div>
        </section>

        <section className="container relative py-10" data-test-section>
          <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
            <div className="glass-panel rounded-[2rem] p-5 sm:p-6">
              <p className="text-xs uppercase tracking-[0.32em] text-[#d6b277]">Nasıl çalışır?</p>
              <h2 className="mt-3 text-4xl leading-none text-white">Hızlı test</h2>
              <p className="mt-4 max-w-sm text-sm leading-7 text-white/68">
                Cinsiyet seç, 5 soruya cevap ver, sana uygun parfümü gör ve hemen satın al.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-center justify-between text-[0.72rem] uppercase tracking-[0.22em] text-white/50">
                  <span>İlerleme</span>
                  <span>%{Math.round(progress)}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/8">
                  <motion.div
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-[#d6a75f] via-[#efcf96] to-[#f6e4be]"
                  />
                </div>
              </div>
            </div>

            <div className="glass-panel rounded-[2rem] p-5 sm:p-6">
              {!gender ? (
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="flex min-h-[28rem] flex-col justify-between gap-6"
                >
                  <div>
                    <p className="text-xs uppercase tracking-[0.32em] text-[#d7b47d]">Adım 1</p>
                    <h3 className="mt-3 max-w-md text-4xl leading-none text-white">Cinsiyet seç</h3>
                    <p className="mt-4 max-w-lg text-sm leading-7 text-white/68">
                      Sana özel sorular hazırlayacağız.
                    </p>
                  </div>

                  <div className="overflow-hidden rounded-[1.6rem] border border-white/10">
                    <img src={RESULT_IMAGE} alt="Parfüm karakterleri" className="h-60 w-full object-cover" />
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setGender("erkek")}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3.5 text-sm font-bold text-[#16131b] transition hover:bg-[#f6e7c6]"
                    >
                      Erkek <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setGender("kadın")}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/14 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white/86 transition hover:bg-white/10"
                    >
                      Kadın <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              ) : showResult ? (
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="flex min-h-[28rem] flex-col gap-6"
                >
                  <div className="rounded-[1.7rem] border border-[#e5bb71]/20 bg-[linear-gradient(180deg,rgba(231,189,115,0.12),rgba(255,255,255,0.03))] p-5">
                    <p className="text-[0.72rem] uppercase tracking-[0.24em] text-[#e7bd73]">Senin Tipin</p>
                    <h3 className="mt-3 text-5xl leading-[0.92] text-white">{profile.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-white/75">{profile.summary}</p>
                  </div>

                  <div className="rounded-[1.4rem] border border-white/10 bg-black/22 p-4">
                    <p className="text-[0.72rem] uppercase tracking-[0.22em] text-white/45">Notalar</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {profile.notes.map((note) => (
                        <span key={note} className="rounded-full border border-white/10 bg-white/6 px-3 py-1.5 text-sm text-white/84">
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>

                  {profile.recommendedProducts.length > 0 && (
                    <div className="space-y-4">
                      {profile.recommendedProducts.map((product) => (
                        <div key={product.link} className="rounded-[1.5rem] border border-[#e5bb71]/20 bg-[linear-gradient(180deg,rgba(231,189,115,0.12),rgba(255,255,255,0.03))] p-5 overflow-hidden">
                          <div className="mb-4">
                            <p className="text-[0.72rem] uppercase tracking-[0.24em] text-[#e7bd73] mb-2">Sizin İmza Kokunuzu Bulduk! ✨</p>
                            <h4 className="text-2xl leading-tight text-white font-semibold">{product.name}</h4>
                          </div>
                          
                          <p className="text-sm leading-6 text-white/78 mb-5">{product.description}</p>
                          
                          <a
                            href={product.link}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#e7bd73] px-5 py-3 text-sm font-bold text-[#1b1411] transition hover:bg-[#f0ca88] w-full"
                          >
                            Shopier'den Hemen İncele & Satın Al <ExternalLink className="h-4 w-4" />
                          </a>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="grid gap-3 sm:grid-cols-2">
                    <a
                      href={instagramDmLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#e7bd73] px-5 py-3.5 text-sm font-bold text-[#1b1411] transition hover:bg-[#f2ce8f]"
                    >
                      <MessageCircle className="h-4 w-4" /> Mesaj Gönder
                    </a>
                    <button
                      type="button"
                      onClick={restartQuiz}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/14 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white/86 transition hover:bg-white/10"
                    >
                      Testi Tekrarla <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={activeQuestion?.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  className="flex min-h-[28rem] flex-col"
                >
                  <div>
                    <p className="text-xs uppercase tracking-[0.32em] text-[#d7b47d]">Soru {activeQuestion?.id} / {questions.length}</p>
                    <h3 className="mt-3 max-w-lg text-4xl leading-none text-white">{activeQuestion?.title}</h3>
                  </div>

                  <div className="mt-8 grid gap-3">
                    {activeQuestion?.options.map((option: Option, optionIndex: number) => (
                      <button
                        key={option.label}
                        type="button"
                        onClick={() => handleAnswer(optionIndex)}
                        className="option-sheen relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-4 text-left transition duration-300 hover:-translate-y-0.5 hover:border-[#e5bb71]/40 hover:bg-[linear-gradient(180deg,rgba(231,189,115,0.16),rgba(255,255,255,0.04))]"
                      >
                        <span className="block text-base font-semibold text-white">{option.label}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

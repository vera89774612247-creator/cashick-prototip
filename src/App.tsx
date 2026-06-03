// @ts-nocheck

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Home,
  Lock,
  Menu,
  ShoppingBasket,
} from "lucide-react";

const GRADIENT =
  "linear-gradient(135deg, #12d3d3 0%, #6968f7 48%, #f007d7 100%)";

const shopItems = {
  wardrobe: [
    {
      id: "hat",
      title: "Шапка X",
      price: 30,
      level: 1,
      icon: "🧢",
      note: "Бирюзовая шапка с логотипом",
    },
    {
      id: "scarf",
      title: "Фиолетовый шарф",
      price: 40,
      level: 1,
      icon: "🧣",
      note: "Тёплый шарф с символами ₽",
    },
    {
      id: "glasses",
      title: "Бирюзовые очки",
      price: 25,
      level: 1,
      icon: "🕶️",
      note: "Стиль для цифровых прогулок",
    },
    {
      id: "hoodie",
      title: "Толстовка",
      price: 60,
      level: 2,
      icon: "👕",
      note: "Новая толстовка в цветах банка",
    },
    {
      id: "headphones",
      title: "Наушники",
      price: 70,
      level: 4,
      icon: "🎧",
      note: "Откроются на 4 уровне",
    },
    {
      id: "backpack",
      title: "Рюкзак",
      price: 90,
      level: 5,
      icon: "🎒",
      note: "Откроется на 5 уровне",
    },
  ],
  room: [
    {
      id: "bed",
      title: "Лежанка",
      price: 50,
      level: 1,
      icon: "🛏️",
      note: "Лежанка в бирюзово-фиолетовых цветах",
    },
    {
      id: "rug",
      title: "Ковёр ₽",
      price: 45,
      level: 1,
      icon: "🟣",
      note: "Ковёр в форме цифрового рубля",
    },
    {
      id: "laptop",
      title: "Ноутбук",
      price: 75,
      level: 2,
      icon: "💻",
      note: "Экран с цифровым кошельком",
    },
    {
      id: "sofa",
      title: "Диван",
      price: 120,
      level: 4,
      icon: "🛋️",
      note: "Откроется на 4 уровне",
    },
    {
      id: "plaid",
      title: "Плед",
      price: 65,
      level: 3,
      icon: "🟪",
      note: "Откроется на 3 уровне",
    },
    {
      id: "poster",
      title: "Постер",
      price: 55,
      level: 2,
      icon: "🖼️",
      note: "Постер про цифровой рубль",
    },
  ],
};

const encyclopediaTopics = [
  {
    id: 1,
    title: "Что такое цифровой рубль?",
    status: "done",
    text: "Цифровой рубль — новая форма рубля, выпускаемая Банком России.",
    icon: "₽",
  },
  {
    id: 2,
    title: "Кто выпускает цифровой рубль?",
    status: "progress",
    text: "Узнай, кто стоит за выпуском цифрового рубля и как это работает.",
    icon: "🏛️",
    steps: "1 из 3 шагов",
  },
  {
    id: 3,
    title: "Чем цифровой рубль отличается от криптовалюты?",
    status: "locked",
    text: "Сравни цифровой рубль с другими цифровыми активами.",
    icon: "₿",
  },
  {
    id: 4,
    title: "Где можно хранить цифровые рубли?",
    status: "locked",
    text: "Безопасные способы хранения и использования цифровых рублей.",
    icon: "👛",
  },
];

function BankLogo() {
  return (
    <div className="flex items-center gap-2">
      <div className="relative h-8 w-8 shrink-0">
        <div className="absolute left-2 top-0 h-8 w-3 -skew-x-[32deg] rounded-sm bg-gradient-to-b from-cyan-300 via-blue-500 to-purple-600" />
        <div className="absolute left-1 top-3 h-3 w-8 -skew-x-[32deg] rounded-sm bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500" />
      </div>
      <div className="text-[13px] font-black leading-[12px] tracking-tight text-slate-900">
        БАНК
        <br />
        ХЛЫНОВ
      </div>
    </div>
  );
}

function RubleCoin({ size = "md" }) {
  const map = {
    sm: "h-7 w-7 text-lg",
    md: "h-12 w-12 text-3xl",
    lg: "h-20 w-20 text-5xl",
  };

  return (
    <div
      className={`${map[size]} flex shrink-0 items-center justify-center rounded-full font-black text-white shadow-lg shadow-purple-300/40`}
      style={{ background: GRADIENT }}
    >
      ₽
    </div>
  );
}

function AppHeader({ title = "Кэшик" }) {
  return (
    <div className="flex items-center justify-between px-6 pt-7">
      <div className="w-28">
        <BankLogo />
      </div>

      <div className="text-center text-2xl font-black text-slate-900">
        {title}
      </div>

      <div className="flex w-28 items-center justify-end gap-4">
        <div className="relative">
          <Bell size={24} />
          <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-purple-600" />
        </div>
        <Menu size={28} />
      </div>
    </div>
  );
}

function BottomNav({ screen, setScreen }) {
  return (
    <div className="absolute inset-x-4 bottom-3 z-30 rounded-[34px] bg-white/90 px-10 py-4 shadow-xl shadow-slate-300/40 backdrop-blur-xl">
      <div className="flex items-center justify-around">
        <button
          onClick={() => setScreen("home")}
          className="flex flex-col items-center gap-1"
        >
          <Home
            size={28}
            className={screen === "home" ? "text-violet-600" : "text-slate-500"}
          />
          <span
            className={`text-xs ${
              screen === "home"
                ? "font-bold text-violet-600"
                : "text-slate-500"
            }`}
          >
            Главная
          </span>
        </button>

        <button
          onClick={() => setScreen("encyclopedia")}
          className="flex flex-col items-center gap-1"
        >
          <BookOpen
            size={28}
            className={
              screen === "encyclopedia" ? "text-violet-600" : "text-slate-500"
            }
          />
          <span
            className={`text-xs ${
              screen === "encyclopedia"
                ? "font-bold text-violet-600"
                : "text-slate-500"
            }`}
          >
            Энциклопедия
          </span>
        </button>
      </div>
    </div>
  );
}

function CurrencyBadge({ balance, delta = 0 }) {
  return (
    <div className="flex w-fit items-center gap-3 rounded-3xl bg-white/90 px-4 py-3 shadow-lg shadow-slate-300/30 backdrop-blur-xl">
      <RubleCoin size="md" />
      <div>
        <div className="text-[15px] leading-4 text-slate-700">
          Цифро-рублики
        </div>
        <div className="flex items-end gap-2">
          <span className="text-4xl font-black leading-8 text-slate-900">
            {balance}
          </span>
          {delta !== 0 && (
            <span
              className={`text-lg font-bold ${
                delta > 0 ? "text-violet-600" : "text-red-500"
              }`}
            >
              {delta > 0 ? `+${delta}` : delta}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function RoomBackground({ children, intense = false }) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#eef3ff]">
      <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-indigo-100/40 to-violet-200/60" />

      <div className="absolute left-8 top-52 h-28 w-36 rounded-2xl bg-white/40 blur-[1px]" />
      <div className="absolute left-8 top-[315px] h-4 w-48 rounded-full bg-white/50" />
      <div className="absolute left-11 top-64 h-16 w-24 rounded-lg bg-slate-900/15 shadow-inner" />

      <div className="absolute right-9 top-[222px] h-28 w-24 rounded-2xl bg-white/45" />
      <div className="absolute right-8 top-[338px] h-14 w-32 rounded-2xl bg-white/40" />
      <div className="absolute right-10 top-[368px] h-20 w-20 rounded-full bg-purple-500/30 blur-sm" />

      <div className="absolute right-14 top-40 h-32 w-24 rounded-2xl bg-gradient-to-br from-blue-500 to-fuchsia-600 p-3 text-center text-white shadow-2xl shadow-fuchsia-300/40">
        <div className="mx-auto mb-2 grid h-14 w-14 place-items-center rounded-full border border-white/40 text-4xl font-black">
          ₽
        </div>
        <div className="text-[10px] font-medium leading-3">
          Цифровой рубль —
          <br />
          будущее уже здесь
        </div>
      </div>

      <div className="absolute left-28 top-[245px] grid h-14 w-14 place-items-center rounded-full border border-cyan-200 bg-cyan-300/25 text-3xl font-black text-white shadow-[0_0_30px_rgba(34,211,238,.9)]">
        ₽
      </div>

      <div className="absolute right-10 top-[314px] grid h-16 w-16 place-items-center rounded-xl border border-white/40 bg-cyan-300/20 text-4xl font-black text-white shadow-[0_0_28px_rgba(217,70,239,.55)]">
        X
      </div>

      <div className="absolute bottom-[162px] left-1/2 h-48 w-72 -translate-x-1/2 rounded-[50%] bg-gradient-to-r from-purple-500/50 to-cyan-400/50 shadow-inner" />

      {intense && (
        <>
          <div className="absolute left-12 top-44 text-3xl text-fuchsia-400">
            ♡
          </div>
          <div className="absolute right-14 top-72 text-2xl text-cyan-300">
            ✦
          </div>
          <div className="absolute left-20 top-80 text-2xl text-yellow-300">
            ★
          </div>
          <div className="absolute right-28 top-40 text-xl text-purple-400">
            ■
          </div>
        </>
      )}

      {children}
    </div>
  );
}

function Keshik({ variant = "wave", accessory = null, scale = 1 }) {
  const scarf = accessory === "scarf";
  const glasses = accessory === "glasses";
  const hat = accessory === "hat";

  return (
    <motion.div
      className="relative mx-auto"
      style={{ width: 220 * scale, height: 260 * scale }}
      animate={
        variant === "wave"
          ? { y: [0, -5, 0] }
          : variant === "happy"
          ? { y: [0, -11, 0] }
          : { y: 0 }
      }
      transition={{
        repeat: Infinity,
        duration: variant === "happy" ? 1.1 : 2.4,
        ease: "easeInOut",
      }}
    >
      <div className="absolute left-[84px] top-[116px] h-[92px] w-[72px] rounded-[45%] bg-orange-400" />
      <div className="absolute left-[72px] top-[108px] h-[94px] w-[90px] rounded-[45%] bg-orange-300" />

      <div className="absolute left-[54px] top-[116px] h-[122px] w-[118px] rounded-[42px] bg-[#16c8cf] shadow-xl shadow-cyan-300/40">
        <div className="absolute left-[37px] top-[22px] text-6xl font-black text-white drop-shadow-sm">
          X
        </div>
        <div className="absolute bottom-5 left-5 h-7 w-12 rounded-b-2xl border-b-2 border-l-2 border-r-2 border-cyan-500/50" />
        <div className="absolute bottom-5 right-5 h-7 w-12 rounded-b-2xl border-b-2 border-l-2 border-r-2 border-cyan-500/50" />
      </div>

      <div className="absolute left-[24px] top-[128px] h-[22px] w-[70px] origin-right -rotate-[28deg] rounded-full bg-[#16c8cf]" />

      <motion.div
        className="absolute left-[12px] top-[112px] grid h-[40px] w-[40px] place-items-center rounded-full bg-white"
        animate={variant === "wave" ? { rotate: [-8, 18, -8] } : { rotate: 0 }}
        transition={{ repeat: Infinity, duration: 1.2 }}
      >
        <span className="text-xl">🐾</span>
      </motion.div>

      <div className="absolute right-[25px] top-[128px] h-[22px] w-[66px] origin-left rotate-[22deg] rounded-full bg-[#16c8cf]" />

      <div className="absolute right-[15px] top-[112px] grid h-[40px] w-[40px] place-items-center rounded-full bg-white">
        <span className="text-xl">🐾</span>
      </div>

      <div className="absolute left-[50px] bottom-5 h-[38px] w-[30px] rounded-b-2xl bg-white" />
      <div className="absolute right-[55px] bottom-5 h-[38px] w-[30px] rounded-b-2xl bg-white" />

      <div className="absolute left-[18px] top-[134px] h-[90px] w-[42px] -rotate-[28deg] rounded-full bg-orange-400" />

      <div className="absolute left-[35px] top-[10px] h-[90px] w-[48px] -rotate-[18deg] rounded-[80%_20%_60%_40%] bg-orange-400">
        <div className="absolute left-2 top-3 h-[66px] w-[30px] rounded-[80%_20%_60%_40%] bg-pink-100" />
      </div>

      <div className="absolute right-[35px] top-[10px] h-[90px] w-[48px] rotate-[18deg] rounded-[20%_80%_40%_60%] bg-orange-400">
        <div className="absolute right-2 top-3 h-[66px] w-[30px] rounded-[20%_80%_40%_60%] bg-pink-100" />
      </div>

      <div className="absolute left-[39px] top-[62px] h-[104px] w-[142px] rounded-[52%] bg-orange-400 shadow-xl">
        <div className="absolute left-[48px] top-0 h-[105px] w-[46px] rounded-b-[45px] rounded-t-[20px] bg-white" />
        <div className="absolute bottom-2 left-[11px] h-[56px] w-[120px] rounded-[50%] bg-white" />
        <div className="absolute left-[25px] top-[38px] h-[30px] w-[30px] rounded-full bg-white" />
        <div className="absolute right-[25px] top-[38px] h-[30px] w-[30px] rounded-full bg-white" />

        <div className="absolute left-[31px] top-[43px] h-[18px] w-[18px] rounded-full bg-slate-950">
          <div className="ml-1 mt-1 h-2 w-2 rounded-full bg-cyan-200" />
        </div>
        <div className="absolute right-[31px] top-[43px] h-[18px] w-[18px] rounded-full bg-slate-950">
          <div className="ml-1 mt-1 h-2 w-2 rounded-full bg-cyan-200" />
        </div>

        <div className="absolute left-[44px] top-[78px] h-[16px] w-[52px] rounded-b-full bg-slate-900" />
        <div className="absolute left-[61px] top-[68px] h-[16px] w-[18px] rounded-full bg-slate-900" />

        <div className="absolute left-[54px] top-[20px] h-3 w-8 -rotate-6 rounded-full bg-white/80" />
        <div className="absolute right-[54px] top-[20px] h-3 w-8 rotate-6 rounded-full bg-white/80" />
      </div>

      {hat && (
        <div className="absolute left-[64px] top-[34px] z-20 h-10 w-24 rounded-t-full bg-cyan-500 shadow">
          <div className="absolute -top-5 left-8 h-8 w-8 rounded-full bg-cyan-300" />
        </div>
      )}

      {glasses && (
        <div className="absolute left-[59px] top-[96px] z-20 flex gap-3">
          <div className="h-8 w-10 rounded-xl border-4 border-cyan-500 bg-slate-900/75" />
          <div className="h-8 w-10 rounded-xl border-4 border-cyan-500 bg-slate-900/75" />
        </div>
      )}

      {scarf && (
        <div className="absolute left-[48px] top-[142px] z-20 h-12 w-[134px] rounded-full bg-purple-600 shadow-lg">
          <div className="absolute right-4 top-7 h-20 w-9 rounded-b-xl bg-purple-600">
            <div className="pt-4 text-center text-2xl font-black text-white/70">
              ₽
            </div>
          </div>
          <div className="px-5 pt-3 text-2xl font-bold text-white/70">
            ₽ ₽ ₽
          </div>
        </div>
      )}
    </motion.div>
  );
}

function ScreenShell({ children, screen, setScreen }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 p-4 font-sans">
      <div className="relative h-[844px] w-[390px] overflow-hidden rounded-[48px] border-[9px] border-black bg-slate-100 shadow-2xl ring-4 ring-slate-700/60">
        <div className="absolute left-1/2 top-2 z-50 h-7 w-32 -translate-x-1/2 rounded-full bg-black" />

        <div className="relative h-full w-full overflow-hidden">{children}</div>

        <BottomNav screen={screen} setScreen={setScreen} />

        <div className="absolute bottom-2 left-1/2 z-50 h-1.5 w-28 -translate-x-1/2 rounded-full bg-black/80" />
      </div>
    </div>
  );
}

export default function KeshikPrototype() {
  const [screen, setScreen] = useState("home");
  const [balance, setBalance] = useState(120);
  const [delta, setDelta] = useState(0);
  const [knowledge, setKnowledge] = useState(35);
  const [selected, setSelected] = useState(null);
  const [accessory, setAccessory] = useState(null);
  const [shopTab, setShopTab] = useState("wardrobe");
  const [lastPurchase, setLastPurchase] = useState(null);
  const [level] = useState(2);
  const [completedQuiz, setCompletedQuiz] = useState(false);

  const currentItems = useMemo(() => shopItems[shopTab], [shopTab]);

  const goReward = () => {
    if (selected === 0 && !completedQuiz) {
      setBalance((v) => v + 20);
      setDelta(20);
      setKnowledge(45);
      setCompletedQuiz(true);
    }

    setScreen("reward");
  };

  const buyItem = (item) => {
    if (item.level > level || balance < item.price) return;

    setBalance((v) => v - item.price);
    setDelta(-item.price);
    setLastPurchase(item);

    if (shopTab === "wardrobe") {
      setAccessory(
        item.id === "scarf"
          ? "scarf"
          : item.id === "glasses"
          ? "glasses"
          : item.id === "hat"
          ? "hat"
          : accessory
      );
    }

    setScreen("purchase");
  };

  return (
    <ScreenShell screen={screen} setScreen={setScreen}>
      <AnimatePresence mode="wait">
        {screen === "home" && (
          <motion.div
            key="home"
            className="h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <RoomBackground>
              <AppHeader title="Кэшик" />

              <div className="relative z-10 px-6 pt-8">
                <CurrencyBadge balance={balance} delta={delta} />
              </div>

              <div className="absolute inset-x-0 top-[270px] z-10">
                <Keshik variant="wave" accessory={accessory} />
              </div>

              <div className="absolute left-1/2 top-[575px] z-20 w-[230px] -translate-x-1/2 rounded-3xl bg-white/90 p-4 text-xl leading-7 shadow-xl shadow-slate-400/25">
                <div className="absolute -top-4 left-1/2 h-8 w-8 -translate-x-1/2 rotate-45 bg-white/90" />
                <div className="relative">
                  Привет! 👋
                  <br />
                  Давай узнаем больше
                  <br />о цифровом рубле
                </div>
              </div>

              <div className="absolute inset-x-6 bottom-40 z-20 grid grid-cols-2 gap-3">
                <button
                  onClick={() => setScreen("task")}
                  className="flex h-20 items-center justify-center gap-3 rounded-3xl p-4 text-xl font-black text-white shadow-lg shadow-violet-300/50"
                  style={{ background: GRADIENT }}
                >
                  <ClipboardList size={36} /> Задания <ChevronRight />
                </button>

                <button
                  onClick={() => setScreen("shop")}
                  className="flex h-20 items-center justify-center gap-3 rounded-3xl p-4 text-xl font-black text-white shadow-lg shadow-fuchsia-300/50"
                  style={{ background: GRADIENT }}
                >
                  <ShoppingBasket size={36} /> Магазин <ChevronRight />
                </button>
              </div>
            </RoomBackground>
          </motion.div>
        )}

        {screen === "task" && (
          <motion.div
            key="task"
            className="h-full overflow-hidden bg-gradient-to-b from-white via-indigo-50 to-violet-100 pb-28"
            initial={{ x: 60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -60, opacity: 0 }}
          >
            <AppHeader title="Кэшик" />

            <div className="px-6 pt-7">
              <div className="mb-6 flex items-center justify-between">
                <button
                  onClick={() => setScreen("home")}
                  className="grid h-11 w-11 place-items-center rounded-2xl bg-white shadow-sm"
                >
                  <ChevronLeft />
                </button>

                <h1 className="text-3xl font-black">Задание</h1>

                <div className="rounded-2xl bg-white px-4 py-3 shadow-sm">
                  <div className="flex items-center gap-3 text-xl font-bold">
                    <span>1/5</span>
                    <span className="h-2 w-16 rounded-full bg-slate-200">
                      <span className="block h-2 w-5 rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500" />
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-[30px] border-4 border-cyan-200 bg-white p-5 shadow-xl shadow-violet-100">
                <h2 className="mb-4 text-2xl font-black leading-tight">
                  Что такое цифровой рубль?
                </h2>

                <div className="mb-4 flex items-center gap-2 text-lg">
                  <span>Награда:</span>
                  <span className="font-black text-violet-600">+20</span>
                  <span>цифро-рубликов</span>
                </div>

                <div className="space-y-3">
                  {[
                    "Новая форма рубля, выпускаемая Банком России",
                    "Криптовалюта, курс которой постоянно меняется",
                    "Бонусные баллы банка для покупок",
                    "Отдельная иностранная валюта для онлайн-платежей",
                  ].map((answer, i) => (
                    <button
                      key={answer}
                      onClick={() => setSelected(i)}
                      className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left text-base font-semibold shadow-sm transition ${
                        selected === i
                          ? "border-fuchsia-400 bg-white ring-2 ring-cyan-300"
                          : "border-slate-100 bg-white"
                      }`}
                    >
                      <span
                        className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 ${
                          selected === i
                            ? "border-violet-600"
                            : "border-slate-300"
                        }`}
                      >
                        {selected === i && (
                          <span className="h-3.5 w-3.5 rounded-full bg-violet-600" />
                        )}
                      </span>
                      {answer}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex items-end gap-4">
                <Keshik variant="idle" scale={0.62} />
                <div className="mb-10 rounded-3xl bg-white p-4 text-lg shadow-lg">
                  Выбери вариант ответа! ✨
                </div>
              </div>

              <button
                onClick={goReward}
                disabled={selected === null}
                className="absolute bottom-32 left-6 right-6 rounded-3xl py-4 text-xl font-black text-white shadow-lg disabled:opacity-40"
                style={{ background: GRADIENT }}
              >
                Ответить
              </button>
            </div>
          </motion.div>
        )}

        {screen === "reward" && (
          <motion.div
            key="reward"
            className="h-full overflow-hidden bg-gradient-to-b from-white via-indigo-50 to-violet-100 pb-28"
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <AppHeader title="Награда" />

            <div className="relative px-6 pt-7">
              <div className="rounded-3xl bg-white/90 p-4 shadow-md">
                <div className="flex items-center gap-3">
                  <BookOpen className="text-violet-600" />
                  <span className="font-black text-violet-600">Знания</span>
                  <span className="font-semibold text-slate-600">35%</span>
                </div>
                <div className="mt-3 h-2 rounded-full bg-slate-200">
                  <div
                    className="h-2 w-[45%] rounded-full"
                    style={{ background: GRADIENT }}
                  />
                </div>
              </div>

              <div className="relative mt-4 h-[280px] overflow-hidden rounded-[34px]">
                <RoomBackground intense>
                  <div className="absolute left-1/2 top-12 z-10 -translate-x-1/2">
                    <Keshik variant="happy" />
                  </div>
                </RoomBackground>
              </div>

              <div className="-mt-10 rounded-[30px] bg-white p-6 shadow-xl shadow-slate-300/40">
                <div className="flex items-center gap-5">
                  <RubleCoin size="lg" />
                  <div>
                    <h2 className="text-4xl font-black">Отлично!</h2>
                    <p className="text-xl">
                      Ты получил{" "}
                      <span className="font-black text-violet-600">+20</span>
                      <br />
                      цифро-рубликов
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-3xl bg-white p-5 shadow-sm">
                <div className="mb-2 flex justify-between text-xl font-black">
                  <span>Прогресс знаний</span>
                  <span className="text-violet-600">
                    35% → <span className="text-cyan-500">45%</span>
                  </span>
                </div>
                <div className="h-3 rounded-full bg-slate-200">
                  <div
                    className="h-3 w-[45%] rounded-full"
                    style={{ background: GRADIENT }}
                  />
                </div>
                <div className="mt-3 text-slate-500">Ты на верном пути!</div>
              </div>

              <div className="mt-5 flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center overflow-hidden rounded-full bg-cyan-100">
                  <Keshik variant="idle" scale={0.22} />
                </div>
                <div className="rounded-2xl bg-white px-4 py-3 text-lg shadow-sm">
                  Супер! Ты стал ближе к пониманию цифрового рубля!
                </div>
              </div>

              <button
                onClick={() => setScreen("shop")}
                className="mt-5 w-full rounded-3xl py-4 text-xl font-black text-white shadow-lg"
                style={{ background: GRADIENT }}
              >
                Продолжить
              </button>
            </div>
          </motion.div>
        )}

        {screen === "shop" && (
          <motion.div
            key="shop"
            className="h-full overflow-hidden bg-gradient-to-b from-white via-indigo-50 to-violet-100 pb-28"
            initial={{ x: 60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -60, opacity: 0 }}
          >
            <AppHeader title="Магазин" />

            <div className="px-5 pt-6">
              <CurrencyBadge balance={balance} />

              <div className="mt-5 grid grid-cols-2 rounded-2xl bg-white p-1 shadow-sm">
                <button
                  onClick={() => setShopTab("wardrobe")}
                  className={`rounded-2xl py-3 text-lg font-bold ${
                    shopTab === "wardrobe" ? "text-white" : "text-slate-500"
                  }`}
                  style={shopTab === "wardrobe" ? { background: GRADIENT } : {}}
                >
                  Гардероб
                </button>

                <button
                  onClick={() => setShopTab("room")}
                  className={`rounded-2xl py-3 text-lg font-bold ${
                    shopTab === "room" ? "text-white" : "text-slate-500"
                  }`}
                  style={shopTab === "room" ? { background: GRADIENT } : {}}
                >
                  Комната
                </button>
              </div>

              <div className="relative mt-5 h-48 overflow-hidden rounded-[26px]">
                <RoomBackground>
                  <div className="absolute left-1/2 top-5 z-10 -translate-x-1/2">
                    <Keshik variant="wave" accessory={accessory} scale={0.62} />
                  </div>
                </RoomBackground>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3">
                {currentItems.map((item) => {
                  const locked = item.level > level;

                  return (
                    <button
                      key={item.id}
                      onClick={() => buyItem(item)}
                      disabled={locked}
                      className={`relative min-h-[142px] rounded-3xl bg-white p-3 text-left shadow-sm transition active:scale-[.98] ${
                        locked ? "opacity-55 grayscale" : "hover:shadow-lg"
                      }`}
                    >
                      <div className="grid h-16 place-items-center rounded-2xl bg-gradient-to-br from-cyan-50 to-fuchsia-50 text-5xl">
                        {item.icon}
                      </div>

                      <div className="mt-2 min-h-10 text-sm font-bold leading-4 text-slate-900">
                        {item.title}
                      </div>

                      {locked ? (
                        <div className="mt-2 flex items-center gap-1 text-xs text-slate-500">
                          <Lock size={14} /> Откроется
                          <br />
                          на {item.level} уровне
                        </div>
                      ) : (
                        <div className="mt-2 flex items-center gap-1 text-xl font-black">
                          <RubleCoin size="sm" /> {item.price}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {screen === "purchase" && (
          <motion.div
            key="purchase"
            className="h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <RoomBackground intense>
              <AppHeader title="Кэшик" />

              <div className="relative z-10 px-6 pt-8">
                <CurrencyBadge balance={balance} delta={delta} />
              </div>

              <div className="absolute inset-x-0 top-[270px] z-10">
                <Keshik variant="happy" accessory={accessory} />
              </div>

              <div className="absolute inset-x-10 bottom-[270px] z-20 rounded-[28px] bg-white/90 p-5 shadow-xl">
                <div className="flex items-center gap-4 text-xl font-bold">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-emerald-500 text-white">
                    <Check />
                  </span>
                  <span>
                    Покупка совершена!
                    <br />
                    {lastPurchase?.title || "Предмет"} куплен 🎉
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between rounded-2xl border border-slate-100 p-3">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{lastPurchase?.icon || "🧣"}</span>
                    <span>{lastPurchase?.title || "Фиолетовый шарф"}</span>
                  </div>
                  <span className="text-xl font-black text-red-500">
                    -{lastPurchase?.price || 40} ₽
                  </span>
                </div>
              </div>

              <button
                onClick={() => setScreen("home")}
                className="absolute inset-x-8 bottom-40 z-20 rounded-3xl py-4 text-xl font-black text-white shadow-lg"
                style={{ background: GRADIENT }}
              >
                Продолжить
              </button>
            </RoomBackground>
          </motion.div>
        )}

        {screen === "encyclopedia" && (
          <motion.div
            key="encyclopedia"
            className="h-full overflow-hidden bg-gradient-to-b from-white via-indigo-50 to-violet-100 pb-28"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <AppHeader title="Энциклопедия" />

            <div className="px-5 pt-7">
              <div className="relative overflow-hidden rounded-[30px] bg-white p-5 shadow-sm">
                <div className="absolute right-3 top-1">
                  <Keshik variant="idle" scale={0.43} />
                </div>

                <div className="flex items-center gap-5">
                  <div className="relative grid h-24 w-24 place-items-center rounded-full bg-slate-100">
                    <div className="absolute inset-2 rounded-full border-[9px] border-cyan-400 border-r-slate-200 border-b-slate-200" />
                    <span className="relative text-2xl font-black">30%</span>
                  </div>

                  <div>
                    <h2 className="text-2xl font-black">Твой прогресс</h2>
                    <p className="text-lg text-slate-600">
                      3 из 10 тем пройдено
                    </p>
                    <div className="mt-3 h-3 w-36 rounded-full bg-slate-200">
                      <div className="h-3 w-[30%] rounded-full bg-cyan-400" />
                    </div>
                  </div>
                </div>
              </div>

              <h3 className="mt-7 flex items-center gap-3 text-2xl font-black">
                <span>🎓</span> Уже узнал
              </h3>

              <div className="mt-4 space-y-4">
                {encyclopediaTopics.map((topic) => (
                  <div
                    key={topic.id}
                    className="flex items-center gap-4 rounded-[28px] bg-white p-4 shadow-sm"
                  >
                    <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-cyan-50 to-fuchsia-50 text-4xl font-black text-violet-600">
                      {topic.icon}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h4 className="text-lg font-black leading-5">
                        {topic.title}
                      </h4>
                      <p className="mt-2 text-sm leading-5 text-slate-500">
                        {topic.text}
                      </p>

                      {topic.status === "done" && (
                        <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-cyan-50 px-3 py-1 text-sm font-bold text-teal-600">
                          <Check size={14} /> Пройдено
                        </span>
                      )}

                      {topic.status === "progress" && (
                        <div className="mt-3 flex items-center gap-3">
                          <span className="text-sm font-bold text-violet-600">
                            {topic.steps}
                          </span>
                          <div className="h-2 flex-1 rounded-full bg-slate-200">
                            <div className="h-2 w-1/3 rounded-full bg-violet-500" />
                          </div>
                        </div>
                      )}
                    </div>

                    {topic.status === "locked" ? (
                      <Lock className="text-slate-400" />
                    ) : topic.status === "progress" ? (
                      <ChevronRight className="text-slate-500" />
                    ) : (
                      <div className="grid h-10 w-10 place-items-center rounded-full bg-cyan-50 text-teal-500">
                        <Check />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </ScreenShell>
  );
}

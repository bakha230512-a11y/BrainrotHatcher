
import { useState } from "react";

type Tab = "home" | "cases" | "upgrader" | "inventory" | "partner" | "bonuses";
type Rarity = "Обычный" | "Редкий" | "Эпический" | "Легендарный" | "Мифический" | "Секретный";

type Brainrot = {
  id: number;
  name: string;
  rarity: Rarity;
  value: number;
  emoji: string;
};

type GameCase = {
  id: number;
  name: string;
  price: number;
  emoji: string;
};

const rarities: Rarity[] = [
  "Обычный",
  "Редкий",
  "Эпический",
  "Легендарный",
  "Мифический",
  "Секретный",
];

const rarityColors: Record<Rarity, string> = {
  Обычный: "#a1a1aa",
  Редкий: "#38bdf8",
  Эпический: "#a855f7",
  Легендарный: "#f59e0b",
  Мифический: "#ec4899",
  Секретный: "#ef4444",
};

const cases: GameCase[] = [
  { id: 1, name: "Ледяной", price: 12, emoji: "❄️" },
  { id: 2, name: "Океанский", price: 35, emoji: "🌊" },
  { id: 3, name: "Кристальный", price: 75, emoji: "💎" },
  { id: 4, name: "Зимний", price: 90, emoji: "☃️" },
  { id: 5, name: "Конфетный", price: 120, emoji: "🍬" },
  { id: 6, name: "Удачный", price: 180, emoji: "🍀" },
  { id: 7, name: "Неоновый", price: 250, emoji: "💡" },
  { id: 8, name: "Токсичный", price: 300, emoji: "☢️" },
  { id: 9, name: "Королевский", price: 400, emoji: "👑" },
  { id: 10, name: "Пустынный", price: 420, emoji: "🏜️" },
  { id: 11, name: "Пиратский", price: 550, emoji: "🏴‍☠️" },
  { id: 12, name: "Технологичный", price: 650, emoji: "🤖" },
  { id: 13, name: "Магма", price: 700, emoji: "🌋" },
  { id: 14, name: "Аркадный", price: 780, emoji: "🕹️" },
  { id: 15, name: "Теневой", price: 850, emoji: "🌑" },
  { id: 16, name: "Жуткий", price: 950, emoji: "👻" },
  { id: 17, name: "Древний", price: 1100, emoji: "🏺" },
  { id: 18, name: "Галактический", price: 1250, emoji: "🌌" },
  { id: 19, name: "Космический", price: 1500, emoji: "🚀" },
  { id: 20, name: "Вулканический", price: 1800, emoji: "🔥" },
  { id: 21, name: "Самурайский", price: 1900, emoji: "⚔️" },
  { id: 22, name: "Радужный", price: 2200, emoji: "🌈" },
  { id: 23, name: "Алмазный", price: 2800, emoji: "💠" },
  { id: 24, name: "Глитч", price: 4000, emoji: "🌀" },
  { id: 25, name: "Джунгли", price: 500, emoji: "🌴" },
];

const brainrotNames = [
  ["Tralalero Tralala", "🦈"],
  ["Bombardiro Crocodilo", "🐊"],
  ["Ballerina Cappuccina", "☕"],
  ["Cappuccino Assassino", "🥷"],
  ["Tung Tung Tung Sahur", "🪵"],
  ["Lirili Larila", "🐘"],
  ["Brr Brr Patapim", "🌳"],
  ["Chimpanzini Bananini", "🍌"],
  ["Bombombini Gusini", "🪿"],
  ["Trippi Troppi", "🦐"],
  ["Frigo Camelo", "🐪"],
  ["La Vaca Saturno Saturnita", "🐄"],
  ["Orangutini Ananasini", "🍍"],
  ["Glorbo Fruttodrillo", "🐉"],
];

const multipliers = [1.5, 2, 3, 5, 10, 30];
const chances = [30, 50, 75];

export default function App() {
  const [coins, setCoins] = useState(1000);
  const [tab, setTab] = useState<Tab>("home");
  const [inventory, setInventory] = useState<Brainrot[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [multiplier, setMultiplier] = useState(1.5);
  const [chance, setChance] = useState(50);
  const [notice, setNotice] = useState("");
  const [nickname, setNickname] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [createdCodes, setCreatedCodes] = useState<string[]>([]);
  const [claimedBonuses, setClaimedBonuses] = useState<string[]>([]);
  const [history, setHistory] = useState<string[]>([]);

  const cardStyle: React.CSSProperties = {
    background: "linear-gradient(145deg,#211a35,#151122)",
    border: "1px solid #382b50",
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    boxShadow: "0 8px 25px #0003",
  };

  const buttonStyle: React.CSSProperties = {
    background: "linear-gradient(135deg,#9333ea,#6d28d9)",
    color: "white",
    border: "none",
    borderRadius: 10,
    padding: "11px 16px",
    fontWeight: 700,
    cursor: "pointer",
    marginTop: 10,
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    boxSizing: "border-box",
    padding: 12,
    marginTop: 10,
    borderRadius: 10,
    border: "1px solid #49365f",
    background: "#100d1c",
    color: "white",
    outline: "none",
  };

  const selectedBrainrot = inventory.find(item => item.id === selectedId);

  function getRandomRarity(): Rarity {
    const roll = Math.random() * 100;
    if (roll < 2) return "Секретный";
    if (roll < 8) return "Мифический";
    if (roll < 20) return "Легендарный";
    if (roll < 42) return "Эпический";
    if (roll < 70) return "Редкий";
    return "Обычный";
  }

  function getValue(rarity: Rarity): number {
    const values: Record<Rarity, number> = {
      Обычный: 10,
      Редкий: 25,
      Эпический: 60,
      Легендарный: 150,
      Мифический: 400,
      Секретный: 1000,
    };
    return values[rarity];
  }

  function openCase(gameCase: GameCase) {
    if (coins < gameCase.price) {
      setNotice("Недостаточно монет для открытия кейса!");
      return;
    }

    const rarity = getRandomRarity();
    const character = brainrotNames[Math.floor(Math.random() * brainrotNames.length)];

    const newBrainrot: Brainrot = {
      id: Date.now() + Math.floor(Math.random() * 10000),
      name: character[0],
      emoji: character[1],
      rarity,
      value: getValue(rarity),
    };

    setCoins(prev => prev - gameCase.price);
    setInventory(prev => [...prev, newBrainrot]);
    setHistory(prev => [`${gameCase.name}: ${newBrainrot.name} (${rarity})`, ...prev].slice(0, 10));
    setNotice(`Ты получил ${newBrainrot.name}! Редкость: ${rarity}`);
  }

  function sellBrainrot(id: number) {
    const item = inventory.find(brainrot => brainrot.id === id);
    if (!item) return;

    setCoins(prev => prev + item.value);
    setInventory(prev => prev.filter(brainrot => brainrot.id !== id));
    if (selectedId === id) setSelectedId(null);
    setNotice(`${item.name} продан за ${item.value} монет!`);
  }

  function upgrade() {
    if (!selectedBrainrot) {
      setNotice("Сначала выбери Brainrot в инвентаре!");
      return;
    }

    const currentIndex = rarities.indexOf(selectedBrainrot.rarity);

    if (currentIndex === rarities.length - 1) {
      setNotice("У этого Brainrot уже максимальная редкость!");
      return;
    }

    const success = Math.random() * 100 < chance;

    if (success) {
      const newRarity = rarities[currentIndex + 1];
      const upgraded = {
        ...selectedBrainrot,
        rarity: newRarity,
        value: Math.round(selectedBrainrot.value * multiplier),
      };

      setInventory(prev =>
        prev.map(item => item.id === selectedId ? upgraded : item)
      );
      setNotice(`Успех! ${selectedBrainrot.name} теперь ${newRarity}!`);
    } else {
      setInventory(prev => prev.filter(item => item.id !== selectedId));
      setSelectedId(null);
      setNotice("Апгрейд не удался! Brainrot пропал.");
    }
  }

  function claimBonus(type: string) {
    if (claimedBonuses.includes(type)) {
      setNotice("Ты уже забирал этот бонус!");
      return;
    }

    const character = brainrotNames[Math.floor(Math.random() * brainrotNames.length)];
    const rarity = getRandomRarity();

    const bonusBrainrot: Brainrot = {
      id: Date.now() + Math.floor(Math.random() * 10000),
      name: character[0],
      emoji: character[1],
      rarity,
      value: getValue(rarity),
    };

    setInventory(prev => [...prev, bonusBrainrot]);
    setClaimedBonuses(prev => [...prev, type]);
    setNotice(`Бонус получен! ${bonusBrainrot.name} (${rarity})`);
  }

  function createPromo() {
    const code = "BRAIN" + Math.random().toString(36).slice(2, 7).toUpperCase();
    setCreatedCodes(prev => [...prev, code]);
    setPromoCode(code);
    setNotice("Промокод создан!");
  }

  function copyText(value: string) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(value)
        .then(() => setNotice("Скопировано!"))
        .catch(() => setNotice("Не удалось скопировать. Скопируй текст вручную."));
    } else {
      setNotice("Скопируй текст вручную: " + value);
    }
  }

  function renderBrainrot(item: Brainrot) {
    return (
      <div key={item.id} style={{
        ...cardStyle,
        borderColor: rarityColors[item.rarity],
        textAlign: "center",
      }}>
        <div style={{ fontSize: 38 }}>{item.emoji}</div>
        <h3>{item.name}</h3>
        <p style={{ color: rarityColors[item.rarity], fontWeight: 700 }}>
          {item.rarity}
        </p>
        <p>Цена: 🪙 {item.value}</p>
        <button style={buttonStyle} onClick={() => sellBrainrot(item.id)}>
          Продать
        </button>
      </div>
    );
  }

  return (
    <main style={{
      minHeight: "100vh",
      background: "#100d1c",
      color: "white",
      fontFamily: "Arial, sans-serif",
      padding: "16px 14px 100px",
      boxSizing: "border-box",
    }}>
      <header style={{ textAlign: "center", marginBottom: 20 }}>
        <h1 style={{
          margin: 0,
          fontSize: 27,
          background: "linear-gradient(90deg,#c084fc,#818cf8)",
          WebkitBackgroundClip: "text",
          color: "transparent",
        }}>
          BRAINROT Hatcher
        </h1>
        <p style={{ color: "#a99abb", marginTop: 7 }}>
          Собирай. Улучшай. Побеждай.
        </p>
      </header>

      <section style={{
        ...cardStyle,
        textAlign: "center",
        background: "linear-gradient(135deg,#38205d,#1b1630)",
      }}>
        <p style={{ color: "#c4b5fd", margin: 0 }}>ТВОЙ БАЛАНС</p>
        <h2 style={{ fontSize: 32, margin: "8px 0" }}>🪙 {coins.toLocaleString("ru-RU")}</h2>
        <p style={{ color: "#a99abb", margin: 0 }}>Монеты BRAINROT</p>
      </section>

      {notice && (
        <div style={{
          ...cardStyle,
          borderColor: "#8b5cf6",
          color: "#e9d5ff",
          textAlign: "center",
        }}>
          {notice}
          <button
            onClick={() => setNotice("")}
            style={{ ...buttonStyle, display: "block", margin: "10px auto 0" }}
          >
            Закрыть
          </button>
        </div>
      )}

      {tab === "home" && (
        <>
          <section style={cardStyle}>
            <h2>👋 Добро пожаловать!</h2>
            <p style={{ color: "#c4b5fd" }}>
              Открывай кейсы, собирай редких Brainrot и улучшай свою коллекцию.
            </p>
            <button style={buttonStyle} onClick={() => setTab("cases")}>
              Открыть кейсы
            </button>
          </section>

          <section style={cardStyle}>
            <h3>📦 Твоя коллекция</h3>
            <h2>{inventory.length} Brainrot</h2>
            <button style={buttonStyle} onClick={() => setTab("inventory")}>
              Перейти в инвентарь
            </button>
          </section>

          <section style={cardStyle}>
            <h3>🎲 Последние открытия</h3>
            {history.length === 0 ? (
              <p style={{ color: "#a99abb" }}>Пока ничего не открыто.</p>
            ) : history.map((entry, index) => (
              <p key={index} style={{ borderBottom: "1px solid #382b50", paddingBottom: 8 }}>
                {entry}
              </p>
            ))}
          </section>
        </>
      )}

      {tab === "cases" && (
        <>
          <h2>📦 Магазин кейсов</h2>
          <p style={{ color: "#a99abb" }}>Выбери кейс и попробуй получить редкого Brainrot.</p>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(2,minmax(0,1fr))",
            gap: 10,
          }}>
            {cases.map(gameCase => (
              <div key={gameCase.id} style={{
                ...cardStyle,
                margin: 0,
                textAlign: "center",
                padding: 12,
              }}>
                <div style={{ fontSize: 35 }}>{gameCase.emoji}</div>
                <h3 style={{ fontSize: 15 }}>{gameCase.name}</h3>
                <p style={{ color: "#c4b5fd" }}>🪙 {gameCase.price}</p>
                <button
                  style={{ ...buttonStyle, width: "100%", padding: 10 }}
                  onClick={() => openCase(gameCase)}
                >
                  Открыть
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      {tab === "upgrader" && (
        <>
          <h2>⚡ Апгрейдер</h2>
          <section style={cardStyle}>
            <h3>1. Выбери Brainrot</h3>
            {inventory.length === 0 ? (
              <p style={{ color: "#a99abb" }}>Сначала открой кейс и получи Brainrot.</p>
            ) : inventory.map(item => (
              <button
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                style={{
                  display: "block",
                  width: "100%",
                  textAlign: "left",
                  padding: 12,
                  marginTop: 8,
                  borderRadius: 10,
                  border: selectedId === item.id ? "2px solid #a855f7" : "1px solid #49365f",
                  background: selectedId === item.id ? "#38205d" : "#100d1c",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                {item.emoji} {item.name} — {item.rarity}
              </button>
            ))}
          </section>

          <section style={cardStyle}>
            <h3>2. Выбери множитель</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {multipliers.map(value => (
                <button
                  key={value}
                  onClick={() => setMultiplier(value)}
                  style={{
                    ...buttonStyle,
                    margin: 0,
                    background: multiplier === value ? "#a855f7" : "#302342",
                    border: multiplier === value ? "2px solid white" : "1px solid #49365f",
                  }}
                >
                  {value}×
                </button>
              ))}
            </div>
            <p style={{ color: "#a99abb" }}>
              При успехе стоимость Brainrot увеличится в выбранное количество раз.
            </p>
          </section>

          <section style={cardStyle}>
            <h3>3. Выбери шанс</h3>
            <div style={{ display: "flex", gap: 8 }}>
              {chances.map(value => (
                <button
                  key={value}
                  onClick={() => setChance(value)}
                  style={{
                    ...buttonStyle,
                    flex: 1,
                    margin: 0,
                    background: chance === value ? "#a855f7" : "#302342",
                    border: chance === value ? "2px solid white" : "1px solid #49365f",
                  }}
                >
                  {value}%
                </button>
              ))}
            </div>
            <p style={{ color: "#a99abb" }}>Апгрейд бесплатный. При неудаче выбранный Brainrot пропадёт.</p>
          </section>

          <section style={{ ...cardStyle, textAlign: "center" }}>
            <h3>⚡ Готов к апгрейду?</h3>
            <p>Множитель: {multiplier}×</p>
            <p>Шанс успеха: {chance}%</p>
            <button
              style={{ ...buttonStyle, width: "100%", fontSize: 16 }}
              onClick={upgrade}
            >
              УЛУЧШИТЬ BRAINROT
            </button>
          </section>
        </>
      )}

      {tab === "inventory" && (
        <>
          <h2>🎒 Инвентарь</h2>
          <p style={{ color: "#a99abb" }}>Всего персонажей: {inventory.length}</p>
          {inventory.length === 0 ? (
            <section style={cardStyle}>
              <p>Твой инвентарь пока пуст.</p>
              <button style={buttonStyle} onClick={() => setTab("cases")}>
                Открыть кейс
              </button>
            </section>
          ) : inventory.map(renderBrainrot)}
        </>
      )}

      {tab === "partner" && (
        <>
          <h2>🤝 Партнёрская система</h2>
          <section style={cardStyle}>
            <h3>🔗 Твоя реферальная ссылка</h3>
            <p style={{ overflowWrap: "anywhere", color: "#c4b5fd" }}>
              https://t.me/brainrothatcherbot?start=PLAYER
            </p>
            <button
              style={buttonStyle}
              onClick={() => copyText("https://t.me/brainrothatcherbot?start=PLAYER")}
            >
              Скопировать ссылку
            </button>
          </section>

          <section style={cardStyle}>
            <h3>🎟️ Создать промокод</h3>
            <p style={{ color: "#a99abb" }}>
              Создай свой код для приглашения игроков.
            </p>
            <button style={buttonStyle} onClick={createPromo}>
              Создать код
            </button>
            {promoCode && (
              <p style={{ color: "#c4b5fd", fontWeight: 700 }}>{promoCode}</p>
            )}
            {createdCodes.map(code => (
              <p key={code}>{code}</p>
            ))}
          </section>
        </>
      )}

      {tab === "bonuses" && (
        <>
          <h2>🎁 Бонусы</h2>

          <section style={cardStyle}>
            <h3>📢 Кейс за подписку</h3>
            <p>Подпишись на канал @brainrothatcher.</p>
            <button
              style={buttonStyle}
              onClick={() => {
                window.open("https://t.me/brainrothatcher", "_blank");
                setNotice("Подписка пока не проверяется автоматически.");
              }}
            >
              Открыть канал
            </button>
            <button
              style={{ ...buttonStyle, marginLeft: 8 }}
              onClick={() => claimBonus("channel")}
            >
              Получить демо-кейс
            </button>
          </section>

          <section style={cardStyle}>
            <h3>🎟️ Кейс за реферальный код</h3>
            <input
              style={inputStyle}
              placeholder="Введи реферальный код"
              value={referralCode}
              onChange={e => setReferralCode(e.target.value)}
            />
            <button
              style={buttonStyle}
              onClick={() => {
                if (!referralCode.trim()) {
                  setNotice("Сначала введи код!");
                } else {
                  claimBonus("referral");
                }
              }}
            >
              Получить демо-кейс
            </button>
          </section>

          <section style={cardStyle}>
            <h3>👤 Кейс за Telegram-ник</h3>
            <p>Добавь @brainrothatcherbot в свой ник.</p>
            <input
              style={inputStyle}
              placeholder="Введи Telegram-ник"
              value={nickname}
              onChange={e => setNickname(e.target.value)}
            />
            <button
              style={buttonStyle}
              onClick={() => {
                if (nickname.toLowerCase().includes("@brainrothatcherbot")) {
                  claimBonus("nickname");
                } else {
                  setNotice("Добавь @brainrothatcherbot в свой Telegram-ник!");
                }
              }}
            >
              Проверить ник
            </button>
          </section>
        </>
      )}

      <nav style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        display: "grid",
        gridTemplateColumns: "repeat(3,1fr)",
        gap: 5,
        padding: "10px 8px",
        background: "#171124",
        borderTop: "1px solid #382b50",
        zIndex: 10,
      }}>
        {([
          ["home", "🏠", "Главная"],
          ["cases", "📦", "Кейсы"],
          ["upgrader", "⚡", "Апгрейд"],
          ["inventory", "🎒", "Инвентарь"],
          ["partner", "🤝", "Партнёры"],
          ["bonuses", "🎁", "Бонусы"],
        ] as [Tab, string, string][]).map(([value, emoji, label]) => (
          <button
            key={value}
          

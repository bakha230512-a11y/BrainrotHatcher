
import { useState } from "react";

type Tab = "Главная" | "Кейсы" | "Апгрейдер" | "Инвентарь" | "Партнёрка" | "Бонусы";

type Rarity = {
  name: string;
  color: string;
  value: number;
};

type Brainrot = {
  id: number;
  name: string;
  rarity: number;
  value: number;
  caseName: string;
};

type GameCase = {
  name: string;
  icon: string;
  price: number;
  items: string[];
};

const rarities: Rarity[] = [
  { name: "Обычный", color: "#a1a1aa", value: 10 },
  { name: "Необычный", color: "#4ade80", value: 25 },
  { name: "Редкий", color: "#60a5fa", value: 60 },
  { name: "Эпический", color: "#c084fc", value: 150 },
  { name: "Легендарный", color: "#fbbf24", value: 400 },
  { name: "Мифический", color: "#fb7185", value: 1000 }
];

const cases: GameCase[] = [
  { name: "Ледяной", icon: "❄️", price: 12, items: ["Chill Pingu", "Ice Baby", "Frozen Tralala"] },
  { name: "Океанский", icon: "🌊", price: 35, items: ["Sharkini", "Blue Crocodilo", "Ocean Tralala"] },
  { name: "Кристальный", icon: "💠", price: 75, items: ["Crystalini", "Diamond Baby", "Glass Tung"] },
  { name: "Зимний", icon: "☃️", price: 90, items: ["Snowmanini", "Winter Tung", "Frosty Brr"] },
  { name: "Конфетный", icon: "🍬", price: 120, items: ["Candy Ballerina", "Sweet Bombardiro", "Lollipopini"] },
  { name: "Удачный", icon: "🍀", price: 180, items: ["Lucky Tralala", "Golden Noob", "Fortunino"] },
  { name: "Неоновый", icon: "💜", price: 250, items: ["Neon Tralala", "Purple Tung", "Cyber Crocodilo"] },
  { name: "Токсичный", icon: "☢️", price: 300, items: ["Toxic Bombardiro", "Radioactive Brr", "Venomini"] },
  { name: "Королевский", icon: "👑", price: 400, items: ["King Tralala", "Royal Tung", "Crownini"] },
  { name: "Пустынный", icon: "🏜️", price: 420, items: ["Desertini", "Sand Crocodilo", "Cactus Brr"] },
  { name: "Пиратский", icon: "🏴‍☠️", price: 550, items: ["Pirate Tralala", "Captain Tung", "Gold Shark"] },
  { name: "Технологичный", icon: "🤖", price: 650, items: ["Robotini", "Mecha Tralala", "Cyber Tung"] },
  { name: "Магма", icon: "🔥", price: 700, items: ["Fire Tralala", "Magma Crocodilo", "Blaze Tung"] },
  { name: "Аркадный", icon: "🕹️", price: 780, items: ["Pixelini", "Arcade Brr", "Gamer Crocodilo"] },
  { name: "Теневой", icon: "🌑", price: 850, items: ["Shadow Tung", "Dark Tralala", "Night Bombardiro"] },
  { name: "Жуткий", icon: "🎃", price: 950, items: ["Pumpkinini", "Ghost Tung", "Scary Crocodilo"] },
  { name: "Древний", icon: "🏺", price: 1100, items: ["Ancient Tralala", "Pharaoh Brr", "Stone Tung"] },
  { name: "Галактический", icon: "🌠", price: 1250, items: ["Galaxy Tralala", "Star Tung", "Cosmo Crocodilo"] },
  { name: "Космический", icon: "🚀", price: 1500, items: ["Astronautini", "Space Bombardiro", "Moon Tung"] },
  { name: "Вулканический", icon: "🌋", price: 1800, items: ["Lava Tralala", "Magma Tung", "Volcano Brr"] },
  { name: "Самурайский", icon: "🥷", price: 1900, items: ["Samurai Tung", "Katana Crocodilo", "Ninja Tralala"] },
  { name: "Радужный", icon: "🌈", price: 2200, items: ["Rainbow Tralala", "Prismini", "Color Tung"] },
  { name: "Алмазный", icon: "💎", price: 2800, items: ["Diamond Tralala", "Crystal Tung", "Gem Crocodilo"] },
  { name: "Глитч", icon: "🌀", price: 4000, items: ["Glitch Tralala", "Error Tung", "Void Crocodilo"] },
  { name: "Джунгли", icon: "🌴", price: 500, items: ["Jungle Monkey", "Leaf Tralala", "Wild Tung"] }
];

export default function App() {
  const [coins, setCoins] = useState(0);
  const [tab, setTab] = useState<Tab>("Главная");
  const [inventory, setInventory] = useState<Brainrot[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [multiplier, setMultiplier] = useState(1.5);
  const [chance, setChance] = useState(50);
  const [notice, setNotice] = useState("");
  const [nickname, setNickname] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [promoCode, setPromoCode] = useState("");

  const [claimedBonuses, setClaimedBonuses] = useState<string[]>([]);

  const tabs: Tab[] = [
    "Главная", "Кейсы", "Апгрейдер",
    "Инвентарь", "Партнёрка", "Бонусы"
  ];

  const cardStyle = {
    background: "#171125",
    border: "1px solid #35264d",
    borderRadius: "16px",
    padding: "16px",
    marginBottom: "14px"
  };

  const buttonStyle = {
    background: "#873cff",
    color: "white",
    border: "none",
    borderRadius: "10px",
    padding: "12px 15px",
    fontWeight: "bold" as const,
    cursor: "pointer"
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #493568",
    background: "#0d0917",
    color: "white",
    margin: "10px 0",
    boxSizing: "border-box" as const
  };

  const referralLink = promoCode
    ? `https://t.me/brainrothatcherbot?start=ref_${promoCode}`
    : "";

  const createPromo = () => {
    setPromoCode("BH" + Math.random().toString(36).substring(2, 8).toUpperCase());
    setNotice("Промокод создан в демо-режиме!");
  };

  const copyText = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setNotice("Скопировано!");
    } catch {
      setNotice("Не удалось скопировать. Скопируй текст вручную.");
    }
  };

  const getRandomRarity = () => {
    const roll = Math.random() * 100;

    if (roll < 1) return 5;
    if (roll < 4) return 4;
    if (roll < 11) return 3;
    if (roll < 27) return 2;
    if (roll < 55) return 1;
    return 0;
  };

  const openCase = (gameCase: GameCase) => {
    if (coins < gameCase.price) {
      setNotice("Недостаточно монет для открытия кейса!");
      return;
    }

    const name = gameCase.items[
      Math.floor(Math.random() * gameCase.items.length)
    ];

    const rarity = getRandomRarity();

    const brainrot: Brainrot = {
      id: Date.now() + Math.random(),
      name,
      rarity,
      value: rarities[rarity].value,
      caseName: gameCase.name
    };

    setCoins(prev => prev - gameCase.price);
    setInventory(prev => [...prev, brainrot]);
    setNotice(`🎉 Выпал ${name}! Редкость: ${rarities[rarity].name}`);
  };

  const sellBrainrot = (id: number) => {
    const item = inventory.find(x => x.id === id);
    if (!item) return;

    setCoins(prev => prev + item.value);
    setInventory(prev => prev.filter(x => x.id !== id));

    if (selectedId === id) setSelectedId(null);

    setNotice(`Продан ${item.name} за ${item.value} монет.`);
  };

  const upgrade = () => {
    const item = inventory.find(x => x.id === selectedId);

    if (!item) {
      setNotice("Сначала выбери Brainrot из инвентаря!");
      return;
    }

    if (item.rarity >= rarities.length - 1) {
      setNotice("У этого Brainrot уже максимальная редкость!");
      return;
    }

    const success = Math.random() * 100 < chance;

    if (success) {
      const newRarity = item.rarity + 1;

      setInventory(prev => prev.map(x =>
        x.id === item.id
          ? {
              ...x,
              rarity: newRarity,
              value: Math.floor(x.value * multiplier)
            }
          : x
      ));

      setNotice(
        `🎉 УСПЕХ! ${item.name} стал ${rarities[newRarity].name}! Стоимость увеличена в ${multiplier}×.`
      );
    } else {
      setInventory(prev => prev.filter(x => x.id !== item.id));
      setSelectedId(null);
      setNotice("❌ Неудача! Brainrot потерян.");
    }
  };

  const claimBonus = (id: string) => {
    if (claimedBonuses.includes(id)) {
      setNotice("Этот бонус уже получен!");
      return;
    }

    setClaimedBonuses(prev => [...prev, id]);

    const bonusCase = cases[0];
    const rarity = getRandomRarity();
    const name = bonusCase.items[
      Math.floor(Math.random() * bonusCase.items.length)
    ];

    setInventory(prev => [...prev, {
      id: Date.now() + Math.random(),
      name,
      rarity,
      value: rarities[rarity].value,
      caseName: "Бонус"
    }]);

    setNotice(`🎁 Бонус получен! Тебе выпал ${name}.`);
  };

  const caseCard = (gameCase: GameCase) => (
    <div key={gameCase.name} style={{
      ...cardStyle,
      textAlign: "center",
      marginBottom: 0
    }}>
      <div style={{ fontSize: "42px" }}>{gameCase.icon}</div>
      <h3>{gameCase.name} кейс</h3>
      <p style={{ color: "#c49aff" }}>
        🪙 {gameCase.price.toLocaleString("ru-RU")}
      </p>
      <button
        style={{ ...buttonStyle, width: "100%" }}
        onClick={() => openCase(gameCase)}
      >
        Открыть кейс
      </button>
    </div>
  );

  const selectedItem = inventory.find(x => x.id === selectedId);

  return (
    <main style={{
      minHeight: "100vh",
      background: "#0b0712",
      color: "white",
      padding: "16px",
      paddingBottom: "35px",
      fontFamily: "Arial, sans-serif",
      maxWidth: "700px",
      margin: "auto"
    }}>
      <header style={{ textAlign: "center", marginBottom: "20px" }}>
        <h1 style={{ color: "#b47aff" }}>🥚 BRAINROT Hatcher</h1>
        <p style={{ color: "#a99bbd" }}>
          Твоя коллекция Brainrot начинается здесь
        </p>
      </header>

      <section style={{
        ...cardStyle,
        textAlign: "center",
        background: "linear-gradient(135deg,#24143e,#171125)"
      }}>
        <span>🪙 Твой баланс</span>
        <h1 style={{ color: "#c49aff", fontSize: "30px" }}>
          {coins.toLocaleString("ru-RU")}
        </h1>
        <p style={{ color: "#a99bbd", fontSize: "13px" }}>
          🎒 Персонажей: {inventory.length}
        </p>
      </section>

      <nav style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
        gap: "8px",
        marginBottom: "20px"
      }}>
        {tabs.map(item => (
          <button
            key={item}
            onClick={() => {
              setTab(item);
              setNotice("");
            }}
            style={{
              ...buttonStyle,
              background: tab === item ? "#873cff" : "#211831",
              border: tab === item
                ? "1px solid #bd8aff"
                : "1px solid #35264d",
              padding: "12px 5px",
              fontSize: "12px"
            }}
          >
            {item}
          </button>
        ))}
      </nav>

      {notice && (
        <div style={{
          ...cardStyle,
          color: "#d5b5ff",
          textAlign: "center"
        }}>
          {notice}
        </div>
      )}

      {tab === "Главная" && (
        <>
          <section style={{
            ...cardStyle,
            background: "linear-gradient(135deg,#54238c,#21143f)"
          }}>
            <h2>👋 Добро пожаловать!</h2>
            <p>Открывай кейсы, собирай редких Brainrot и улучшай коллекцию!</p>
          </section>

          <section style={cardStyle}>
            <h3>📊 Твоя статистика</h3>
            <p>🪙 Баланс: {coins}</p>
            <p>🎒 Персонажей: {inventory.length}</p>
            <p>🥚 Доступно кейсов: {cases.length}</p>
          </section>

          <h2>🔥 Популярные кейсы</h2>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(2,minmax(0,1fr))",
            gap: "10px"
          }}>
            {[cases[0], cases[6], cases[17], cases[23]].map(caseCard)}
          </div>
        </>
      )}

      {tab === "Кейсы" && (
        <>
          <h2>🥚 Все кейсы</h2>
          <p style={{ color: "#a99bbd" }}>
            Всего 25 уникальных кейсов. Выбирай свой!
          </p>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(2,minmax(0,1fr))",
            gap: "10px"
          }}>
            {cases.map(caseCard)}
          </div>
        </>
      )}

      {tab === "Апгрейдер" && (
        <>
          <h2>⚡ Апгрейдер</h2>
          <section style={cardStyle}>
            <h3>Выбранный Brainrot</h3>

            {selectedItem ? (
              <>
                <h2>{selectedItem.name}</h2>
                <p style={{
                  color: rarities[selectedItem.rarity].color
                }}>
                  {rarities[selectedItem.rarity].name}
                </p>
                <p>Стоимость: {selectedItem.value} монет</p>
              </>
            ) : (
              <p style={{ color: "#a99bbd" }}>
                Выбери персонажа ниже в инвентаре.
              </p>
            )}
          </section>

          <section style={cardStyle}>
            <h3>Множитель</h3>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: "8px"
            }}>
              {[1.5, 2, 3, 5, 10, 30].map(value => (
                <button
                  key={value}
                  onClick={() => setMultiplier(value)}
                  style={{
                    ...buttonStyle,
                    background: multiplier === value ? "#a34de2" : "#302044"
                  }}
                >
                  {value}×
                </button>
              ))}
            </div>

            <h3>Шанс успеха</h3>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: "8px"
            }}>
              {[30, 50, 75].map(value => (
                <button
                  key={value}
                  onClick={() => setChance(value)}
                  style={{
                    ...buttonStyle,
                    background: chance === value ? "#a34de2" : "#302044"
                  }}
                >
                  {value}%
                </button>
              ))}
            </div>

            <p style={{ color: "#c49aff" }}>
              Стоимость попытки: БЕСПЛАТНО
            </p>

            <button
              style={{ ...buttonStyle, width: "100%", marginTop: "10px" }}
              onClick={upgrade}
            >
              ⚡ УЛУЧШИТЬ
            </button>

            <p style={{
              color: "#ff9292",
              fontSize: "12px",
              textAlign: "center"
            }}>
              Внимание! При неудаче персонаж исчезнет.
            </p>
          </section>

          <h3>Выбери персонажа</h3>
          {inventory.map(item => (
            <button
              key={item.id}
              onClick={() => setSelectedId(item.id)}
              style={{
                ...cardStyle,
                width: "100%",
                textAlign: "left",
                color: "white",
                border: selectedId === item.id
                  ? "2px solid #a855f7"
                  : "1px solid #35264d"
              }}
            >
              👾 {item.name} — {rarities[item.rarity].name}
              <br />
              <small>Стоимость: {item.value} монет</small>
            </button>
          ))}
        </>
      )}

      {tab === "Инвентарь" && (
        <>
          <h2>🎒 Инвентарь</h2>
          <p style={{ color: "#a99bbd" }}>
            Всего персонажей: {inventory.length}
          </p>

          {inventory.length === 0 ? (
            <section style={cardStyle}>
              <h3>Инвентарь пуст</h3>
              <p>Открой кейс, чтобы получить первого Brainrot!</p>
            </section>
          ) : (
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(2,minmax(0,1fr))",
              gap: "10px"
            }}>
              {inventory.map(item => (
                <div key={item.id} style={{
                  ...cardStyle,
                  marginBottom: 0,
                  textAlign: "center"
                }}>
                  <div style={{ fontSize: "35px" }}>👾</div>
                  <h3>{item.name}</h3>
                  <p style={{
                    color: rarities[item.rarity].color
                  }}>
                    {rarities[item.rarity].name}
                  </p>
                  <p>🪙 {item.value}</p>

                  <button
                    style={{ ...buttonStyle, width: "100%" }}
                    onClick={() => {
                      setSelectedId(item.id);
                      setTab("Апгрейдер");
                    }}
                  >
                    Апгрейд
                  </button>

                  <button
                    style={{
                      ...buttonStyle,
                      width: "100%",
                      marginTop: "7px",
                      background: "#553047"
                    }}
                    onClick={() => sellBrainrot(item.id)}
                  >
                    Продать
                  </button>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {tab === "Партнёрка" && (
        <section style={cardStyle}>
          <h2>🤝 Партнёрская система</h2>
          <p>Создавай промокоды и приглашай игроков.</p>

          <button style={buttonStyle} onClick={createPromo}>
            Создать промокод
          </button>

          {promoCode && (
            <>
              <h3>Твой промокод</h3>
              <p style={{ color: "#c49aff", fontSize: "22px" }}>
                {promoCode}
              </p>
              <button
                style={buttonStyle}
                onClick={() => copyText(promoCode)}
              >
                Скопировать код
              </button>

              <h3>Реферальная ссылка</h3>
              <p style={{ overflowWrap: "anywhere" }}>
                {referralLink}
              </p>
              <button
                style={buttonStyle}
                onClick={() => copyText(referralLink)}
              >
                Скопировать ссылку
              </button>
            </>
          )}

          <h3>📊 Статистика</h3>
          <p>Приглашено игроков: 0</p>
          <p>Активировано промокодов: 0</p>
        </section>
      )}

      {tab === "Бонусы" && (
        <>
          <section style={cardStyle}>
            <h2>🎁 Бонусы</h2>
            <p>Выполняй задания и получай бесплатные кейсы!</p>
          </section>

          <section style={cardStyle}>
            <h3>💜 Кейс за подписку</h3>
            <p>Подпишись на @brainrothatcher.</p>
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
              style={{ ...buttonStyle, marginLeft: "8px" }}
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
                  set

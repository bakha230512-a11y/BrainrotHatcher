
import { useState } from "react";

type Tab = "Главная" | "Кейсы" | "Апгрейдер" | "Инвентарь" | "Партнёрка" | "Бонусы";

export default function App() {
  const [coins, setCoins] = useState(1000);
  const [tab, setTab] = useState<Tab>("Главная");
  const [nickname, setNickname] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [notice, setNotice] = useState("");

  const tabs: Tab[] = [
    "Главная",
    "Кейсы",
    "Апгрейдер",
    "Инвентарь",
    "Партнёрка",
    "Бонусы"
  ];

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
      setNotice("Не удалось скопировать. Выдели текст вручную.");
    }
  };

  const cardStyle = {
    background: "#171125",
    border: "1px solid #35264d",
    borderRadius: "16px",
    padding: "18px",
    marginBottom: "14px"
  };

  const buttonStyle = {
    background: "#873cff",
    color: "white",
    border: "none",
    borderRadius: "10px",
    padding: "12px 16px",
    fontWeight: "bold" as const,
    cursor: "pointer"
  };

  const inputStyle = {
    width: "100%",
    padding: "13px",
    borderRadius: "10px",
    border: "1px solid #493568",
    background: "#0d0917",
    color: "white",
    margin: "10px 0",
    boxSizing: "border-box" as const
  };

  return (
    <main style={{
      minHeight: "100vh",
      background: "#0b0712",
      color: "white",
      padding: "18px",
      fontFamily: "Arial, sans-serif"
    }}>
      <header style={{ textAlign: "center", marginBottom: "22px" }}>
        <h1 style={{ color: "#b47aff" }}>BRAINROT Hatcher</h1>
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
        <h1 style={{ color: "#c49aff" }}>
          {coins.toLocaleString("ru-RU")}
        </h1>
      </section>

      <nav style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "8px",
        marginBottom: "20px"
      }}>
        {tabs.map((item) => (
          <button
            key={item}
            onClick={() => {
              setTab(item);
              setNotice("");
            }}
            style={{
              ...buttonStyle,
              background: tab === item ? "#873cff" : "#211831",
              border: tab === item ? "1px solid #bd8aff" : "1px solid #35264d",
              flex: "1 1 28%"
            }}
          >
            {item}
          </button>
        ))}
      </nav>

      {notice && (
        <p style={{
          ...cardStyle,
          color: "#c49aff",
          textAlign: "center"
        }}>
          {notice}
        </p>
      )}

      {tab === "Главная" && (
        <>
          <section style={cardStyle}>
            <h2>👋 Добро пожаловать!</h2>
            <p>Добро пожаловать в BRAINROT Hatcher.</p>
            <p>Открывай кейсы, собирай Brainrot и улучшай их редкость.</p>
          </section>

          <section style={cardStyle}>
            <h3>🎮 Игровые разделы</h3>
            <p>🥚 Кейсы — открывай новые награды.</p>
            <p>⭐ Апгрейдер — улучшай редкость.</p>
            <p>🎁 Бонусы — получай бесплатные кейсы.</p>
          </section>
        </>
      )}

      {tab === "Кейсы" && (
        <section style={cardStyle}>
          <h2>🥚 Кейсы</h2>
          <p>Здесь будут все игровые кейсы BRAINROT Hatcher.</p>
          <p>Скоро добавим цены, шансы выпадения и анимацию открытия.</p>
        </section>
      )}

      {tab === "Апгрейдер" && (
        <section style={cardStyle}>
          <h2>⭐ Апгрейдер</h2>
          <p>Улучшай редкость одного выбранного Brainrot.</p>
          <p>При неудаче Brainrot исчезает из инвентаря.</p>
          <p style={{ color: "#bda9d7" }}>
            Система улучшения будет подключена к игровой базе данных.
          </p>
        </section>
      )}

      {tab === "Инвентарь" && (
        <section style={cardStyle}>
          <h2>🎒 Инвентарь</h2>
          <p>Твой инвентарь пока пуст.</p>
        </section>
      )}

      {tab === "Партнёрка" && (
        <section style={cardStyle}>
          <h2>🤝 Партнёрская система</h2>
          <p>Создавай собственные промокоды и приглашай игроков.</p>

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
                Скопировать промокод
              </button>

              <h3>Твоя реферальная ссылка</h3>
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
            <p>Подпишись на наш Telegram-канал:</p>
            <p style={{ color: "#bd91ff" }}>@brainrothatcher</p>
            <button
              style={buttonStyle}
              onClick={() => setNotice(
                "Автоматическая проверка подписки появится после подключения бота."
              )}
            >
              Проверить подписку
            </button>
          </section>

          <section style={cardStyle}>
            <h3>🎟️ Кейс за реферальный код</h3>
            <p>Введи реферальный код:</p>
            <input
              style={inputStyle}
              placeholder="Введи код"
              value={referralCode}
              onChange={(e) => setReferralCode(e.target.value)}
            />
            <button
              style={buttonStyle}
              onClick={() => setNotice(
                referralCode.trim()
                  ? "Проверка кода будет подключена к базе данных."
                  : "Сначала введи реферальный код."
              )}
            >
              Проверить код
            </button>
          </section>

          <section style={cardStyle}>
            <h3>👤 Кейс за Telegram-ник</h3>
            <p>
              Добавь @brainrothatcherbot в свой Telegram-ник.
            </p>
            <input
              style={inputStyle}
              placeholder="Введи свой Telegram-ник"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
            />
            <p style={{
              color: nickname.toLowerCase().includes("@brainrothatcherbot")
                ? "#8dffad"
                : "#bda9d7"
            }}>
              {nickname.toLowerCase().includes("@brainrothatcherbot")
                ? "Условие выполнено (пока только локальная проверка)"
                : "Условие пока не выполнено"}
            </p>
            <button
              style={buttonStyle}
              onClick={() => setNotice(
                "Настоящая проверка Telegram-профиля будет подключена отдельно."
              )}
            >
              Проверить ник
            </button>
          </section>
        </>
      )}

      <footer style={{
        textAlign: "center",
        color: "#766887",
        padding: "20px"
      }}>
        BRAINROT Hatcher © 2026
      </footer>
    </main>
  );
}

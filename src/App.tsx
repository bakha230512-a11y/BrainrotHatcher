
import { useState } from "react";

export default function App() {
  const [coins, setCoins] = useState(1000);

  return (
    <main className="app">
      <h1>BRAINROT Hatcher</h1>
      <p className="subtitle">Твоя коллекция Brainrot начинается здесь</p>

      <section className="balance">
        <span>🪙 Твой баланс</span>
        <h2>{coins.toLocaleString("ru-RU")}</h2>
      </section>

      <section className="panel">
        <h2>🥚 Яйца</h2>
        <p>Скоро здесь появятся яйца с разными Brainrot!</p>
        <button onClick={() => setCoins(coins + 100)}>
          Получить 100 монет (демо)
        </button>
      </section>

      <section className="panel">
        <h2>🎒 Инвентарь</h2>
        <p>Твой инвентарь пока пуст.</p>
      </section>

      <section className="panel">
        <h2>⭐ Апгрейдер</h2>
        <p>Улучшение редкости Brainrot.</p>
      </section>
    </main>
  );
}

import React, { useState } from "react";

export default function Home(): JSX.Element {
  const [activeTab, setActiveTab] = useState<string>("search");
  const [view, setView] = useState<string>("list");

  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [tempTypes, setTempTypes] = useState<string[]>([]);
  const [showTypeModal, setShowTypeModal] = useState<boolean>(false);

  const [players, setPlayers] = useState<number>(1);
  const [tempPlayers, setTempPlayers] = useState<number>(1);
  const [showPlayersModal, setShowPlayersModal] = useState<boolean>(false);

  const [difficulty, setDifficulty] = useState<string[]>([]);

  const [showCalendar, setShowCalendar] = useState<boolean>(false);
  const [selectedDate, setSelectedDate] = useState<number | null>(null);

  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  const toggleTempType = (type: string): void => {
    setTempTypes(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const applyTypes = (): void => {
    setSelectedTypes(tempTypes);
    setShowTypeModal(false);
  };

  const applyPlayers = (): void => {
    setPlayers(tempPlayers);
    setShowPlayersModal(false);
  };

  const games = [
    {
      id: 1,
      date: "12 мая",
      time: "18:00 - 20:00",
      address: "ул. Ленина 10",
      type: "Футбол",
      players: 8,
      max: 10,
      rating: 4.5,
      level: "Любители",
    },
    {
      id: 2,
      date: "13 мая",
      time: "19:00 - 21:00",
      address: "пр. Мира 5",
      type: "Баскетбол",
      players: 10,
      max: 10,
      rating: 4.2,
      level: "Опытные",
    },
    {
      id: 3,
      date: "14 мая",
      time: "17:00 - 19:00",
      address: "Спортзал №3",
      type: "Волейбол",
      players: 4,
      max: 12,
      rating: 4.8,
      level: "Начинающие",
    },
  ];

  const filteredGames = games.filter(g => {
    const typeOk = selectedTypes.length === 0 || selectedTypes.includes(g.type);
    const difficultyOk = difficulty.length === 0 || difficulty.includes(g.level);
    return typeOk && difficultyOk;
  });

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-[375px] h-[812px] bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col relative">

        <div className="flex-1 overflow-y-auto p-4 space-y-4">

          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setShowCalendar(true)}
              className="px-3 py-2 bg-gray-100 rounded-xl"
            >
              {selectedDate ? `Дата: ${selectedDate}` : "Дата"}
            </button>

            <button
              onClick={() => {
                setTempTypes(selectedTypes);
                setShowTypeModal(true);
              }}
              className="px-3 py-2 bg-gray-100 rounded-xl"
            >
              Тип игры
            </button>

            <button
              onClick={() => {
                setTempPlayers(players);
                setShowPlayersModal(true);
              }}
              className="px-3 py-2 bg-gray-100 rounded-xl"
            >
              Игроки: {players}
            </button>
          </div>

          <div className="flex gap-2 flex-wrap">
            {["Начинающие","Любители","Опытные","Профи"].map(l => (
              <button
                key={l}
                onClick={() =>
                  setDifficulty(prev =>
                    prev.includes(l) ? prev.filter(x => x !== l) : [...prev, l]
                  )
                }
                className={`px-3 py-1 rounded-full text-sm ${
                  difficulty.includes(l) ? "bg-black text-white" : "bg-gray-200"
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          <button className="w-full bg-black text-white py-3 rounded-xl">
            Найти игры
          </button>

          <div className="flex gap-2">
            <button
              onClick={() => setView("list")}
              className={`px-3 py-1 rounded-full ${view === "list" ? "bg-black text-white" : "bg-gray-200"}`}
            >
              Список
            </button>
            <button
              onClick={() => setView("map")}
              className={`px-3 py-1 rounded-full ${view === "map" ? "bg-black text-white" : "bg-gray-200"}`}
            >
              Карта
            </button>
          </div>

          {view === "list" && (
            <div className="space-y-3">
              {filteredGames.map(game => {
                const isFull = game.players + players > game.max;

                return (
                  <div
                    key={game.id}
                    className={`p-3 rounded-2xl border flex justify-between ${
                      isFull ? "opacity-40" : ""
                    }`}
                  >
                    <div className="text-sm space-y-1">
                      <div>{game.date}</div>
                      <div>{game.time}</div>
                      <div className="text-gray-500">{game.address}</div>
                    </div>

                    <div className="text-sm text-right space-y-1">
                      <div>{game.type}</div>
                      <div>
                        {game.players} из {game.max}
                      </div>
                      <div>⭐ {game.rating}</div>
                      <div>{game.level}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </div>

        {/* CALENDAR */}
        {showCalendar && (
          <div className="absolute inset-0 bg-black/40 flex items-end">
            <div className="bg-white w-full p-4 rounded-t-2xl">
              <div className="grid grid-cols-7 gap-2 text-center">
                {days.map(d => (
                  <button
                    key={d}
                    onClick={() => setSelectedDate(d)}
                    className={`p-2 rounded-lg ${
                      selectedDate === d ? "bg-black text-white" : "bg-gray-100"
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setShowCalendar(false)}
                className="w-full mt-4 bg-black text-white py-2 rounded-xl"
              >
                Выбрать
              </button>
            </div>
          </div>
        )}

        {showTypeModal && (
          <div className="absolute inset-0 bg-black/40 flex items-end">
            <div className="bg-white w-full p-4 rounded-t-2xl space-y-3">
              {["Футбол","Баскетбол","Волейбол"].map(type => (
                <label key={type} className="flex gap-2">
                  <input
                    type="checkbox"
                    checked={tempTypes.includes(type)}
                    onChange={() => toggleTempType(type)}
                  />
                  {type}
                </label>
              ))}
              <button
                onClick={applyTypes}
                className="w-full bg-black text-white py-2 rounded-xl"
              >
                Выбрать
              </button>
            </div>
          </div>
        )}

        {showPlayersModal && (
          <div className="absolute inset-0 bg-black/40 flex items-end">
            <div className="bg-white w-full p-4 rounded-t-2xl space-y-4 text-center">
              <div className="flex justify-center gap-4 items-center">
                <button onClick={() => setTempPlayers(p => Math.max(1, p - 1))}>-</button>
                <div>{tempPlayers}</div>
                <button onClick={() => setTempPlayers(p => p + 1)}>+</button>
              </div>
              <button
                onClick={applyPlayers}
                className="w-full bg-black text-white py-2 rounded-xl"
              >
                Выбрать
              </button>
            </div>
          </div>
        )}

        <div className="border-t p-3 flex justify-around">
          <button onClick={() => setActiveTab("search")}>Поиск</button>
          <button onClick={() => setActiveTab("create")}>Создать</button>
          <button onClick={() => setActiveTab("profile")}>Профиль</button>
        </div>

      </div>
    </div>
  );
}

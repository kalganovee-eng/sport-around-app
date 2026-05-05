import React, { useState } from "react";

export default function Home(): JSX.Element {
  const [view, setView] = useState<string>("list");

  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [tempTypes, setTempTypes] = useState<string[]>([]);
  const [showTypeModal, setShowTypeModal] = useState<boolean>(false);

  const [players, setPlayers] = useState<number>(1);
  const [tempPlayers, setTempPlayers] = useState<number>(1);
  const [showPlayersModal, setShowPlayersModal] = useState<boolean>(false);

  const [difficulty, setDifficulty] = useState<string[]>([]);
  const [tempDifficulty, setTempDifficulty] = useState<string[]>([]);
  const [showDifficultyModal, setShowDifficultyModal] = useState<boolean>(false);

  const [showCalendar, setShowCalendar] = useState<boolean>(false);
  const [dateRange, setDateRange] = useState<number[]>([]);

  const [timeFrom, setTimeFrom] = useState<number>(8);
  const [timeTo, setTimeTo] = useState<number>(22);

  const [gameFormat, setGameFormat] = useState<string[]>([]);
  const [tempGameFormat, setTempGameFormat] = useState<string[]>([]);
  const [showFormatModal, setShowFormatModal] = useState<boolean>(false);

  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  const handleDateClick = (day: number) => {
    if (dateRange.length === 0) setDateRange([day]);
    else if (dateRange.length === 1) {
      const start = dateRange[0];
      setDateRange([Math.min(start, day), Math.max(start, day)]);
    } else setDateRange([day]);
  };

  const games = Array.from({ length: 13 }, (_, i) => ({
    id: i + 1,
    date: 10 + i,
    timeStart: 16 + (i % 5),
    timeEnd: 18 + (i % 5),
    address: `Локация ${i + 1}`,
    type: ["Футбол", "Баскетбол", "Волейбол"][i % 3],
    players: 4 + (i % 6),
    max: 10,
    rating: 4 + (i % 2),
    level: ["Начинающие", "Любители", "Опытные"][i % 3],
    format: i % 2 === 0 ? "Командная" : "Индивидуальная",
  }));

  const filteredGames = games.filter(g => {
    const typeOk = selectedTypes.length === 0 || selectedTypes.includes(g.type);
    const difficultyOk = difficulty.length === 0 || difficulty.includes(g.level);
    const formatOk = gameFormat.length === 0 || gameFormat.includes(g.format);
    const dateOk =
      dateRange.length === 0 ||
      (dateRange.length === 2 && g.date >= dateRange[0] && g.date <= dateRange[1]) ||
      (dateRange.length === 1 && g.date === dateRange[0]);
    const timeOk = g.timeStart >= timeFrom && g.timeEnd <= timeTo;

    return typeOk && difficultyOk && formatOk && dateOk && timeOk;
  });

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-[375px] h-[812px] bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col relative">

        {/* TOP */}
        <div className="p-4 space-y-3 border-b">

          <div className="flex gap-2">
            <button onClick={() => setShowCalendar(true)} className="flex-1 bg-gray-100 rounded-xl p-2 text-sm">📅</button>

            <div className="flex items-center gap-1 bg-gray-100 rounded-xl px-2 text-sm">
              ⏰
              <input type="number" value={timeFrom} onChange={e => setTimeFrom(Number(e.target.value))} className="w-10 bg-transparent" />
              -
              <input type="number" value={timeTo} onChange={e => setTimeTo(Number(e.target.value))} className="w-10 bg-transparent" />
            </div>
          </div>

          <div className="flex gap-2">
            <button onClick={() => { setTempTypes(selectedTypes); setShowTypeModal(true); }} className="bg-gray-100 rounded-xl p-2">⚽</button>
            <button onClick={() => { setTempDifficulty(difficulty); setShowDifficultyModal(true); }} className="bg-gray-100 rounded-xl p-2">🎯</button>
            <button onClick={() => { setTempPlayers(players); setShowPlayersModal(true); }} className="bg-gray-100 rounded-xl p-2">👥</button>
            <button onClick={() => { setTempGameFormat(gameFormat); setShowFormatModal(true); }} className="bg-gray-100 rounded-xl p-2">🧩</button>
            <button className="bg-gray-200 rounded-xl p-2">⚙️</button>
          </div>

          <div className="flex gap-2">
            <button onClick={() => setView("list")} className={`px-3 py-1 rounded-full ${view === "list" ? "bg-black text-white" : "bg-gray-200"}`}>Список</button>
            <button onClick={() => setView("map")} className={`px-3 py-1 rounded-full ${view === "map" ? "bg-black text-white" : "bg-gray-200"}`}>Карта</button>
          </div>
        </div>

        {/* LIST */}
        <div className="flex-1 overflow-y-auto p-4">
          {view === "list" && (
            <div className="space-y-3">
              {filteredGames.map(game => {
                const isFull = game.players + players > game.max;
                return (
                  <div key={game.id} className={`p-3 rounded-2xl border flex justify-between ${isFull ? "opacity-40" : ""}`}>
                    <div className="text-sm space-y-1">
                      <div>{game.date} мая</div>
                      <div>{game.timeStart}:00 - {game.timeEnd}:00</div>
                      <div className="text-xs text-gray-600">{game.format}</div>
                      <div className="text-gray-500">{game.address}</div>
                    </div>
                    <div className="text-sm text-right space-y-1">
                      <div>{game.type}</div>
                      <div>{game.players} из {game.max}</div>
                      <div>⭐ {game.rating}</div>
                      <div>{game.level}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* MODALS */}
        {showTypeModal && (
          <Modal>
            {['Футбол','Баскетбол','Волейбол'].map(t => (
              <Checkbox key={t} label={t} checked={tempTypes.includes(t)} onChange={() => setTempTypes(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t])} />
            ))}
            <Apply onClick={() => { setSelectedTypes(tempTypes); setShowTypeModal(false); }} />
          </Modal>
        )}

        {showDifficultyModal && (
          <Modal>
            {['Начинающие','Любители','Опытные','Профи'].map(l => (
              <Checkbox key={l} label={l} checked={tempDifficulty.includes(l)} onChange={() => setTempDifficulty(prev => prev.includes(l) ? prev.filter(x => x !== l) : [...prev, l])} />
            ))}
            <Apply onClick={() => { setDifficulty(tempDifficulty); setShowDifficultyModal(false); }} />
          </Modal>
        )}

        {showPlayersModal && (
          <Modal>
            <div className="flex justify-center gap-4 items-center">
              <button onClick={() => setTempPlayers(p => Math.max(1, p - 1))}>-</button>
              <div className="text-xl">{tempPlayers}</div>
              <button onClick={() => setTempPlayers(p => p + 1)}>+</button>
            </div>
            <Apply onClick={() => { setPlayers(tempPlayers); setShowPlayersModal(false); }} />
          </Modal>
        )}

        {showFormatModal && (
          <Modal>
            {['Индивидуальная','Командная'].map(f => (
              <Checkbox key={f} label={f} checked={tempGameFormat.includes(f)} onChange={() => setTempGameFormat(prev => prev.includes(f) ? prev.filter(x => x !== f) : [...prev, f])} />
            ))}
            <Apply onClick={() => { setGameFormat(tempGameFormat); setShowFormatModal(false); }} />
          </Modal>
        )}

        {showCalendar && (
          <div className="absolute inset-0 bg-black/40 flex items-end">
            <div className="bg-white w-full p-4 rounded-t-2xl">
              <div className="grid grid-cols-7 gap-2">
                {days.map(d => (
                  <button
                    key={d}
                    onClick={() => handleDateClick(d)}
                    className={`p-2 rounded ${dateRange.includes(d) ? "bg-black text-white" : "bg-gray-100"}`}
                  >
                    {d}
                  </button>
                ))}
              </div>
              <button onClick={() => setShowCalendar(false)} className="w-full mt-3 bg-black text-white py-2 rounded-xl">Готово</button>
            </div>
          </div>
        )}

        {/* BOTTOM NAV */}
        <div className="border-t p-3 flex justify-around">
          <button className="flex flex-col items-center text-xs"><div>🔍</div>Поиск</button>
          <button className="flex flex-col items-center text-xs"><div>🏆</div>Мои игры</button>
          <button className="flex flex-col items-center text-xs"><div>➕</div>Создать</button>
          <button className="flex flex-col items-center text-xs"><div>🤝</div>Соц</button>
          <button className="flex flex-col items-center text-xs"><div>👤</div>Профиль</button>
        </div>

      </div>
    </div>
  );
}

function Modal({ children }: { children: React.ReactNode }) {
  return (
    <div className="absolute inset-0 bg-black/40 flex items-end">
      <div className="bg-white w-full p-4 rounded-t-2xl space-y-2">
        {children}
      </div>
    </div>
  );
}

function Checkbox({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex gap-2">
      <input type="checkbox" checked={checked} onChange={onChange} />
      {label}
    </label>
  );
}

function Apply({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="w-full bg-black text-white py-2 rounded-xl">Выбрать</button>
  );
}

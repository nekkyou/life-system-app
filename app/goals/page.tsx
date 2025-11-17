"use client";

import { useState, useEffect } from "react";

export default function GoalsPage() {
  const [goals, setGoals] = useState<string[]>([]);
  const [newGoal, setNewGoal] = useState("");

  // 初回読み込みでlocalStorageから目標を復元
  useEffect(() => {
    const savedGoals = localStorage.getItem("goals");
    if (savedGoals) {
      setGoals(JSON.parse(savedGoals));
    }
  }, []);

  // 保存
  const saveGoals = () => {
    localStorage.setItem("goals", JSON.stringify(goals));
    alert("目標を保存しました！");
  };

  // 目標を追加
  const addGoal = () => {
    if (!newGoal.trim()) return;
    setGoals([...goals, newGoal]);
    setNewGoal("");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-xl mx-auto bg-white shadow-lg rounded-xl p-6 space-y-6">

        <h1 className="text-2xl font-bold text-gray-800">🎯 目標（Goals）</h1>

        {/* 目標追加 */}
        <div>
          <label className="font-semibold text-gray-700">新しい目標を入力</label>
          <div className="flex gap-2 mt-2">
            <input
              type="text"
              value={newGoal}
              onChange={(e) => setNewGoal(e.target.value)}
              className="flex-1 border rounded-md px-3 py-2"
              placeholder="例：年収1000万円 / 体脂肪15% / 書籍出版"
            />
            <button
              onClick={addGoal}
              className="px-4 py-2 bg-blue-500 text-white rounded-md"
            >
              追加
            </button>
          </div>
        </div>

        {/* 目標一覧 */}
        <div>
          <h2 className="font-semibold text-gray-700 mb-2">登録した目標</h2>
          <ul className="space-y-2">
            {goals.map((g, i) => (
              <li key={i} className="bg-gray-100 px-3 py-2 rounded-md">
                {g}
              </li>
            ))}
          </ul>
        </div>

        {/* 保存ボタン */}
        <button
          onClick={saveGoals}
          className="w-full bg-green-500 text-white py-3 rounded-md font-bold text-lg"
        >
          保存
        </button>

      </div>
    </div>
  );
}


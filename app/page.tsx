"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [focus, setFocus] = useState("");
  const [tasks, setTasks] = useState<string[]>([]);
  const [newTask, setNewTask] = useState("");
  const [mood, setMood] = useState("");

  // ▶ 初回読み込みでlocalStorageから復元
  useEffect(() => {
    const savedFocus = localStorage.getItem("focus");
    const savedTasks = localStorage.getItem("tasks");
    const savedMood = localStorage.getItem("mood");

    if (savedFocus) setFocus(savedFocus);
    if (savedTasks) setTasks(JSON.parse(savedTasks));
    if (savedMood) setMood(savedMood);
  }, []);

  // ▶ 保存処理
  const saveToday = () => {
    localStorage.setItem("focus", focus);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    localStorage.setItem("mood", mood);
    alert("保存しました！");
  };

  // ▶ タスク追加
  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks([...tasks, newTask]);
    setNewTask("");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-xl mx-auto bg-white shadow-lg rounded-xl p-6 space-y-6">

        <h1 className="text-2xl font-bold text-gray-800">今日の人生システム</h1>

        {/* 今日のフォーカス */}
        <div>
          <label className="font-semibold text-gray-700">🎯 今日のフォーカス</label>
          <input
            type="text"
            value={focus}
            onChange={(e) => setFocus(e.target.value)}
            className="w-full mt-2 border rounded-md px-3 py-2"
            placeholder="例：重要な案件の準備に集中する"
          />
        </div>

        {/* タスク */}
        <div>
          <label className="font-semibold text-gray-700">📝 タスク</label>

          <div className="flex gap-2 mt-2">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              className="flex-1 border rounded-md px-3 py-2"
              placeholder="タスク入力"
            />
            <button
              onClick={addTask}
              className="px-4 py-2 bg-blue-500 text-white rounded-md"
            >
              追加
            </button>
          </div>

          <ul className="mt-3 space-y-2">
            {tasks.map((t, i) => (
              <li key={i} className="bg-gray-100 px-3 py-2 rounded-md">
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* 気分 */}
        <div>
          <label className="font-semibold text-gray-700">🌤 今日の気分</label>
          <select
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            className="w-full mt-2 border rounded-md px-3 py-2"
          >
            <option value="">選択してください</option>
            <option value="最高">最高</option>
            <option value="良い">良い</option>
            <option value="普通">普通</option>
            <option value="疲れ気味">疲れ気味</option>
            <option value="しんどい">しんどい</option>
          </select>
        </div>

        {/* 保存ボタン */}
        <button
          onClick={saveToday}
          className="w-full bg-green-500 text-white py-3 rounded-md font-bold text-lg"
        >
          保存
        </button>

      </div>
    </div>
  );
}

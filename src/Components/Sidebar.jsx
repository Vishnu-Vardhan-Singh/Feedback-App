import React from "react";

const Sidebar = () => {
  return (
    <div className="lg:col-span-1 space-y-6">
      <div className="bg-gray-800 rounded-xl p-6 text-white">
        <h1 className="text-xl font-bold mb-1">Frontend Mentor</h1>
        <p className="text-sm opacity-50">Feedback Board</p>
      </div>
      <div className="bg-white rounded-xl p-8 shadow-md">
        <div className="flex felx-wrap gap-2">
          <button className="p-4 py-2 rounded-lg text-sm font-semibold transition-all hover:cursor-pointer">
            Categories
          </button>
        </div>
      </div>
      <div className="bg-white rounded-xl p-8 shadow-md">
        <div className="flex justify-between mb-4 items-center">
          <h2 className="font-bold text-gray-800">Roadmap</h2>
          <button className="text-blue-600 text-sm font-semibold hover:underline hover:cursor-pointer">
            View
          </button>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-orange-400"></div>
              <span className="className">Planned</span>
            </div>
            <span className="font-bold text-gray-600">Planned</span>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-purple-400"></div>
              <span className="className">In-Progress</span>
            </div>
            <span className="font-bold text-gray-600">in progress</span>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
              <span className="className">Live</span>
            </div>
            <span className="font-bold text-gray-600">live</span>
          </div>
        </div>
        <div className="mt-4">
          <button className="w-full bg-purple-600 text-white hover:bg-purple-700 px-4 py-2 rounded-lg font-semibold text-sm transition-all hover:cursor-pointer"> + Add Feedback</button>
        </div>
      </div>
    </div>
  );
};
export default Sidebar;

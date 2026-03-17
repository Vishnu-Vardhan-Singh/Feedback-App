import React from "react";
import { BiX } from "react-icons/bi";

export default function FeedbackModel() {
  return (
    <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-lg w-full p-6 max-h-[900vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800 ">
            Create New feedback
          </h2>
          <button className="text-gray-400 hover:text-gray-600 ">
            <BiX size={24} />
          </button>
        </div>
        <form action="">
          <div>
            <label
              htmlFor=""
              className="block text-sm font-bold text-gray-700 mb-2"
            >
              Feedback Title
            </label>
            <input
              type="text"
              placeholder="Add a short, descriptive headline"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="mt-2">
            <label
              htmlFor=""
              className="block text-sm font-bold text-gray-700 mb-2"
            >
              Category {""}
            </label>
            <select
              name=""
              id=""
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Feature">Feature</option>
              <option value="Ui">UI</option>
              <option value="UX">UX</option>
              <option value="Enhancement">Enhancement</option>
              <option value="Bug">Bug</option>
            </select>
          </div>
          <div className="mt-2">
            <label
              htmlFor=""
              className="block text-sm font-bold text-gray-700 mb-2"
            >
              Status {""}
            </label>
            <select
              name=""
              id=""
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Planned">Planned</option>
              <option value="In Progress">In Progress</option>
              <option value="Live">Live</option>
            </select>
          </div>
          <div className="mt-2">
            <label
              htmlFor=""
              className="block text-sm font-bold text-gray-700 mb-2"
            >
              Feedback Details
            </label>
            <textarea
              rows="4"
              className="w-full border-2 border-gray-700 focus:border-blue-500 focus:border-2 focus:outline-0 rounded-sm"
            />
          </div>
          <div className="flex gap-4">
            <button className="flex-1 bg-red-600 text-white py-3 rounded-lg font-semibold transition-all hover:bg-red-700">
              Delete
            </button>
            <button className="flex-1 bg-gray-600 text-white py-3 rounded-lg font-semibold transition-all hover:bg-gray-700">
              Cancel
            </button>
            <button className="flex-1 bg-purple-600 text-white py-3 rounded-lg font-semibold transition-all hover:bg-purple-700">
              Add Feedback
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

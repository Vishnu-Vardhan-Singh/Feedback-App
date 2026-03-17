import React from "react";
import { BiChevronUp, BiMessageSquare } from "react-icons/bi";

export default function FeedbackItems() {
  return (
    <div className="bg-white rounded-xl p-6 hover:shadow-lg transition-shadow cursor-pointer shadow-md">
      <div className="flex items-start gap-6">
        <button
          className={`flex flex-col items-center gap-1 rounded-lg px-3 py-2 transition-all`}
        >
          <BiChevronUp size={16} />
          <span className="font-bold text-sm">Suggestion Upvotes</span>
        </button>
        <div className="flex-1">
          <h3 className="font-bold text-gray-800 text-lg mb-1 hover:text-blue-600 transition-all ">
            Suggestion Title
          </h3>
          <p className="text-gray-300 mb-3">Suggestion Description</p>
          <span className="inline-block bg-blue-50 text-blue-600 px-4 py-1 rounded-lg text-sm font-semibold">
            Suggestion Category
          </span>
        </div>
        <div className="flex items-center gap-2">
            <BiMessageSquare className='text-green-400' size={18}/>
            <span className="font-bold text-gray-800">Suggestion Comments</span>
        </div>
      </div>
    </div>
  );
}

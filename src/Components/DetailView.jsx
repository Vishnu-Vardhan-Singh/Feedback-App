import React from "react";
import { BiChevronUp, BiMessageSquare } from "react-icons/bi";
import { BsArrowLeft } from "react-icons/bs";

export default function DetailView() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div
        className="flex justify-between
     items-center "
      >
        <button className="flex items-center fill-taupe-200 text-gray-600 hover:text-gray-800 font-semibold">
          <BsArrowLeft size={20} className="mr-2" />
          Go Back
        </button>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-all">
          Edit feedback
        </button>
      </div>
      <div className="bg-white rounded-xl p-6 shadow-[1px_1px_7px_3px_rgba(0,0,0,0.1)]">
        <div className="flex items-start gap-6">
          <button
            className={`flex flex-col items-center gap-1 rounded-lg px-3 py-2 transition-all `}
          >
            <BiChevronUp size={16} />
            <span className="font-bold text-sm ">Feedback Votes</span>
          </button>
          <div className="flex-1">
            <h2 className="font-bold text-gray-800 text-xl mb-2 ">
              Feedback Title
            </h2>
            <p className="text-gray-600 mb-3 ">Feedback Description</p>
            <span className="inline-block bg-blue-50 text-blue-600 px-4 py-2 rounded-lg text-sm font-semibold ">
              Feedback Category
            </span>
          </div>
          <div className="flex items-center gap-2">
            <BiMessageSquare className="text-gray-400" size={18} />
            <span className="font-bold text-gray-800">Feedback Comments</span>
          </div>
        </div>
      </div>
      {/* Conditional Rendering */}
      <div className="bg-white rounded-xl p-6 shadow-[1px_1px_7px_3px_rgba(0,0,0,0.1)]">
        <h3 className="font-bold text-gray-800 text-lg mb-6">Comment Length</h3>
        <div className="space-y-6">
          <div className="flex gap-4">
            <img src="" alt="" className="w-10 h-10 rounded-full" />
            <div className="flex-1">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">
                    Comment Name
                  </h4>
                  <p className="text-gray-500 text-sm">Comment user name</p>
                </div>
                <button className="text-blue-600 font-semibold text-sm hover:underline">
                  Reply
                </button>
              </div>
              <p className="text-gray-600 text-sm leading leading-relaxed">
                Comment Text
              </p>
            </div>
          </div>
          {/* Conditional Rendering */}
          <div className="border-b border-gray-300 mt-6"></div>
        </div>
      </div>
      <div className="bg-white rounded-xl p-6 shadow-[1px_1px_7px_3px_rgba(0,0,0,0.1)]">
        <h3 className="font-bold text-gray-500 text-lg mb-4 ">Add Comment</h3>
        <textarea
          rows="4"
          maxLength={250}
          name=""
          id=""
          className="w-full border border-gray-200 rounded-lg p-4 text-gray-700 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
        ></textarea>
        <div className="flex justify-between items-center mt-4">
          <span className="text-gray-500 text-sm">Character Left</span>
          <button className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-2 rounded-lg font-semibold transition-all">Post Comment</button>
        </div>
      </div>
    </div>
  );
}

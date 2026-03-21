import FeedbackList from "../Components/FeedbackList";
import FeedbackModel from "../Components/FeedbackModel";
import Sidebar from "../Components/Sidebar";

export default function HomePage() {
  return (
    <div className="max-w-6xl mx-auto ">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Sidebar />
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-gray-800 rounded-xl p-4 flex justify-between gap-4 flex-col sm:flex-row items-start sm:items-center">
            <div className="flex items-center flex-wrap gap-4">
              <span className="text-white font-bold">Suggestion Length</span>
              <div className="items-center gap-2">
                <span className="text-gray-300 text-sm">Sort By :</span>
                <select name="" id="" className='bg-transparent text-gray-400 font-semibold text-sm border-none outline-none cursor-pointer'>
                    <option value="Most-Upvotes">Most-Upvotes</option>
                    <option value="Least-Upvotes">Least-Upvotes</option>
                    <option value="Most-Comments">Most-Comments</option>
                    <option value="Least-Comments">Least-Comments</option>
                </select>
              </div>
            </div>
            <button className="bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg font-semibold text-sm transition-all whitespace-normal">+ Add Feeedback</button>
          </div>
          <FeedbackList/>
          
        </div>
      </div>
      {/* <FeedbackModel/> */}
    </div>
  );
}

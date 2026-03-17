import React from "react";
import FeedbackItems from "./FeedbackItems";

export default function FeedbackList() {
  //Conditional Rendering
  //   return (
  //     <div className="bg-white rounded-xl p-12 text-center">
  //       <p className="text-gray-500 text-lg">No Suggestions found. Add One!</p>
  //     </div>
  //   );

  return (
    <div className="space-y-4">
        {/* I will use map() method */}
      <FeedbackItems />
    </div>
  );
}

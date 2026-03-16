import Sidebar from "../Components/Sidebar";

export default function HomePage(){
    return <div className='max-w-6xl mx-auto '>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <Sidebar/>
            </div> 
    </div>
}
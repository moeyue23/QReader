import { Link } from 'react-router-dom';

export default function NavBar(){
    return (
        <nav className="flex w-full h-16 items-center bg-white shadow-md px-2 md:pl-[30%] z-10">
            <h1 className="text-black text-2xl italic mr-4">QReader</h1>
            <div className="flex gap-4">
                <Link to="/" className="hover:text-purple-500">首页</Link>
                <Link to="/about" className="hover:text-purple-500">关于</Link>
            </div>
        </nav>
    );
}
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './index.css';
import { ToastContainer } from 'react-toastify';
import NavBar from './components/navBar';
import Home from './pages/home';
import About from './pages/about';

function App() {
    return (
        <Router>
            <div className="relative flex flex-col min-h-screen bg-gray-50 no-scrollbar overflow-auto">
                <NavBar/>
                <main className="flex-1 w-full">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/about" element={<About />} />
                    </Routes>
                </main>
                <ToastContainer
                    position="top-right"  // 位置
                    autoClose={3000}      // 自动关闭时间，单位毫秒
                    hideProgressBar={false} 
                    newestOnTop={false} 
                    closeOnClick
                    rtl={false} 
                    pauseOnFocusLoss 
                    draggable
                    pauseOnHover
                />
            </div>
        </Router>
    );
}

export default App;

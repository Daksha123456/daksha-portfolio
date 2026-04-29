export default function Navbar(){
    return(
        <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between">
                <h1 className="text-xl font-bold">
                    Daksha.dev
                </h1>

                <div className="flex gap-6 text-sm text-slate-300">
                    <a href="#about" className="hover:text-white">About</a>
                    <a href="#projects" className="hover:text-white">Projects</a>
                    <a href="#contact" className="hover:text-white">Contact</a>
                </div>
            </div>
        </nav>
    )
}
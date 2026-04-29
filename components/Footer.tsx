
export default function Footer(){
    return(
        <footer className="border-t border-white/10 mt-10">
            <div className="max-w-7xl mx-auto px-6 py-6 text-center text-slate-400">
                {new Date().getFullYear()}
                Daksha.dev - Built with Next.js & TailwindCSS
            </div>
        </footer>
    )
}
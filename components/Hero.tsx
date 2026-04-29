
"use client"

export default function Hero(){
    return(
        <section id="home" className="max-w-7xl mx-auto px-6 py-24">
            <p className="text-blue-400 uppercase tracking-[0.3em] text-sm">
                Full Stack Developer
            </p>

            <h1 className="text-5xl font-bold mt-4 leading-tight">
                Building scalable apps with Next.js & MERN
            </h1>

            <p className="text-slate-300  mt-6 max-w-2xl">
                I build dashboards, secure authentication systems, REST APIs and modern UI using Tailwind CSS.
            </p>

            <div className="mt-6 flex gap-4">
                <button 
                    onClick={()=>
                        document.getElementById("projects")?.scrollIntoView({behavior:"smooth"})
                    }
                    className="bg-blue-500 px-6 py-3 rounded-xl hover:scale-105 transition">
                        View Projects
                </button>

                <a href="/resume.pdf"
                target="_blank"
                    className="border border-white/20 px-6 py-3 rounded-xl hover:bg-white/10">
                    Download Resume
                </a>
            </div>
        </section>
    )
}
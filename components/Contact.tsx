
export default function Contact(){
    return(
        <section id="contact" className="max-w-7xl mx-auto px-6 py-20">
            <h2 className="text-3xl font-bold">Contact Me</h2>

            <p className="mt-4 text-slate-300">
                I'm open to freelance, internships and full-time opportunities
            </p>

            <div className="py-8 font-bold">
                <a href="mailto:halaidaksha@gmail.com" 
                   className="bg-blue-500 px-6 py-3 rounded-xl text-center hover:bg-purple-500">
                     E-mail me
                </a>

                <a href="https://github.com/daksha123456" target="_blank"
                    className="border border-white/20 px-6 py-3 rounded-xl text-center hover:bg-white/10">
                        GitHub
                </a>

                <a href="https://www.linkedin.com/in/daksha-halai-5b30b33b9/" target="_blank"
                    className="border border-white/20 px-6 py-3 rounded-xl text-center hover:bg-white/10">
                        LinkedIn
                </a>
            </div>
        </section>
    )
}
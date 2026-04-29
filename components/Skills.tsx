
"use client"

const skills=[
    {
        category:"Frontend",
        items:["Next.js","Tailwind CSS","React.js"],
    },
    {
        category:"Backend",
        items:["Node.js","Express.js","REST APIs"],
    },  
     {
        category:"Auth & Security",
        items:["JWT Authentication"],
    },
     {
        category:"Database",
        items:["MongoDB"],
    },
];

export default function Skills(){
    return(
        <section id="skills" className="max-w-7xl mx-auto px-6 py-20">
            <h2 className="text-3xl font-bold mb-10">
                Skills
            </h2>

            <div className="grid md:grid-cols-2 gap-8 ">
                {skills.map((skill)=>(
                    <div key={skill.category} 
                         className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center hover:scale-105 transition">
                        <h3 className="text-2xl font-semibold mb-4 text-blue-400">
                            {skill.category}      
                        </h3>

                        <div className="flex flex-wrap gap-3 items-center">
                            {skill.items.map((skills)=>(
                                <span key={skills}
                                      className="bg-blue-500/10 text-blue-300 px-4 py-2 rounded-full text-xl align-center">
                                    {skills}
                                </span>
                            ))}
                        </div>

                    </div>
                ))}
            </div>
        </section>
    )
}
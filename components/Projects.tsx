
const projects=[
    {
        title:"DevHire Plateform",
        description:"A Freelencer-client hiring plateform with authentication, dashboards, proposals and secure APIs.",
        tech:["Next.js", "Node.js", "MongoDB", "TailwindCSS"],
        github:"https://github.com/daksha123456/DevHirePlateform",
        live:"https://DevHirePlateform.vercel.app",
        image:"/DevHire.jpeg",
    },

    {
        title:"REST API System",
        description:"Secure REST APIs with authentication, middleware, rate limiting and validation.",
        tech:["Express.js", "JWT", "Node.js", "MongoDB", "TailwindCSS"],
        github:"https://github.com/daksha123456/RestAPISystem",
        live:"https://RestAPISystem.vercel.app",
        image:"/API.jpeg",
    },

    {
        title:"Admin Dashboard",
        description:"A modern admin dashboard with API metrics, protected routes and user management",
        tech:["Next.js", "Express.js", "JWT", "TailwindCSS"],
        github:"https://github.com/daksha123456/AdminDashboard",
        live:"https://AdminDashboard.vercel.app",
        image:"/AdminDashboard.jpeg",
    },
];

export default function Projects(){
    return(
        <section id="projects" className="max-w-7xl mx-auto px-6 py-20">
            <h2 className="text-3xl font-bold">
                Featured Projects
            </h2>

            <div className="mt-10 grid gap-8 md:grid-cols-3">
                {projects.map((project)=>(
                    <div key={project.title} className="group rounded-3xl border border-white/10 bg-white/5 p-6 hover:scale-[1.02] transition duration-300">
                      
                      <img
                        src={project.image}
                        alt="project.title"
                        className="h-40 w-full object-cover transition rounded-2xl bg-slate-800 mb-4 group-hover:scale-105 transition" 
                      />
                        
                         <h3 className="text-xl font-semibold">
                            {project.title}
                         </h3>

                         <p className="text-slate-300 mt-3">
                            {project.description}
                         </p>

                         <div className="mt-4 flex flex-wrap gap-2">
                            {project.tech.map((item)=>(
                                    <span key={item} className="bg-blue-500/10 text-blue-300 px-3 py-1 rounded-full text-sm">
                                        {item}
                                    </span>
                                ))}
                         </div>

                         <div className="mt-6 flex gap-4">
                            <a href="project.github" className="text-sm text-blue-400 hover:underline">GitHub</a>
                            <a href="project.live" className="text-sm text-blue-400 hover:underline">Live Demo</a>
                         </div>
                      
                      </div>
                 ))}
            </div>
        </section>
    )
}
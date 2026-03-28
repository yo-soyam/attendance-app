import { Navbar1 } from "@/components/ui/navbar-1"

const Demo = () => {
    return (
        <div className="relative min-h-[200vh] bg-slate-50 dark:bg-slate-950 font-sans">
            <Navbar1 />
            <main className="pt-48 px-6 flex flex-col items-center justify-center text-center">
                <h1 className="text-5xl sm:text-8xl font-black text-gray-900 dark:text-white tracking-tighter mb-8 bg-gradient-to-r from-orange-400 to-rose-400 bg-clip-text text-transparent">
                    NEW NAVBAR <br/> INTEGRATED
                </h1>
                <p className="text-gray-500 dark:text-gray-400 text-lg sm:text-xl max-w-2xl mb-24">
                    Scroll down to see the premium morphing transition where elements collapse into the triple lines menu on the right.
                </p>

                {/* Content chunks to enable scrolling */}
                <div className="w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 gap-8 pb-32">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="h-96 rounded-[2rem] bg-white dark:bg-white/5 border border-black/5 dark:border-white/5 shadow-sm p-8 flex flex-col justify-end">
                            <div className="w-12 h-12 bg-orange-100 dark:bg-orange-500/20 rounded-full mb-4"></div>
                            <div className="h-4 w-3/4 bg-gray-100 dark:bg-white/10 rounded-full mb-2"></div>
                            <div className="h-4 w-1/2 bg-gray-100 dark:bg-white/10 rounded-full"></div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    )
}

export { Demo }

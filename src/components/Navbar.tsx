function Navbar () {
    const muenus = [ 'Home', 'Products', 'Promotion', 'Contact us' ]

    return (
        <nav className="bg-slate-900 text-white shadow-md">
            <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-3 sm:flex-row sm:flex-row sm:items-center sm:justify-between">
            <h1 className="text-xl font-bold">TechStore</h1>
            <ul className="flex flex-wrap gap-4 text-sm">
                {muenus.map((menu) => (
                    <li key={menu}>
                        <a href="#" className="hover:text-sky-400 transition-colors">
                            {menu}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    </nav>      
        
    )
}
export default Navbar


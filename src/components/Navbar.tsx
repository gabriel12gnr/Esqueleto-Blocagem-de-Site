function Navbar() {
    return (
        <nav className="bg-black p-4 text-white fixed top-0 left-0 right-0 flex justify-between items-center">
            <div className="position: static">
                <h1 className="text-xl font-bold">TITULO</h1>
           </div>
           <div className="flex flex-row gap-4 absolute right-10">
                <button>BOTÃO-1</button>
                <button>BOTÃO-2</button>
                <button>BOTÃO-3</button>
                <button>BOTÃO-4</button>
            </div>
        </nav>
    );
}

export default Navbar;
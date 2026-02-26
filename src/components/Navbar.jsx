export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full backdrop-blur-md bg-black/30 text-white z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">

        <h1 className="text-xl font-bold text-blue-400">
          Yashwanth
        </h1>

        <ul className="hidden md:flex gap-8 text-gray-300">
          <li><a href="#home" className="hover:text-blue-400">Home</a></li>
          <li><a href="#about" className="hover:text-blue-400">About</a></li>
          <li><a href="#skills" className="hover:text-blue-400">Skills</a></li>
          <li><a href="#projects" className="hover:text-blue-400">Projects</a></li>
          <li><a href="#resume" className="hover:text-blue-400">Resume</a></li>
          <li><a href="#contact" className="hover:text-blue-400">Contact</a></li>
          
        </ul>

      </div>
    </nav>
  );
}
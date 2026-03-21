
const Navbar = () => {
  return (
    <div className="flex justify-between items-center px-10 py-4 m-4 shadow-md rounded-4xl">
      <h1 className="text-xl font-bold text-teal-600">SYZY</h1>

      <ul className="hidden md:flex gap-8 text-gray-600 font-medium ">
        <li>Home</li>
        <li>About</li>
        <li>Services</li>
        <li>Case Studies</li>
        <li>Careers</li>
        <li>Contact</li>
      </ul>

      <button className="bg-teal-500 text-white px-5 py-2 rounded-full hover:bg-teal-600">
        Start Project
      </button>
    </div>
  );
};

export default Navbar;

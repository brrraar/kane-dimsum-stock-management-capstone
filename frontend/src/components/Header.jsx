import { FiBell, FiUser, FiMenu } from "react-icons/fi";

function Header({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-20 flex h-[72px] shrink-0 items-center justify-between border-b border-gray-200 bg-white px-4 shadow-sm md:h-[84px] md:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Buka menu"
          className="flex h-10 w-10 items-center justify-center rounded-xl text-gray-600 transition hover:bg-red-50 hover:text-[#a00000] md:hidden"
        >
          <FiMenu size={23} />
        </button>

        <button
          type="button"
          aria-label="Notifikasi"
          className="relative flex h-10 w-10 items-center justify-center rounded-xl text-gray-600 transition hover:bg-red-50 hover:text-[#a00000]"
        >
          <FiBell className="h-5 w-5" />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-600 ring-2 ring-white" />
        </button>
      </div>

      <div className="flex items-center gap-2.5 md:gap-3">
        <div className="text-right">
          <h2 className="text-xs font-bold text-gray-800 md:text-sm">
            Admin Kane Dimsum
          </h2>

          <p className="text-[10px] text-gray-500 md:text-[11px]">
            Head of Production
          </p>
        </div>

        <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-gray-500 text-white md:h-11 md:w-11">
          <FiUser className="h-6 w-6 md:h-7 md:w-7" />
        </div>
      </div>
    </header>
  );
}

export default Header;

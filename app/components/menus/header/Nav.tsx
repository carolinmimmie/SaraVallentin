import MenuItems from "../MenuItems";
import Hamburger from "./Hamburger";

const Nav = () => {
  return (
    <nav className="bg-orange-100">
      <div className="flex items-center justify-between px-8 py-5 border-t-[1.125rem] border-black w-full mx-auto max-w-[maxWidth] tablet:p-6 tablet:pt-6 tablet:pb-16">
        <h1 className="text-4xl font-light">SaraVallentin</h1>
        <div className="block lg:hidden">
          <Hamburger />
        </div>
        <div className="hidden lg:block">
          <MenuItems />
        </div>
      </div>
    </nav>
  );
};

export default Nav;

import MenuItems from "../MenuItems";

const Footer = () => {
  return (
    <footer className="bg-orange-100">
      <div className="flex flex-col items-end justify-between px-8 py-5  l:px-8 pb-60 border-t-[1.125rem] border-black w-full mx-auto max-w-[var(--maxWidth)] gap-16 lg:flex-row lg:items-center">
        <h1 className="text-4xl font-light">SaraVallentin</h1>
        <MenuItems className={"flex flex-col items-end gap-14 lg:flex-row "} />
      </div>
    </footer>
  );
};

export default Footer;

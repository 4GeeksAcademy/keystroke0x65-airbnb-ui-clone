import Logo from "@/components/Logo";
import SearchBar from "@/components/SearchBar";
import UserMenu from "@/components/UserMenu";

type NavbarProps = {
  /** Omit both search props to hide the search bar (e.g. on the room page). */
  query?: string;
  onQueryChange?: (value: string) => void;
};

const Navbar = ({ query, onQueryChange }: NavbarProps) => (
  <header className="border-b border-neutral-200 bg-white">
    <nav className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 md:px-8">
      <Logo />
      <div className="min-w-0 flex-1">
        {query !== undefined && onQueryChange && (
          <SearchBar value={query} onChange={onQueryChange} />
        )}
      </div>
      <UserMenu />
    </nav>
  </header>
);

export default Navbar;

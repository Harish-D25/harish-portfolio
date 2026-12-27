import { FileDown, Menu } from "lucide-react";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const links = [
  ["Work", "projects"], ["Background", "about"], ["Skills", "skills"],
  ["Credentials", "credentials"], ["Contact", "contact"],
];

export default function Navbar() {
  return (
    <nav aria-label="Main" className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6 md:px-12">
        <a href="#home" className="text-xl font-bold">Harish <span className="text-accent">D</span></a>
        <div className="hidden gap-7 text-sm text-foreground/80 lg:flex">
          {links.map(([label, id]) => <a key={id} href={"#" + id} className="hover:text-accent">{label}</a>)}
        </div>
        <div className="flex items-center gap-5">
          <a href="/Harish_D_Master_CV.pdf" download className="inline-flex items-center gap-2 text-sm font-semibold hover:text-accent">
            <FileDown size={17} aria-hidden="true" /> Download CV
          </a>
          <DropdownMenu>
            <DropdownMenuTrigger aria-label="Open navigation" className="lg:hidden"><Menu size={22} /></DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              {links.map(([label, id]) => (
                <DropdownMenuItem key={id} asChild>
                  <a className="cursor-pointer py-3" href={"#" + id}>{label}</a>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  );
}

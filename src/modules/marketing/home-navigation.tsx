import Image from "next/image";
import Link from "next/link";
import logo from "../../../public/images/home/logo.png";

export function HomeHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/90 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      <div className="h-20 max-w-[1440px] mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin flex items-center justify-between gap-2">
        <div className="flex items-center">
          <Link href="/" className="font-headline-sm text-headline-sm font-bold tracking-tight text-on-surface flex items-center gap-2.5 whitespace-nowrap">
            <Image src={logo} alt="" className="w-8 h-8 rounded-lg shrink-0" width={32} height={32} />
            <span>Make My Marriage</span>
          </Link>
        </div>
        <nav aria-label="Page sections" className="hidden md:flex items-center gap-space-xl">
          <a href="#features" className="font-label-md text-label-md text-secondary hover:text-on-surface transition-colors">Features</a>
          <a href="#how-it-works" className="font-label-md text-label-md text-secondary hover:text-on-surface transition-colors">How It Works</a>
          <a href="#faq" className="font-label-md text-label-md text-secondary hover:text-on-surface transition-colors">FAQ</a>
        </nav>
        <div className="flex items-center gap-space-md">
          <Link href="/login" className="font-label-md text-label-md text-secondary hover:text-on-surface transition-colors px-2 py-1 whitespace-nowrap">Sign In</Link>
          <Link href="/register" className="hidden items-center justify-center whitespace-nowrap px-space-md py-2.5 rounded-lg font-label-md text-label-md bg-primary text-on-primary hover:bg-primary/80 transition-all shadow-xs sm:inline-flex">Start Planning</Link>
        </div>
      </div>
    </header>
  );
}

export function HomeFooter() {
  return (
    <footer className="w-full bg-surface-container-low shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin py-space-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-space-xl pb-space-xl">
          <div className="lg:col-span-2 flex flex-col gap-space-sm">
            <div className="flex items-center gap-2.5">
              <Image src={logo} alt="" className="w-7 h-7 rounded-md shrink-0" width={28} height={28} />
              <span className="font-headline-sm text-headline-sm font-semibold tracking-tight text-on-surface">Make My Marriage</span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-sm">Every celebration, thoughtfully planned.</p>
          </div>
          <div className="flex flex-col gap-space-sm">
            <h4 className="font-label-md text-label-md font-semibold text-on-surface uppercase tracking-wider">Product</h4>
            <ul className="flex flex-col gap-space-xs font-body-sm text-body-sm text-on-surface-variant">
              <li>
                <a href="#features" className="hover:text-on-surface transition-colors">Features</a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-on-surface transition-colors">How It Works</a>
              </li>
              <li>
                <a href="#digital-invitations" className="hover:text-on-surface transition-colors">Digital Invitations</a>
              </li>
              <li>
                <a href="#expense-ledger" className="hover:text-on-surface transition-colors">Expense Ledger</a>
              </li>
            </ul>
          </div>
          <div className="flex flex-col gap-space-sm">
            <h4 className="font-label-md text-label-md font-semibold text-on-surface uppercase tracking-wider">Company</h4>
            <ul className="flex flex-col gap-space-xs font-body-sm text-body-sm text-on-surface-variant">
              <li>
                <span className="hover:text-on-surface transition-colors">About</span>
              </li>
              <li>
                <span className="hover:text-on-surface transition-colors">Privacy Policy</span>
              </li>
              <li>
                <span className="hover:text-on-surface transition-colors">Terms of Service</span>
              </li>
            </ul>
          </div>
          <div className="flex flex-col gap-space-sm">
            <h4 className="font-label-md text-label-md font-semibold text-on-surface uppercase tracking-wider">Support</h4>
            <ul className="flex flex-col gap-space-xs font-body-sm text-body-sm text-on-surface-variant">
              <li>
                <a href="#faq" className="hover:text-on-surface transition-colors">Help Center</a>
              </li>
              <li>
                <span className="hover:text-on-surface transition-colors">Contact Support</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-space-lg flex flex-col sm:flex-row items-center justify-between gap-space-sm text-center sm:text-left">
          <p className="font-body-sm text-body-sm text-on-surface-variant">© Make My Marriage</p>
        </div>
      </div>
    </footer>
  );
}

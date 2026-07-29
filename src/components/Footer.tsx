import { navItems, profile } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-12">
      <div className="container-page flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-base font-bold text-ink-900">
            {profile.name}
            <span className="ml-2 text-sm font-medium text-ink-500">
              {profile.role}
            </span>
          </p>
          <p className="mt-2 text-sm text-ink-500">
            <a href={profile.phoneHref} className="hover:text-brand-700">
              {profile.phone}
            </a>
            <span className="mx-2 text-slate-300">·</span>
            <a
              href={`mailto:${profile.email}`}
              className="hover:text-brand-700"
            >
              {profile.email}
            </a>
          </p>
        </div>

        <nav aria-label="푸터 메뉴">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm text-ink-500 transition hover:text-ink-900"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="container-page mt-8 border-t border-slate-100 pt-6">
        <p className="text-xs text-slate-400">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

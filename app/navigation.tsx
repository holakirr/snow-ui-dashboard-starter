"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
export function Navigation() {
	const active = usePathname();
	return (
		<header className="bar">
			<strong>✳ Snow UI</strong>
			<nav aria-label="Examples">
				{[
					["/", "Dashboard"],
					["/crm", "CRM"],
					["/team", "Team"],
				].map(([href, name]) => (
					<Link
						key={href}
						href={href}
						aria-current={active === href ? "page" : undefined}
					>
						{name}
					</Link>
				))}
			</nav>
		</header>
	);
}

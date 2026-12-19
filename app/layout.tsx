import "@holakirr/snow-ui/index.css";
import "./shell.css";
import type { ReactNode } from "react";
import { Navigation } from "./navigation";

export const metadata = {
	title: "Snow UI · Dashboard Starter",
	description:
		"An editable store dashboard, deal pipeline and team billing example in Next.js.",
};
export default function Layout({ children }: { children: ReactNode }) {
	return (
		<html lang="en">
			<body>
				<div className="shell">
					<Navigation />
					<main>{children}</main>
					<footer>
						Sample data · Changes reset on reload.{" "}
						<a href="https://pro.snow-ui.holakirr.com/builder">
							Build a dashboard
						</a>
					</footer>
				</div>
			</body>
		</html>
	);
}

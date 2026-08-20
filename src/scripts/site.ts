const CONTACT_EMAIL = "contato@veriscopeadvisory.com";

function initHeader() {
	const header = document.getElementById("site-header");
	if (!header) return;

	const onScroll = () => {
		const scrolled = window.scrollY > 12;
		header.classList.toggle("border-b", scrolled);
		header.classList.toggle("border-border", scrolled);
		header.classList.toggle("bg-background/95", scrolled);
		header.classList.toggle("backdrop-blur", scrolled);
		header.classList.toggle("bg-transparent", !scrolled);
	};

	onScroll();
	window.addEventListener("scroll", onScroll, { passive: true });
}

function initMobileMenu() {
	const toggle = document.getElementById("menu-toggle");
	const menu = document.getElementById("mobile-menu");
	if (!toggle || !menu) return;

	const openIcon = toggle.querySelector<SVGElement>("[data-icon='open']");
	const closeIcon = toggle.querySelector<SVGElement>("[data-icon='close']");

	const setOpen = (open: boolean) => {
		menu.classList.toggle("hidden", !open);
		toggle.setAttribute("aria-expanded", String(open));
		toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
		openIcon?.classList.toggle("hidden", open);
		closeIcon?.classList.toggle("hidden", !open);
	};

	toggle.addEventListener("click", () => {
		setOpen(menu.classList.contains("hidden"));
	});

	document.querySelectorAll("[data-close-menu]").forEach((el) => {
		el.addEventListener("click", () => setOpen(false));
	});
}

function initReveal() {
	const nodes = document.querySelectorAll<HTMLElement>(".reveal");
	if (!nodes.length) return;

	if (typeof IntersectionObserver === "undefined") {
		nodes.forEach((el) => el.classList.add("is-visible"));
		return;
	}

	const observer = new IntersectionObserver(
		(entries, current) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					entry.target.classList.add("is-visible");
					current.unobserve(entry.target);
				}
			}
		},
		{ threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
	);

	nodes.forEach((el) => observer.observe(el));
}

function isEmail(value: string) {
	return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function validateContact(data: Record<string, string>) {
	const errors: Record<string, string> = {};
	const name = data.name?.trim() ?? "";
	const email = data.email?.trim() ?? "";
	const company = data.company?.trim() ?? "";
	const message = data.message?.trim() ?? "";

	if (name.length < 2) errors.name = "Informe seu nome.";
	else if (name.length > 100) errors.name = "Nome muito longo.";

	if (!isEmail(email) || email.length > 255) errors.email = "E-mail inválido.";

	if (company.length < 2) errors.company = "Informe a empresa.";
	else if (company.length > 120) errors.company = "Informe a empresa.";

	if (message.length < 10) errors.message = "Descreva brevemente o seu contexto.";
	else if (message.length > 1500) errors.message = "Mensagem muito longa.";

	return { errors, values: { name, email, company, message } };
}

function initContactForm() {
	const form = document.getElementById("contact-form") as HTMLFormElement | null;
	if (!form) return;

	form.addEventListener("submit", (event) => {
		event.preventDefault();
		const formData = new FormData(form);
		const raw = {
			name: String(formData.get("name") ?? ""),
			email: String(formData.get("email") ?? ""),
			company: String(formData.get("company") ?? ""),
			message: String(formData.get("message") ?? ""),
		};
		const { errors, values } = validateContact(raw);

		for (const field of Object.keys(raw)) {
			const node = form.querySelector<HTMLElement>(`[data-error-for="${field}"]`);
			if (!node) continue;
			if (errors[field]) {
				node.textContent = errors[field];
				node.classList.remove("hidden");
			} else {
				node.textContent = "";
				node.classList.add("hidden");
			}
		}

		if (Object.keys(errors).length) return;

		const subject = encodeURIComponent(`Contato Veriscope — ${values.company}`);
		const body = encodeURIComponent(
			`Nome: ${values.name}\nE-mail: ${values.email}\nEmpresa: ${values.company}\n\n${values.message}`,
		);
		window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

		const success = document.getElementById("contact-success");
		success?.classList.remove("hidden");
	});
}

initHeader();
initMobileMenu();
initReveal();
initContactForm();

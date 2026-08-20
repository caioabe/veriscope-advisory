export const CONTACT_EMAIL = "contato@veriscopeadvisory.com";
export const CALENDLY_URL = "https://calendly.com/";
export const LINKEDIN_URL = "https://www.linkedin.com/in/gu-ferreira/";

export const nav = [
	{ label: "Sobre", href: "#sobre" },
	{ label: "Serviços", href: "#servicos" },
	{ label: "Como Funciona", href: "#processo" },
	{ label: "Contato", href: "#contato" },
] as const;

export const stats = [
	{ value: "14+", label: "Anos de experiência" },
	{ value: "35+", label: "Auditorias de PLD conduzidas" },
	{ value: "210+", label: "Testes de controle executados" },
	{ value: "0", label: "Constatações críticas em auditorias regulatórias" },
] as const;

export const services = [
	{
		title: "Auditoria Independente de PLD/CFT",
		body: "Auditorias formais alinhadas aos padrões do IIA, com matriz de risco, papéis de trabalho e plano de remediação — para instituições que precisam de uma segunda camada de garantia independente.",
	},
	{
		title: "Estruturação de Compliance do Zero",
		body: "Implantação completa de programa de PLD/KYC para fintechs e instituições em fase de licenciamento: políticas, matriz de risco, manual de compliance e treinamento da equipe.",
	},
	{
		title: "Diagnóstico de Gap Regulatório",
		body: "Varredura pré-exame que identifica lacunas antes que o regulador as encontre, com preparação de documentação e simulação de perguntas.",
	},
	{
		title: "Investigação Forense e Due Diligence",
		body: "Investigação independente de incidentes específicos — fraude interna, denúncias, due diligence de integridade em M&A e parcerias de risco.",
	},
	{
		title: "Fractional CCO / Compliance Advisory",
		body: "Atuação contínua como Compliance Officer terceirizado: comitês de risco, pareceres, orientação a equipes internas, atualização regulatória constante.",
	},
] as const;

export const process = [
	{
		title: "Conversa inicial",
		body: "Entendimento do contexto, do risco e do que sua empresa precisa.",
	},
	{
		title: "Proposta de escopo",
		body: "Escopo, prazo e investimento definidos com clareza, sem letras miúdas.",
	},
	{
		title: "Execução",
		body: "Trabalho de campo com metodologia formal e comunicação constante.",
	},
	{
		title: "Entrega e acompanhamento",
		body: "Relatório, plano de ação e suporte na implementação das recomendações.",
	},
] as const;

export const differentials = [
	{
		title: "Experiência multi-jurisdicional real",
		body: "Atuação no Brasil, Canadá, Caribe e Europa, com exposição direta a FINTRAC, FCA, BACEN e COAF.",
	},
	{
		title: "Quem constrói e quem audita",
		body: "Raro perfil que já estruturou compliance do zero e já auditou programas de terceiros.",
	},
	{
		title: "Sem intermediários, sem burocracia de Big Four",
		body: "Acesso direto ao consultor sênior responsável pelo seu caso, do início ao fim.",
	},
	{
		title: "Confidencialidade e rigor",
		body: "Metodologia formal de auditoria e investigação aplicada a cada engajamento, independentemente do porte do cliente.",
	},
] as const;

export const jsonLd = {
	"@context": "https://schema.org",
	"@type": "ProfessionalService",
	name: "Veriscope Advisory",
	description:
		"Consultoria independente em compliance, PLD/FTP e prevenção a crimes financeiros. Auditoria de PLD/CFT, estruturação de programas, diagnóstico de gap e Fractional CCO.",
	areaServed: ["Brasil", "Canadá", "Caribe", "Europa"],
	serviceType: [
		"Auditoria independente de PLD/CFT",
		"Estruturação de programa de compliance",
		"Diagnóstico de gap regulatório",
		"Investigação forense e due diligence",
		"Fractional CCO",
	],
	founder: {
		"@type": "Person",
		name: "Gustavo Caldas Ferreira",
		jobTitle: "Compliance & AML Advisor, CAMS",
		sameAs: "https://www.linkedin.com/in/gu-ferreira/",
	},
};

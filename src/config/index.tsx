import twitterIcon from "../asset/icon/twitter-icon.svg";
import linkedinIcon from "../asset/icon/linkedin-icon.svg";
import facebookIcon from "../asset/icon/facebook-icon.svg";
import instagramIcon from "../asset/icon/instagram-icon.svg";
import mySQLIcon from "../asset/icon/my-sql-icon.svg";
import postgreSQLIcon from "../asset/icon/postgres-sql-icon.svg";
import sqlServerIcon from "../asset/icon/sql-server-icon.svg";
import queryBuilderSnapshot from "../asset/image/query-builder-snapshot.png";
import dynamicFilteringSnapshot from "../asset/image/dynamic-filtering-snapshot.png";
import aggregationAndVisualsSnapshot from "../asset/image/aggregation-and-visuals-snapshot.png";
import dataDiscoveryIcon from "../asset/icon/data-discovery-icon.svg";
import smartJoinsIcon from "../asset/icon/smart-joins-icon.svg";
import aggregationsIcon from "../asset/icon/aggregations-icon.svg";
import targetedFilteringIcon from "../asset/icon/targeted-filtering-icon.svg";
import querySnapshotsIcon from "../asset/icon/query-snapshot-icon.svg";
import oneClickExportIcon from "../asset/icon/one-click-export-icon.svg";

export const navLinks = [
	{
		name: "Home",
		url: "/",
	},
	{
		name: "Features",
		url: "/#features",
	},
	{
		name: "Pricing",
		url: "/#pricing",
	},
	// {
	// 	name: "Our Team",
	// 	url: "/team",
	// },
	{
		name: "Reviews",
		url: "/#testimonial",
	},
	// {
	// 	name: "Demo",
	// 	url: "/demo",
	// },
	{
		name: "FAQ",
		url: "/#faq",
	},
];

export const socialMediaIcons = [
	{ name: "Twitter Icon", icon: twitterIcon, url: "#" },
	{ name: "Instagram Icon", icon: instagramIcon, url: "#" },
	{ name: "LinkedIn Icon", icon: linkedinIcon, url: "#" },
	{ name: "Facebook Icon", icon: facebookIcon, url: "#" },
];

export const footerReferences = [
	{
		category: "About",
		items: [
			{
				title: "Features",
				url: "#",
			},
			{
				title: "FAQ",
				url: "#",
			},
		],
	},
	{
		category: "Resources",
		items: [
			{
				title: "Privacy Policy",
				url: "#",
			},
			{
				title: "Terms & Conditions",
				url: "#",
			},
		],
	},
	{
		category: "Solutions",
		items: [
			{
				title: "Database Exploration",
				url: "#",
			},
			{
				title: "Visual Query Builder",
				url: "#",
			},
			{
				title: "Aggregations & Filtering",
				url: "#",
			},
			{
				title: "Joins & Relationships",
				url: "#",
			},
			{
				title: "Data Export & Sharing",
				url: "#",
			},
		],
	},
];

export const otherFooterItems = [
	"1B Roundhill Crescent, Brighton and Hove, UK",
	"contact@tablesbi.com",
	"+447350169233",
];

export const supportedDataSources = [
	{ icon: mySQLIcon, name: "MySQL" },
	{ icon: postgreSQLIcon, name: "PostgreSQL" },
	{ icon: sqlServerIcon, name: "SQL-Server" },
];

export const otherFeatures = [
	{
		title: "Smart Joins",
		body: "Combine data from multiple tables using visual relationships and simple dropdowns.",
		thumbnail: queryBuilderSnapshot,
	},
	{
		title: "Dynamic Filtering",
		body: "Filter results by text, number, or date — or combine multiple filters using AND/OR logic for refined analysis.",
		thumbnail: dynamicFilteringSnapshot,
	},
	{
		title: "Aggregations & Visuals",
		body: "Use built-in options like COUNT, SUM, and AVG directly on columns to summarize data inside tables — no formulas, no SQL",
		thumbnail: aggregationAndVisualsSnapshot,
	},
];

export const reasonsToExplore = [
	{
		icon: dataDiscoveryIcon,
		title: "Data Discovery",
		body: "Instantly see all your tables and columns with one click.",
	},
	{
		icon: smartJoinsIcon,
		title: "Smart Joins",
		body: "Easily connect related tables with intuitive dropdowns.",
	},
	{
		icon: aggregationsIcon,
		title: "Aggregations",
		body: "Apply SUM, COUNT, or AVG directly in-table, without formulas.",
	},
	{
		icon: targetedFilteringIcon,
		title: "Targeted Filtering",
		body: "Filter by numbers, text, or date — stack multiple filters with ease.",
	},
	{
		icon: querySnapshotsIcon,
		title: "Query Snapshots",
		body: "Save filtered views and reuse them anytime.",
	},
	{
		icon: oneClickExportIcon,
		title: "One-Click Export",
		body: "Export filtered and aggregated tables into CSV or Excel with one click.",
	},
];

export const plans = [
	{
		title: "Basic Plan",
		body: "For solo users exploring databases with simple insights",
		seats: 1,
		fee: "₦12,000",
		period: "month",
		benefits: [
			"Connect to 1 database",
			"View tables and column data",
			"Preview sample data (20 rows)",
			"Apply basic filters and sorts",
			"Export to CSV",
			"Community support",
		],
	},
	{
		title: "Pro Plan",
		body: "Perfect for teams needing deeper data exploration",
		seats: 2,
		fee: "₦35,000",
		period: "month",
		benefits: [
			"Connect up to 5 databases",
			"Join tables visually",
			"Use advanced filters (date ranges, multiple conditions)",
			"Aggregations and breakdowns (SUM, AVG, COUNT, etc.)",
			"Chart views (bar, line, pie)",
			"Export to Excel, PDF",
			"Email support",
		],
	},
	{
		title: "Enterprise Plan",
		body: "Designed for enterprises handling complex datasets",
		seats: 3,
		fee: "₦88,000",
		period: "month",
		benefits: [
			"All Pro features",
			"Unlimited databases",
			"Custom dashboards",
			"Scheduled reports",
			"Advanced user permissions",
			"Role-based access control",
			"Team collaboration features",
			"Priority support",
		],
	},
];

export const testimonies = [
	{
		message:
			"TablesBI has completely changed how I interact with our data. I can filter, join, and analyze key metrics in seconds — no developer needed!",
		customer: "Janet Ojo",
		jobTitle: "Product Manager, Retail Startup",
	},
	{
		message:
			"Before TablesBI, getting insights from our sales reports used to take forever. Now I can visualize trends and share dashboards instantly — it’s like having a full analytics team in one tool.",
		customer: "Chinedu Okafor",
		jobTitle: "Sales Lead, FMCG Company",
	},
	{
		message:
			"TablesBI has simplified our reporting process. I can connect multiple data sources, create summaries, and make informed decisions without waiting on IT support.",
		customer: "Amara Nwosu",
		jobTitle: "Operations Analyst, Fintech Startup",
	},
];

export const qanda = [
	{
		question: "1. What is TablesBI, and how does it work?",
		answer:
			"TablesBI is a no-code business intelligence tool that connects directly to your relational databases. It auto-detects your tables and relationships, allowing you to explore, filter, and analyze data without writing any SQL.",
	},
	{
		question: "2. Does TablesBI support database joins?",
		answer:
			"Yes. TablesBI automatically detects relationships between your tables, allowing you to perform joins seamlessly across multiple datasets without needing SQL knowledge.",
	},
	{
		question: "3. Can non-technical users operate TablesBI?",
		answer:
			"Yes. TablesBI is designed for everyone — you can filter, visualize, and analyze your data through an intuitive form interface without any technical background.",
	},
	{
		question: "4. What export formats does TablesBI support?",
		answer:
			"Yes. You can export your reports and visualizations in multiple formats such as CSV, Excel, and PDF for easy sharing and offline access.",
	},
	{
		question: "5. Is my data secure with TablesBI?",
		answer:
			"Yes. TablesBI ensures secure, read-only access and does not retain copies of your data. We prioritize your data's security.",
	},
];

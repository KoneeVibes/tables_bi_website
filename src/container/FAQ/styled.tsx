import { Stack, styled } from "@mui/material";

export const FAQWrapper = styled(Stack)(({ theme }) => {
	return {
		overflow: "hidden",
		gap: "calc(var(--flex-gap))",
		padding: "calc(var(--basic-padding))",
		"& .section-heading": {
			gap: "calc(var(--flex-gap)/2)",
		},
		"& .section-body": {
			borderRadius: "15px",
			gap: "calc(var(--flex-gap)/4)",
			padding: "calc(var(--basic-padding))",
			backgroundColor: "var(--section-caption-bg)",
		},
		"& .heading-content": {
			flexDirection: "row",
			justifyContent: "center",
			"& .heading-content-caption": {
				overflow: "hidden",
				flexDirection: "row",
				borderRadius: "200px",
				gap: "calc(var(--flex-gap)/4)",
				padding: "calc(var(--basic-padding)/4)",
				backgroundColor: "var(--section-caption-bg)",
			},
		},
		"& .qanda-item": {
			borderRadius: "15px",
			padding: "calc(var(--basic-padding))",
			backgroundColor: "var(--light-color)",
			"& .toggle-open-icon": {
				display: "none",
			},
			"& .toggle-open-icon.show": {
				display: "block",
				color: "var(--dark-color)",
			},
			"& .toggle-close-icon": {
				color: "#FFFFFF",
				border: "1px solid #FFFFFF14",
				borderRadius: "100%",
				padding: "0.5rem",
			},
			"& .toggle-close-icon.hide": {
				display: "none",
			},
		},
		"& .faq-question-stack": {
			gap: "var(--flex-gap)",
			alignItems: "center",
			justifyContent: "space-between",
			overflow: "hidden",
		},
		[theme.breakpoints.up("tablet")]: {
			alignItems: "center",
			"& .section-heading": {
				maxWidth: "30rem",
			},
		},
		[theme.breakpoints.up("desktop")]: {
			padding: "calc(var(--basic-padding)) calc(var(--basic-padding) * 2)",
		},
		[theme.breakpoints.up("xl")]: {
			padding: "calc(var(--basic-padding)) calc(var(--basic-padding) * 3.75)",
		},
	};
});

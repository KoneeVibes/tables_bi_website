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
			maxWidth: "47.5rem",
			borderRadius: "15px",
			gap: "calc(var(--flex-gap)/4)",
			width: "-webkit-fill-available",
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
			backgroundColor: "var(--light-color)",
			overflow: "hidden",
			"& .toggle-button": {
				padding: "calc(var(--basic-padding)/4)",
				backgroundColor: "var(--section-caption-bg)",
			},
			"& .toggle-open-icon": {
				display: "none",
				color: "var(--dark-color)",
			},
			"& .toggle-open-icon.show": {
				display: "block",
			},
			"& .toggle-close-icon": {
				color: "var(--dark-color)",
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
			padding: "calc(var(--basic-padding))",
		},
		"& .faq-answer-box": {
			display: "none",
			padding: "var(--basic-padding)",
			paddingTop: 0,
		},
		"& .faq-answer-box.show": {
			display: "block",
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

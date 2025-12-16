import { Stack, styled } from "@mui/material";

export const WhyExploreWrapper = styled(Stack)(({ theme }) => {
	return {
		overflow: "hidden",
		gap: "calc(var(--flex-gap))",
		padding: "calc(var(--basic-padding))",
		"& .section-heading": {
			gap: "calc(var(--flex-gap)/2)",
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
		"& .reason-item": {
			display: "flex",
			flexDirection: "column",
			flex: 1,
			overflow: "hidden",
			borderRadius: "15px",
			border: "1px solid var(--form-label-border-color)",
			gap: "calc(var(--flex-gap))",
			padding: "calc(var(--basic-padding))",
			justifyContent: "space-between",
			"& .icon-box": {
				overflow: "hidden",
			},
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

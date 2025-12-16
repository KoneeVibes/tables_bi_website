import { Stack, styled } from "@mui/material";

export const PricingWrapper = styled(Stack)(({ theme }) => {
	return {
		overflow: "hidden",
		gap: "calc(var(--flex-gap))",
		padding: "calc(var(--basic-padding))",
		"& .section-heading": {
			gap: "calc(var(--flex-gap)/2)",
		},
		"& .section-body": {
			borderRadius: "15px",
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
		"& .plan-item": {
			display: "flex",
			flexDirection: "column",
			flex: 1,
			overflow: "hidden",
			borderRadius: "15px",
			backgroundColor: "var(--light-color)",
			gap: "calc(var(--flex-gap))",
			padding: "calc(var(--basic-padding))",
			justifyContent: "space-between",
			cursor: "pointer",
			"& .get-started-button": {
				width: "-webkit-fill-available",
				overflow: "hidden",
				"& button": {
					width: "100%",
				},
			},
			"&:hover": {
				backgroundColor: "var(--shiny-black-color)",
				"& .MuiTypography-root": {
					color: "var(--light-color)",
				},
				"& .get-started-button": {
					"& button": {
						color: "var(--dark-color)",
						backgroundColor: "var(--light-color)",
					},
				},
				"& .plan-benefits": {
					backgroundColor: "var(--announcement-bg-color)",
				},
			},
		},
		"& .plan-benefits": {
			borderRadius: "15px",
			gap: "calc(var(--flex-gap)/4)",
			padding: "calc(var(--basic-padding))",
			backgroundColor: "var(--section-caption-bg)",
			"& .benefit-item": {
				overflow: "hidden",
				flexDirection: "row",
				gap: "calc(var(--flex-gap)/4)",
				alignItems: "center",
				"& .icon-box": {
					flexShrink: 0,
				},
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

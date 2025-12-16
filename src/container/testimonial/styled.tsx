import { Stack, styled } from "@mui/material";

export const TestimonialWrapper = styled(Stack)(({ theme }) => {
	return {
		overflow: "hidden",
		gap: "calc(var(--flex-gap))",
		padding: "calc(var(--basic-padding))",
		paddingBottom: "calc(var(--basic-padding) * 1.5)",
		background: "var(--shiny-black-color)",
		"& .section-heading": {
			gap: "calc(var(--flex-gap)/2)",
		},
		"& .section-body": {
			width: "-webkit-fill-available",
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
		"& .testimony-item": {
			display: "flex",
			flexDirection: "column",
			flex: 1,
			overflow: "hidden",
			borderRadius: "15px",
			backgroundColor: "var(--light-color)",
			justifyContent: "space-between",
			"& .customer-detail": {
				gap: "calc(var(--flex-gap)/4)",
				flexDirection: "column-reverse",
				backgroundColor: "var(--customer-detail-bg)",
				padding: "calc(var(--basic-padding)/2) calc(var(--basic-padding))",
			},
			"& .customer-testimony": {
				padding: "calc(var(--basic-padding))",
			},
		},
		[theme.breakpoints.up("miniTablet")]: {
			"& .testimony-item": {
				"& .customer-detail": {
					flexDirection: "row",
					gap: "calc(var(--flex-gap)/2)",
					justifyContent: "space-between",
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
			paddingBottom: "calc(var(--basic-padding) * 1.5)",
		},
		[theme.breakpoints.up("xl")]: {
			padding: "calc(var(--basic-padding)) calc(var(--basic-padding) * 3.75)",
			paddingBottom: "calc(var(--basic-padding) * 1.5)",
		},
	};
});

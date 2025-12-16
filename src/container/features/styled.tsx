import { Stack, styled } from "@mui/material";

export const FeaturesWrapper = styled(Stack)(({ theme }) => {
	return {
		overflow: "hidden",
		gap: "calc(var(--flex-gap))",
		padding: "calc(var(--basic-padding))",
		"& .section-heading": {
			gap: "calc(var(--flex-gap)/2)",
		},
		"& .section-body": {
			gap: "calc(var(--flex-gap)/2)",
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
		"& .data-exploration": {
			borderRadius: "15px",
			gap: "calc(var(--flex-gap))",
			background: "var(--feature-grid-bg)",
			padding: "calc(var(--basic-padding))",
		},
		"& .datasource-icon-box": {
			display: "flex",
			borderRadius: "10px",
			justifyContent: "center",
			width: "-webkit-fill-available",
			background: "var(--light-color)",
			padding: "calc(var(--basic-padding))",
			"& img": {
				width: "100%",
				height: "auto",
			},
		},
		"& .other-feature-item": {
			display: "flex",
			flexDirection: "column",
			flex: 1,
			overflow: "hidden",
			borderRadius: "15px",
			gap: "calc(var(--flex-gap))",
			background: "var(--feature-grid-bg)",
			padding: "calc(var(--basic-padding))",
			justifyContent: "space-between",
			"& .thumbnail-box": {
				"& img": {
					width: "100%",
					height: "auto",
				},
			},
		},
		[theme.breakpoints.up(280)]: {
			"& .datasource-icon-box": {
				"& img": {
					width: "auto",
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
			"& .data-exploration": {
				padding: "calc(var(--basic-padding)) calc(var(--basic-padding) * 2)",
			},
		},
		[theme.breakpoints.up("xl")]: {
			padding: "calc(var(--basic-padding)) calc(var(--basic-padding) * 3.75)",
		},
	};
});

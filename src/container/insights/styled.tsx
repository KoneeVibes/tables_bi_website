import { Stack, styled } from "@mui/material";

export const InsightsWrapper = styled(Stack)(({ theme }) => {
	return {
		overflow: "hidden",
		padding: "calc(var(--basic-padding))",
		paddingBottom: "calc(var(--basic-padding) * 2)",
		"& .main": {
			borderRadius: "15px",
			gap: "calc(var(--flex-gap))",
			padding: "calc(var(--basic-padding))",
			background: "var(--shiny-black-color)",
		},
		"& .header-flank": {
			gap: "calc(var(--flex-gap)/2)",
		},
		"& .call-to-action-buttons": {
			overflow: "hidden",
			gap: "calc(var(--flex-gap)/2)",
			"& .get-started-button, & .book-demo-button": {
				width: "-webkit-fill-available",
				overflow: "hidden",
				"& button": {
					width: "100%",
				},
			},
		},
		[theme.breakpoints.up("miniTablet")]: {
			"& .call-to-action-buttons": {
				flexDirection: "row",
				"& .get-started-button, & .book-demo-button": {
					width: "auto",
				},
			},
		},
		[theme.breakpoints.up("tablet")]: {
			"& .main": {
				padding: "calc(var(--basic-padding) * 2)",
			},
		},
		[theme.breakpoints.up("laptop")]: {
			"& .main": {
				flexDirection: "row",
			},
			"& .header-flank": {
				flex: 0.6,
				overflow: "hidden",
			},
			"& .call-to-action-buttons": {
				flex: 0.4,
				overflow: "hidden",
				alignItems: "center",
				justifyContent: "flex-end",
			},
		},
		[theme.breakpoints.up("desktop")]: {
			padding: "calc(var(--basic-padding)) calc(var(--basic-padding) * 2)",
			paddingBottom: "calc(var(--basic-padding) * 2)",
		},
		[theme.breakpoints.up("xl")]: {
			padding: "calc(var(--basic-padding)) calc(var(--basic-padding) * 3.75)",
			paddingBottom: "calc(var(--basic-padding) * 2)",
		},
	};
});

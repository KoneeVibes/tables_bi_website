import { Stack, styled } from "@mui/material";

export const FooterWrapper = styled(Stack)(({ theme }) => {
	return {
		gap: "calc(var(--flex-gap))",
		background: "var(--shiny-black-color)",
		padding: "calc(var(--basic-padding))",
		"& .favicon-box": {
			overflow: "hidden",
			"& img": {
				width: "100%",
				height: "auto",
			},
		},
		"& a": {
			textDecoration: "none",
		},
		"& .top-layer": {
			gap: "calc(var(--flex-gap))",
			justifyContent: "space-between",
		},
		"& .top-layer-item": {
			gap: "calc(var(--flex-gap)/2)",
			"& .icon-stack": {
				flexDirection: "row",
				gap: "calc(var(--flex-gap)/4)",
				"& .icon-box": { display: "flex", overflow: "hidden" },
			},
			"& .references-list, & .items-list": {
				gap: "calc(var(--flex-gap)/4)",
			},
		},
		[theme.breakpoints.up(200)]: {
			"& .favicon-box": {
				"& img": {
					width: "auto",
				},
			},
		},
		[theme.breakpoints.up("laptop")]: {
			"& .top-layer": {
				flexDirection: "row",
				gap: "calc(var(--flex-gap) * 2)",
			},
			"& .top-layer-item": {
				flex: 0.15,
				"&.far-left": {
					flex: 0.4,
				},
				"&.far-right": {
					alignItems: "flex-end",
					"& .items-list": {
						alignItems: "inherit",
					},
				},
			},
			"& .bottom-layer": {
				alignItems: "center",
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

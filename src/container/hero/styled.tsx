import { Stack, styled } from "@mui/material";
import heroTopLayerBg from "../../asset/image/header-bg.png";

export const HeroWrapper = styled(Stack)(({ theme }) => {
	return {
		background: "var(--shiny-black-color)",
		"& .top-layer": {
			backgroundSize: "cover",
			backgroundRepeat: "no-repeat",
			backgroundPosition: "top center",
			backgroundImage: `url(${heroTopLayerBg})`,
			"& .top-layer-content": {
				gap: "calc(var(--flex-gap))",
				padding: "calc(var(--basic-padding))",
			},
		},
		"& .bottom-layer": {
			padding: "calc(var(--basic-padding))",
		},
		"& .snap-shot-box": {
			"& img": {
				width: "100%",
				height: "auto",
			},
		},
		"& .announcement": {
			overflow: "hidden",
			flexDirection: "row",
			borderRadius: "200px",
			gap: "calc(var(--flex-gap)/2)",
			padding: "calc(var(--basic-padding)/4)",
			backgroundColor: "var(--announcement-bg-color)",
		},
		"& .heading-area": {
			overflow: "hidden",
			gap: "calc(var(--flex-gap)/2)",
		},
		"& .call-to-action-buttons": {
			overflow: "hidden",
			justifyContent: "center",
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
			"& .top-layer": {
				"& .top-layer-content": {
					alignItems: "center",
				},
			},
			"& .announcement": {
				maxWidth: "22rem",
			},
			"& .call-to-action-buttons": {
				flexDirection: "row",
				"& .get-started-button, & .book-demo-button": {
					width: "auto",
				},
			},
		},
		[theme.breakpoints.up("tablet")]: {
			"& .top-layer": {
				alignItems: "center",
				"& .top-layer-content": {
					maxWidth: "30rem",
				},
			},
			"& .announcement": {
				maxWidth: "unset",
			},
		},
		[theme.breakpoints.up("laptop")]: {
			"& .top-layer": {
				"& .top-layer-content": {
					maxWidth: "45rem",
				},
			},
		},
		[theme.breakpoints.up("desktop")]: {
			"& .top-layer": {
				"& .top-layer-content": {
					padding: "calc(var(--basic-padding)) calc(var(--basic-padding) * 2)",
				},
			},
			"& .bottom-layer": {
				padding: "calc(var(--basic-padding)) calc(var(--basic-padding) * 2)",
			},
		},
		[theme.breakpoints.up("xl")]: {
			"& .top-layer": {
				"& .top-layer-content": {
					padding:
						"calc(var(--basic-padding)) calc(var(--basic-padding) * 3.75)",
				},
			},
			"& .bottom-layer": {
				padding: "calc(var(--basic-padding)) calc(var(--basic-padding) * 3.75)",
			},
		},
	};
});

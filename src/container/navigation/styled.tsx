import { useContext } from "react";
import { AppContext } from "../../context";
import { Stack, styled } from "@mui/material";

export const NavigationWrapper = styled(Stack)<{ variant: "light" | "dark" }>(
	({ theme, variant }) => {
		const { openMenu } = useContext(AppContext);
		return {
			background:
				variant === "dark" ? "var(--shiny-black-color)" : "var(--light-color)",
			gap: "calc(var(--flex-gap)/4)",
			flexDirection: "row",
			alignItems: "center",
			justifyContent: "space-between",
			padding: "calc(var(--basic-padding)/2) calc(var(--basic-padding))",
			minHeight: "var(--mobile-nav-height)",
			boxSizing: "border-box",
			"& .favicon-box": {
				overflow: "hidden",
				"& img": {
					width: "100%",
					height: "auto",
					cursor: "pointer",
				},
			},
			"& .nav-links": {
				display: openMenu ? "flex" : "none",
				gap: "calc(var(--flex-gap))",
				position: "absolute",
				top: "var(--mobile-nav-height)",
				left: 0,
				right: 0,
				padding: "calc(var(--basic-padding)/2) calc(var(--basic-padding))",
				background:
					variant === "dark"
						? "var(--shiny-black-color)"
						: "var(--light-color)",
				height: "-webkit-fill-available",
				zIndex: 10,
			},
			"& a": {
				textDecoration: "none",
			},
			"& .menu-button-box": {
				border: "2px solid var(--primary-color)",
				borderRadius: "8px",
				padding: "calc(var(--basic-padding)/8)",
				display: "flex",
				justifyContent: "center",
				overflow: "hidden",
			},
			"& .call-to-action-buttons": {
				gap: "calc(var(--flex-gap)/2)",
				display: openMenu ? "flex" : "none",
				justifyContent: "center",
				position: "absolute",
				top: "calc(var(--mobile-nav-height) + calc(1.2rem * 5) + calc(var(--flex-gap) * 6))", //{mobile_nav_height + cumulative_height_of_nav_link_items + cumulative_height_of_flex_gaps}
				left: 0,
				right: 0,
				padding: "0 calc(var(--basic-padding)) var(--basic-padding)",
				overflow: "hidden",
				zIndex: 10,
				"& .sign-up-button, & .sign-in-button": {
					width: "-webkit-fill-available",
					overflow: "hidden",
					marginLeft: "auto",
					marginRight: "auto",
					"& button": {
						width: "100%",
					},
				},
			},
			[theme.breakpoints.up(280)]: {
				"& .call-to-action-buttons": {
					"& .sign-up-button, & .sign-in-button": {
						width: "200px",
					},
				},
			},
			[theme.breakpoints.up("laptop")]: {
				"& .nav-links": {
					display: "flex",
					flexDirection: "row",
					gap: "calc(var(--flex-gap)/4)",
					position: "static",
					padding: "calc(var(--basic-padding)/6) calc(var(--basic-padding)/3)",
					height: "auto",
					background:
						variant === "dark"
							? "var(--shiny-black-color)"
							: "var(--light-color)",
				},
				"& .menu-button-box": {
					display: "none",
				},
				"& .call-to-action-buttons": {
					padding: 0,
					display: "flex",
					position: "static",
					flexDirection: "row",
					"& .sign-up-button, & .sign-in-button": {
						width: "auto",
						marginLeft: "unset",
						marginRight: "unset",
					},
				},
			},
			[theme.breakpoints.up("desktop")]: {
				padding: "calc(var(--basic-padding)/2) calc(var(--basic-padding) * 2)",
				"& .nav-links": {
					gap: "calc(var(--flex-gap)/2)",
				},
			},
			[theme.breakpoints.up("xl")]: {
				padding:
					"calc(var(--basic-padding)/2) calc(var(--basic-padding) * 3.75)",
			},
		};
	}
);

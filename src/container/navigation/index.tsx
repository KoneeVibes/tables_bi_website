import { Box, IconButton, Stack, Typography } from "@mui/material";
import { NavigationWrapper } from "./styled";
import logoDarkBg from "../../asset/image/logo-dark-bg-variant.svg";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../../context";
import { navLinks } from "../../config";
import { HashLink } from "react-router-hash-link";
import type { NavigationPropsType } from "../../type/container.type";
import { BaseButton } from "../../component/button/styled";
import MenuIcon from "@mui/icons-material/Menu";

export const Navigation: React.FC<NavigationPropsType> = ({
	theme = "dark",
}) => {
	const APP_URL = import.meta.env.VITE_APPLICATION_URL;

	const navigate = useNavigate();
	const { openMenu, setOpenMenu } = useContext(AppContext);

	const handleLogoClick = () => {
		setOpenMenu(false);
		return navigate("/");
	};

	const handleNavigate = (
		e: React.MouseEvent<HTMLButtonElement, MouseEvent>,
		url: string
	) => {
		e.stopPropagation();
		switch (url) {
			case "/signin":
				window.open(APP_URL, "_self");
				break;
			case "/signup":
				window.open(`${APP_URL}${url}`, "_self");
				break;
			default:
				break;
		}
		return;
	};

	return (
		<NavigationWrapper variant={theme}>
			<Box component={"div"} className="favicon-box">
				<img src={logoDarkBg} alt="logo" onClick={handleLogoClick} />
			</Box>
			<Stack className="nav-links">
				{navLinks.map((navLink, index) => {
					return (
						<HashLink
							key={index}
							to={navLink.url}
							smooth={true}
							onClick={() => setOpenMenu(false)}
						>
							<Typography
								variant="subtitle1"
								fontFamily={"Inter"}
								fontWeight={500}
								fontSize={{ mobile: 16 }}
								lineHeight={"normal"}
								sx={{
									cursor: "pointer",
									textAlign: { mobile: "center", laptop: "left" },
									color:
										theme === "light"
											? "var(--dark-color)"
											: "var(--light-color)",
								}}
							>
								{navLink.name}
							</Typography>
						</HashLink>
					);
				})}
			</Stack>
			<Stack className="call-to-action-buttons">
				<Box component={"div"} className="sign-in-button">
					<BaseButton
						disableElevation
						variant="contained"
						bgcolor="var(--light-color)"
						colour="var(--form-header-color)"
						border={
							theme === "light" ? "var(--form-label-border-color)" : "none"
						}
						onClick={(e) => handleNavigate(e, "/signin")}
					>
						<Typography
							variant={"button"}
							fontFamily={"inherit"}
							fontWeight={"inherit"}
							fontSize={{ mobile: 15, laptop: 12, desktop: 15 }}
							lineHeight={"inherit"}
							color={"inherit"}
							textTransform={"inherit"}
						>
							Sign In
						</Typography>
					</BaseButton>
				</Box>
				<Box component={"div"} className="sign-up-button">
					<BaseButton
						disableElevation
						variant="contained"
						onClick={(e) => handleNavigate(e, "/signup")}
					>
						<Typography
							variant={"button"}
							fontFamily={"inherit"}
							fontWeight={"inherit"}
							fontSize={{ mobile: 15, laptop: 12, desktop: 15 }}
							lineHeight={"inherit"}
							color={"inherit"}
							textTransform={"inherit"}
						>
							Start For Free
						</Typography>
					</BaseButton>
				</Box>
			</Stack>
			<Box component={"div"} className="menu-button-box">
				<IconButton
					size="large"
					color="inherit"
					aria-label="menu"
					sx={{
						color: "var(--primary-color)",
						padding: 0,
					}}
					onClick={() => setOpenMenu(!openMenu)}
				>
					<MenuIcon />
				</IconButton>
			</Box>
		</NavigationWrapper>
	);
};

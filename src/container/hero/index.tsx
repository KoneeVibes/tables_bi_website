import { HeroWrapper } from "./styled";
import { Box, Stack, Typography } from "@mui/material";
import rocketImg from "../../asset/image/announcement-rocket.svg";
import snapshot from "../../asset/image/connection-snapshot.png";
import { BaseButton } from "../../component/button/styled";

export const Hero = () => {
	const APP_URL = import.meta.env.VITE_APPLICATION_URL;

	const handleCallToActionClick = (
		e: React.MouseEvent<HTMLButtonElement, MouseEvent>,
		action: string
	) => {
		e.stopPropagation();
		switch (action) {
			case "get-started":
				window.open(APP_URL, "_self");
				break;
			case "book-demo":
				document
					.getElementById("pricing")
					?.scrollIntoView({ behavior: "smooth" });
				break;
			default:
				break;
		}
		return;
	};
	return (
		<HeroWrapper>
			<Stack className="top-layer">
				<Stack className="top-layer-content">
					<Stack className="announcement">
						<Stack
							direction={"row"}
							alignItems={"center"}
							borderRadius={"inherit"}
							bgcolor={"var(--light-color)"}
							gap={"calc(var(--flex-gap)/4)"}
							padding={"inherit"}
							overflow={"hidden"}
						>
							<Box
								sx={{
									overflow: "hidden",
									borderRadius: "50%",
									padding: "calc(var(--basic-padding)/4)",
									backgroundColor: "var(--primary-color)",
								}}
							/>
							<Box overflow={"hidden"}>
								<Typography
									variant="subtitle1"
									fontFamily={"Inter"}
									fontWeight={500}
									fontSize={{ mobile: 16 }}
									lineHeight={"normal"}
									color={"var(--dark-color)"}
								>
									New
								</Typography>
							</Box>
						</Stack>
						<Stack
							direction={"row"}
							overflow={"hidden"}
							alignItems={"center"}
							gap={"calc(var(--flex-gap)/4)"}
						>
							<Box overflow={"hidden"}>
								<Typography
									variant="subtitle2"
									fontFamily={"Inter"}
									fontWeight={500}
									fontSize={{ mobile: 16 }}
									lineHeight={"normal"}
									color={"var(--light-color)"}
								>
									TablesBI Beta is now live – Try it today
								</Typography>
							</Box>
							<Box display={"flex"} overflow={"hidden"}>
								<img src={rocketImg} alt={"Rocket Img"} />
							</Box>
						</Stack>
					</Stack>
					<Stack className="heading-area">
						<Box>
							<Typography
								variant="h1"
								fontFamily={"Inter"}
								fontWeight={700}
								fontSize={{ mobile: 24, tablet: 36, desktop: 42, xl: 52 }}
								textAlign={"center"}
								lineHeight={"normal"}
								whiteSpace={"normal"}
								color={"var(--light-color)"}
							>
								Explore and Analyze Your Database Without Writing a Single Line
								of Code
							</Typography>
						</Box>
						<Box>
							<Typography
								variant="body1"
								fontFamily={"Inter"}
								fontWeight={500}
								fontSize={{ mobile: 16, desktop: 20 }}
								lineHeight={"normal"}
								textAlign={"center"}
								whiteSpace={"normal"}
								color={"var(--footer-body-color)"}
							>
								TablesBI connects directly to your relational databases and lets
								you explore tables, filter data, join relationships, and export
								insights — all through a clean, no-code interface built for
								business users.
							</Typography>
						</Box>
					</Stack>
					<Stack className="call-to-action-buttons">
						<Box component={"div"} className="get-started-button">
							<BaseButton
								disableElevation
								variant="contained"
								onClick={(e) => handleCallToActionClick(e, "get-started")}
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
									Get Started Now
								</Typography>
							</BaseButton>
						</Box>
						<Box component={"div"} className="book-demo-button">
							<BaseButton
								disableElevation
								variant="contained"
								bgcolor="var(--light-color)"
								colour="var(--form-header-color)"
								onClick={(e) => handleCallToActionClick(e, "book-demo")}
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
									See pricing
								</Typography>
							</BaseButton>
						</Box>
					</Stack>
				</Stack>
			</Stack>
			<Stack className="bottom-layer">
				<Box component={"div"} className="snap-shot-box">
					<img src={snapshot} alt="connection snapshot" />
				</Box>
			</Stack>
		</HeroWrapper>
	);
};

import { Box, Grid, Stack, Typography } from "@mui/material";
import { WhyExploreWrapper } from "./styled";
import { reasonsToExplore } from "../../config";

export const WhyExplore = () => {
	return (
		<WhyExploreWrapper>
			<Stack className="section-heading">
				<Stack className="heading-content">
					<Stack className="heading-content-caption">
						<Box overflow={"hidden"}>
							<Typography
								variant="subtitle1"
								fontFamily={"Inter"}
								fontWeight={500}
								fontSize={{ mobile: 16 }}
								lineHeight={"normal"}
								color={"var(--primary-color)"}
							>
								Why Explore?
							</Typography>
						</Box>
					</Stack>
				</Stack>
				<Box>
					<Typography
						variant="h2"
						fontFamily={"Inter"}
						fontWeight={600}
						fontSize={{ mobile: 24, laptop: 32 }}
						lineHeight={"normal"}
						color={"var(--form-header-color)"}
						whiteSpace={"normal"}
						textAlign={"center"}
					>
						Exploring Your Database Shouldn't Be Any Harder
					</Typography>
				</Box>
				<Box>
					<Typography
						variant="body1"
						fontFamily={"Inter"}
						fontWeight={500}
						fontSize={{ mobile: 16 }}
						lineHeight={"normal"}
						whiteSpace={"normal"}
						textAlign={"center"}
						color={"var(--subtitle-grey-color)"}
					>
						TablesBI makes database access and analysis simple for everyone — no
						coding, no SQL, no bottlenecks. Just clarity.
					</Typography>
				</Box>
			</Stack>
			<Grid
				container
				component={"div"}
				width={"-webkit-fill-available"}
				spacing={"calc(var(--flex-gap)/2)"}
			>
				{reasonsToExplore.map((reason, index) => {
					return (
						<Grid
							key={index}
							sx={{ display: "flex" }}
							size={{ mobile: 12, miniTablet: 6, tablet: 4 }}
						>
							<Stack key={index} className="reason-item">
								<Box component={"div"} className="icon-box">
									<img src={reason.icon} alt={reason.title} />
								</Box>
								<Box>
									<Typography
										variant="h3"
										fontFamily={"Inter"}
										fontWeight={600}
										fontSize={{ mobile: 20 }}
										lineHeight={"normal"}
										color={"var(--form-header-color)"}
										whiteSpace={"normal"}
									>
										{reason.title}
									</Typography>
								</Box>
								<Box>
									<Typography
										variant="body1"
										fontFamily={"Inter"}
										fontWeight={500}
										fontSize={{ mobile: 14 }}
										lineHeight={"normal"}
										whiteSpace={"normal"}
										color={"var(--subtitle-grey-color)"}
										marginBlockStart={"calc(var(--basic-margin)/4)"}
									>
										{reason.body}
									</Typography>
								</Box>
							</Stack>
						</Grid>
					);
				})}
			</Grid>
		</WhyExploreWrapper>
	);
};

import { Box, Grid, Stack, Typography } from "@mui/material";
import { FeaturesWrapper } from "./styled";
import crownIcon from "../../asset/icon/crown-icon.svg";
import { otherFeatures, supportedDataSources } from "../../config";

export const Features = () => {
	return (
		<FeaturesWrapper id="features">
			<Stack className="section-heading">
				<Stack className="heading-content">
					<Stack className="heading-content-caption">
						<Box display={"flex"} overflow={"hidden"}>
							<img src={crownIcon} alt="crown icon" />
						</Box>
						<Box overflow={"hidden"}>
							<Typography
								variant="subtitle1"
								fontFamily={"Inter"}
								fontWeight={500}
								fontSize={{ mobile: 16 }}
								lineHeight={"normal"}
								color={"var(--primary-color)"}
							>
								TablesBI Key Features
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
						Powerful Business Intelligence, No Code Required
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
						Empower your team to explore relational databases, analyze data, and
						uncover insights — all through a clean, intuitive interface built
						for decision-makers.
					</Typography>
				</Box>
			</Stack>
			<Stack className="section-body">
				<Stack className="data-exploration">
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
							Data Exploration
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
						>
							Get instant access to all your connected database tables. View
							columns, preview data, and understand table relationships
							automatically — no SQL needed.
						</Typography>
					</Box>
					<Grid container component={"div"} spacing={"calc(var(--flex-gap)/4)"}>
						{supportedDataSources.map((source, index) => (
							<Grid
								key={index}
								overflow={"hidden"}
								size={{ mobile: 12, miniTablet: 4 }}
							>
								<Box component={"div"} className="datasource-icon-box">
									<img src={source.icon} alt="Datasource Icon" />
								</Box>
							</Grid>
						))}
					</Grid>
				</Stack>
				<Grid container component={"div"} spacing={"calc(var(--flex-gap)/4)"}>
					{otherFeatures.map((feature, index) => {
						return (
							<Grid
								key={index}
								sx={{ display: "flex" }}
								size={{ mobile: 12, miniTablet: 6, tablet: 4 }}
							>
								<Stack key={index} className="other-feature-item">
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
											{feature.title}
										</Typography>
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
											{feature.body}
										</Typography>
									</Box>
									<Box component={"div"} className="thumbnail-box">
										<img src={feature.thumbnail} alt={feature.title} />
									</Box>
								</Stack>
							</Grid>
						);
					})}
				</Grid>
			</Stack>
		</FeaturesWrapper>
	);
};

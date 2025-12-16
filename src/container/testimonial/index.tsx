import { Box, Grid, Stack, Typography } from "@mui/material";
import { TestimonialWrapper } from "./styled";
import { testimonies } from "../../config";
// import defaultAvatar from "../../asset/image/dummy-user-img.png";

export const Testimonial = () => {
	return (
		<TestimonialWrapper id="testimonial">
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
								color={"var(--light-color)"}
							>
								Our Customers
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
						color={"var(--light-color)"}
						whiteSpace={"normal"}
						textAlign={"center"}
					>
						What Our Business Teams Are Saying
					</Typography>
				</Box>
				<Box>
					<Typography
						variant="body1"
						fontFamily={"Inter"}
						fontWeight={500}
						fontSize={{ mobile: 16 }}
						lineHeight={"normal"}
						color={"var(--light-color)"}
						whiteSpace={"normal"}
						textAlign={"center"}
					>
						Strong collaboration starts with clear insights. Here’s how TablesBI
						is helping teams explore data faster, make better decisions, and
						eliminate SQL bottlenecks.
					</Typography>
				</Box>
			</Stack>
			<Box className="section-body">
				<Grid container component={"div"} spacing={"calc(var(--flex-gap)/2)"}>
					{testimonies.map((testimony, index) => {
						return (
							<Grid
								key={index}
								sx={{ display: "flex" }}
								size={{ mobile: 12, tablet: 6, laptop: 4 }}
							>
								<Stack className="testimony-item">
									<Box component={"div"} className="customer-testimony">
										<Typography
											variant="body1"
											fontFamily={"Inter"}
											fontWeight={500}
											fontSize={{ mobile: 14 }}
											lineHeight={"normal"}
											color={"var(--form-header-color)"}
											whiteSpace={"normal"}
										>
											{testimony.message}
										</Typography>
									</Box>
									<Stack className="customer-detail">
										<Stack>
											<Box>
												<Typography
													variant="subtitle1"
													fontFamily={"Inter"}
													fontWeight={600}
													fontSize={{ mobile: 16 }}
													lineHeight={"normal"}
													color={"var(--form-header-color)"}
													whiteSpace={"normal"}
												>
													{testimony.customer}
												</Typography>
											</Box>
											<Box>
												<Typography
													variant="body1"
													fontFamily={"Inter"}
													fontWeight={500}
													fontSize={{ mobile: 14 }}
													lineHeight={"normal"}
													color={"var(--subtitle-grey-color)"}
													whiteSpace={"normal"}
												>
													{testimony.jobTitle}
												</Typography>
											</Box>
										</Stack>
										{/* <Box overflow={"hidden"}>
											<img src={defaultAvatar} alt={"check icon"} />
										</Box> */}
									</Stack>
								</Stack>
							</Grid>
						);
					})}
				</Grid>
			</Box>
		</TestimonialWrapper>
	);
};

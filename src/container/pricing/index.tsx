import { Box, Grid, Stack, Typography } from "@mui/material";
import { PricingWrapper } from "./styled";
import { plans } from "../../config";
import checkIcon from "../../asset/icon/check-icon.svg";
import { BaseButton } from "../../component/button/styled";

export const Pricing = () => {
	const APP_URL = import.meta.env.VITE_APPLICATION_URL;

	const handleNavigateToPricing = (
		e: React.MouseEvent<HTMLButtonElement, MouseEvent>,
		planId: string
	) => {
		e.stopPropagation();
		switch (planId) {
			case "Basic Plan":
			case "Pro Plan":
			case "Enterprise Plan":
				window.open(APP_URL, "_self");
				break;
			default:
				break;
		}
		return;
	};
	return (
		<PricingWrapper id="pricing">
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
								Our Plans & Pricing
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
						Flexible plans for every stage of your data analysis journey.
					</Typography>
				</Box>
				{/* Probably have a stack here that allows toggling plan period and currency */}
			</Stack>
			<Box className="section-body">
				<Grid container component={"div"} spacing={"calc(var(--flex-gap)/2)"}>
					{plans.map((plan, index) => {
						return (
							<Grid
								key={index}
								sx={{ display: "flex" }}
								size={{ mobile: 12, laptop: 6, xl: 4 }}
							>
								<Stack className="plan-item">
									<Stack gap={"calc(var(--flex-gap)/2)"} overflow={"hidden"}>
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
												{plan.title}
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
												{plan.body}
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
												Seats: {plan.seats}
											</Typography>
										</Box>
										{/* <Box>
											<Typography
												variant="body1"
												fontFamily={"Inter"}
												fontWeight={500}
												fontSize={{ mobile: 20 }}
												lineHeight={"normal"}
												whiteSpace={"normal"}
												color={"var(--form-header-color)"}
											>
												<Typography
													component={"span"}
													fontFamily={"inherit"}
													fontWeight={600}
													fontSize={32}
													lineHeight={"inherit"}
													color="inherit"
													whiteSpace={"inherit"}
												>
													{plan.fee}
												</Typography>{" "}
												per{" "}
												<Typography
													component={"span"}
													fontFamily={"inherit"}
													fontWeight={"inherit"}
													fontSize={"inherit"}
													lineHeight={"inherit"}
													color="inherit"
													whiteSpace={"inherit"}
												>
													{plan.period}
												</Typography>
											</Typography>
										</Box> */}
										<Stack className="plan-benefits">
											{plan.benefits.map((benefit, index) => {
												return (
													<Stack key={index} className="benefit-item">
														<Box component={"div"} className="icon-box">
															<img src={checkIcon} alt={"check icon"} />
														</Box>
														<Box overflow={"hidden"}>
															<Typography
																variant="body1"
																fontFamily={"Inter"}
																fontWeight={400}
																fontSize={{
																	mobile: 14,
																}}
																lineHeight={"normal"}
																whiteSpace={"normal"}
																color={"var(--form-header-color)"}
															>
																{benefit}
															</Typography>
														</Box>
													</Stack>
												);
											})}
										</Stack>
									</Stack>
									<Box component={"div"} className="get-started-button">
										<BaseButton
											radius="10px"
											disableElevation
											variant="contained"
											onClick={(e) =>
												handleNavigateToPricing(e, `${plan.title}`)
											}
										>
											<Typography
												variant={"button"}
												fontFamily={"inherit"}
												fontWeight={"inherit"}
												fontSize={{ mobile: 15, laptop: 12, desktop: 15 }}
												lineHeight={"inherit"}
												color={"inherit !important"}
												textTransform={"inherit"}
											>
												Get Started
											</Typography>
										</BaseButton>
									</Box>
								</Stack>
							</Grid>
						);
					})}
				</Grid>
			</Box>
		</PricingWrapper>
	);
};

import { Box, IconButton, Stack, Typography } from "@mui/material";
import { FAQWrapper } from "./styled";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";
import { qanda } from "../../config";
import { useEffect } from "react";

export const FAQ = () => {
	useEffect(() => {
		const toggleButtons = Array.from(
			document.getElementsByClassName("toggle-button")
		) as HTMLElement[];
		const toggleOpenButtons = Array.from(
			document.getElementsByClassName("toggle-open-icon")
		) as HTMLElement[];
		const toggleCloseButtons = Array.from(
			document.getElementsByClassName("toggle-close-icon")
		) as HTMLElement[];
		const answers = Array.from(
			document.getElementsByClassName("faq-answer-box")
		) as HTMLElement[];
		//default to display the first answer
		answers[0].classList.add("show");
		toggleOpenButtons[0].classList.add("show");
		toggleCloseButtons[0].classList.add("hide");
		toggleButtons.forEach((toggleButton, i) => {
			toggleButton.addEventListener("click", function () {
				answers.forEach((answer) => {
					answer.classList.remove("show");
				});
				toggleOpenButtons.forEach((openButton) => {
					openButton.classList.remove("show");
				});
				toggleCloseButtons.forEach((closeButton) => {
					closeButton.classList.remove("hide");
				});
				answers[i].classList.add("show");
				toggleOpenButtons[i].classList.add("show");
				toggleCloseButtons[i].classList.add("hide");
			});
		});
	}, []);
	return (
		<FAQWrapper id="faq">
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
								Frequently Asked Questions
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
						Some frequently asked questions by our users
					</Typography>
				</Box>
				<Box>
					<Typography
						variant="body1"
						fontFamily={"Inter"}
						fontWeight={500}
						fontSize={{ mobile: 16 }}
						lineHeight={"normal"}
						color={"var(--subtitle-grey-color)"}
						whiteSpace={"normal"}
						textAlign={"center"}
					>
						Find answers to common questions about TablesBI. For additional
						support, send a mail to our contact address to submit your question
						directly.
					</Typography>
				</Box>
			</Stack>
			<Stack className="section-body">
				{qanda.map((entry, index) => {
					return (
						<Stack key={index} className="qanda-item">
							<Stack
								direction={{ mobile: "row" }}
								className="faq-question-stack"
							>
								<Box overflow={"hidden"}>
									<Typography
										variant="subtitle1"
										fontFamily={"Inter"}
										fontWeight={500}
										fontSize={{ mobile: 16 }}
										lineHeight={"normal"}
										whiteSpace={"normal"}
										color="var(--form-header-color)"
										sx={{
											WebkitLineClamp: 2,
											display: "-webkit-box",
											WebkitBoxOrient: "vertical",
										}}
									>
										{entry.question}
									</Typography>
								</Box>
								<Box flexShrink={0}>
									<IconButton
										size="large"
										aria-label="menu"
										className="toggle-button"
									>
										<KeyboardArrowUp className="toggle-open-icon" />
										<KeyboardArrowDown className="toggle-close-icon" />
									</IconButton>
								</Box>
							</Stack>
							<Box className="faq-answer-box">
								<Typography
									variant="body1"
									fontFamily={"Inter"}
									fontWeight={500}
									fontSize={{ mobile: 14 }}
									lineHeight={"normal"}
									whiteSpace={"normal"}
									color="var(--subtitle-grey-color)"
								>
									{entry.answer}
								</Typography>
							</Box>
						</Stack>
					);
				})}
			</Stack>
		</FAQWrapper>
	);
};

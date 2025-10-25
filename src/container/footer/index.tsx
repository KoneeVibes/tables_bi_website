import { Box, Stack, Typography } from "@mui/material";
import { FooterWrapper } from "./styled";
import logoDarkBg from "../../asset/image/logo-dark-bg-variant.svg";
import {
	footerReferences,
	otherFooterItems,
	socialMediaIcons,
} from "../../config";
import { HashLink } from "react-router-hash-link";

export const Footer = () => {
	return (
		<FooterWrapper>
			<Stack className="top-layer">
				<Stack className="top-layer-item far-left">
					<Box component={"div"} className="favicon-box">
						<img src={logoDarkBg} alt="logo" />
					</Box>
					<Box>
						<Typography
							variant="body1"
							fontFamily={"Inter"}
							fontWeight={400}
							fontSize={{ mobile: 14 }}
							lineHeight={"normal"}
							color={"var(--footer-body-color)"}
							whiteSpace={"normal"}
						>
							Welcome to TablesBI, your no-code partner for effortless business
							intelligence. TablesBI empowers teams to explore, analyze, and
							extract insights from relational databases—without writing a
							single line of SQL. From table discovery to filters, joins, and
							exports, TablesBI simplifies data for faster, smarter decisions.
						</Typography>
					</Box>
				</Stack>
				{footerReferences.map((reference, index) => {
					return (
						<Stack key={index} className="top-layer-item">
							<Box>
								<Typography
									variant="subtitle1"
									fontFamily={"Inter"}
									fontWeight={500}
									fontSize={{ mobile: 16 }}
									lineHeight={"normal"}
									color={"var(--light-color)"}
								>
									{reference.category}
								</Typography>
							</Box>
							<Stack className="references-list">
								{reference.items.map((item, index) => {
									return (
										<HashLink key={index} to={item.url} smooth={true}>
											<Typography
												variant="caption"
												fontFamily={"Inter"}
												fontWeight={400}
												fontSize={{ mobile: 14 }}
												lineHeight={"normal"}
												display={"inline-block"}
												whiteSpace={"normal"}
												width={"-webkit-fill-available"}
												color={"var(--footer-body-color)"}
											>
												{item.title}
											</Typography>
										</HashLink>
									);
								})}
							</Stack>
						</Stack>
					);
				})}
				<Stack className="top-layer-item far-right">
					<Stack className="icon-stack">
						{socialMediaIcons.map((icon, index) => {
							return (
								<Box key={index} component={"div"} className="icon-box">
									<img src={icon.icon} alt={icon.name} />
								</Box>
							);
						})}
					</Stack>
					<Stack className="items-list">
						{otherFooterItems.map((item, index) => {
							return (
								<Box key={index}>
									<Typography
										variant="caption"
										fontFamily={"Inter"}
										fontWeight={400}
										fontSize={{ mobile: 14 }}
										lineHeight={"normal"}
										display={"inline-block"}
										whiteSpace={"normal"}
										textAlign={{ laptop: "right" }}
										width={"-webkit-fill-available"}
										color={"var(--footer-body-color)"}
									>
										{item}
									</Typography>
								</Box>
							);
						})}
					</Stack>
				</Stack>
			</Stack>
			<Stack className="bottom-layer">
				<Box>
					<Typography
						variant="caption"
						fontFamily={"Inter"}
						fontWeight={400}
						fontSize={{ mobile: 14 }}
						lineHeight={"normal"}
						display={"inline-block"}
						whiteSpace={"normal"}
						color={"var(--light-color)"}
					>
						© 2025 TablesBI. All rights reserved.
					</Typography>
				</Box>
			</Stack>
		</FooterWrapper>
	);
};

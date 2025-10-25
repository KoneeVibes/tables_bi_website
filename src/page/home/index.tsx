import { FAQ } from "../../container/FAQ";
import { Features } from "../../container/features";
import { Hero } from "../../container/hero";
import { Insights } from "../../container/insights";
import { Pricing } from "../../container/pricing";
import { Testimonial } from "../../container/testimonial";
import { WhyExplore } from "../../container/whyexplore";
import { AppLayout } from "../../layout";
import { HomeWrapper } from "./styled";

export const Home = () => {
	return (
		<AppLayout theme="dark">
			<HomeWrapper>
				<Hero />
				<Features />
				<WhyExplore />
				<Pricing />
				<Testimonial />
				<FAQ />
				<Insights />
			</HomeWrapper>
		</AppLayout>
	);
};

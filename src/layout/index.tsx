import { AppLayoutWrapper } from "./styled";
import { Footer } from "../container/footer";
import { Navigation } from "../container/navigation";
import type { AppLayoutPropsType } from "../type/layout.type";

export const AppLayout: React.FC<AppLayoutPropsType> = ({
	children,
	theme,
}) => {
	return (
		<AppLayoutWrapper>
			<Navigation theme={theme} />
			{children}
			<Footer />
		</AppLayoutWrapper>
	);
};

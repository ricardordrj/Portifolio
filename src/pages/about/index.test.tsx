import { render, screen } from "@testing-library/react";
import About from ".";

interface User {
    login: string;
    name: string;
    avatar_url: string;
}

const userInfo: User = {
    login: "johnDue",
    name: "Jane Doe",
    avatar_url: "/image.jpg",
};

describe("About", () => {
    it("should render login correctly", () => {
        render(<About {...userInfo} />);
        expect(screen.getByText(userInfo.login)).toBeInTheDocument();
    });
    it("Should render user name correctly", () => {
        render(<About {...userInfo} />);
        expect(screen.getByText(userInfo.name)).toBeInTheDocument();
    });

    it("Should render image alt correctly", () => {
        render(<About {...userInfo} />);

        const logo = screen.getByRole("img");
        expect(logo).toHaveAttribute("alt", "avatar do usuário");
    });
    it("should render fallback text when name wasnt passed", () => {
        const params = {
            ...userInfo,
            name: "",
        };
        render(<About {...params} />);

        expect(
            screen.getByText("Falha ao buscar as informações")
        ).toBeInTheDocument();
    });
});

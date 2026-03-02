import { render, screen } from "@testing-library/react";
import BaseLayout from ".";

const strTitle = "hello world!";
const BaseLayoutComponent = (str: string | null, defaultTitle = true) => (
  <BaseLayout title={str || ""} defaultTitle={defaultTitle}>
    <p>children</p>
  </BaseLayout>
);

describe("BaseLayout", () => {
  it("Render title when passed", () => {
    render(BaseLayoutComponent(strTitle));
    expect(screen.getByText(`⌈ ${strTitle} ⌋`)).toBeInTheDocument();
  });

  it("Render default title when not passed", () => {
    render(BaseLayoutComponent(null));
    expect(
      screen.getByText("⌈ Wired Site For Weird People ⌋")
    ).toBeInTheDocument();
  });
  it("Render children component", () => {
    const { getByText } = render(BaseLayoutComponent(strTitle));
    expect(getByText("children")).toBeInTheDocument();
  });

  it("Render structure", () => {
    render(BaseLayoutComponent(strTitle));
    const root = screen.getByRole("root");
    const parent = screen.getByTestId("parent");
    const child = screen.getByTestId("children");

    expect(root).toContainElement(parent);
    expect(parent).toContainElement(child);
    expect(child).not.toContainElement(parent);
  });

  it("Should not render title when defaultTitle is false", () => {
    render(BaseLayoutComponent(strTitle, false));
    expect(screen.queryByText(`⌈ ${strTitle} ⌋`)).not.toBeInTheDocument();
  });
});

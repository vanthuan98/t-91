import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AppHeader } from "./app-header";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

function setup() {
  const user = userEvent.setup();
  render(
    <>
      <AppHeader />
      <p>Nội dung trang</p>
    </>,
  );
  return { user };
}

const mobileNav = () => screen.queryByRole("navigation", { name: "Điều hướng di động" });

describe("AppHeader mobile menu", () => {
  it("closes when clicking outside the header", async () => {
    const { user } = setup();

    await user.click(screen.getByRole("button", { name: "Mở menu" }));
    expect(mobileNav()).toBeInTheDocument();

    await user.click(screen.getByText("Nội dung trang"));
    expect(mobileNav()).not.toBeInTheDocument();
  });

  it("stays open when clicking inside the menu", async () => {
    const { user } = setup();

    await user.click(screen.getByRole("button", { name: "Mở menu" }));
    await user.click(screen.getAllByText("Sản phẩm")[1]);
    expect(mobileNav()).toBeInTheDocument();
  });

  it("closes on Escape and returns focus to the toggle", async () => {
    const { user } = setup();

    await user.click(screen.getByRole("button", { name: "Mở menu" }));
    await user.keyboard("{Escape}");
    expect(mobileNav()).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Mở menu" })).toHaveFocus();
  });
});

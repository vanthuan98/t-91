import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MainNav } from "./main-nav";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

function setup() {
  const user = userEvent.setup();
  render(
    <>
      <MainNav />
      <p>Nội dung trang</p>
    </>,
  );
  const summary = screen.getByText("Sản phẩm");
  const dropdown = summary.closest("details");
  if (!dropdown) throw new Error("Dropdown <details> not found");
  return { user, summary, dropdown };
}

describe("MainNav product dropdown", () => {
  it("closes when clicking outside", async () => {
    const { user, summary, dropdown } = setup();

    await user.click(summary);
    expect(dropdown).toHaveAttribute("open");

    await user.click(screen.getByText("Nội dung trang"));
    expect(dropdown).not.toHaveAttribute("open");
  });

  it("closes when an item is clicked", async () => {
    const { user, summary, dropdown } = setup();

    await user.click(summary);
    await user.click(screen.getByRole("link", { name: "Áo polo đồng phục" }));
    expect(dropdown).not.toHaveAttribute("open");
  });

  it("closes on Escape and returns focus to the toggle", async () => {
    const { user, summary, dropdown } = setup();

    await user.click(summary);
    await user.keyboard("{Escape}");
    expect(dropdown).not.toHaveAttribute("open");
    expect(summary).toHaveFocus();
  });
});

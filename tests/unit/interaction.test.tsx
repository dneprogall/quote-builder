import { useState } from "react";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test } from "vitest";

afterEach(cleanup);

function Probe() {
  const [label, setLabel] = useState("Start");
  return <button onClick={() => setLabel("Done")}>{label}</button>;
}

test("a synthetic control updates its accessible name on click", async () => {
  const user = userEvent.setup();
  render(<Probe />);
  const button = screen.getByRole("button", { name: "Start" });
  await user.click(button);
  expect(button.textContent).toBe("Done");
  expect(screen.getByRole("button", { name: "Done" })).toBe(button);
});

import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { NativeWindowStatus } from "./NativeWindowStatus";


describe("NativeWindowStatus", () => {
  const writeText = vi.fn().mockResolvedValue(undefined);

  beforeEach(() => {
    writeText.mockClear();
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });
  });

  it("shows that the profile runs in a native window", () => {
    render(<NativeWindowStatus profileName="Work" cdpUrl={null} />);
    expect(screen.getByText("Opened in a native window")).toBeTruthy();
    expect(screen.getByText(/Work is running directly/)).toBeTruthy();
  });

  it("reports a headless run instead of a native window", () => {
    render(<NativeWindowStatus profileName="Work" cdpUrl={null} headless />);
    expect(screen.getByText("Running headless")).toBeTruthy();
    expect(screen.getByText(/Work is running without a visible window/)).toBeTruthy();
  });

  it("copies the Manager CDP endpoint", async () => {
    render(
      <NativeWindowStatus
        profileName="Work"
        cdpUrl="/api/profiles/profile-1/cdp"
      />,
    );
    fireEvent.click(screen.getByTitle("Copy CDP endpoint URL"));
    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith(
        `${window.location.protocol}//${window.location.host}/api/profiles/profile-1/cdp`,
      );
    });
  });

  it("shows the endpoint in a modal when the copy button is clicked", () => {
    render(
      <NativeWindowStatus
        profileName="Work"
        cdpUrl="/api/profiles/profile-1/cdp"
      />,
    );
    fireEvent.click(screen.getByTitle("Copy CDP endpoint URL"));
    expect(screen.getByText("CDP endpoint URL")).toBeTruthy();
    expect(
      screen.getByDisplayValue(
        `${window.location.protocol}//${window.location.host}/api/profiles/profile-1/cdp`,
      ),
    ).toBeTruthy();
  });
});

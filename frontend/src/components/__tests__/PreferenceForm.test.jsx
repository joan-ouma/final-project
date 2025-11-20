import { render, screen, fireEvent } from "@testing-library/react";
import PreferenceForm from "../PreferenceForm";

describe("PreferenceForm", () => {
  it("submits normalized payload", () => {
    const handleSubmit = vi.fn();
    render(<PreferenceForm onSubmit={handleSubmit} loading={false} />);

    fireEvent.change(screen.getByLabelText(/Household size/i), { target: { value: "3" } });
    fireEvent.change(screen.getByLabelText(/Budget per day/i), { target: { value: "20" } });
    fireEvent.change(screen.getByLabelText(/Cuisine bias/i), { target: { value: "Nordic, Latin" } });
    fireEvent.submit(screen.getByRole("button", { name: /Generate plan/i }));

    expect(handleSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        householdSize: 3,
        budgetPerDay: 20,
        cuisineBias: ["Nordic", "Latin"]
      })
    );
  });
});

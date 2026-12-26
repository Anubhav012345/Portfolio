import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("Portfolio page", () => {
  it("renders key sections and identity", () => {
    render(<Home />);
    expect(screen.getByRole("heading", { name: "Anubhav Srivastava" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "How I work" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Experience" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Education" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Projects" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "More repositories" })).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Technical Skills" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Achievements & Certifications" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Contact" })).toBeInTheDocument();
  });

  it("includes work, school percentages, six featured projects, and four extra repositories", () => {
    render(<Home />);
    expect(screen.getByText("OTTOCLICK Products & Services Pvt. Ltd.")).toBeInTheDocument();
    expect(screen.getByText("Pranveer Singh Institute of Technology")).toBeInTheDocument();
    expect(screen.getAllByText("Gaurav Memorial International School")).toHaveLength(2);
    expect(screen.getByText("82% | CBSE Board")).toBeInTheDocument();
    expect(screen.getByText("81.16% | CBSE Board")).toBeInTheDocument();

    for (const name of [
      "Real-Time Face Recognition System",
      "Gen-Ai-Slide-Generator",
      "Breathe ESG - Emissions Data Platform",
      "Resource Usage & Billing System",
      "Visual Product Matcher",
      "Team-Task-Manager",
    ]) {
      expect(screen.getAllByText(name).length).toBeGreaterThan(0);
    }

    for (const name of ["Leetcode-", "URL-Shortner", "Unify", "Stone_Paper_Game"]) {
      expect(screen.getAllByText(name).length).toBeGreaterThan(0);
    }
    expect(screen.getByText(/420\+ folders/)).toBeInTheDocument();
    expect(screen.getByText(/Tkinter and Pillow/)).toBeInTheDocument();
    expect(screen.getByText(/JWT-based signup and login/)).toBeInTheDocument();

    for (const removed of [
      "JTG_Frontend_Assessment",
      "Team-Task-Manager-UI",
      "Anubhav012345",
    ]) {
      expect(screen.queryByText(removed)).not.toBeInTheDocument();
    }

    expect(screen.queryByText("July 2025 - October 2025")).not.toBeInTheDocument();
    expect(screen.queryByText("React")).not.toBeInTheDocument();
    expect(screen.queryByText("React.js")).not.toBeInTheDocument();

    expect(screen.getAllByRole("link", { name: "View code" })).toHaveLength(10);
    expect(screen.getAllByRole("link", { name: "Live demo" })).toHaveLength(3);
  });

  it("links resume and coding profiles", () => {
    render(<Home />);
    expect(screen.getByRole("link", { name: "View Resume" })).toHaveAttribute(
      "href",
      "/Anubhav_Srivastva_Resume.pdf",
    );
    expect(screen.getByRole("link", { name: "Download Resume" })).toHaveAttribute(
      "href",
      "/Anubhav_Srivastva_Resume.pdf",
    );
    expect(screen.getAllByRole("link", { name: "LeetCode Profile" })[0]).toHaveAttribute(
      "href",
      "https://leetcode.com/u/Anubhav_Srivastava13/",
    );
    expect(screen.getAllByRole("link", { name: "HackerRank Profile" })[0]).toHaveAttribute(
      "href",
      "https://www.hackerrank.com/profile/Anubhav_2004",
    );
    expect(screen.getByRole("link", { name: "Send an email" })).toHaveAttribute(
      "href",
      "mailto:anubhavsrivastava1302@gmail.com",
    );
  });
});

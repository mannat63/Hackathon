"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";

const industries = [
  "Technology",
  "Healthcare",
  "Finance & Banking",
  "Education",
  "Manufacturing",
  "Retail & E-commerce",
  "Media & Entertainment",
  "Transportation & Logistics",
  "Energy & Utilities",
  "Government & Public Sector",
  "Real Estate",
  "Agriculture",
  "Legal",
  "Consulting",
  "Other",
];

export function OnboardingForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    job_title: "",
    city: "",
    years_of_experience: "",
    industry: "",
    work_description: "",
    tools_used: "",
    current_role_tasks: "",
    job_alerts_enabled: false,
    weekly_learning_email: false,
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/save-profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        throw new Error("Failed to save profile");
      }

      router.push("/dashboard");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="job_title">Job Title</Label>
          <Input
            id="job_title"
            name="job_title"
            placeholder="e.g. Software Engineer"
            value={formData.job_title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="city">City</Label>
          <Input
            id="city"
            name="city"
            placeholder="e.g. San Francisco"
            value={formData.city}
            onChange={handleChange}
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="years_of_experience">Years of Experience</Label>
          <Select
            value={formData.years_of_experience}
            onValueChange={(val) =>
              setFormData((prev) => ({ ...prev, years_of_experience: val }))
            }
          >
            <SelectTrigger id="years_of_experience">
              <SelectValue placeholder="Select experience" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="0-1">0-1 years</SelectItem>
              <SelectItem value="2-4">2-4 years</SelectItem>
              <SelectItem value="5-9">5-9 years</SelectItem>
              <SelectItem value="10-14">10-14 years</SelectItem>
              <SelectItem value="15+">15+ years</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="industry">Industry</Label>
          <Select
            value={formData.industry}
            onValueChange={(val) =>
              setFormData((prev) => ({ ...prev, industry: val }))
            }
          >
            <SelectTrigger id="industry">
              <SelectValue placeholder="Select industry" />
            </SelectTrigger>
            <SelectContent>
              {industries.map((ind) => (
                <SelectItem key={ind} value={ind}>
                  {ind}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="work_description">Work Description</Label>
        <Textarea
          id="work_description"
          name="work_description"
          placeholder="Describe your current role and day-to-day responsibilities..."
          rows={4}
          value={formData.work_description}
          onChange={handleChange}
          required
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="tools_used">Tools & Technologies Used</Label>
        <Input
          id="tools_used"
          name="tools_used"
          placeholder="e.g. Python, React, Tableau, Excel"
          value={formData.tools_used}
          onChange={handleChange}
          required
        />
        <p className="text-xs text-muted-foreground">
          Separate tools with commas
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="current_role_tasks">Current Role Tasks</Label>
        <Textarea
          id="current_role_tasks"
          name="current_role_tasks"
          placeholder="List the main tasks you perform in your current role..."
          rows={3}
          value={formData.current_role_tasks}
          onChange={handleChange}
          required
        />
      </div>

      <div className="flex flex-col gap-4 rounded-lg border border-border bg-muted/50 p-4">
        <h3 className="text-sm font-medium text-foreground">
          Email Preferences
        </h3>
        <div className="flex items-center gap-3">
          <Checkbox
            id="job_alerts_enabled"
            checked={formData.job_alerts_enabled}
            onCheckedChange={(checked) =>
              setFormData((prev) => ({
                ...prev,
                job_alerts_enabled: checked === true,
              }))
            }
          />
          <Label htmlFor="job_alerts_enabled" className="text-sm font-normal">
            Send me email alerts for relevant job opportunities
          </Label>
        </div>
        <div className="flex items-center gap-3">
          <Checkbox
            id="weekly_learning_email"
            checked={formData.weekly_learning_email}
            onCheckedChange={(checked) =>
              setFormData((prev) => ({
                ...prev,
                weekly_learning_email: checked === true,
              }))
            }
          />
          <Label
            htmlFor="weekly_learning_email"
            className="text-sm font-normal"
          >
            Send me a weekly learning and reskilling digest
          </Label>
        </div>
      </div>

      {error && (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      )}

      <Button type="submit" size="lg" disabled={isSubmitting} className="mt-2">
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Saving profile...
          </>
        ) : (
          "Complete Setup & Go to Dashboard"
        )}
      </Button>
    </form>
  );
}

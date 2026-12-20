"use client";
import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import { ProjectData } from "@/types/WIProject";
import Link from "next/link";

import WIUserSelections from "@/app/wisconsin-components/WIUserSelections";
import WIResults from "@/app/wisconsin-components/WIResults";
import Instructions from "@/components/Instructions";
import { useEffect } from "react";
import FooterComp from "@/components/Footer";
import { Analytics } from "@vercel/analytics/react";

export default function ProjectForm() {

  const [showResults, setShowResults] = useState(false);

  const [projectData, setProjectData] = useState<ProjectData>({
    county_name: "",
    project_type: "Solar",

    over_30_acres: 0,
    between_10_and_30_acres: 0,
    under_10_acres: 0,

    municipality: "",
    code: "",
    tvc: "",

    grade_1: 0,
    grade_2: 0,
    grade_3: 0,
    pasture: 0,

    gross_rate: 0,
    effective_rate: 0,
    total_property_tax: 0,
    school_tax: 0,
    college_tax: 0,
    county_tax: 0,
    local_tax: 0,
    other_tax: 0,

    selected_grade: 1,
    number_of_turbines: 70,

    land_area: 700, // Update if project default assumptions change.
    inflation_rate: 0.027, // Update yearly.
    discount_rate: 0.03, // Check if update needed yearly.
    nameplate_capacity: 100, // Update if project default assumptions change.
    expected_useful_life: 30, // Update if project default assumptions change.
  });

  const [userEditedLandValue, setUserEditedLandValue] = useState(false);

  // Handle input changes.
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;

    setProjectData(prev => {
      let newData: any = { ...prev };

      if (type === "checkbox") {
        newData[name] = (e.target as HTMLInputElement).checked;
      } else if (type === "number") {
        newData[name] = Number(value);
      } else {
        newData[name] = value;
      }

      if (name === "previousPropertyClass") {
        if (value === "Agriculture") {
          newData.agriculturalType = newData.agriculturalType || "Homestead";
        } else {
          newData.agriculturalType = "Homestead";
        }
      }

      if (name === "newPropertyClass") {
        if (value === "Agriculture") {
          newData.newAgriculturalType = newData.newAgriculturalType || "Homestead";
        } else {
          newData.newAgriculturalType = "Homestead";
        }
      }

    return newData;
  });
};


  const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      await fetch("/api/projects", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(projectData) });
      alert("Project saved!");
    };

  useEffect(() => {
    setShowResults(false);
  }, [projectData]);

  return (
    <div>
      <Navbar />

      <div className="additional-header-spacing">
          <h1 className="page-main-title">Wisconsin Wind & Solar Renewable Energy Tax Impacts Calculator</h1>
      </div>

      <Instructions state="Wisconsin" />


      <div style={{ margin: "3rem", marginTop: "0" }}>
        <form onSubmit={handleSubmit}>

          <WIUserSelections
            projectData={projectData}
            handleChange={handleChange}
            setProjectData={setProjectData}
          />

          <br></br>
          <button
              type="button"
              onClick={() => setShowResults(true)}
              className="basicButton"
            >
              Calculate
          </button>

          {showResults && (
            <WIResults projectData={projectData} />
          )}

        </form>
      </div>

      <FooterComp />
      <Analytics />
      </div>
  );
}

"use client";
import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import { ProjectData } from "@/types/NEProject";
import Link from "next/link";
import NETaxResults from "../nebraska-components/NETaxResults";

import NEUserSelections from "../nebraska-components/NEUserSelections";
import Instructions from "@/components/Instructions";
import { useEffect } from "react";
import { TaxUnit } from "../nebraska-components/NETaxTable";
import { createDefaultTaxUnits } from "../nebraska-components/NEUserSelections";
import FooterComp from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";

export default function ProjectForm() {

  const [showResults, setShowResults] = useState(false);

  // Project data definitions.
  const [projectData, setProjectData] = useState<ProjectData>({
    county: "",
    region: "",
    project_type: "Solar",

    number_of_turbines: 50, // Update if project default assumptions change.
    land_area: 700, // Update if project default assumptions change.
    inflation_rate: 0.03, // Update yearly.
    discount_rate: 0.03, // Check if update needed yearly.
    nameplate_capacity: 100, // Update if project default assumptions change.
    expected_useful_life: 30, // Update if project default assumptions change.
    county_name: "", 
    avg_land_market_value: 0,
    project_start_month: "",
    project_start_day: 0,
    market_value_source: "",
    manual_market_value: 0,
    is_public_power: "",
    pilot_value: 0,
    is_using_avg: "",

  });

  // Sets the defaults for the tax unit table which users may manually edit.
  const [taxUnits, setTaxUnits] = useState<TaxUnit[]>(createDefaultTaxUnits());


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

    return newData;
  });
};

  // Handles showing/hiding results table based on user input changes.
  useEffect(() => {
    setShowResults(false);
  }, [projectData]);

  return (
    <div>
      <Navbar />

      <div className="additional-header-spacing">
          <h1 className="page-main-title">Nebraska Wind & Solar Renewable Energy Tax Impacts Calculator</h1>
      </div>

      <Instructions state="Nebraska" />

      <div className="spaced" style={{ marginTop: "0" }}>
        <form>
          <NEUserSelections
            projectData={projectData}
            handleChange={handleChange}
            setProjectData={setProjectData}
            taxUnits={taxUnits}
            setTaxUnits={setTaxUnits}
          /> 

          <br></br>
          <button
            type="button"
            onClick={() => setShowResults(true)}
            className="basicButton"
          >
            Calculate
          </button>

          <div>
            {showResults && (
              <NETaxResults 
                projectData={projectData} 
                taxUnits={taxUnits}
                setTaxUnits={setTaxUnits}
              />
            )}
          </div>
        </form>
      </div>

      <FooterComp />
      <Analytics />

    </div>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

import Navbar from "@/components/Navbar";
import { ProjectData } from "@/types/MISolarProject";
import MIProjectLocationSection from "@/app/michigan-components/MISolarProjectLocationSection";
import MISolarProjectDetailsSection from "../michigan-components/MISolarProjectDetails";
import MISolarRealPropertyCalculator from "../michigan-components/MISolarRealPropertyCalculator";
import MISolarTaxResults from "../michigan-components/MISolarTaxResults";
import FooterComp from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";
import Instructions from "@/components/Instructions";

export default function MichiganSolar() {
    const [projectData, setProjectData] = useState<ProjectData>({
    real_property_previously_covered: "yes",
    real_property_ownership_change: "no",
    post_solar_taxable_value: undefined,
    real_property_conditions: false,
    real_property_school_district_millages: 0,
    real_property_other_millages: 0,

    nameplate_capacity: 100, // Update if project defaults change.
    original_cost_pre_inverter: 90000000, // Update if project defaults change.
    original_cost_post_inverter: 10000000, // Update if project defaults change.
    expected_useful_life: 30, // Update if project defaults change.
    inflation_multiplier: 0.027, // Update yearly.
    annual_discount_rate: 0.03, // Check if update needed yearly.
    project_acreage: 0,
    auto_calculate_costs: true,

  });

  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    setShowResults(false);
  }, [projectData]);

  return (
    <div>
      <Navbar />

        <div className="additional-header-spacing">
          <h1 className="page-main-title">Michigan Solar Renewable Energy Tax Impacts Calculator</h1>
        </div>

        <Instructions state="Michigan" />

        <div style={{ margin: "3rem", marginTop: "0" }}>
            {/* Project Location Section */}
            <MIProjectLocationSection projectData={projectData} setProjectData={setProjectData}/>
        </div>

        <div style={{ margin: "3rem" }}>
          <MISolarProjectDetailsSection projectData={projectData} setProjectData={setProjectData} />
        </div>

        <div style={{ marginLeft: "3rem", marginTop: "3rem" }}>
          <MISolarRealPropertyCalculator projectData={projectData} setProjectData={setProjectData} />
        </div>

        <div style={{ marginLeft: "3rem" }}>
          <button
            type="button"
            onClick={() => setShowResults(true)}
            className="basicButton"
          >
            Calculate
          </button>
        </div>
      
        {showResults && (
          <div style={{ marginLeft: "3rem", marginRight: "3rem" }}>
          <MISolarTaxResults projectData={projectData} />
          </div>
        )}

      <br></br>

      <FooterComp />
      <Analytics />

    </div>
  );
}

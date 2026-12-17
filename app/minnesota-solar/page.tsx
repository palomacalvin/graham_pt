"use client";
import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import { ProjectData } from "@/types/MNSolarProject";
import MNSolarProjectLocationSection from "@/app/minnesota-components/MNSolarProjectLocationSection";
import SolarPropertyClassificationSection from "@/app/minnesota-components/MNSolarPropertyClassificationSection";
import { getProductionRate, getAnnualSolarEnergyMWh, calculateRealPropertyTax, calculateFormerRealPropertyTax } from "@/utils/MNSolarCountyCalculations";
import { useCountyData } from "@/hooks/useCountyDataMNSolar";
import { County } from "@/components/LocationSelector";
import { calculateCityRealPropertyTax, calculateFormerCityRealPropertyTax } from "@/utils/MNSolarCityCalculations";
import { calculateFormerSchoolDistrictRealPropertyTax, calculateSchoolDistrictRealPropertyTax } from "@/utils/MNSolarSchoolDistrictCalculations";
import SolarFarmSection from "@/app/minnesota-components/MNSolarFarmSection";
import TaxResults from "@/app/minnesota-components/MNSolarTaxResults";
import Link from "next/link";
import { useEffect } from "react";
import FooterComp from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";

import Instructions from "@/components/Instructions";

const MAX_USEFUL_LIFE = 35; // Update if project assumptions change.

export default function ProjectForm() {
  const [projectData, setProjectData] = useState<ProjectData>({
    county: "",
    township: "",
    schoolDistrict: "",
    approvedLandValuation: false,
    useCountyAvgLandValue: true,
    userLandValue: 10000, // Update if project defaults change.
    useEstimatedCapacityFactor: 0,
    solarEstimatedCapacityFactor: 0,
    userCapacityFactor: 0,
    pilotAgreement: false,
    pilotPayment: 0,
    inflationRate: 0.024, // Update yearly.
    previousPropertyClass: "RuralLand",
    newPropertyClass: "Agriculture",
    newAgriculturalType: "Homestead",
    nameplateCapacity: 100, // Update if project defaults change.
    landArea: 700, // Update if project defaults change.
    numberOfTurbines: 0,
    acreageUnderTurbine: 0,
    taxRates: { homestead: 0.01, nonHomestead: 0.01, commercial: 0.01 }, // Do not update.
    cityTaxRates: { ag_homestead_effective_rate: 0.01, ag_non_homestead_effective_rate: 0.01, commercial_effective_rate: 0.01}, // Do not update.
    schoolDistrictTaxRates: { ag_homestead_effective_rate: 0.01, ag_non_homestead_effective_rate: 0.01, commercial_effective_rate: 0.01}, // Do not update.
    discountRate: 0.03, // Check if update needed yearly.
    auto_calculate_costs: true,
    expected_useful_life: 30, // Update if project defaults change.
  });

  const [userEditedLandValue, setUserEditedLandValue] = useState(false);
  const { countyAvgValue } = useCountyData(projectData, setProjectData);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    setShowResults(false);
  }, [projectData]);

  // Handle input changes.
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;

    setProjectData(prev => {
      let newData: any = { ...prev };

      if (type === "checkbox") {
        newData[name] = (e.target as HTMLInputElement).checked;
      } else if (type === "number") {
        let num = Number(value);

        if (name === "expected_useful_life") {
          num = Math.min(Math.max(num, 1), MAX_USEFUL_LIFE);
        }

        newData[name] = num;
      }
      else {
        newData[name] = value;
      }

      if (name === "previousPropertyClass") {
        if (value === "Agriculture" && !newData.agriculturalType) {
          newData.agriculturalType = "Homestead";
        }
      }

      if (name === "newPropertyClass") {
        if (value === "Agriculture" && !newData.newAgriculturalType) {
          newData.newAgriculturalType = "Homestead";
        }
      }

    return newData;
  });
};

  // Calculate production revenue.
  const productionRate = getProductionRate(projectData.nameplateCapacity);
  const annualMWh = getAnnualSolarEnergyMWh(projectData);
  const modProdTaxRevenue = productionRate * annualMWh;
  const totalProductionRevenue = (projectData.pilotAgreement ? projectData.pilotPayment : modProdTaxRevenue);
  const landValuePerAcre = (userEditedLandValue || countyAvgValue === 0) ? projectData.userLandValue : countyAvgValue;

  // Real Property Tax Revenue (County).
  const realPropertyTaxRevenue = projectData.countyTaxRates
    ? calculateRealPropertyTax(
        projectData.landArea,
        landValuePerAcre,
        projectData.newPropertyClass,
        projectData.newAgriculturalType,
        projectData.countyTaxRates
      )
    : 0;

  // Former Property Tax Revenue (County).
  const formerRealPropertyTaxRevenue =
  projectData.approvedLandValuation
    ? realPropertyTaxRevenue
    : projectData.countyTaxRates
        ? calculateFormerRealPropertyTax(
            projectData.landArea,
            landValuePerAcre,
            projectData.previousPropertyClass,
            projectData.agriculturalType,
            projectData.countyTaxRates
          )
        : 0;

  // Real Property Tax Revenue (City).
  const cityRealPropertyTaxRevenue = projectData.cityTaxRates
    ? calculateCityRealPropertyTax(
        projectData.landArea,
        landValuePerAcre,
        projectData.newPropertyClass,
        projectData.newAgriculturalType,
        projectData.cityTaxRates
      )
    : 0;

  // Former Property Tax Revenue (City).
  const formerCityRealPropertyTaxRevenue =
  projectData.approvedLandValuation
    ? cityRealPropertyTaxRevenue
    : projectData.cityTaxRates
        ? calculateFormerCityRealPropertyTax(
            projectData.landArea,
            landValuePerAcre,
            projectData.previousPropertyClass,
            projectData.agriculturalType,
            projectData.cityTaxRates
          )
        : 0;


  // Real Property Tax Revenue (School District).
  const schoolDistrictRealPropertyTaxRevenue = projectData.schoolDistrictTaxRates
    ? calculateSchoolDistrictRealPropertyTax(
        projectData.landArea,
        landValuePerAcre,
        projectData.newPropertyClass,
        projectData.newAgriculturalType,
        projectData.schoolDistrictTaxRates
      )
    : 0;

  // Former Property Tax Revenue (School District)
  const formerSchoolDistrictRealPropertyTaxRevenue =
  projectData.approvedLandValuation
    ? schoolDistrictRealPropertyTaxRevenue
    : projectData.schoolDistrictTaxRates
        ? calculateFormerSchoolDistrictRealPropertyTax(
            projectData.landArea,
            landValuePerAcre,
            projectData.previousPropertyClass,
            projectData.agriculturalType,
            projectData.schoolDistrictTaxRates
          )
        : 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/projects", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(projectData) });
    alert("Project saved!");
  }; // Old code -- however, do not delete.

  return (
    <div>
      <Navbar />

        <div className="additional-header-spacing">
          <h1 className="page-main-title">Minnesota Solar Renewable Energy Tax Impacts Calculator</h1>
        </div>

        <Instructions state="Minnesota" />

      <div style={{ margin: "3rem", marginTop: "0" }}>
      <form onSubmit={handleSubmit}>
        {/* Project Location Section */}
        <MNSolarProjectLocationSection
          projectData={projectData}
          handleChange={handleChange}
          setProjectData={setProjectData}
          countyAvgValue={countyAvgValue}
          userEditedLandValue={userEditedLandValue}
        />

        {/* Property Classification Section */}
        <br></br>
        <SolarPropertyClassificationSection projectData={projectData} handleChange={handleChange} projectDataSetter={setProjectData} />

        {/* Wind Farm Section */}
        <br></br>
        <SolarFarmSection projectData={projectData} handleChange={handleChange} />

        <br></br>

        <button
          type="button"
          onClick={() => setShowResults(true)}
          className="basicButton"
        >
          Calculate
        </button>

        <br></br>

        {/* Results Section */}
        {showResults && (
          <TaxResults
            totalProductionRevenue={totalProductionRevenue}
            realPropertyTaxRevenue={realPropertyTaxRevenue}
            formerRealPropertyTaxRevenue={formerRealPropertyTaxRevenue}
            cityRealPropertyTaxRevenue={cityRealPropertyTaxRevenue}
            formerCityRealPropertyTaxRevenue={formerCityRealPropertyTaxRevenue}
            schoolDistrictRealPropertyTaxRevenue={schoolDistrictRealPropertyTaxRevenue}
            formerSchoolDistrictRealPropertyTaxRevenue={formerSchoolDistrictRealPropertyTaxRevenue}
            discountRate={projectData.discountRate}
            expectedUsefulLife={projectData.expected_useful_life}
            inflationRate={projectData.inflationRate}
          />
        )}

      </form>
      </div>

      <FooterComp />
      <Analytics />
    </div>
  );
}

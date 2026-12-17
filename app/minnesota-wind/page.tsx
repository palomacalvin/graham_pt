"use client";
import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import { ProjectData } from "@/types/MNproject";
import MNProjectLocationSection from "@/app/minnesota-components/MNProjectLocationSection";
import PropertyClassificationSection from "@/app/minnesota-components/MNPropertyClassificationSection";
import WindFarmSection from "@/app/minnesota-components/MNWindFarmSection";
import TaxResults from "@/app/minnesota-components/MNTaxResults";
import { getProductionRate, getAnnualEnergyMWh } from "@/utils/MNcalculations";
import { useCountyData } from "@/hooks/useCountyDataMN";
import { County } from "@/components/LocationSelector";
import Link from "next/link";
import Instructions from "@/components/Instructions";
import { useEffect } from "react";
import FooterComp from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";

export default function ProjectForm() {
  const [projectData, setProjectData] = useState<ProjectData>({
    county: "",
    township: "",
    schoolDistrict: "",
    useCountyAvgLandValue: true,
    userLandValue: 10000, // Update if project defaults change.
    useEstimatedCapacityFactor: 0,
    estimatedCapacityFactor: 0,
    expected_useful_life: 30, // Update if project defaults change.
    userCapacityFactor: 0,
    pilotAgreement: false,
    pilotPayment: 0,
    inflationRate: 0.024, // Update yearly.
    discountRate: 0.03, // Check if update needed yearly.
    auto_calculate_costs: true,
    propertyClass: "Agriculture",
    agriculturalType: "Homestead",
    nameplateCapacity: 100, // Update if project defaults change.
    landArea: 700, // Update if project defaults change.
    numberOfTurbines: 50, // Update if project defaults change.
    acreageUnderTurbine: 0,
    taxRates: { homestead: 0.01, nonHomestead: 0.01, commercial: 0.01 }, // Do not update.
    cityTaxRates: { ag_homestead_effective_rate: 0.01, ag_non_homestead_effective_rate: 0.01, commercial_effective_rate: 0.01}, // Do not update.
    schoolDistrictTaxRates: { ag_homestead_effective_rate: 0.01, ag_non_homestead_effective_rate: 0.01, commercial_effective_rate: 0.01}, // Do not update.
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

    setShowResults(false);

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

  // Calculate production revenue.
  const productionRate = getProductionRate(projectData.nameplateCapacity);
  const annualMWh = getAnnualEnergyMWh(projectData);
  const modProdTaxRevenue = productionRate * annualMWh;

  // Use pilotPayment if the user entered any number, otherwise use the calculated production revenue.
  const totalProductionRevenue =
  projectData.pilotPayment != null && projectData.pilotPayment !== 0
    ? projectData.pilotPayment
    : modProdTaxRevenue / 10;

  const landValuePerAcre = (userEditedLandValue || countyAvgValue === 0) ? projectData.userLandValue : countyAvgValue;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/projects", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(projectData) });
    alert("Project saved!");
  };

  return (
    <div>
      <Navbar />

      <div className="additional-header-spacing">
          <h1 className="page-main-title">Minnesota Wind Renewable Energy Tax Impacts Calculator</h1>
      </div>

      <Instructions state="Minnesota" />

      <div style={{ margin: "3rem", marginTop: "0" }}>
        <form onSubmit={handleSubmit}>
          {/* Project Location Section */}
          <MNProjectLocationSection
          projectData={projectData}
          handleChange={handleChange}
          setProjectData={setProjectData}
          countyAvgValue={countyAvgValue}
          userEditedLandValue={userEditedLandValue}
          onSelectCounty={(county: County | null) => {
            setShowResults(false);
            setProjectData(prev => ({
              ...prev,
              county: county?.county_name || "",
              countyTaxRates: county ? {
                ag_homestead_effective_rate: county.ag_homestead_effective_rate,
                ag_non_homestead_effective_rate: county.ag_non_homestead_effective_rate,
                commercial_effective_rate: county.commercial_effective_rate
              } : undefined
            }));
          }}
        />

        {/* Property Classification Section */}
        <br></br>
        <PropertyClassificationSection projectData={projectData} handleChange={handleChange} projectDataSetter={setProjectData} />

        {/* Wind Farm Section */}
        <br></br>
        <WindFarmSection projectData={projectData} handleChange={handleChange} setProjectData={setProjectData}/>

        <br></br>

        <button
          type="button"
          onClick={() => setShowResults(true)}
          className="basicButton"
        >
          Calculate
        </button>
          {showResults && (
            <TaxResults
              totalProductionRevenue={totalProductionRevenue}
              realPropertyTaxRevenue={0}
              formerRealPropertyTaxRevenue={0}
              cityRealPropertyTaxRevenue={0}
              formerCityRealPropertyTaxRevenue={0}
              schoolDistrictRealPropertyTaxRevenue={0}
              formerSchoolDistrictRealPropertyTaxRevenue={0}
              discountRate={projectData.discountRate}
              inflationRate={projectData.inflationRate}
              expectedUsefulLife={projectData.expected_useful_life}
            />
          )}

      </form>
      </div>

      <FooterComp />
      <Analytics />
    </div>
  );
}

"use client";
import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import { ProjectData } from "@/types/IAWindProject";
import Link from "next/link";

import Instructions from "@/components/Instructions";
import { useEffect } from "react";
import TaxResults from "../iowa-components/IAWindTaxResults";
import { strict } from "assert";
import IAWindUserSelections from "../iowa-components/IAWindUserSelections";
import FooterComp from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";


export default function ProjectForm() {

  const [showResults, setShowResults] = useState(false);

  // State to hold the raw county and city records from the database.
  const [dbCounties, setDbCounties] = useState<any[]>([]);
  const [dbCountyTaxData, setDbCountyTaxData] = useState<any[]>([]);
  const [dbCityData, setDbCityData] = useState<any[]>([]);
  

  // Project data definitions.
  const [projectData, setProjectData] = useState<ProjectData>({
    county_name: "Marshall",
    city_name: "MARSHALLTOWN",
    school_district: "MARSHALLTOWN",

    land_area: 700, // Update if project defaults change.
    inflation_rate: 0.025, // Update yearly.
    discount_rate: 0.03, // Update yearly.
    nameplate_capacity: 100, // Update if project defaults change.
    expected_useful_life: 30, // Update if project assumptions change.

    is_located_in_city: false,
    city_rural_classification: "rural",

    school_total_rate: 15.95910, // Update yearly.

    number_of_turbines: 50, // Update if project defaults change.
    is_project_tif: "",
    tif_percentage: 50.00, // Check if update needed yearly.

    use_estimated_wind_net_acquisition_cost: "yes", 
    wind_net_acquisition_cost: 0,

  });

  useEffect(() => {
      fetch("/api/iowa/ag_land_value_data")
        .then((res) => res.json())
        .then((data) => setDbCounties(data.agLands || []))
        .catch((err) => console.error("Error loading verification data:", err));
  
      // Fetching county, city, school district tax rates.
      fetch("/api/iowa/county_tax_data")
        .then((res) => res.json())
        .then((data) => {
          console.log("County Data Loaded:", data.counties?.length);
          setDbCountyTaxData(data.counties || []);
      });
  
  
      fetch("/api/iowa/city_data")
        .then((res) => res.json())
        .then((data) => {
          console.log("City Data Loaded:", data.cities?.length);
          setDbCityData(data.cities || []);
        });
    }, []);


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
          <h1 className="page-main-title">Iowa Wind Renewable Energy Tax Impacts Calculator</h1>
      </div>

      <Instructions state="Iowa" />


      <div className="spaced" style={{marginTop: "0"}}>
        <form>
          <IAWindUserSelections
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

          <div>
            {showResults && (
              <TaxResults 
                projectData={projectData} 
                dbCounties={dbCounties}
                dbCountyTaxData={dbCountyTaxData}
                dbCityData={dbCityData}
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

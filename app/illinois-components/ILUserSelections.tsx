"use client";

import { ProjectData } from "@/types/ILProject";
import LocationSelector from "../../components/ILLocationSelector";
import { County } from "../../components/ILLocationSelector";
import { useState } from "react";
import { useEffect } from "react";
import TaxTable, { TaxUnit } from "./ILTaxTable";
import AllFieldsRequired from "@/components/AllFieldsRequired";


interface Props {
    projectData: ProjectData;
    handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
    setProjectData: React.Dispatch<React.SetStateAction<ProjectData>>;
    onSelectCounty?: (county: County | null) => void;
    taxUnits: TaxUnit[];
    setTaxUnits: React.Dispatch<React.SetStateAction<TaxUnit[]>>;
}

const MAX_USEFUL_LIFE = 35; // Update if default assumptions change.

// Default tax unit definition; example for users.
export const createDefaultTaxUnits = (): TaxUnit[] =>
  Array.from({ length: 15 }, (_, i) => ({
    unitNumber: i + 1,
    type:
      i === 0 ? "County" :
      i === 1 ? "Township" :
      i === 2 ? "School District" :
      i === 3 ? "Special Unit/Other" : "",
    rate:
      i === 0 ? 0.76473 : // Update yearly. 
      i === 1 ? 0.33223 : // Update yearly. 
      i === 2 ? 3.50119 : // Update yearly. 
      i === 3 ? 1.43 : 0,
    name:
      i === 0 ? "Adams" : // Update if default location changes.
      i === 1 ? "Clayton" : // Update if default location changes.
      i === 2 ? "Camp Point" : // Update if default location changes.
      i === 3 ? "Special units" : "",
  }));


export const createClearedTaxUnits = (): TaxUnit[] =>
  Array.from({ length: 15 }, (_, i) => ({
    unitNumber: i + 1,
    type:
      i === 0 ? "" :
      i === 1 ? "" :
      i === 2 ? "" :
      i === 3 ? "" : "",
    rate:
      i === 0 ? 0 :
      i === 1 ? 0 :
      i === 2 ? 0 :
      i === 3 ? 0 : 0,
    name:
      i === 0 ? "" :
      i === 1 ? "" :
      i === 2 ? "" :
      i === 3 ? "" : "",
  }));


export default function ILUserSelections({
  projectData,
  handleChange,
  setProjectData,
  taxUnits,
  setTaxUnits,
}: Props) {

    // Define inflation and discount rate using project data inputs.
    const inflation = (projectData.inflation_rate?? 0) * 100;
    const discount = (projectData.discount_rate ?? 0) * 100;

    // Default details.
    const DEFAULT_PROJECT_DETAILS = {
      inflation_rate: 0.029,  // Update yearly. 
      discount_rate: 0.03, // Check if update needed yearly.
      auto_calculate_costs: true,
    };

    // Handle resetting to default.
    const handleResetDefaults = () => {
      setProjectData((prev) => ({
          ...prev,
          ...DEFAULT_PROJECT_DETAILS,
      }));
    };

    const [userEditedAcreage, setUserEditedAcreage] = useState(false);
    const [userEditedSolarRelation, setUserEditedSolarRelation] = useState(false);

    // Wind and solar specifics.
    useEffect(() => {
        if (projectData.project_type !== "Wind") return;
        if (userEditedAcreage) return;

        setProjectData(prev => ({
            ...prev,
            land_area: prev.number_of_turbines * 1 // Update multiplier if default assumptions change.
        }));
    }, [projectData.number_of_turbines, projectData.project_type, userEditedAcreage]);

    useEffect(() => {
        if (projectData.project_type !== "Solar") return;
        if (userEditedSolarRelation) return;

        setProjectData(prev => ({
            ...prev,
            land_area: prev.nameplate_capacity * 7 // Update multiplier if default assumptions change.
        }));
    }, [projectData.nameplate_capacity, projectData.project_type, userEditedSolarRelation]);    

    // Resets the tax unit table to default if the user clicks the reset button.
    const handleResetTaxUnits = () => {
        setTaxUnits(createDefaultTaxUnits());
    };

    // Sets the tax unit table to cleared. Can be restored using reset to default button.
    const handleClearTaxUnits = () => {
        setTaxUnits(createClearedTaxUnits());
    };

  return (
    <>
    <section>
      <h1 className="page-section-title">Project Information</h1>

      <AllFieldsRequired />

      <br></br>

      <LocationSelector
        stateName="ILLINOIS"
        onSelectCounty={(county) => {
            console.log("Selected county:", county)
            setProjectData((prev) => ({
            ...prev,
            county_name: county?.county_name || "",
            county_avg_soil_productivity: county?.avg_soil_productivity_index || 0,
            }));
        }}
        />
        <br></br>

        <label>
            Project Type:
            <select
                name="project_type"
                value={projectData.project_type}
                onChange={handleChange}
                className="basicInputBox"
            >
                <option value="">Select</option>
                <option value="Solar">Solar</option>
                <option value="Wind">Wind</option>
            </select>
            </label>


            {projectData.project_type === "Solar" && (
                <>
                    <label>
                        Nameplate Capacity (in mega-watts):
                        <input
                            type="number"
                            name="nameplate_capacity"
                            value={projectData.nameplate_capacity}
                            onChange={(e) => {
                                const newCapacity = Number(e.target.value);

                                setProjectData(prev => {
                                    const expectedAcreage = newCapacity * 7; {/* Update multiplier if default assumptions change. */}

                                    return {
                                    ...prev,
                                    nameplate_capacity: newCapacity,
                                    land_area: userEditedSolarRelation ? prev.land_area : expectedAcreage
                                    };
                                });
                                }}
                            className="basicInputBox"
                        />
                    </label>
            
                    <label className="inputWithInfo">
                        Fenceline Acres:
                        <input
                            type="number"
                            name="land_area"
                            value={projectData.land_area}
                            onChange={(e) => {
                                setUserEditedSolarRelation(true);
                                handleChange(e);
                            }}
                            className="basicInputBox"
                        />

                        <div className="infoWrapper">
                                <img src="/photos-logos/information-bubble.svg" alt="Vector graphic information bubble"></img>
                                <div className="infoBubble">
                                    For solar projects, we assume 7 fenceline acres per mega-watt. {/* Update multiplier if default assumptions change. */}
                                </div>
                        </div>
                    </label>

                    {userEditedSolarRelation && (

                        <div className="warning-alert-box">
                            <img
                                src="/photos-logos/warning-alert.svg"
                                alt="Warning sign logo."
                                className="warning-alert-icon"
                            />
                            <span className="warning-alert-text">
                                <strong>WARNING:</strong> Nameplate capacity and fenceline acres are no longer linked. 
                                Click <em>"Reset Fenceline Acres to Match Nameplate Capacity"</em> to restore the default relationship.
                            </span>
                        </div>
                    )}

                    <button
                        type="button"
                        onClick={() => {
                            setUserEditedSolarRelation(false);
                            setProjectData(prev => ({
                            ...prev,
                            land_area: prev.nameplate_capacity * 7 
                            })); {/* Update multiplier if default assumptions change. */}
                        }}
                        className="inPageButton"
                        >
                        Reset Fenceline Acres to Match Nameplate Capacity
                    </button>
                </>
            )}

            {projectData.project_type === "Wind" && (
            <>

            <label>
                Nameplate Capacity (in mega-watts)
                <input
                    type="number"
                    name="nameplate_capacity"
                    value={projectData.nameplate_capacity}
                    onChange={handleChange}
                    className="basicInputBox"
                />
            </label>

            <label>
                Number of Turbines
                <input
                type="number"
                name="number_of_turbines"
                value={projectData.number_of_turbines || ""}
                onChange={handleChange}
                className="basicInputBox"
                />
            </label>

            <label className="inputWithInfo">
                Project acreage under turbines:
                <input
                    type="number"
                    name="land_area"
                    value={projectData.land_area}
                    onChange={(e) => {
                        setUserEditedAcreage(true);
                        handleChange(e);
                    }}
                    className="basicInputBox"
                />

                <div className="infoWrapper">
                  <img src="/photos-logos/information-bubble.svg" alt="Vector graphic information bubble"></img>
                  <div className="infoBubble">
                      For wind projects, we assume that total acreage is equivalent to the total number of turbines (1 turbine = 1 acre). {/* Update multiplier if default assumptions change. */}
                  </div>
                </div>
            </label>

            {userEditedAcreage && (

                <div className="warning-alert-box">
                    <img
                        src="/photos-logos/warning-alert.svg"
                        alt="Warning sign logo."
                        className="warning-alert-icon"
                    />
                    <span className="warning-alert-text">
                        <strong>WARNING:</strong> Acreage is manually overridden.
                        Click <em>"Reset Acreage to Match Turbines"</em> to restore automatic calculation from turbine totals.
                    </span>
                </div>
            )}

            <div style={{ display: "flex", gap: "30px", alignItems: "center" }}>
            <button
                type="button"
                onClick={() => {
                    setUserEditedAcreage(false);
                    setProjectData(prev => ({
                    ...prev,
                    land_area: prev.number_of_turbines * 1
                    })); {/* Update multiplier if default assumptions change. */}
                }}
                className="inPageButton"
                >
                Reset Acreage to Match Turbines
            </button>

            <button
                type="button"
                onClick={() => {
                    setUserEditedAcreage(false);

                    setProjectData(prev => ({
                    ...prev,
                    nameplate_capacity: 100, // Update if default assumptions change.
                    number_of_turbines: 50, // Update if default assumptions change.
                    land_area: 50, // Update if default assumptions change.
                    }));
                }}
                className="inPageButton"
                >
                Reset All Inputs
                </button>
            </div>

            </>
            )}

            

            <h1 className="page-section-title">Inflation Factors</h1>

            <AllFieldsRequired />

            <br></br>

        <label>
            Average annual inflation rate (%):
            <div className="inputWithInfo">
                <input
                    type="number"
                    step="0.01"
                    value={Math.round(projectData.inflation_rate * 10000) / 100}
                    onChange={(e) =>
                    setProjectData((prev) => ({
                        ...prev,
                        inflation_rate: e.target.value === "" ? 0 : parseFloat(e.target.value) / 100
                    }))
                    }
                    className="basicInputBox"
                />

                <div className="infoWrapper">
                    <img src="/photos-logos/information-bubble.svg" alt="Vector graphic information bubble"></img>
                    <div className="infoBubble">
                        The default number (2.9%) represents the average 
                        annual inflation rate multiplier from the {" "}
                        <a style={{textDecoration: "underline"}} target="_blank" 
                        href="https://tax.illinois.gov/localgovernments/property/cpihistory.html">Illinois Department of 
                        Revenue</a>.
                        The default multiplier translates to a 2.9% average annual inflation rate. 
                        Users can override this default number and enter their own estimated 
                        average annual inflation rate multiplier if they prefer.
                    </div> {/* Update yearly */}
                </div>
            </div>
        </label>

        <label>
            Annual discount rate (%):
            <div className="inputWithInfo">
                <input
                    type="number"
                    step="0.01"
                    value={projectData.discount_rate * 100} 
                    onChange={(e) =>
                    setProjectData((prev) => ({
                        ...prev,
                        discount_rate: e.target.value === "" ? 0 : parseFloat(e.target.value) / 100,
                    }))
                    }
                    className="basicInputBox"
                />
                <div className="infoWrapper">
                    <img src="/photos-logos/information-bubble.svg" alt="Vector graphic information bubble"></img>
                    <div className="infoBubble">
                        The default discount rate of 3.0% comes from {" "}
                        <a style={{ textDecoration: "underline" }} 
                        target="_blank" 
                        href="https://nvlpubs.nist.gov/nistpubs/ir/2023/NIST.IR.85-3273-38.pdf">FEMP guidelines for analyzing renewable energy projects for federal agencies</a>.
                        Users can override this default rate and enter their own estimated 
                        discount rate if they prefer.
                    </div> {/* Update yearly */}
                </div>
            </div>
            </label>

            <br></br>

            <button
            type="button"
            onClick={handleResetDefaults}
            className="inPageButton"
            >
            Reset Inflation Factors
            </button>
        </section>

        <section>
        <label>
                Expected useful economic life of project (years):
                <div className="inputWithInfo">
                    <input
                        type="number"
                        step="1"
                        min={1}
                        max={MAX_USEFUL_LIFE}
                        value={projectData.expected_useful_life ?? 30} // Update fallback if default assumptions change.
                    onChange={(e) => {
                        let value = parseInt(e.target.value, 10) || 1;

                        // Cap value at 35.
                        if (value > MAX_USEFUL_LIFE) value = MAX_USEFUL_LIFE;

                        setProjectData((prev) => ({
                            ...prev,
                            expected_useful_life: value,
                        }));
                        }}
                    className="basicInputBox"
                    />

                    <div className="infoWrapper">
                        <img src="/photos-logos/information-bubble.svg" alt="Vector graphic information bubble"></img>
                        <div className="infoBubble">
                            Note: This calculator can only calculate revenues up to 35 years. 
                        </div> {/* Update if assumptions change */}
                    </div>
                </div>
            </label>
        </section>

        <br></br>

        <section>
            <h1 className="page-section-title">Manual Taxing District Rates</h1>

            <div className="info-callout-box">
                <p>
                    Illinois does not publish statewide data on local tax rates.
                    Check county website or contact local jurisdictions for all applicable rates.
                </p>

                <br></br>

                <p>
                    Below are defaults provided as an example. You may choose to change the {" "}
                    <strong>Taxing Unit Type</strong> label, {" "}<strong>Unit Name</strong>, and <strong>Rate</strong>.
                    We recommend to always include rates for the County, Township, and School District,
                    but special units may not apply to your jurisdiction.
                </p>

                <br></br>

                <p className="callout-disclaimer">
                    You can add up to 15 units to this calculator.
                </p>

            </div>

            <br></br>

            <div style={{ display: "flex", gap: "30px", alignItems: "center" }}>
                <button
                    type="button"
                    onClick={handleResetTaxUnits}
                    className="inPageButton"
                    >
                    Reset Tax Units to Defaults
                </button>

                <button
                    type="button"
                    onClick={handleClearTaxUnits}
                    className="inPageButton"
                    >
                    Clear All Tax Units
                </button>
            </div>

            <TaxTable taxUnits={taxUnits} setTaxUnits={setTaxUnits} />

            <br></br>
        </section>

    </>
  );
}

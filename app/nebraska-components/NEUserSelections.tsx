"use client";

import { ProjectData } from "@/types/NEProject";
import LocationSelector from "../../components/NELocationSelector";
import { County } from "@/components/NELocationSelector";
import { useState } from "react";
import { useEffect } from "react";
import TaxTable from "./NETaxTable";
import type { TaxUnit } from "./NETaxTable";
import Link from "next/link";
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
      i === 1 ? "School District (non-bond)" :
      i === 2 ? "School District (bond)" :
      i === 3 ? "Special Unit" :
      i === 4 ? "Township" : 
      i === 5 ? "Special Unit" : "",
    rate:
      i === 0 ? 0.227 : // Update yearly.
      i === 1 ? 0.891 : // Update yearly.
      i === 2 ? 0.053 : // Update yearly.
      i === 3 ? 0.080 : // Update yearly.
      i === 4 ? 0.051 : // Update yearly.
      i === 5 ? 0.144 : 0, // Update yearly.
    name:
      i === 0 ? "Saunders County" : // Update if default locality changes.
      i === 1 ? "Yutan School District (non-bond)" : // Update if default locality changes.
      i === 2 ? "Yutan School District (bond)" : // Update if default locality changes.
      i === 3 ? "Yutan Fire Department" : // Update if default locality changes.
      i === 4 ? "Union Township" : // Update if default locality changes.
      i === 5 ? "Additional Special Districts" : "", // Update if default locality changes.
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


export default function NEUserSelections({
  projectData,
  handleChange,
  setProjectData,
  taxUnits,
  setTaxUnits,
}: Props) {

    const inflation = (projectData.inflation_rate?? 0) * 100;
    const discount = (projectData.discount_rate ?? 0) * 100;

    const DEFAULT_PROJECT_DETAILS = {
      inflation_rate: 0.027, // Update yearly.
      discount_rate: 0.03, // Check if update needed yearly.
      auto_calculate_costs: true,
    };

    const handleResetDefaults = () => {
      setProjectData((prev) => ({
          ...prev,
          ...DEFAULT_PROJECT_DETAILS,
      }));
    };

    const [selectedCounty, setSelectedCounty] = useState<County | null>(null);
    const [userEditedAcreage, setUserEditedAcreage] = useState(false);
    const [userEditedSolarRelation, setUserEditedSolarRelation] = useState(false);

    useEffect(() => {
        if (projectData.project_type !== "Wind") return;
        if (userEditedAcreage) return;

        setProjectData(prev => ({
            ...prev,
            land_area: prev.number_of_turbines * 1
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
        stateName="NEBRASKA"
        onSelectCounty={(county) => {
            console.log("Selected county:", county)
            setProjectData((prev) => ({
            ...prev,
            county_name: county?.county_name || "",
            region: county?.region || "",
            avg_land_market_value: county?.regional_avg_for_market_value_of_ag_land || 0,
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
                                    const expectedAcreage = newCapacity * 7; // Update multiplier if default assumptions change.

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
                                    For solar projects, we assume 7 fenceline acres per mega-watt.
                                </div> {/* Update text if the multiplier above changes */}
                            </div>

                        </label>

                    {userEditedSolarRelation && (
                        <>
                            <div className="warning-alert-box">
                                <img
                                    src="/photos-logos/warning-alert.svg"
                                    alt="Warning sign logo."
                                    className="warning-alert-icon"
                                />
                                <span className="warning-alert-text">
                                    <strong>WARNING:</strong> Nameplate capacity and fenceline acres are no longer linked.
                                    Click <em>"Reset Fenceline Acres to Match Nameplate Capacity"</em> below to restore the default relationship.
                                </span>
                            </div>
                        </>
                    )}

                    <button
                        type="button"
                        onClick={() => {
                            setUserEditedSolarRelation(false);
                            setProjectData(prev => ({
                            ...prev,
                            land_area: prev.nameplate_capacity * 7 // Update multiplier if default assumptions change.
                            }));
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
                Nameplate Capacity / Project Size (in mega-watts)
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
                      We assume that total acreage is equivalent to the total number of turbines (1 turbine = 1 acre).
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
                        Click <em>"Reset Acreage to Match Turbines"</em> below to restore automatic calculation from turbine totals.
                    </span>
                </div>
            )}

            <br></br>
            <div style={{ display: "flex", gap: "30px", alignItems: "center" }}>
                <button
                    type="button"
                    onClick={() => {
                        setUserEditedAcreage(false);
                        setProjectData(prev => ({
                        ...prev,
                        land_area: prev.number_of_turbines * 1
                        }));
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
                        nameplate_capacity: 100,
                        number_of_turbines: 50,
                        land_area: 50, // 1 turbine per acre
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

            <label>
                Average annual inflation rate:
                <div className="inputWithInfo">
                    <input
                        type="number"
                        step="0.01"
                        value={projectData.inflation_rate * 100} // Displays as 2.7%.
                        onChange={(e) =>
                        setProjectData((prev) => ({
                            ...prev,
                            inflation_rate: e.target.value === "" ? 0 : parseFloat(e.target.value) / 100
                        }))
                        }
                        className="basicInputBox"
                    /> %

                <div className="infoWrapper">
                    <img src="/photos-logos/information-bubble.svg" alt="Vector graphic information bubble"></img>
                    <div className="infoBubble">
                        The default number (3.0%) represents the average 
                        annual inflation rate multiplier from the {" "}
                        <a style={{textDecoration: "underline"}} target="_blank" href="https://dwee.nebraska.gov/state-energy-information/energy-statistics/key-indicators/consumer-price-index">
                        Nebraska Department of Water, Energy, and Environment</a> Consumer Price Index from 2023-2024.
                        The default multiplier translates to a 3.0% average annual inflation rate. 
                        Users can override this default number and enter their own estimated 
                        average annual inflation rate multiplier if they prefer.
                    </div> {/* Update text if the inflation rate changes */}
                </div>
            </div>
        </label>

        <label>
            Annual discount rate:
            <div className="inputWithInfo">
                <input
                    type="number"
                    step="0.01"
                    value={projectData.discount_rate * 100} // Display as 3%
                    onChange={(e) =>
                    setProjectData((prev) => ({
                        ...prev,
                        discount_rate: e.target.value === "" ? 0 : parseFloat(e.target.value) / 100,
                    }))
                    }
                    className="basicInputBox"
                /> %
                <div className="infoWrapper">
                    <img src="/photos-logos/information-bubble.svg" alt="Vector graphic information bubble"></img>
                    <div className="infoBubble">
                        The default discount rate of 3.0% comes from {" "}
                        <a style={{ textDecoration: "underline" }} target="_blank" href="https://nvlpubs.nist.gov/nistpubs/ir/2023/NIST.IR.85-3273-38.pdf">FEMP guidelines for analyzing renewable energy projects for federal agencies</a>.
                        Users can override this default rate and enter their own estimated 
                        discount rate if they prefer.
                    </div> {/* Update text if the discount rate changes */}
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

        <br></br>
        <label>
                Expected useful economic life of project (years):
                <div className="inputWithInfo">
                    <input
                        type="number"
                        step="1"
                        min={1}
                        max={MAX_USEFUL_LIFE}
                        value={projectData.expected_useful_life ?? 30} // Update if default project lifespan changes.
                    onChange={(e) => {
                        let value = parseInt(e.target.value, 10) || 1;

                        // Cap value at 35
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
                        </div> {/* Update if the maximum lifespan changes */}
                    </div>
                </div>
            </label>
        </section>

        <br></br>

        <section>
            <h1 className="page-section-title">Project Specifications</h1>

            <AllFieldsRequired />

            <br></br>

            <label>Anticipated start date of project:</label>
                <div>
                    <select
                    name="project_start_month"
                    value={projectData.project_start_month}
                    onChange={handleChange}
                    className="basicInputBox"
                    style={{ flex: 1 }}
                    >
                    <option value="">Month</option>
                        {Array.from({ length: 12 }, (_, i) => (
                            <option key={i + 1} value={i + 1}>
                            {new Date(0, i).toLocaleString("en-US", { month: "long" })}
                            </option>
                        ))}
                    </select>

                    <select
                        name="project_start_day"
                        value={projectData.project_start_day}
                        onChange={handleChange}
                        className="basicInputBox"
                        style={{ flex: 1 }}
                        >
                        <option value="">Day</option>
                        {Array.from(
                            { length: new Date(2024, Number(projectData.project_start_month) || 0, 0).getDate() || 31 },
                            (_, i) => (
                            <option key={i + 1} value={i + 1}>
                                {i + 1}
                            </option>
                            )
                        )}
                    </select>
                </div>

            <br></br>

            <label>
                Select Source for Market Value of Agricultural Land:
                <select
                name="market_value_source"
                value={projectData.market_value_source}
                onChange={handleChange}
                className="basicInputBox"
                >
                <option value="">Select</option>
                <option value="Statewide">Statewide</option>
                <option value="Regional">Regional</option>
                <option value="Manual">Manual</option>
                </select>
            </label>

            {projectData.market_value_source === "Manual" && (
                <>
                    <br></br>
                    <label>

                    Enter manual market value ($/acre):
                    <input
                        type="number"
                        name="manual_market_value"
                        value={projectData.manual_market_value}
                        onChange={handleChange}
                        placeholder="e.g. 5000"
                        className="basicInputBox"
                    />
                    </label>
                </>
            )}

            <br />

            <label>
                Is the project developed by a Public Power District/Municipal Power System?
                <select
                name="is_public_power"
                value={projectData.is_public_power}
                onChange={handleChange}
                className="basicInputBox"
                >
                <option value="">Select</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
                </select>
            </label>

            {projectData.is_public_power === "yes" && (
                <>
                <br></br>
                <label>
                Enter PILOT Value ($/mega-watt):
                <input
                    type="number"
                    name="pilot_value"
                    value={projectData.pilot_value}
                    onChange={handleChange}
                    placeholder="Enter value"
                    className="basicInputBox"
                />
                </label>

                </>
            )}
        </section>

        <section>

            <br></br>

            <h1 className="page-section-title">Taxing Units</h1>

            <p className="required-small">
                This field is required.
            </p>

            <label>
                Use County Average for Total District Tax Rate:
                <select
                    name="is_using_avg"
                    value={projectData.is_using_avg}
                    onChange={handleChange}
                    className="basicInputBox"
                >
                    <option value="">Select</option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                </select>
            </label>

            {projectData.is_using_avg === "no" && (
                <>
                    <div className="info-callout-box">
                        Identify your taxing district {" "}
                        <Link className="boxLinkText" href="https://revenue.nebraska.gov/PAD/research-statistical-reports/consolidated-tax-districts-and-rates-county-reports">
                            at this link
                        </Link>{" "}
                        and copy/paste all taxing units and rates in the boxes below. The boxes that 
                        are currently filled in can be used as an example, or cleared. Use the drop-down to indicate
                        which units are school bonds.
                    </div>

                    <div style={{ display: "flex", gap: "30px", alignItems: "center" }}>
                        <button
                            type="button"
                            onClick={handleResetTaxUnits}
                            className="inPageButton"
                            style={{ margin: 0 }}
                        >
                            Reset Tax Units to Default
                        </button>

                        <button
                            type="button"
                            onClick={handleClearTaxUnits}
                            className="inPageButton"
                            style={{ margin: 0 }}
                        >
                            Clear All Tax Units
                        </button>
                    </div>

                    <br></br>
                    <br></br>

                    <TaxTable taxUnits={taxUnits} setTaxUnits={setTaxUnits} />
                </>
            )}
        </section>
    </>
  );
}

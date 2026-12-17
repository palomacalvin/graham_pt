"use client";

import React from "react";
import { ProjectData } from "@/types/MISolarProject";
import { useEffect } from "react";
import AllFieldsRequired from "@/components/AllFieldsRequired";

interface Props {
  projectData: ProjectData;
  setProjectData: React.Dispatch<React.SetStateAction<ProjectData>>;
}

export default function MISolarProjectDetailsSection ({
    projectData,
    setProjectData

}: Props) {

    const inflation = (projectData.inflation_multiplier ?? 0) * 100;
    const discount = (projectData.annual_discount_rate ?? 0) * 100;

    useEffect(() => {
        if (!projectData.auto_calculate_costs) return;
        if (!projectData.nameplate_capacity) return;

        const base_cost = projectData.nameplate_capacity * 1_000_000;

        setProjectData((prev) => ({
            ...prev,
            original_cost_pre_inverter: base_cost * 0.9, // Update multiplier if project defaults change.
            original_cost_post_inverter: base_cost * 0.1, // Update multiplier if project defaults change.
        }));
    }, [projectData.nameplate_capacity, projectData.auto_calculate_costs]);

    const DEFAULT_PROJECT_DETAILS = {
        nameplate_capacity: 100, // Update if project defaults change.
        expected_useful_life: 30, // Update if project defaults change.
        inflation_multiplier: 0.027, // Update yearly.
        annual_discount_rate: 0.03, // Check if update needed yearly.
        auto_calculate_costs: true,
    };

    const handleResetDefaults = () => {
        setProjectData((prev) => ({
            ...prev,
            ...DEFAULT_PROJECT_DETAILS,
        }));
    };


    const years = Math.min(projectData.expected_useful_life ?? 30, 35); // Update if min./max. project lifespan changes.

    const years_array = Array.from({ length: years }, (_, i) => i + 1);


    return (
        <section>
            <h1 className="page-section-title">Project Details</h1>

            <AllFieldsRequired />

            <br></br>

            <button
                type="button"
                onClick={handleResetDefaults}
                className="inPageButton"
            >
                Reset to Defaults
            </button>

            <label>
                Nameplate capacity of solar project (in megawatts):
                <div className="inputWithInfo">
                    <input
                        type="number"
                        value={projectData?.nameplate_capacity ?? 100}
                        onChange={(e) =>
                            setProjectData((prev) => ({
                                ...prev!,
                                nameplate_capacity: parseFloat(e.target.value),
                            }))
                            }
                        className="basicInputBox"
                    />
                </div>
            </label>

            {!projectData.auto_calculate_costs && (
                <>
                    <div className="warning-alert-box">
                        <img
                            src="/photos-logos/warning-alert.svg"
                            alt="Warning sign logo."
                            className="warning-alert-icon"
                        />
                        <span className="warning-alert-text">
                            <strong>WARNING:</strong> Costs are manually overridden. 
                            Click <em>"Reset to Defaults"</em> above to restore automatic calculation from nameplate capacity.
                        </span>
                    </div>
                </>
            )}

            <label>
                Original cost of site improvements for <strong>new</strong>{" "}
                solar projects <strong>up to and including the inverter</strong>, including:
                solar modules, racks, tracking, on-site battery storage systems, controls, interver ($):
                <div className="inputWithInfo">
                <input
                    type="number"
                    value={projectData.original_cost_pre_inverter}
                    onChange={(e) =>
                        setProjectData((prev) => ({
                            ...prev,
                            auto_calculate_costs: false,
                            original_cost_pre_inverter: parseFloat(e.target.value),
                        }))
                    }
                    className="basicInputBox"
                    />
                    <div className="infoWrapper">
                        <img src="/photos-logos/information-bubble.svg" alt="Vector graphic information bubble"></img>
                        <div className="infoBubble">
                            If you don't know the total cost of a particular project, it can be estimated by 
                            multiplying $1 million by the nameplate capacity in megawatts. If you are unsure about how the total project cost should be divided between these two 
                            categories, assume that 90% of the total cost is for site improvements <strong>up 
                            to and including the inverter</strong>.
                        </div>
                    </div>
                </div>
            </label>


        <label>
            Original cost of site improvements for <strong>new</strong> solar projects
            {" "}<strong>after the inverter</strong>, including: cables, substations, and other transmission
            and distribution infrastructure created by the solar project ($):
            <div className="inputWithInfo">
                <input
                    type="number"
                    value={projectData?.original_cost_post_inverter ?? 10000000}
                    onChange={(e) =>
                        setProjectData((prev) => ({
                            ...prev,
                            auto_calculate_costs: false,
                            original_cost_post_inverter: parseFloat(e.target.value),
                        }))
                    }
                    className="basicInputBox"
                />

                <div className="infoWrapper">
                    <img src="/photos-logos/information-bubble.svg" alt="Vector graphic information bubble"></img>
                    <div className="infoBubble">
                        If you are unsure about how the total project cost should be divided between these two 
                        categories, assume that 10% is for site improvements <strong>after</strong>{" "} 
                        the inverter.
                    </div>
                </div>
            </div>
        </label>

        <label>
            Expected useful economic life of project (years):
            <div className="inputWithInfo">
                <input
                    type="number"
                    step="1"
                    min={1}
                    max={35}
                    value={projectData.expected_useful_life ?? 30}
                   onChange={(e) => {
                      let value = parseInt(e.target.value, 10) || 1;

                      // Cap value at 35.
                      if (value > 35) value = 35;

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
                    </div>
                </div>
            </div>
        </label>

        <label>
            Average annual inflation rate:
            <div className="inputWithInfo">
                <input
                    type="number"
                    step="0.01"
                    value={inflation}
                    onChange={(e) =>
                    setProjectData((prev) => ({
                        ...prev,
                        inflation_multiplier: parseFloat(e.target.value) / 100,
                    }))
                    }
                    className="basicInputBox"
                /> %

                <div className="infoWrapper">
                    <img src="/photos-logos/information-bubble.svg" alt="Vector graphic information bubble"></img>
                    <div className="infoBubble">
                        The default number (2.7%) represents the average 
                        annual inflation rate multiplier from 1995-2025 as calculated by 
                        the State Tax Commission. 
                        The default multiplier translates to a 2.7% average annual inflation rate. 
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
                    value={discount}
                    onChange={(e) =>
                    setProjectData((prev) => ({
                        ...prev,
                        annual_discount_rate: parseFloat(e.target.value) / 100,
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

        </section>
    )
}
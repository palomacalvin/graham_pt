"use client";
import React from "react";
import { ProjectData } from "@/types/OHProject";
import { calculateOHRevenue } from "@/utils/OHCalculations";
import { useState, useMemo } from "react";
import ProjectLifeBreakdown from "@/components/Breakdown";
import CommunityBenefitsHeader from "@/components/CommunityBenefits";

interface OHTaxResultsProps {
  projectData: ProjectData;
}

export default function OHTaxResults({ projectData }: OHTaxResultsProps) {
    const results = useMemo(() => calculateOHRevenue(projectData), [projectData]);

    const isQEP = projectData.is_project_status_qep === "yes";
    const isSolar = projectData.project_type === "Solar";
    const isWind = projectData.project_type === "Wind";

    const years = projectData.expected_useful_life || 30; // Update if project defaults change.
    const startYear = new Date().getFullYear();

    // Helper to aggregate results by category.
    const getTotalsByType = (typeKeywords: string[]) => {
      const filtered = results.filter(r =>
        typeKeywords.some(key => r.name.toLowerCase().includes(key.toLowerCase()))
      );
      const gross = filtered.reduce((sum, r) => sum + r.grossTotal, 0)
      const npv = filtered.reduce((sum, r) => sum + r.npvTotal, 0);
      const yearly = Array.from({length: Number(years) + 1}, (_, i) =>
        filtered.reduce((sum, r) => sum + r.yearlyCashFlows[i], 0)
      );

      return { gross, npv, yearly }
    };

    // Helper functions.
    const formatCurrency = (value: number) => {
        const rounded = Math.round(value);
            if (rounded === 0) return "$0";
            return rounded < 0 
            ? `($${Math.abs(rounded).toLocaleString()})` 
            : `$${rounded.toLocaleString()}`;
        };

    const currentYear = new Date().getFullYear();
    const calculatedUnits = useMemo(() => calculateOHRevenue(projectData), [projectData]);

    const countyNPV = calculatedUnits.find(u => 
      u.name.toUpperCase().includes("COUNTY") && !u.name.toUpperCase().includes("JVSD")
    )?.npvTotal || 0;

    const schoolNPV = calculatedUnits.find(u => 
      u.name.toUpperCase().includes("CSD") || 
      u.name.toUpperCase().includes("SCHOOL") || 
      u.name.toUpperCase().includes(" SD")
    )?.npvTotal || 0;

    const townshipNPV = calculatedUnits.find(u => 
      u.name.toUpperCase().includes("TWP") || 
      u.name.toUpperCase().includes("TOWNSHIP")
    )?.npvTotal || 0;

  return (
    <div>
      <br></br>
      <h1 className="page-section-title">Your Results</h1>
        {(isQEP && isSolar) && (
        <>
          <h1 className="page-section-title-med">Year 1 Summary (Solar, QEP)</h1>
          <table className="basicTable">
            <thead>
              <tr>
                <th>Political Unit</th>
                <th>Previous Farmland</th>
                <th>QEP Base Revenue</th>
                <th>QEP Discretionary Revenue</th>
                <th>Total {currentYear} Net Revenue</th>
              </tr>
            </thead>
            <tbody>
              {calculatedUnits.map((unit, index) => {
                  const totalNet = unit.qepBaseRevenue + unit.qepDiscretionaryRevenue - unit.previousFarmland;
                  return (
                    <tr key={index}>
                      <td>{unit.name}</td>
                      <td>{formatCurrency(unit.previousFarmland)}</td>
                      <td>{formatCurrency(unit.qepBaseRevenue)}</td>
                      <td>{formatCurrency(unit.qepDiscretionaryRevenue)}</td>
                      <td className="rowHighlight">{formatCurrency(totalNet)}</td>
                    </tr>
                  );
                })}
            </tbody>
            <tfoot>
              <tr className="rowHighlight">
                <td>Total All Units</td>
                <td>{formatCurrency(calculatedUnits.reduce((s, u) => s + u.previousFarmland, 0))}</td>
                <td>{formatCurrency(calculatedUnits.reduce((s, u) => s + u.qepBaseRevenue, 0))}</td>
                <td>{formatCurrency(calculatedUnits.reduce((s, u) => s + u.qepDiscretionaryRevenue, 0))}</td>
                <td>{formatCurrency(calculatedUnits.reduce((s, u) => s + (u.qepBaseRevenue + u.qepDiscretionaryRevenue - u.previousFarmland), 0))}</td>
              </tr>
            </tfoot>
          </table>
        </>
      )}

        {(!isQEP && isSolar) && (
        <>
          <h1 className="page-section-title-med">Year 1 Summary (Solar, Non-QEP)</h1>
          <table className="basicTable">
            <thead>
              <tr>
                <th>Political Unit</th>
                <th>Previous Farmland</th>
                <th>Solar Land</th>
                <th>Net Land Revenue</th>
                <th>Solar Equipment Tax Revenue</th>
                <th>Total {currentYear} Net Revenue</th>
              </tr>
            </thead>
            <tbody>
              {calculatedUnits.map((unit, index) => {
                const netLandRevenue = unit.landRevenue - unit.previousFarmland;
                const totalNetRevenue = netLandRevenue + unit.equipmentRevenue;
                return (
                  <tr key={index}>
                    <td>{unit.name}</td>
                    <td>{formatCurrency(unit.previousFarmland)}</td>
                    <td>{formatCurrency(unit.landRevenue)}</td>
                    <td className="rowBold">
                      {formatCurrency(netLandRevenue)}
                    </td>
                    <td>{formatCurrency(unit.equipmentRevenue)}</td>
                    <td className="rowHighlight">{formatCurrency(totalNetRevenue)}</td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="rowHighlight">
                <td>Total All Units</td>
                <td>{formatCurrency(calculatedUnits.reduce((s, u) => s + u.previousFarmland, 0))}</td>
                <td>{formatCurrency(calculatedUnits.reduce((s, u) => s + u.landRevenue, 0))}</td>
                <td>{formatCurrency(calculatedUnits.reduce((s, u) => s + (u.landRevenue - u.previousFarmland), 0))}</td>
                <td>{formatCurrency(calculatedUnits.reduce((s, u) => s + u.equipmentRevenue, 0))}</td>
                <td>{formatCurrency(calculatedUnits.reduce((s, u) => s + (u.landRevenue - u.previousFarmland + u.equipmentRevenue), 0))}</td>
              </tr>
            </tfoot>
          </table>
        </>
      )}

        {(!isQEP && isWind) && (
        <>
          <h1 className="page-section-title-med">Year 1 Summary (Wind, Non-QEP)</h1>
          <table className="basicTable">
            <thead>
              <tr>
                <th>Political Unit</th>
                <th>Previous Farmland</th>
                <th>Wind Land</th>
                <th>Net Land Revenue</th>
                <th>Wind Equipment Tax Revenue</th>
                <th>Total {currentYear} Net Revenue</th>
              </tr>
            </thead>
            <tbody>
              {calculatedUnits.map((unit, index) => {
                const netLandRevenue = unit.landRevenue - unit.previousFarmland;
                const totalNetRevenue = netLandRevenue + unit.equipmentRevenue;
                return (
                  <tr key={index}>
                    <td>{unit.name}</td>
                    <td>{formatCurrency(unit.previousFarmland)}</td>
                    <td>{formatCurrency(unit.landRevenue)}</td>
                    <td>{formatCurrency(netLandRevenue)}</td>
                    <td>{formatCurrency(unit.equipmentRevenue)}</td>
                    <td>{formatCurrency(totalNetRevenue)}</td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="rowHighlight">
                <td>Total All Units</td>
                <td>{formatCurrency(calculatedUnits.reduce((s, u) => s + u.previousFarmland, 0))}</td>
                <td>{formatCurrency(calculatedUnits.reduce((s, u) => s + u.landRevenue, 0))}</td>
                <td>{formatCurrency(calculatedUnits.reduce((s, u) => s + (u.landRevenue - u.previousFarmland), 0))}</td>
                <td>{formatCurrency(calculatedUnits.reduce((s, u) => s + u.equipmentRevenue, 0))}</td>
                <td>{formatCurrency(calculatedUnits.reduce((s, u) => s + (u.landRevenue - u.previousFarmland + u.equipmentRevenue), 0))}</td>
              </tr>
            </tfoot>
          </table>
        </>
      )}

        {(isQEP && isWind) && (
        <>
          <h1 className="page-section-title-med">Year 1 Summary (Wind, QEP)</h1>
          <table className="basicTable">
            <thead>
              <tr>
                <th>Political Unit</th>
                <th>Previous Farmland</th>
                <th>QEP Base Revenue</th>
                <th>QEP Discretionary Revenue</th>
                <th>Total {currentYear} Net Revenue</th>
              </tr>
            </thead>
            <tbody>
              {calculatedUnits.map((unit, index) => {
                const totalNet = unit.qepBaseRevenue + unit.qepDiscretionaryRevenue - unit.previousFarmland;
                return (
                  <tr key={index}>
                    <td>{unit.name}</td>
                    <td>{formatCurrency(unit.previousFarmland)}</td>
                    <td>{formatCurrency(unit.qepBaseRevenue)}</td>
                    <td>{formatCurrency(unit.qepDiscretionaryRevenue)}</td>
                    <td>{formatCurrency(totalNet)}</td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="rowHighlight">
                <td>Total All Units</td>
                <td>{formatCurrency(calculatedUnits.reduce((s, u) => s + u.previousFarmland, 0))}</td>
                <td>{formatCurrency(calculatedUnits.reduce((s, u) => s + u.qepBaseRevenue, 0))}</td>
                <td>{formatCurrency(calculatedUnits.reduce((s, u) => s + u.qepDiscretionaryRevenue, 0))}</td>
                <td>{formatCurrency(calculatedUnits.reduce((s, u) => s + (u.qepBaseRevenue + u.qepDiscretionaryRevenue - u.previousFarmland), 0))}</td>
              </tr>
            </tfoot>
          </table>
        </>
      )}

      <br></br>

      <ProjectLifeBreakdown />

        <h1 className="page-section-title-med">Jurisdictional Gross & NPV Totals</h1>
        <table className="basicTable">
          <thead>
            <tr>
              <th>Jurisdiction</th>
              <th>Gross Over the Life of the Project (Total Dollar Value)</th>
              <th>Net Present Value Over the Life of the Project (Discounted for future inflation and risk)</th>
            </tr>
          </thead>
          <tbody>
            {calculatedUnits.map((unit, index) => (
              <tr key={index}>
                <td>{unit.name}</td>
                <td>{formatCurrency(unit.grossTotal)}</td>
                <td>{formatCurrency(unit.npvTotal)}</td>
              </tr>
            ))}

            <tr className="rowHighlight">
              <td><strong>All Jurisdictions</strong></td>
              <td><strong>{formatCurrency(calculatedUnits.reduce((sum, u) => sum + u.grossTotal, 0))}</strong></td>
              <td><strong>{formatCurrency(calculatedUnits.reduce((sum, u) => sum + u.npvTotal, 0))}</strong></td>
            </tr>
          </tbody>
        </table>
        <br></br>

        <table className="basicTable">
          <thead>
            <tr>
              <th>Year</th>
              {Array.from({ length: Number(years) + 1 }, (_, i) => (
                <th key={i}>{startYear + i}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            {calculatedUnits.map((unit, unitIndex) => (
              <tr key={unitIndex}>
                <td>{unit.name}</td>
                {unit.yearlyCashFlows.map((value, i) => (
                  <td key={i}>{formatCurrency(value)}</td>
                ))}
              </tr>
            ))}

            <tr className="rowBold">
              <td>Total Gross Per Year (All Jurisdictions)</td>
              {Array.from({ length: Number(years) + 1}, (_, i) => {
                const yearTotal = calculatedUnits.reduce((sum, unit) => sum + unit.yearlyCashFlows[i], 0);
                return <td key={i}>{formatCurrency(yearTotal)}</td>;
              })}
            </tr>

            <tr className="rowHighlight">
              <td colSpan={3}>Gross Over the Life of the Project (Total Dollar Value)</td>
              <td colSpan={Number(years) + 1}>
                {formatCurrency(calculatedUnits.reduce((sum, u) => sum + u.grossTotal, 0))}
              </td>
            </tr>

            <tr className="rowHighlight">
              <td colSpan={3}>Net Present Value Over the Life of the Project (Discounted for future inflation and risk)</td>
              <td colSpan={Number(years) + 1} className="rowHighlight">
                {formatCurrency(calculatedUnits.reduce((sum, u) => sum + u.npvTotal, 0))}
              </td>
            </tr>

          </tbody>
        </table>

        <CommunityBenefitsHeader />

        <table className="basicTable">
          <thead>
              <th></th>
              <th>Expenditure</th>
              <th>Jurisdiction</th>
              <th>Unit Cost</th>
              <th>Total Lifetime Benefit</th>
          </thead>

          <tbody>
              <tr>
                  <td className="com-benefits-table-logo"><img src="/photos-logos/roadway-maintenance.png" alt="Vector graphic of a roadway."></img></td>
                  <td>Roadway Maintenance</td>
                  <td>County</td>
                  <td>~$18,948 per mile</td> {/* Update Yearly */}
                  <td>~{Math.round((countyNPV) / 18948)} miles</td>{/* Update Yearly */}
              </tr>

              <tr>
                  <td className="com-benefits-table-logo"><img src="/photos-logos/fire-truck.png" alt="Vector graphic of a firefighter"></img></td>
                  <td>Fire Trucks</td>
                  <td>Township</td>
                  <td>~$2,100,000 per regular fire truck</td> {/* Update Yearly */}
                  <td>~{Math.round((townshipNPV) / 2100000)} fire truck(s)</td> {/* Update Yearly */}
              </tr>

              <tr>
                  <td style={{ minWidth: "100px", maxWidth: "200px" }}><img src="/photos-logos/teacher.png" alt="Vector graphic of a fire truck"></img></td>
                  <td>Public School Teachers</td>
                  <td>School District</td>
                  <td>~$94,585 per annual salary</td> {/* Update Yearly */}
                  <td>~{Math.round((schoolNPV) / 94585)} full-time employee annual salaries</td> {/* Update Yearly */}
              </tr>
          </tbody>
      </table>
    </div>
  );
}
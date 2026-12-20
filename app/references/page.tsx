import React from "react";
import Navbar from "@/components/Navbar";
import FooterComp from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";

export default function ReferencesPage() {

  return (
    <>
    <div className="home-page-wrapper">
    <Navbar />

    <main className="landing-container">

      <div className="intro-header-block">
          <h1 className="page-main-title">References</h1>
        </div>

        <div className="info-callout-box">
          <p>
            On this page, download updated information briefs for the project. You can also find
            the same briefs by visiting the{" "}
            <a 
              target="_blank" 
              rel="noopener noreferrer"
              href="https://graham.umich.edu/project/renewable-energy-tax-impacts"
              className="accent-link"
            >
              project landing page
            </a>.
          </p>

          <br></br>

          <p>
            Below are lists of all references and data sources, which can also be found on the briefs.
          </p>

          <br></br>

          <p>
            If you have any questions or concerns, please contact us by emailing{" "}
            <a href="mailto:empoweringcommunities@umich.edu" className="accent-link">
              empoweringcommunities@umich.edu
            </a>.
          </p>
        </div>

      <section className="about-section-divider">

        <div className="button-title">
          <h1 className="page-section-title" style={{ margin: 0 }}>
            Illinois
          </h1>

          <a
            className="inPageButton"
            href="/illinois/Illinois-Property-Tax-Final.pdf"
            download="Illinois-Policy-Brief.pdf"
          >
            Download the Illinois policy brief
          </a>
        </div>

        <div>
          <ol className="ref-list">
            <li>
              Illinois Department of Revenue, “How Is Farmland Assessed for Property Tax?,” Government of Illinois, accessed May 13th, 2025, <a target="_blank" 
              href="https://tax.illinois.gov/questionsandanswers/answer.319.html" className="contactPageLink">https://tax.illinois.gov/questionsandanswers/answer.319.html</a>.
            </li>

            <li>
              Illinois Department of Revenue, “Commercial Solar Energy Systems Valuation,” accessed August 4th, 2026, <a target="_blank" 
              href="https://tax.illinois.gov/content/dam/soi/en/web/tax/localgovernments/property/documents/commercialsolarenergysystemsvaluation.pdf" 
              className="contactPageLink">https://tax.illinois.gov/content/dam/soi/en/web/tax/localgovernments/property/documents/commercialsolarenergysystemsvaluation.pdf</a>.
            </li>

            <li>
              Conversation with Mclean County zoning office.
            </li>

            <li>
              Illinois Department of Revenue, “Wind Energy Device Valuation,” accessed May 13th, 2025, <a target="_blank" href="https://tax.illinois.gov/content/dam/soi/en/web/tax/
              localgovernments/property/documents/windenergydevicevaluation.pdf" className="contactPageLink">
              https://tax.illinois.gov/content/dam/soi/en/web/tax/localgovernments/property/documents/windenergydevicevaluation.pdf</a>
            </li>

            <li>
              Illinois Department of Revenue, “History of CPI’s and Trending Factors Used for Wind Energy Device Valuation,” January 2026, {" "}
              <a target="_blank" href="https://tax.illinois.gov/content/dam/soi/en/web/tax/localgovernments/property/documents/windenergytrendingfactors.pdf"
              className="contactPageLink">
              https://tax.illinois.gov/content/dam/soi/en/web/tax/localgovernments/property/documents/windenergytrendingfactors.pdf</a>.
            </li>

            <li>
              Illinois Department of Revenue, “Illinois Property Tax System: A General Guide to the Local Property Tax Cycle,” pp. 9: {" "}
              <a target="_blank" href="https://tax.illinois.gov/content/dam/soi/en/web/tax/research/publications/documents/localgovernment/ptax-1004.pdf"
              className="contactPageLink">
              https://tax.illinois.gov/content/dam/soi/en/web/tax/research/publications/documents/localgovernment/ptax-1004.pdf</a>.
            </li>

            <li>
              Illinois Department of Revenue, “Informational Bulletin,” June 2014, <a target="_blank"
              href="https://tax.illinois.gov/research/publications/bulletins.html"
              className="contactPageLink">
              https://tax.illinois.gov/research/publications/bulletins.html</a>.
            </li>

            <li>
              Illinois Department of Revenue, “Personal Property Replacement Tax,” accessed October 20th, 2024, {" "}
              <a target="_blank" href="https://tax.illinois.gov/localgovernments/personal-property-replacement-tax.html"
              className="contactPageLink">
              https://tax.illinois.gov/localgovernments/personal-property-replacement-tax.html</a>.
            </li>

            <li>
              Illinois Department of Revenue, “History of CPI’s and Trending Factors Used for Commercial Solar Energy Systems Valuation,” January 2025, {" "}
              <a target="_blank" href="https://tax.illinois.gov/content/dam/soi/en/web/tax/localgovernments/property/documents/solarenergytrendingfactor.pdf"
              className="contactPageLink">
              https://tax.illinois.gov/content/dam/soi/en/web/tax/localgovernments/property/documents/solarenergytrendingfactor.pdf</a>.
            </li>

            <li>
              Bungaran, Y. (n.d.). Firefighter. In The Noun Project. 
              Retrieved from {" "}
              <a target="_blank" href="https://thenounproject.com/search/icons/?q=firefighter" className="contactPageLink">
              https://thenounproject.com/search/icons/?q=firefighter</a>; Hermawan. (n.d.). Road.
              In The Noun Project. Retrieved from {" "}
              <a target="_blank" href="https://thenounproject.com/search/icons/?q=road" className="contactPageLink">
              https://thenounproject.com/search/icons/?q=road</a>; Hikami, E. (n.d.). Fire Truck. In The Noun Project. 
              Retrieved from {" "}<a target="_blank" href="https://thenounproject.com/search/icons/?q=firetruck" className="contactPageLink">
              https://thenounproject.com/search/icons/?q=firetruck</a>.
          </li>

          <li>
            Baruch Feigenbaum, Truong Bui, Jay Derr, Thuy Nguyen, and Nicholas Montano, “28th Annual Highway Report,” Reason Foundation, March 2025. {" "}
            <a target="_blank" href="https://reason.org/highway-report/28th-annual-highway-report/"
            className="contactPageLink">
            https://reason.org/highway-report/28th-annual-highway-report/</a>.
          </li>

          <li>
            United States Bureau of Labor Statistics, “May 2023 State Occupational Employment and Wage Estimates: Illinois,” May 2023. {" "}
            <a target="_blank" href="https://www.bls.gov/oes/2023/may/oes_il.htm" className="contactPageLink">
            https://www.bls.gov/oes/2023/may/oes_il.htm</a>; United States Bureau of Labor Statistics, “EMPLOYER COSTS FOR EMPLOYEE COMPENSATION – JUNE 2025,”
            September 12 2025, {" "}<a target="_blank" href="https://www.bls.gov/news.release/pdf/ecec.pdf" className="contactPageLink">https://www.bls.gov/news.release/pdf/ecec.pdf</a>.
          </li>

          <li>
            Summer Kiswani, “Homewood board approves purchase of $1.3 million fire truck,” Homewood Flossmoor Chronicle, January 12 2025, {" "}
            <a target="_blank" href="https://www.hfchronicle.com/2025/01/22/homewood-board-approves-purchase-of-1-3-million-fire-truck/"
            className="contactPageLink">
            https://www.hfchronicle.com/2025/01/22/homewood-board-approves-purchase-of-1-3-million-fire-truck/</a>.
          </li>

          <li>
            National Education Association, “Educator Pay Data 2025,” {" "}
            <a target="_blank" href="https://www.nea.org/resource-library/educator-pay-and-student-spending-how-doesyour-state-rank"
            className="contactPageLink">
            https://www.nea.org/resource-library/educator-pay-and-student-spending-how-doesyour-state-rank</a>; 
            United States Bureau of Labor Statistics, “EMPLOYER COSTS FOR EMPLOYEE COMPENSATION – JUNE 2025,” September 12
            2025, {" "}
            <a target="_blank" href="https://a8d50b36.delivery.rocketcdn.me/wp-content/uploads/28th-annual-highway-report.pdf"
            className="contactPageLink">https://a8d50b36.delivery.rocketcdn.me/wp-content/uploads/28th-annual-highway-report.pdf</a>.
          </li>

          <li>
            United States Bureau of Labor Statistics, “25-4022 Librarians and Media Collections Specialists,” Occupational Employment and Wages, May 2023, {" "}
            <a target="_blank" href="https://www.bls.gov/oes/2023/may/oes254022.htm"
            className="contactPageLink"> https://www.bls.gov/oes/2023/may/oes254022.htm</a>;
            United States Bureau of Labor Statistics, “EMPLOYER COSTS FOR EMPLOYEE COMPENSATION – JUNE 2025,” September 12th 2025, {" "}
            <a target="_blank" href="https://www.bls.gov/news.release/pdf/ecec.pdf" className="contactPageLink">
            https://www.bls.gov/news.release/pdf/ecec.pdf</a>.
          </li>

          <li>
            “Midwest Construction Professionals, “Bureau Valley High School”, {" "}
            <a target="_blank" href="https://midconpro.com/projects/bureau_hs/"
            className="contactPageLink"> https://midconpro.com/projects/bureau_hs/</a>;
            Adam Rollins, “Illinois school district approves $152 million to improve, renovate three campuses,” Government Market News, {" "}
            <a target="_blank" href="https://govmarketnews.com/illinois-school-district-approves-152-million-to-improve-renovate-three-campuses/" className="contactPageLink">
            https://govmarketnews.com/illinois-school-district-approves-152-million-to-improve-renovate-three-campuses/</a>.
          </li>

          </ol>
          </div>
      </section>

      <br></br>


      <section className="about-section-divider">
        <div className="button-title">
          <h1 className="page-section-title" style={{ margin: 0 }}>
            Indiana
          </h1>

          <a
            className="inPageButton"
            href="/indiana/Indiana-Property-Tax-Final.pdf"
            download="Indiana-Policy-Brief.pdf"
          >
            Download the Indiana policy brief
          </a>
        </div>

        <div>
          <ol className="ref-list">

            <li>
              Barry Wood, “2024 Solar Land Base Rates,” memorandum, Indiana Department of Local Government Finance, December 7, 2023, {" "}
              <a target="_blank" href="https://www.in.gov/dlgf/files/2023-memos/231207-Wood-Memo-2024-Solar-Land-Base-Rates-.pdf"
              className="contactPageLink"> https://www.in.gov/dlgf/files/2023-memos/231207-Wood-Memo-2024-Solar-Land-Base-Rates-.pdf</a>.
            </li>

            <li>
              Barry Wood, “Assessing Renewable Energy,” presentation, Indiana Department of Local Government Finance, August 1, 2021, {" "}
              <a target="_blank" href="https://www.in.gov/dlgf/files/2021-presentations/210801-Wood-Presentation-Assessing-Renewable-Energy.pdf"
              className="contactPageLink"> https://www.in.gov/dlgf/files/2021-presentations/210801-Wood-Presentation-Assessing-Renewable-Energy.pdf</a>.
            </li>

            <li>
              "Circuit Breaker Overview," presentation, Indiana Department of Local Government Finance, April 21, 2021, {" "}
              <a target="_blank" href="https://www.in.gov/dlgf/files/210421-Van-Dorp-Presentation-Circuit-Breaker.pdf"
              className="contactPageLink"> https://www.in.gov/dlgf/files/210421-Van-Dorp-Presentation-Circuit-Breaker.pdf</a>.
            </li>

            <li>
              Indiana Department of Local Government Finance, "About Us" {" "}
              <a target="_blank" href="https://www.in.gov/dlgf/about-us/"
              className="contactPageLink"> https://www.in.gov/dlgf/about-us/</a>.
            </li>

            <li>
              Fred Van Dorp and David Marusarz, “Maximum Levies in Practice,” Indiana Department of Local Government Finance, {" "}
              <a target="_blank" href="https://www.in.gov/dlgf/files/2023-presentation/230419-VanDorp-Marusarz-Presentation-Maximum-Levies-in-Practice.pdf"
              className="contactPageLink"> https://www.in.gov/dlgf/files/2023-presentation/230419-VanDorp-Marusarz-Presentation-Maximum-Levies-in-Practice.pdf</a>.
            </li>

            <li>
              Indiana Department of Local Government Finance, “Reports and Data,” accessed June 18, 2024, {" "}
              <a target="_blank" href="https://www.in.gov/dlgf/reports-and-da-ta/reports/"
              className="contactPageLink"> https://www.in.gov/dlgf/reports-and-da-ta/reports/</a>.
            </li>

            <li>
              Indiana Department of Local Government Finance, “Referendum Information,” {" "}
              <a target="_blank" href="https://www.in.gov/dlgf/referendum-information/"
              className="contactPageLink"> https://www.in.gov/dlgf/referendum-information/</a>.
            </li>

            <li>
              Barry Wood, “Assessing Renewable Energy,” presentation, Indiana Department of Local Government Finance, August 1, 2021, {" "}
              <a target="_blank" href="https://www.in.gov/dlgf/files/2021-presentations/210801-Wood-Presentation-Assessing-Renewable-Energy.pdf"
              className="contactPageLink"> https://www.in.gov/dlgf/files/2021-presentations/210801-Wood-Presentation-Assessing-Renewable-Energy.pdf</a>.
            </li>

            <li>
              Indiana Department of Local Government Finance, “Real Property Assessment Guidelines, Chapter 2,” {" "}
              <a target="_blank" href="https://www.in.gov/dlgf/files/2021-assessment-guidelines/Chapter-2.pdf"
              className="contactPageLink"> https://www.in.gov/dlgf/files/2021-assessment-guidelines/Chapter-2.pdf</a>.
            </li>

            <li>
              Interview with municipal tax advisor, 4/17/24.
            </li>

            <li>
              Barry Wood, “2024 Solar Land Base Rates,” memorandum, Indiana Department of Local Government Finance, December 7, 2023, {" "}
              <a target="_blank" href="https://www.in.gov/dlgf/files/2023-memos/231207-Wood-Memo-2024-Solar-Land-Base-Rates-.pdf"
              className="contactPageLink"> https://www.in.gov/dlgf/files/2023-memos/231207-Wood-Memo-2024-Solar-Land-Base-Rates-.pdf</a>.
            </li>

            <li>
              Guidance from solar developer, 12/13/2024.
            </li>

            <li>
              Indiana Department of Local Government Finance, “Chapter 2: Assessing Property for Property Taxes,” in Assessing Property for Property Taxes: Indiana Assessor’s Manual, {" "}
              <a target="_blank" href="https://www.in.gov/dlgf/files/bk1ch2-4.pdf"
              className="contactPageLink"> https://www.in.gov/dlgf/files/bk1ch2-4.pdf</a>.
            </li>

            <li>
              Daniel Shackle, “Agland Base Rate,” memorandum, Indiana Department of Local Government Finance, December 29, 2023, {" "}
              <a target="_blank" href="https://www.in.gov/dlgf/files/2023-memos/231229-Wood-Memo-Agland-Base-Rate.pdf"
              className="contactPageLink"> https://www.in.gov/dlgf/files/2023-memos/231229-Wood-Memo-Agland-Base-Rate.pdf</a>.
            </li>

            <li>
              National Renewable Energy Laboratory, “Solar Installed System Cost Analysis”, National Renewable Energy Laboratory, accessed June 24, 2024, {" "}
              <a target="_blank" href="https://www.nrel.gov/solar/market-research-analysis/solar-installed-system-cost.html"
              className="contactPageLink"> https://www.nrel.gov/solar/market-research-analysis/solar-installed-system-cost.html</a>.
            </li>

            <li>
              Lawrence Berkeley National Laboratory, “Land-Based Wind Market Report: 2023 Edition”, Lawrence Berkeley National Laboratory, August 2023, {" "}
              <a target="_blank" href="https://www.energy.gov/sites/default/files/2023-08/land-based-wind-market-report-2023-edition.pdf"
              className="contactPageLink"> https://www.energy.gov/sites/default/files/2023-08/land-based-wind-market-report-2023-edition.pdf</a>.
            </li>

            <li>
              Larry DeBoer, “Solar Energy Projects and Property Taxes,” Purdue University Extension, February 2023, {" "}
              <a target="_blank" href="https://extension.purdue.edu/news/2023/02/solar-energy-projects-and-property-taxes.html"
              className="contactPageLink"> https://extension.purdue.edu/news/2023/02/solar-energy-projects-and-property-taxes.html</a>.
            </li>

            <li>
              Barry Wood, “General Instructions for Filing Utility Ad Val Tax Returns,” memorandum, Indiana Department of Local Government Finance, November 15, 2023, {" "}
              <a target="_blank" href="https://www.in.gov/dlgf/files/231115-Wood-Memo-General-Instructions-for-Filing-Utility-Ad-Val-Tax-Returns.pdf"
              className="contactPageLink"> https://www.in.gov/dlgf/files/231115-Wood-Memo-General-Instructions-for-Filing-Utility-Ad-Val-Tax-Returns.pdf</a>.
            </li>

            <li>
              Guidance from local community partner, 1/15/25.
            </li>

            <li>
              Indiana Department of Revenue, “Departmental “Notice #1”, December, 2023, {" "}
              <a target="_blank" href="https://www.in.gov/dor/files/dn01.pdf"
              className="contactPageLink"> https://www.in.gov/dor/files/dn01.pdf</a>.
            </li>

            <li>
              Larry DeBoer, “NextERA Technical Appendix B”, September 2022, {" "}
              <a target="_blank" href="https://pcrd.purdue.edu/wp-content/themes/pcrd/repo-files/nextera-technical-appendix-b-final.pdf"
              className="contactPageLink"> https://pcrd.purdue.edu/wp-content/themes/pcrd/repo-files/nextera-technical-appendix-b-final.pdf</a>.
            </li>

            <li>
              Hermawan. (n.d.). Road. In The Noun Project. Retrieved from {" "}
              <a target="_blank" href="https://thenounproject.com/search/icons/?q=road"
              className="contactPageLink"> https://thenounproject.com/search/icons/?q=road</a>.
            </li>

            <li>
              Baruch Feigenbaum, Truong Bui, Jay Derr, Thuy Nguyen, and Nicholas Montano, “28th Annual Highway Report,” Reason Foundation, March 2025, {" "}
              <a target="_blank" href="https://a8d50b36.delivery.rocketcdn.me/wp-content/uploads/28th-annual-highway-report.pdf"
              className="contactPageLink"> https://a8d50b36.delivery.rocketcdn.me/wp-content/uploads/28th-annual-highway-report.pdf</a>.
            </li>

            <li>
              United States Bureau of Labor Statistics, “May 2023 State Occupational Employment and Wage Estimates: Indiana,” May 2023, {" "}
              <a target="_blank" href="https://www.bls.gov/oes/2023/may/oes_in.htm"
              className="contactPageLink"> https://www.bls.gov/oes/2023/may/oes_in.htm</a>; United States Bureau of Labor Statistics, 
              “EMPLOYER COSTS FOR EMPLOYEE COMPENSATION – JUNE 2025,” September 12 2025, 
              <a target="_blank" href="https://www.bls.gov/news.release/pdf/ecec.pdf"
              className="contactPageLink"> https://www.bls.gov/news.release/pdf/ecec.pdf</a>;
            </li>

          </ol>
        </div>
      </section>

      <section className="about-section-divider">
      <div className="button-title"
        >
          <h1 className="page-section-title" style={{ margin: 0 }}>
            Iowa
          </h1>

          <a
            className="inPageButton"
            href="/iowa/Iowa-Property-Tax-Final.pdf"
            download="Iowa-Policy-Brief.pdf"
          >
            Download the Iowa policy brief
          </a>
      </div>

      <div>
        <ol className="ref-list">

          <li>
            “Tax Levy Calculation,” Story County Iowa, Accessed June 22nd, 2025, {" "}
            <a target="_blank" href="https://www.storycountyiowa.gov/645/Tax-Levy-Calculation" className="contactPageLink">
            https://www.storycountyiowa.gov/645/Tax-Levy-Calculation</a>.
          </li>

          <li>
            “Windswept Fields of Opportunity: Iowa Wind Energy County Tax Impact Studies,” Center for Rural Affairs, Published Jun. 2023, {" "}
            <a target="_blank" href="https://www.cfra.org/sites/default/files/publications/05-23-windswept-fields-of-opportunity-web.pdf" className="contactPageLink">
            https://www.cfra.org/sites/default/files/publications/05-23-windswept-fields-of-opportunity-web.pdf</a>.
          </li>

          <li>
            U.S. Energy Information Administration, “Glossary,” Accessed Apr. 28th, 2025, {" "}
            <a target="_blank" href="https://www.eia.gov/tools/glossary/index.php?id=Capacity_factor"
            className="contactPageLink">https://www.eia.gov/tools/glossary/index.php?id=Capacity_factor</a>.
          </li>

          <li>
            U.S. Energy Information Administration, “Electric Power Monthly,” Accessed Apr. 28th, 2025, {" "}
            <a target="_blank" href="https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=table_6_07_b"
            className="contactPageLink">
            https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=table_6_07_b</a>.
          </li>

          <li>
            U.S. Energy Information Administration, “What is the difference between electricity generation capacity and electricity generation?,” Accessed Apr.
            28th, 2025, {" "} <a target="_blank" href="https://www.eia.gov/tools/faqs/faq.php?id=101&t=3" className="contactPageLink">
            https://www.eia.gov/tools/faqs/faq.php?id=101&t=3</a>.
          </li>

          <li>
            Iowa Code 476.25. Accessed Apr. 28th, 2025, {" "}
            <a target="_blank" href="https://www.legis.iowa.gov/docs/code//476.pdf" className="contactPageLink">https://www.legis.iowa.gov/docs/code//476.pdf</a>.
          </li>

          <li>
            Iowa Utilities Commission, “Electric Service Area Boundary Map.” Accessed Apr. 28th, 2025, {" "}
            <a target="_blank" href="https://iuc.iowa.gov/regulated-industries/electric/electric-service-area-boundary-map" className="contactPageLink">
            https://iuc.iowa.gov/regulated-industries/electric/electric-service-area-boundary-map</a>.
          </li>

          <li>
            Iowa Code 427B.26. Accessed Apr. 28th, 2025, {" "}
            <a target="_blank" href="https://www.legis.iowa.gov/docs/code/427b.26.pdf" className="contactPageLink">
            https://www.legis.iowa.gov/docs/code/427b.26.pdf</a>.
          </li>

          <li>
            Iowa Department of Revenue, “Utility Replacement Tax Basics,” accessed June 19th, 2025. {" "}
            <a target="_blank" href="https://revenue.iowa.gov/taxes/tax-guidance/property-tax/utility-replacement-tax-basics" className="contactPageLink">
            https://revenue.iowa.gov/taxes/tax-guidance/property-tax/utility-replacement-tax-basics</a>.
          </li>

          <li>
            “Rollback Information,” Story County, Iowa, Accessed Mar. 20th, 2025, {" "}
            <a target="_blank" href="https://www.storycountyiowa.gov/644/Rollback-Information"
            className="contactPageLink">https://www.storycountyiowa.gov/644/Rollback-Information</a>.
          </li>

          <li>
            Order Certifying Percentages for Assessment Limits,” Iowa Department of Revenue, Published Nov. 1, 2023, Accessed Mar. 20, 2025, {" "}
            <a target="_blank" href="https://www.dubuquecountyiowa.gov/ArchiveCenter/ViewFile/Item/408" className="contactPageLink">
            https://www.dubuquecountyiowa.gov/ArchiveCenter/ViewFile/Item/408</a>.
          </li>

          <li>
            Iowa League of Cities, “Tax Increment Finance,” Published Jan. 2022, Accessed Apr. 28th, 2025, {" "}
            <a target="_blank" href="https://iowaleague.org/wp-content/uploads/TIF_FactSheet_jan22.pdf" className="contactPageLink">
            https://iowaleague.org/wp-content/uploads/TIF_FactSheet_jan22.pdf</a>.
          </li>

          <li>
            Iowa Department of Revenue, “Iowa Property Tax Overview,” accessed Jan. 2025, {" "}
            <a target="_blank" href="https://revenue.iowa.gov/taxes/tax-guidance/property-tax/iowa-property-tax-overview" className="contactPageLink">
            https://revenue.iowa.gov/taxes/tax-guidance/property-tax/iowa-property-tax-overview</a>.
          </li>

          <li>
            See “Utility-Scale Solar,” Linn County, IA, accessed Apr. 28th, 2025, {" "}
            <a target="_blank" href="https://www.linncountyiowa.gov/1525/Utility-Scale-Solar" className="contactPageLink">
            https://www.linncountyiowa.gov/1525/Utility-Scale-Solar</a>.
          </li>

          <li>
            Iowa Department of Revenue, “Utility Replacement Tax Basics,” accessed June 19th, 2025 {" "}
            <a target="_blank" href="https://revenue.iowa.gov/taxes/tax-guidance/property-tax/utility-replacement-tax-basics" 
            className="contactPageLink">
            https://revenue.iowa.gov/taxes/tax-guidance/property-tax/utility-replacement-tax-basics</a>.
          </li>

          <li>
            “Resource Guide: Taxing Utility-Scale Solar Projects in Iowa,” Center for Rural Affairs, Accessed Mar. 20th, 2025, {" "}
            <a target="_blank" href="https://www.cfra.org/sites/default/files/publications/taxing-utility-scale-solar-in-iowa-resource-guide.pdf"
            className="contactPageLink">
            https://www.cfra.org/sites/default/files/publications/taxing-utility-scale-solar-in-iowa-resource-guide.pdf</a>.
          </li>

          <li>
            Iowa Code § 437A.18.
          </li>

          <li>
            Iowa Code § 437A.8.1.
          </li>

          <li>
            “Resource Guide: Taxing Utility-Scale Solar Projects in Iowa,” from {" "}
            “Windswept Fields of Opportunity: Iowa Wind Energy County Tax Impact Studies,” Center for Rural Affairs, Published Jun. 2023, 
            <a target="_blank" href="https://www.cfra.org/sites/default/files/publications/05-23-windswept-fields-of-opportunity-web.pdf"
            className="contactPageLink">
            https://www.cfra.org/sites/default/files/publications/05-23-windswept-fields-of-opportunity-web.pdf</a>.
          </li>

          <li>
            Iowa Code § 427B.26(2).
          </li>

          <li>
            Iowa Code § 427B.26(3)(b).
          </li>

          <li>
            “Windswept Fields of Opportunity: Iowa Wind Energy County Tax Impact Studies,” Center for Rural Affairs, Published Jun. 2023, {" "}
            <a target="_blank" href="https://www.cfra.org/sites/default/files/publications/05-23-windswept-fields-of-opportunity-web.pdf"
            className="contactPageLink">
            https://www.cfra.org/sites/default/files/publications/05-23-windswept-fields-of-opportunity-web.pdf</a>.
          </li>

          <li>
            Iowa Code § 403.19.
          </li>

          <li>
            “Windswept Fields of Opportunity: Iowa Wind Energy County Tax Impact Studies,” at p. 7.
          </li>

          <li>
            Susan Crowley, “Legislative Guide to Urban Renewal and Tax Increment Financing,” Iowa Legislative Services Agency, Published December 2007,
            Accessed Mar. 20th, 2025, {" "}
            <a target="_blank" href="https://www.legis.iowa.gov/docs/central/guides/urbannew.pdf" className="contactPageLink">
            https://www.legis.iowa.gov/docs/central/guides/urbannew.pdf</a>.
          </li>

          <li>
            “How is Your Property Tax Calculated?”, Iowa Treasurers, Published 2023, Accessed May 4th, 2025, {" "}
            <a target="_blank" href="https://www.iowatreasurers.org/kcfinder/upload/Guthrie/How%20Is%20Your%20Property%20Tax%20Calculated%202023.pdf"
            className="contactPageLink">
            https://www.iowatreasurers.org/kcfinder/upload/Guthrie/How%20Is%20Your%20Property%20Tax%20Calculated%202023.pdf</a>.
          </li>

          <li>
            German Mandrini, “Understanding Iowa’s Corn Suitability Rating Index (CSR2),” Farmers Business Network, Published May 9th, 2023, {" "}
            <a target="_blank" href="https://www.fbn.com/community/blog/iowa-corn-suitability-rating-index-csr2?srsltid=AfmBOoowGT9PaMW5Y2F3DXeQb5KNFgYoDb9hG1RmfDCb4zkXGyuo_dVZ"
            className="contactPageLink">
            https://www.fbn.com/community/blog/iowa-corn-suitability-rating-index-csr2?srsltid=AfmBOoowGT9PaMW5Y2F3DXeQb5KNFgYoDb9hG1RmfDCb4zkXGyuo_dVZ</a>.
          </li>

          <li>
            “Land Valuation,” Iowa Real Property Appraisal Manual, Iowa Department of Revenue, Accessed May 4th, 2025, {" "}
            <a target="_blank" href="https://revenue.iowa.gov/taxes/tax-guidance/property-tax/iowa-real-property-appraisal-manual" 
            className="contactPageLink">
            https://revenue.iowa.gov/taxes/tax-guidance/property-tax/iowa-real-property-appraisal-manual</a>.
          </li>

          <li>
            “Rollback Rates & Levies,” Des Moines County, Accessed June 19th, 2025, {" "}
            <a target="_blank" href="https://desmoinescounty.iowa.gov/assessor/rollback_rate_levies/"
            className="contactPageLink">
            https://desmoinescounty.iowa.gov/assessor/rollback_rate_levies/</a>.
          </li>

          <li>
            “Property Tax & Tax Replacement,” Iowa Department of Revenue, Accessed June 19th, 2025, {" "}
            <a target="_blank" href="https://dom.iowa.gov/local-government/property-tax-tax-replacement" className="contactPageLink">
            https://dom.iowa.gov/local-government/property-tax-tax-replacement</a>.
          </li>

          <li>
            “PV Capacity Factors,” Energy Markets & Policy, Berkeley Lab, Accessed June 8th, 2025, {" "}
            <a target="_blank" href="https://emp.lbl.gov/pv-capacity-factors" className="contactPageLink">
            https://emp.lbl.gov/pv-capacity-factors</a>.
          </li>

          <li>
            “AY 2023 Agricultural Productivity Per Acre Values,” Iowa Department of Revenue, Accessed Jun. 1st, 2025, {" "}
            <a target="_blank" href="https://revenue.iowa.gov/media/100/download?inline" className="contactPageLink">
            https://revenue.iowa.gov/media/100/download?inline</a>.
          </li>

          <li>
            “Iowa County Summary Highlights 2022,” Census of Agriculture, U.S. Department of Agriculture, Accessed Jun. 1st, 2025, {" "}
            <a target="_blank" href="https://www.nass.usdagov/Publications/AgCensus/2022/Full_Report/Volume_1,_Chapter_2_County_Level/Iowa/st19_2_001_001.pdf." className="contactPageLink">
            https://www.nass.usdagov/Publications/AgCensus/2022/Full_Report/Volume_1,_Chapter_2_County_Level/Iowa/st19_2_001_001.pdf.</a>.
          </li>

          <li>
            Bradley Miller, “County Weighted Average CSR2,” Iowa State University, Accessed Jun. 1st, 2025, {" "}
            <a target="_blank" href="https://www.agron.iastate.edu/glsi/soil-interpretations-images/county-weighted-average-csr2/"
            className="contactPageLink">
            https://www.agron.iastate.edu/glsi/soil-interpretations-images/county-weighted-average-csr2/</a>.
          </li>

          <li>
            “Iowa County Summary Highlights 2022,” Census of Agriculture, U.S. Department of Agriculture, Accessed Jun. 1st, 2025, {" "}
            <a target="_blank" href="https://www.nass.usda.gov/Publications/AgCensus/2022/Full_Report/Volume_1,_Chapter_2_County_Level/Iowa/st19_2_001_001.pdf"
            className="contactPageLink">
            https://www.nass.usda.gov/Publications/AgCensus/2022/Full_Report/Volume_1,_Chapter_2_County_Level/Iowa/st19_2_001_001.pdf</a>.
          </li>

          <li>
            Bradley Miller, “County Weighted Average CSR2,” Iowa State University, Accessed Jun. 1st, 2025, {" "}
            <a target="_blank" href="https://www.agron.iastate.edu/glsi/soil-interpretations-images/county-weighted-average-csr2/"
            className="contactPageLink">
            https://www.agron.iastate.edu/glsi/soil-interpretations-images/county-weighted-average-csr2/</a>.
          </li>

          <li>
            “Iowa Property Tax Rollback Adjustments,” Iowa Department of Revenue, Accessed Jun. 1st, 2025, {" "}
            <a target="_blank" href="https://www.legis.iowa.gov/docs/publications/FCTA/1460458.pdf"
            className="contactPageLink">
            https://www.legis.iowa.gov/docs/publications/FCTA/1460458.pdf</a>.
          </li>

          <li>
            Iowa Administrative Bulletin, Vol. XLVII, Published Dec. 11th, 2024, p. 5893, {" "}
            <a target="_blank" href="https://www.legis.iowa.gov/docs/aco/bulletin/12-11-2024.pdf" className="contactPageLink">
            https://www.legis.iowa.gov/docs/aco/bulletin/12-11-2024.pdf</a>.
          </li>

          <li>
            Iowa Code § 437A.7.
          </li>

          <li>
            Bungaran, Y. (n.d.). Firefighter. In The Noun Project. 
            Retrieved from {" "}
            <a target="_blank" href="https://thenounproject.com/search/icons/?q=firefighter" className="contactPageLink">
            https://thenounproject.com/search/icons/?q=firefighter</a>; Hermawan. (n.d.). Road.
            In The Noun Project. Retrieved from {" "}
            <a target="_blank" href="https://thenounproject.com/search/icons/?q=road" className="contactPageLink">
            https://thenounproject.com/search/icons/?q=road</a>; Hikami, E. (n.d.). Fire Truck. In The Noun Project. 
            Retrieved from {" "}<a target="_blank" href="https://thenounproject.com/search/icons/?q=firetruck" className="contactPageLink">
            https://thenounproject.com/search/icons/?q=firetruck</a>.
          </li>

          <li>
            Baruch Feigenbaum, Truong Bui, Jay Derr, Thuy Nguyen, and Nicholas Montano, “28th Annual Highway Report,” Reason Foundation, March 2025. {" "}
            <a target="_blank" href="https://reason.org/highway-report/28th-annual-highway-report/"
            className="contactPageLink">
            https://reason.org/highway-report/28th-annual-highway-report/</a>.
          </li>

          <li>
            United States Bureau of Labor Statistics, “May 2023 State Occupational Employment and Wage Estimates: Iowa,” May 2023. {" "}
            <a target="_blank" href="https://www.bls.gov/oes/2023/may/oes_wi.htm" className="contactPageLink">
            https://www.bls.gov/oes/2023/may/oes_ia.htm</a>; United States Bureau of Labor Statistics, “EMPLOYER COSTS FOR EMPLOYEE COMPENSATION – JUNE 2025,”
            September 12 2025, {" "}<a target="_blank" href="https://www.bls.gov/news.release/pdf/ecec.pdf" className="contactPageLink">https://www.bls.gov/news.release/pdf/ecec.pdf</a>.
          </li>

          <li>
            Keegan Turnbough, “Dubuque Fire Department unveils new $1.4 million ladder truck,” Feb 3 2026, {" "}
            <a target="_blank" href="https://www.kcrg.com/2026/02/03/dubuque-fire-department-unveils-new-14-million-ladder-truck/" 
            className="contactPageLink">
            https://www.kcrg.com/2026/02/03/dubuque-fire-department-unveils-new-14-million-ladder-truck/</a>.
          </li>

          <li>
            National Education Association, “Educator Pay Data 2025,” {" "}
            <a target="_blank" href="https://www.nea.org/resource-library/educator-pay-and-student-spending-how-doesyour-state-rank"
            className="contactPageLink">
            https://www.nea.org/resource-library/educator-pay-and-student-spending-how-doesyour-state-rank</a>; 
            United States Bureau of Labor Statistics, “EMPLOYER COSTS FOR EMPLOYEE COMPENSATION – JUNE 2025,” September 12th
            2025, {" "}
            <a target="_blank" href="https://www.bls.gov/ecec/"
            className="contactPageLink">https://www.bls.gov/ecec/</a>.
          </li>

          <li>
            United States Bureau of Labor Statistics, “25-4022 Librarians and Media Collections Specialists,” Occupational Employment and Wages, May 2023, {" "}
            <a target="_blank" href="https://www.bls.gov/oes/2023/may/oes254022.htm" className="contactPageLink">
            https://www.bls.gov/oes/2023/may/oes254022.htm.</a>; United States Bureau of Labor Statistics, “EMPLOYER COSTS FOR EMPLOYEE COMPENSATION
            – JUNE 2025,” September 12 2025, {" "}
            <a target="_blank" href="https://www.bls.gov/news.release/pdf/ecec.pdf" className="contactPageLink">https://www.bls.gov/news.release/pdf/ecec.pdf</a>.
          </li>

          <li>
            Libbie Randall, “Dozens of Iowa school districts asking voters to fund building updates this election,” KCRG ABC, Oct 27 2025, {" "}
            <a target="_blank" href="https://www.kcrg.com/2025/10/27/dozens-iowa-school-districts-asking-voters-fund-building-updates-this-election/"
            className="contactPageLink">
            https://www.kcrg.com/2025/10/27/dozens-iowa-school-districts-asking-voters-fund-building-updates-this-election/</a>.
          </li>
        </ol>
      </div>
      </section>

      <section className="about-section-divider">
        <div className="button-title"
        >
          <h1 className="page-section-title" style={{ margin: 0 }}>
            Michigan
          </h1>

          <a
            className="inPageButton"
            href="/michigan/Michigan-Property-Tax-Final.pdf"
            download="Michigan-Policy-Brief.pdf"
          >
            Download the Michigan policy brief
          </a>
      </div>

        <div>
          <ol className="ref-list">
            <li>
              “What is a Principal Residence Exemption?”, Michigan Department of Treasury, Accessed Mar. 9, 2025, {" "}
              <a target="_blank" href="https://www.michigan.gov/taxes/property/principal/what-is-a-principal-residence-exemption-pre-2"
              className="contactPageLink">
              https://www.michigan.gov/taxes/property/principal/what-is-a-principal-residence-exemption-pre-2</a>;
              Michigan Legislature, MCL 211.7ee, Accessed Mar. 9, 2025, {" "}
              <a target="_blank" href="https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-211-7ee" className="contactPageLink">
              https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-211-7ee</a>.
            </li>

            <li>
              Adam Yahya Rayes, “Need Help Decoding School Bond, Sinking Fund or Millage Proposals on Your Ballot? Start Here,” Michigan Public Radio
              (Nov. 1, 2024), <a target="_blank" href="https://www.michiganpublic.org/politics-government/2024-11-01/need-help-decoding-school-bond-sinking-fund-or-millage-proposals-on-your-ballot-start-here"
              className="contactPageLink">https://www.michiganpublic.org/politics-government/2024-11-01/need-help-decoding-school-bond-sinking-fund-or-millage-proposals-on-your-ballot-start-here</a>. 
            </li>

            <li>
              “A Closer Look at Your Tax Statement,” Pittsfield Charter Township, Accessed Mar. 9, 2025, {" "}
              <a target="_blank" href="https://www.pittsfield-mi.gov/850/A-Closer-LookAt-Your-Tax-Statement" className="contactPageLink">
              https://www.pittsfield-mi.gov/850/A-Closer-LookAt-Your-Tax-Statement</a>. 
            </li>

            <li>
              Pittsfield Charter Township, “What do the terms assessed value, state equalized value, and taxable value mean,” n.d., Accessed Feb. 24, 2025, {" "}
              <a target="_blank" href="https://www.pittsfield-mi.gov/FAQ.aspx?QID=77" className="contactPageLink">
              https://www.pittsfield-mi.gov/FAQ.aspx?QID=77</a>.
            </li>

            <li>
              State of Michigan State Tax Commission, “Guide to Basic Assessing,” p. 7, Published May 2018, Accessed Aug. 6, 2025, {" "}
              <a target="_blank" href="https://www.michigan.gov/-/media/Project/Websites/treasury/ Assessors/Guide_to_Basic_Assessing_116.pdf?rev=91a77c77c4f944e68e5afa46166445ab:" 
              className="contactPageLink">
              https://www.michigan.gov/-/media/Project/Websites/treasury/ Assessors/Guide_to_Basic_Assessing_116.pdf?rev=91a77c77c4f944e68e5afa46166445ab:</a> Delhi
              Charter Township, “My neighbor and I have very similar homes. Why is my tax bill higher than theirs,” n.d., Accessed Feb. 24, 2025, {" "}
              <a target="_blank" href="https://www.delhitownshipmi.gov/FAQ.aspx?QID=112" className="contactPageLink">
              https://www.delhitownshipmi.gov/FAQ.aspx?QID=112</a>.
            </li>

            <li>
              Michigan Legislature, “MCL - Section 211.27a,” n.d., Accessed Feb. 24, 2025, {" "}
              <a target="_blank" href="https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-211-27a" className="contactPageLink">
              https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-211-27a</a>.
            </li>

            <li>
              John Fleming, “How to Read Your Assessment Notice,” Detroit Free Press, n.d., Accessed Feb. 24, 2025, {" "}
              <a target="_blank" href="https://www.michigan.gov/-/media/Project/Websites/taxtrib/Folder1/0310_ASSESS_tax_document.pdf"
              className="contactPageLink">
              https://www.michigan.gov/-/media/Project/Websites/taxtrib/Folder1/0310_ASSESS_tax_document.pdf</a>.
            </li>

            <li>
              State of Michigan Department of Treasury, Memorandum from State Tax Commission to Assessors and Equalization Directors, Published Apr. 5,
              2022, Accessed Feb. 24, 2025, {" "}
              <a target="_blank" 
              href="https://www.michigan.gov/-/media/Project/Websites/treasury/Delta2/A/Updated_Guidance_Regarding_Valuation__Assessment_of_Solar_Electric_Generation_Systems_750801.pdf?rev=8ecefffd8bf34e37bc27b7c2fd0d1046"
              className="contactPageLink">
              https://www.michigan.gov/-/media/Project/Websites/treasury/Delta2/A/Updated_Guidance_Regarding_Valuation__Assessment_of_Solar_Electric_Generation_Systems_750801.pdf?rev=8ecefffd8bf34e37bc27b7c2fd0d1046</a>.
            </li>

            <li>
              State of Michigan Department of Treasury, Memorandum from State Tax Commission to Assessors and Equalization Directors, Published May
              13, 2008, accessed Feb. 24, 2025, {" "}
              <a target="_blank" href="https://www.michigan.gov/treasury/-/media/Project/Websites/treasury/BLGSS/PSD/State-Tax-Commission/STC-Misc/STC_Memo_May13_234159_7.pdf?rev=5fbc2dc9268847c492c71933d11a913e&hash=FF960B217ED7333C972BB7A8029F7B48"
              className="contactPageLink">
              https://www.michigan.gov/treasury/-/media/Project/Websites/treasury/BLGSS/PSD/State-Tax-Commission/STC-Misc/STC_Memo_May13_234159_7.pdf?rev=5fbc2dc9268847c492c71933d11a913e&hash=FF960B217ED7333C972BB7A8029F7B48</a>;
              State of Michigan Department of Treasury, Memorandum from State Tax Commission to Assessors and Equalization Directors,
              Published June 11, 2013, Accessed Feb. 24, 2025, {" "}
              <a target="_blank" href="https://www.michigan.gov/treasury/-/media/Project/Websites/treasury/BLGSS/PSD/State-Tax-Commission/State-Tax-Commission-Memos-and-Letters/STC20130611MemoSolarPanels_423991_7.pdf?rev=d644c9aa4bf3474990f9a6d15f97ef8a&hash=B50E3F6F7233907D621F677C23251C48"
              className="contactPageLink">
              https://www.michigan.gov/treasury/-/media/Project/Websites/treasury/BLGSS/PSD/State-Tax-Commission/State-Tax-Commission-Memos-and-Letters/STC20130611MemoSolarPanels_423991_7.pdf?rev=d644c9aa4bf3474990f9a6d15f97ef8a&hash=B50E3F6F7233907D621F677C23251C48</a>; 
              State of Michigan State Tax Commission, “Guide to Basic Assessing,” note 6 above, Published May 2018, Accessed Aug. 6, 2025, at p. 56.
            </li>

            <li>
              Michigan Department of Treasury, 2025 Solar Energy System Report, {" "}
              <a target="_blank" href="https://www.michigan.gov/treasury/-/media/Project/Websites/treasury/STC/Forms/Form-5762---2025-Solar-Energy-System-Report.pdf?rev=edc9788bf2254da69358b39e0b1937b2&hash=3DB48BF52C9161FA7C47022F58514827"
              className="contactPageLink">
              https://www.michigan.gov/treasury/-/media/Project/Websites/treasury/STC/Forms/Form-5762---2025-Solar-Energy-System-Report.pdf?rev=edc9788bf2254da69358b39e0b1937b2&hash=3DB48BF52C9161FA7C47022F58514827</a>.
            </li>

            <li>
              Jimerson Birr, “Understanding Easements, Rights-of-Way and Their Effects on Property Value,” July 9, 2020, Accessed Feb. 24, 2025, {" "}
              <a target="_blank" href="https://www.jimersonfirm.com/blog/2020/07/easements-rights-of-way-building-rights-property-value/" className="contactPageLink">
              https://www.jimersonfirm.com/blog/2020/07/easements-rights-of-way-building-rights-property-value/</a>.
            </li>

            <li>
              Alexandra Twin, “Leasehold Assets: Types, Examples and FAQ,” Investopedia, Updated June 1, 2021, Accessed Feb. 24, 2024, {" "}
              <a target="_blank" href="https://www.investopedia.com/terms/l/leasehold.asp" className="contactPageLink">
              https://www.investopedia.com/terms/l/leasehold.asp</a>.
            </li>

            <li>
              Michigan Department of Treasury, “Wind Energy System Report Form 4565,” Updated Dec. 31, 2024, Accessed
              Feb. 24, 2025, {" "}
              <a target="_blank" href="https://www.michigan.gov/taxes/-/media/Project/Websites/treasury/Forms/Misc/4565.pdf?rev=f1e188f9826f4630b2fe8858ac18bb47&hash=3402383DBCBC0438FE4F589C97F66EBE"
              className="contactPageLink">https://www.michigan.gov/taxes/-/media/Project/Websites/treasury/Forms/Misc/4565.pdf?rev=f1e188f9826f4630b2fe8858ac18bb47&hash=3402383DBCBC0438FE4F589C97F66EBE</a>.
            </li>

            <li>
              Michigan Department of Treasury, “Solar Energy System Report Form 5762,” Revised Dec. 31, 2024, accessed Feb. 24, 2025, {" "}
              <a target="_blank" href="https://www.michigan.gov/treasury/-/media/Project/Websites/treasury/STC/Forms/Form-5762---2025-Solar-Energy-System-Report.pdf?rev=edc9788bf2254da69358b39e0b1937b2&hash=3DB48BF52C9161FA7C47022F58514827"
              className="contactPageLink">
              https://www.michigan.gov/treasury/-/media/Project/Websites/treasury/STC/Forms/Form-5762---2025-Solar-Energy-System-Report.pdf?rev=edc9788bf2254da69358b39e0b1937b2&hash=3DB48BF52C9161FA7C47022F58514827</a>.
            </li>

            <li>
              Ad Hoc Solar Committee, “Final Report to the State Tax Commission,” Published Sept. 14, 2021, Accessed Mar. 25, 2026, {" "}
              <a target="_blank" href="https://www.michigan.gov/-/media/Project/Websites/treasury/STC/Solar_Committee_Final_Report.pdf?rev=56e63568c200425fb4e4b4a5b1df1c4d"
              className="contactPageLink">https://www.michigan.gov/-/media/Project/Websites/treasury/STC/Solar_Committee_Final_Report.pdf?rev=56e63568c200425fb4e4b4a5b1df1c4d</a>
            </li>

            <li>
              Michigan Department of Treasury, “Personal Property Tax Credits,” Updated 2025, Accessed Feb. 24, 2025, {" "}
              <a target="_blank" href="https://www.michigan.gov/taxes/business-taxes/mbt/details/personal-property-tax-credits"
              className="contactPageLink">https://www.michigan.gov/taxes/business-taxes/mbt/details/personal-property-tax-credits</a>.
            </li>

            <li>
              National Grid, “What Is a Substation,” Updated Jan. 23, 2024, Accessed Feb. 24, 2025, {" "}
              <a target="_blank" href="https://www.nationalgrid.com/stories/energy-explained/what-is-a-substation"
              className="contactPageLink">https://www.nationalgrid.com/stories/energy-explained/what-is-a-substation</a>.
            </li>

            <li>
              Michigan Department of Treasury, “2025 Cable Television and Utility Personal Property Report” (Form 3589), Updated Dec. 31,
              2024, Accessed Feb. 24, 2025, {" "}
              <a target="_blank" href="https://www.michigan.gov/taxes/-/media/Project/Websites/taxes/Forms/Property-Tax/3589_2025.pdf?rev=9e3aa48814af4e6dbdddc8f2715b092a&hash=F13EEBDF9CC1DC035D634B01DA9EA001"
              className="contactPageLink">https://www.michigan.gov/taxes/-/media/Project/Websites/taxes/Forms/Property-Tax/3589_2025.pdf?rev=9e3aa48814af4e6dbdddc8f2715b092a&hash=F13EEBDF9CC1DC035D634B01DA9EA001</a>.
            </li>

            <li>
              Michigan Legislature, “MCL - Section 211.9m,” n.d., accessed Feb. 24, 2025 {" "}
              <a target="_blank" href="https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-211-9m"
              className="contactPageLink">https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-211-9m</a>.
            </li>

            <li>
              State of Michigan Department of Treasury, Memorandum from State Tax Commission to Assessors and Equalization Directors, p. 1, Published
              Apr. 5, 2022, Accessed Feb. 24, 2025, {" "}
              <a target="_blank" href="https://www.michigan.gov/-/media/Project/Websites/treasury/Delta2/A/Updated_Guidance_Regarding_Valuation__Assessment_of_Solar_Electric_Generation_Systems_750801.pdf?rev=8ecefffd8bf34e37bc27b7c2fd0d1046"
              className="contactPageLink">https://www.michigan.gov/-/media/Project/Websites/treasury/Delta2/A/Updated_Guidance_Regarding_Valuation__Assessment_of_Solar_Electric_Generation_Systems_750801.pdf?rev=8ecefffd8bf34e37bc27b7c2fd0d1046</a>.
            </li>

            <li>
              Michigan Department of Treasury, “Solar Energy Facility Exemption,” Solar Energy Facilities Taxation Act (known as the Solar Energy Exemption),
              2023 PA 108, Accessed Feb. 24, 2025, {" "}
              <a target="_blank" href="https://www.michigan.gov/taxes/property/exemptions/solar-energy-facility-exemption"
              className="contactPageLink">https://www.michigan.gov/taxes/property/exemptions/solar-energy-facility-exemption</a>.
            </li>

            <li>
              State Tax Commission, “Frequently Asked Questions: Solar Energy Facilities Taxation Act (2023 PA 108),” Approved April 2, 2024, Accessed Feb.
              24, 2025, {" "}
              <a target="_blank"
              href="https://www.michigan.gov/taxes/-/media/Project/Websites/treasury/STC/2023/Solar-Energy-Facilities-Taxation-Act----FrequentlyAsked-Questions.pdf?rev=23bacde6a20d43dd924f3fde42833289&hash=AF8B6D72D8B650A8967AA1B55CC6BF7D"
              className="contactPageLink">https://www.michigan.gov/taxes/-/media/Project/Websites/treasury/STC/2023/Solar-Energy-Facilities-Taxation-Act----FrequentlyAsked-Questions.pdf?rev=23bacde6a20d43dd924f3fde42833289&hash=AF8B6D72D8B650A8967AA1B55CC6BF7D</a>.
            </li>

            <li>
              Michigan Legislature Act 108 (2023). {" "}
              <a target="_blank"
              href="https://www.legislature.mi.gov/Laws/MCL?objectName=MCL-ACT-108-OF-2023"
              className="contactPageLink">https://www.legislature.mi.gov/Laws/MCL?objectName=MCL-ACT-108-OF-2023</a>.
            </li>

            <li>
              Michigan State Housing Development Authority, “Opportunity Zones,” n.d., Accessed Feb. 24, 2025, {" "}
              <a target="_blank" 
              href="https://www.michigan.gov/mshda/-/media/Project/Websites/mshda/developers/mioz/MSHDAlisttwpscitiesvillageswOZs.pdf?rev=5ce148e7647946b29a041caef1b703c3&hash=0970BD21C1420D60965DDD36F2E49B39"
              className="contactPageLink">
              https://www.michigan.gov/mshda/-/media/Project/Websites/mshda/developers/mioz/MSHDAlisttwpscitiesvillageswOZs.pdf?rev=5ce148e7647946b29a041caef1b703c3&hash=0970BD21C1420D60965DDD36F2E49B39</a>.
            </li>

            <li>
              Michigan State Housing Development Authority, “Opportunity Zones,” Updated 2025, Accessed Feb. 24, 2025, {" "}
              <a target="_blank" href="https://www.michigan.gov/mshda/developers/opportunity-zones"
              className="contactPageLink">https://www.michigan.gov/mshda/developers/opportunity-zones</a>.
            </li>

            <li>
              U.S. Environmental Protection Agency, “Brownfield Overview and Definition,” n.d., Accessed Feb. 24, 2025, {" "}
              <a target="_blank" href="https://19january2017snapshot.epa.gov/brownfields/brownfield-overview-and-definition_.html"
              className="contactPageLink">
              https://19january2017snapshot.epa.gov/brownfields/brownfield-overview-and-definition_.html</a>; 
              Michigan Legislature, “MCL 211.1159(3)(c),” Effective July 27, 2023, Accessed Feb.
              24, 2025, {" "}
              <a target="_blank" href="https://legislature.mi.gov/Laws/MCL?objectName=mcl-211-1159" 
              className="contactPageLink">https://legislature.mi.gov/Laws/MCL?objectName=mcl-211-1159</a>.
            </li>

            <li>
              Michigan Legislature Act 109 (2023) 211.1159 Section 9 (6). {" "}
              <a target="_blank" href="https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-211-1159" className="contactPageLink">
              https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-211-1159</a>.
            </li>

            <li>
              Jacqueline Mullen and Noel Benson. Fiscal Brief: Basics Of The Foundation Allowance — FY 2023‐24 Update. 
              November 9, 2023. {" "} <a target="_blank"
              href="https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-211-1159" className="contactPageLink">
              https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-211-1159</a>.
            </li>

            <li>
              Michigan Department of Treasury, “School Finance Reform in Michigan - Proposal A: A Retrospective,” Dec. 2002, 
              Accessed Feb. 24, 2025, {" "}
              <a target="_blank" href="https://www.michigan.gov/-/media/Project/Websites/treasury/MISC_8/propa.pdf?rev=4538001449964dd58427eb887ad19bb3"
              className="contactPageLink">https://www.michigan.gov/-/media/Project/Websites/treasury/MISC_8/propa.pdf?rev=4538001449964dd58427eb887ad19bb3</a>.
            </li>

            <li>
              State of Michigan Department of Treasury, Memorandum from State Tax Commission to Assessors and Equalization Directors, Oct. 22, 2024,
              Accessed Feb. 24, 2025, {" "}
              <a target="_blank" href="https://www.michigan.gov/treasury/-/media/Project/Websites/treasury/STC/2024/Memo-3---Battery-Energy-SystemInterim-Guidance-Memo.pdf?rev=6d00ca2de1004d80af2bdacc6d081a2e&hash=3D5C1F497482B6483AB8EAE5D31FC60E"
              className="contactPageLink">
              https://www.michigan.gov/treasury/-/media/Project/Websites/treasury/STC/2024/Memo-3---Battery-Energy-SystemInterim-Guidance-Memo.pdf?rev=6d00ca2de1004d80af2bdacc6d081a2e&hash=3D5C1F497482B6483AB8EAE5D31FC60E</a>.
            </li>

            <li>
              Bungaran, Y. (n.d.). Firefighter. In The Noun Project. 
              Retrieved from {" "}
              <a target="_blank" href="https://thenounproject.com/search/icons/?q=firefighter" className="contactPageLink">
              https://thenounproject.com/search/icons/?q=firefighter</a>; Hermawan. (n.d.). Road.
              In The Noun Project. Retrieved from {" "}
              <a target="_blank" href="https://thenounproject.com/search/icons/?q=road" className="contactPageLink">
              https://thenounproject.com/search/icons/?q=road</a>; Hikami, E. (n.d.). Fire Truck. In The Noun Project. 
              Retrieved from {" "}<a target="_blank" href="https://thenounproject.com/search/icons/?q=firetruck" className="contactPageLink">
              https://thenounproject.com/search/icons/?q=firetruck</a>.
            </li>

            <li>
              Baruch Feigenbaum, Truong Bui, Jay Derr, Thuy Nguyen, and Nicholas Montano, “28th Annual Highway Report,” Reason Foundation, March 2025. {" "}
              <a target="_blank" href="https://a8d50b36.delivery.rocketcdn.me/wp-content/uploads/28th-annual-highway-report.pdf"
              className="contactPageLink">
              https://a8d50b36.delivery.rocketcdn.me/wp-content/uploads/28th-annual-highway-report.pdf</a>.
            </li>

            <li>
              United States Bureau of Labor Statistics, “May 2023 State Occupational Employment and Wage Estimates: Michigan,” May 2023. {" "}
              <a target="_blank" href="https://www.bls.gov/oes/2023/may/oes_wi.htm" className="contactPageLink">
              https://www.bls.gov/oes/2023/may/oes_wi.htm</a>; United States Bureau of Labor Statistics, “EMPLOYER COSTS FOR EMPLOYEE COMPENSATION – JUNE 2025,”
              September 12 2025, {" "}<a target="_blank" href="https://www.bls.gov/news.release/pdf/ecec.pdf" className="contactPageLink">https://www.bls.gov/news.release/pdf/ecec.pdf</a>.
            </li>

            <li>
              United States Bureau of Labor Statistics, “May 2023 State Occupational Employment and Wage Estimates: Michigan,” May 2023. {" "}
              <a target="_blank" href="https://www.bls.gov/oes/2023/may/oes_wi.htm" className="contactPageLink">
              https://www.bls.gov/oes/2023/may/oes_wi.htm</a>; United States Bureau of Labor Statistics, “EMPLOYER COSTS FOR EMPLOYEE COMPENSATION – JUNE 2025,”
              September 12 2025, {" "}<a target="_blank" href="https://www.bls.gov/news.release/pdf/ecec.pdf" className="contactPageLink">
              https://www.bls.gov/news.release/pdf/ecec.pdf</a>.
            </li>
          </ol>
        </div>

      </section>

      <br></br>

      <section className="about-section-divider">
        <div className="button-title"
        >
          <h1 className="page-section-title" style={{ margin: 0 }}>
            Minnesota
          </h1>

          <a
            className="inPageButton"
            href="/minnesota/Minnesota-Property-Tax-Final.pdf"
            download="Minnesota-Policy-Brief.pdf"
          >
            Download the Minnesota policy brief
          </a>
      </div>

        <div>
          <ol className="ref-list">
            <li>
              National Renewable Energy Laboratory, Using Wind And Solar To Reliably Meet Electricity Demand, May 15, {" "}
              <a target="_blank" href="https://www.nrel.gov/docs/fy15osti/63038.pdf" className="contactPageLink">https://www.nrel.gov/docs/fy15osti/63038.pdf</a>.
            </li>

            <li>
               Jeremy Vickerman, “What is the difference between a megawatt and a megawatt hour?” RatedPower, Accessed Feb. 20, 2025, {" "}
               <a target="_blank" href="https://ratedpower.com/glossary/megawatt-and-megawatt-hour/" className="contactPageLink">
               https://ratedpower.com/glossary/megawatt-and-megawatt-hour/</a>.
            </li>

            <li>
              Minnesota Department of Revenue, “Glossary,” accessed Feb. 2020, 2025, {" "}
              <a target="_blank" href="https://www.revenue.state.mn.us/glossary" className="contactPageLink">https://www.revenue.state.mn.us/glossary</a>.
            </li>

            <li>
              Minnesota House Research, “Property Tax 101: Basic Terms and Concepts,” Published Aug. 2024, accessed Feb. 20, 2025, {" "}
              <a target="_blank" href="https://www.house.mn.gov/hrd/pubs/ss/ssptterm.pdf" className="contactPageLink">https://www.house.mn.gov/hrd/pubs/ss/ssptterm.pdf</a>.
            </li>

            <li>
              Minnesota Department of Revenue, “Understanding Property Tax,” updated Sept. 10, 2021, accessed Feb 20, 2025, {" "}
              <a target="_blank" href="https://www.revenue.state.mn.us/understanding-property-tax" className="contactPageLink">https://www.revenue.state.mn.us/understanding-property-tax</a>.
            </li>

            <li>
              Minnesota Department of Revenue, “Property Tax Administrator’s Manual,” Accessed Feb. 20, 2025, {" "}
              <a target="_blank" href="https://www.revenue.state.mn.us/property-tax-administrators-manual" className="contactPageLink">
              https://www.revenue.state.mn.us/property-tax-administrators-manual</a> (Module 3, p. 25).
            </li>

            <li>
              Minnesota Department of Revenue, “Wind Energy Production Tax,” Accessed Feb. 20, 2025, {" "}
              <a target="_blank" href="https://www.revenue.state.mn.us/wind-energy-production-tax" className="contactPageLink">
              https://www.revenue.state.mn.us/wind-energy-production-tax</a>.
            </li>

            <li>
              Minnesota Department of Revenue, “Glossary,” accessed Feb. 2020, 2025, {" "}
              <a target="_blank" href="https://www.revenue.state.mn.us/glossary" className="contactPageLink"> 
              https://www.revenue.state.mn.us/glossary</a>.
            </li>

            <li>
              Minnesota Department of Revenue, “Solar Energy Production Tax,” Accessed Feb. 20, 2025, {" "}
              <a target="_blank" href="https://www.revenue.state.mn.us/solar-energy-production-tax" className="contactPageLink">
              https://www.revenue.state.mn.us/solar-energy-production-tax</a>. 
            </li>

            <li>
              Minnesota Department of Revenue, “Instructions for Solar Energy Production Report,” Revised Sept. 2021, Accessed Feb. 20, 2025, {" "}
              <a target="_blank" href="https://www.revenue.state.mn.us/sites/default/files/2021-09/Solar%20Energy%20Production%20Report%20Instructions%209-2021.pdf"
              className="contactPageLink">
              https://www.revenue.state.mn.us/sites/default/files/2021-09/Solar%20Energy%20Production%20Report%20Instructions%209-2021.pdf</a>.
            </li>

            <li>
              National Renewable Energy Laboratory, Using Wind And Solar To Reliably Meet Electricity Demand, May 15, {" "}
              <a target="_blank" href="https://www.nrel.gov/docs/fy15osti/63038.pdf" className="contactPageLink">
              https://www.nrel.gov/docs/fy15osti/63038.pdf</a>.
            </li>

            <li>
              2024 Minnesota Statute 272.028 Payment in Lieu of Production Tax; Wind Energy Generation Facilities, {" "}
              <a target="_blank" href="https://www.revisor.mn.gov/statutes/cite/272.028" className="contactPageLink">https://www.revisor.mn.gov/statutes/cite/272.028</a>. 
            </li>

            <li>
              Center for Rural Affairs, “Minnesota Wind Energy Tax Revenue”, Accessed Feb. 21, 2025. {" "}
              <a target="_blank" href="http://cfra.org/sites/default/files/publications/MN%20Wind%20Tax%20Revenue%20Fact%20Sheet%2005-22-web.pdf"
              className="contactPageLink">
              http://cfra.org/sites/default/files/publications/MN%20Wind%20Tax%20Revenue%20Fact%20Sheet%2005-22-web.pdf</a>.
            </li>

            <li>
              Email correspondence with Jesse Larson. October 28, 2024. State Assessed Property Section, Revenue Tax Specialist Sr. {" "}
              <a target="_blank" href="mailto:sa.property@state.mn.us" className="contactPageLink">sa.property@state.mn.us</a>.
            </li>

            <li>
              Bungaran, Y. (n.d.). Firefighter. In The Noun Project. 
              Retrieved from {" "}
              <a target="_blank" href="https://thenounproject.com/search/icons/?q=firefighter" className="contactPageLink">
              https://thenounproject.com/search/icons/?q=firefighter</a>; Hermawan. (n.d.). Road.
              In The Noun Project. Retrieved from {" "}
              <a target="_blank" href="https://thenounproject.com/search/icons/?q=road" className="contactPageLink">
              https://thenounproject.com/search/icons/?q=road</a>; Hikami, E. (n.d.). Fire Truck. In The Noun Project. 
              Retrieved from {" "}<a target="_blank" href="https://thenounproject.com/search/icons/?q=firetruck" className="contactPageLink">
              https://thenounproject.com/search/icons/?q=firetruck</a>.
            </li>

            <li>
              Baruch Feigenbaum, Truong Bui, Jay Derr, Thuy Nguyen, and Nicholas Montano, “28th Annual Highway Report,” Reason Foundation, March 2025. {" "}
              <a target="_blank" href="https://a8d50b36.delivery.rocketcdn.me/wp-content/uploads/28th-annual-highway-report.pdf"
              className="contactPageLink">
              https://a8d50b36.delivery.rocketcdn.me/wp-content/uploads/28th-annual-highway-report.pdf</a>.
            </li>

            <li>
              United States Bureau of Labor Statistics, “May 2023 State Occupational Employment and Wage Estimates: Michigan,” May 2023. {" "}
              <a target="_blank" href="https://www.bls.gov/oes/2023/may/oes_wi.htm" className="contactPageLink">
              https://www.bls.gov/oes/2023/may/oes_wi.htm</a>; United States Bureau of Labor Statistics, “EMPLOYER COSTS FOR EMPLOYEE COMPENSATION – JUNE 2025,”
              September 12 2025, {" "}<a target="_blank" href="https://www.bls.gov/news.release/pdf/ecec.pdf" className="contactPageLink">https://www.bls.gov/news.release/pdf/ecec.pdf</a>.
            </li>

            <li>
              Erin Hassanzadeh, “Minnesota company helps produce electric-powered firetrucks,” CBS News, February 1 2024, {" "}
              <a target="_blank" href="https://www.cbsnews.com/minnesota/news/electric-firetruck-rosenbauer-rtx/"
              className="contactPageLink">
              https://www.cbsnews.com/minnesota/news/electric-firetruck-rosenbauer-rtx/</a>.
            </li>

            <li>
              Max Nesterak, “St. Paul on the hook for $1.8 million electric fire truck after federal funding fell through,” August 20 2024, {" "}
              <a target="_blank" href="https://minnesotareformer.com/2024/08/20/st-paul-on-the-hook-for-1-8-million-electric-fire-truck-after-federal-funding-fell-through/"
              className="contactPageLink">
              https://minnesotareformer.com/2024/08/20/st-paul-on-the-hook-for-1-8-million-electric-fire-truck-after-federal-funding-fell-through/</a>.
            </li>

            <li>
              National Education Association, “Educator Pay Data 2025,” 
              <a target="_blank" href="https://www.nea.org/resource-library/educator-pay-and-student-spending-how-doesyour-state-rank"
              className="contactPageLink">
              https://www.nea.org/resource-library/educator-pay-and-student-spending-how-doesyour-state-rank</a>; 
              United States Bureau of Labor Statistics, “EMPLOYER COSTS FOR EMPLOYEE COMPENSATION – JUNE 2025,” September 12
              2025, {" "}
              <a target="_blank" href="https://a8d50b36.delivery.rocketcdn.me/wp-content/uploads/28th-annual-highway-report.pdf"
              className="contactPageLink">https://a8d50b36.delivery.rocketcdn.me/wp-content/uploads/28th-annual-highway-report.pdf</a>.
            </li>

            <li>
              United States Bureau of Labor Statistics, “25-4022 Librarians and Media Collections Specialists,” Occupational Employment and Wages, May 2023, {" "}
              <a target="_blank" href="https://www.bls.gov/oes/2023/may/oes254022.htm" className="contactPageLink">
              https://www.bls.gov/oes/2023/may/oes254022.htm.</a>; United States Bureau of Labor Statistics, “EMPLOYER COSTS FOR EMPLOYEE COMPENSATION
              – JUNE 2025,” September 12 2025, {" "}
              <a target="_blank" href="https://www.bls.gov/news.release/pdf/ecec.pdf" className="contactPageLink">https://www.bls.gov/news.release/pdf/ecec.pdf</a>.
            </li>

            <li>
              MinnPost, “In northern Minnesota, school referendums seek budget, building fixes,” October 29 2025, {" "}
              <a target="_blank" href="https://www.minnpost.com/greaterminnesota/2025/10/in-northern-minnesota-school-referendums-seek-budget-building-fixes/"
              className="contactPageLink">
              https://www.minnpost.com/greaterminnesota/2025/10/in-northern-minnesota-school-referendums-seek-budget-building-fixes/</a>.
            </li>

          </ol>
        </div>
      </section>

      <br></br>

      <section className="about-section-divider">
      <div className="button-title"
        >
          <h1 className="page-section-title" style={{ margin: 0 }}>
            Nebraska
          </h1>

          <a
            className="inPageButton"
            href="/nebraska/Nebraska-Property-Tax-Final.pdf"
            download="Nebraska-Policy-Brief.pdf"
          >
            Click Dhe Iowa policy brief
          </a>
      </div>

      <div>
        <ol className="ref-list">

          <li>
            Nebraska Department of Revenue, “Nameplate Capacity Tax FAQ,” accessed Dec. 22nd, 2024, {" "}
            <a target="_blank" className="contactPageLink" href="https://revenue.nebraska.gov/about/frequently-asked-questions/nameplate-capacity-tax-faq">
            https://revenue.nebraska.gov/about/frequently-asked-questions/nameplate-capacity-tax-faq</a>.
          </li>

          <li>
            Nebraska Legislature, “Nebraska Revised Statute 77-103,” Accessed Mar. 9th, 2025, {" "}
            <a target="_blank" className="contactPageLink" href="https://www.nebraskalegislature.gov/laws/statutes.php?statute=77-103">
            https://www.nebraskalegislature.gov/laws/statutes.php?statute=77-103</a>.
          </li>

          <li>
            David C. Levy & Lee E. Greenwald, “Impacts of Wind and Solar Energy Development on Property Taxes and Rural Economies in Nebraska,” Baird
            Holm LLP (2023), {" "} <a target="_blank" className="contactPageLink" href="https://issuu.com/bairdholm/docs/impact_of_wind_and_solar_energy_development_on_pro?fr=xKAE9_zU1NQ">
            https://issuu.com/bairdholm/docs/impact_of_wind_and_solar_energy_development_on_pro?fr=xKAE9_zU1NQ</a>, p. 5, Accessed
            Mar. 9th, 2025.
          </li>

          <li>
            NMPP Energy, “Understanding Energy Capacity and Capacity Factor,” Published Jan. 29th, 2021, Accessed Mar. 9, 2025, {" "}
            <a target="_blank" className="contactPageLink" href="https://www.nmppenergy.org/energy-education/understanding-energy-capacity-and-capacity-factor">
            https://www.nmppenergy.org/energy-education/understanding-energy-capacity-and-capacity-factor</a>.
          </li>

          <li>
            Interview with John Hansen, Nebraska Farmers Union President, Dec. 20th, 2024; and Nebraska Legislature, “Nebraska Revised Statute 77-6201,”
            Accessed Mar. 9th, 2025, {" "}
            <a target="_blank" className="contactPageLink" href="https://nebraskalegislature.gov/laws/statutes.php?statute=77-6201">
            https://nebraskalegislature.gov/laws/statutes.php?statute=77-6201</a>.
          </li>

          <li>
            Nebraska Department of Revenue, “Nameplate Capacity Tax FAQ,” Accessed Dec. 22nd, 2024, {" "}
            <a target="_blank" className="contactPageLink" href="https://revenue.nebraska.gov/about/frequently-asked-questions/nameplate-capacity-tax-faq">
            https://revenue.nebraska.gov/about/frequently-asked-questions/nameplate-capacity-tax-faq</a>.
          </li>

          <li>
            REVE, “Ørsted starts construction of 298 MW Nebraska wind power project,” Published Oct. 28th, 2020, Accessed Mar. 9th, 2025, {" "}
            <a target="_blank" className="contactPageLink" href="https://www.evwind.es/2020/10/28/orsted-starts-construction-of-298-mw-nebraska-wind-power-project/77908">
            https://www.evwind.es/2020/10/28/orsted-starts-construction-of-298-mw-nebraska-wind-power-project/77908</a>.
          </li>

          <li>
            2024 Nebraska Revised Statutes, “Chapter 77 - Revenue and Taxation
            77-6203 - Nameplate capacity tax; annual payment; exemptions; Department of Revenue; duties; owner; file report; interest; penalties,” {" "}
            <a target="_blank" className="contactPageLink" href="https://law.justia.com/codes/nebraska/chapter-77/statute-77-6203/">
            https://law.justia.com/codes/nebraska/chapter-77/statute-77-6203/</a>.
          </li>

          <li>
            Nebraska Department of Revenue, “Nameplate Capacity Tax FAQ,” accessed Dec. 22nd, 2024, {" "}
            <a target="_blank" className="contactPageLink" href="https://revenue.nebraska.gov/about/frequently-asked-questions/nameplate-capacity-tax-faq">
            https://revenue.nebraska.gov/about/frequently-asked-questions/nameplate-capacity-tax-faq</a>.
          </li>

          <li>
            Nebraska Legislature, “Neb. Rev. Stat. § 77-6204(3),” Accessed Mar. 9, 2025, {" "}
            <a target="_blank" className="contactPageLink" href="https://nebraskalegislature.gov/laws/statutes.php?statute=77-6204">
            https://nebraskalegislature.gov/laws/statutes.php?statute=77-6204</a>.
          </li>

          <li>
            Directive 24-3: Assessment of Renewable Energy Generation Facilities, Nebraska Department of Revenue, Published Sep. 30th, 2024, Accessed
            Mar. 9th, 2025, {" "} <a target="_blank" className="contactPageLink" href="https://revenue.nebraska.gov/sites/default/files/doc/pad/legal/dir24-3.pdf">
            https://revenue.nebraska.gov/sites/default/files/doc/pad/legal/dir24-3.pdf</a>.
          </li>

          <li>
            Nebraska Department of Revenue, “Nebraska Property Assessment FAQs,” {" "}
            <a target="_blank" className="contactPageLink" href="https://revenue.nebraska.gov/about/frequently-asked-questions/nebraska-property-assessment-faqs">
            https://revenue.nebraska.gov/about/frequently-asked-questions/nebraska-property-assessment-faqs</a>, Accessed June 2nd, 2025.
          </li>

          <li>
            Ruth A. Sorensen, “2022 Annual Report,” Nebraska Department of Revenue Property Assessment Division. Published March 28th, 2023. {" "}
            <a target="_blank" className="contactPageLink" href="https://nebraskalegislature.gov/FloorDocs/108/PDF/Agencies/Revenue__Department_of/476_20230330-154956.pdf">
            https://nebraskalegislature.gov/FloorDocs/108/PDF/Agencies/Revenue__Department_of/476_20230330-154956.pdf</a>.
          </li>

          <li>
            Nebraska Department of Revenue, “Special Valuation of Agricultural or Horticultural Land,” June, 2021, {" "}
            <a target="_blank" className="contactPageLink" href="https://revenue.nebraska.gov/sites/default/files/doc/pad/info/Special_Valuation_of_Agri_and_Hort_Land.pdf">
            https://revenue.nebraska.gov/sites/default/files/doc/pad/info/Special_Valuation_of_Agri_and_Hort_Land.pdf</a>.
          </li>

          <li>
            Nebraska Administrative Code, “Title 350 - Nebraska Department of Revenue, Property Assessment Division; Chapter14 – Agricultural Land
            and Horticultural Land Assessment Regulations.” Published March 25th, 2009. {" "}
            <a target="_blank" className="contactPageLink" href="https://revenue.nebraska.gov/sites/default/files/doc/legal/regs/pad/Chapter14_Agricultural_Land_Assessment_3-15-2009.pdf">
            https://revenue.nebraska.gov/sites/default/files/doc/legal/regs/pad/Chapter14_Agricultural_Land_Assessment_3-15-2009.pdf</a>.
          </li>

          <li>
            Nebraska Legislature, “Neb. Rev. Stat. § 77-201(2),” Accessed June 3rd, 2025 {" "}
            <a target="_blank" className="contactPageLink" href="https://nebraskalegislature.gov/laws/statutes.php?statute=77-201">
            https://nebraskalegislature.gov/laws/statutes.php?statute=77-201</a>.
          </li>

          <li>
            Nebraska Department of Revenue, “Directive 24-1: Real Property Tax Credit and Tax Statements Calculations,” Published Sep. 13th, 2024, Accessed
            Mar. 9th, 2025, {" "}
            <a target="_blank" className="contactPageLink" href="https://revenue.nebraska.gov/sites/default/files/doc/pad/legal/dir_24-1_Real_Property_Tax_Credit.pdf">
            https://revenue.nebraska.gov/sites/default/files/doc/pad/legal/dir_24-1_Real_Property_Tax_Credit.pdf</a>; and Nebraska Department of
            Revenue, “Directive 24-2: School District Property Tax Relief Credit (SDPTRC) and Tax Statement Calculations,” Published Sep. 12th, 2024, Accessed
            Mar. 9th, 2025, <a target="_blank" className="contactPageLink" href="https://revenue.nebraska.gov/sites/default/files/doc/pad/legal/dir_24-2_School_District_Property_Tax_Relief_Credit.pdf">
            https://revenue.nebraska.gov/sites/default/files/doc/pad/legal/dir_24-2_School_District_Property_Tax_Relief_Credit.pdf</a>.
          </li>

          <li>
            Nebraska Legislature, “Neb. Rev. Stat. § 77-4212(4)(a),” Accessed Mar. 9th, 2025, {" "}
            <a target="_blank" className="contactPageLink" href="https://nebraskalegislature.gov/laws/statutes.php?statute=77-4212">
            https://nebraskalegislature.gov/laws/statutes.php?statute=77-4212</a>
            and Nebraska Legislature, “Neb. Rev. Stat. § 77-7305(5),” Accessed Mar. 9th, 2025, {" "}
            <a target="_blank" className="contactPageLink" href="https://nebraskalegislature.gov/laws/statutes.php?statute=77-7305">
            https://nebraskalegislature.gov/laws/statutes.php?statute=77-7305</a>.
          </li>

          <li>
            Nebraska Legislature, “Neb. Rev. Stat. § 77-6203(2)(a),” Accessed Mar. 9th, 2025, {" "}
            <a target="_blank" className="contactPageLink" href="https://nebraskalegislature.gov/laws/statutes.php?statute=77-6203">
            https://nebraskalegislature.gov/laws/statutes.php?statute=77-6203</a>.
          </li>

          <li>
            Nebraska Legislature, “Neb. Rev. Stat. § 77-202(1)(a),” Accessed Mar. 9, 2025, {" "}
            <a target="_blank" className="contactPageLink" href="https://nebraskalegislature.gov/laws/statutes.php?statute=77-202">
            https://nebraskalegislature.gov/laws/statutes.php?statute=77-202</a>.
          </li>

          <li>
            Nebraska Legislature, “Neb. Rev. Stat. § 70-601,” Accessed Mar. 9th, 2025, {" "}
            <a target="_blank" className="contactPageLink" href="https://nebraskalegislature.gov/laws/statutes.php?statute=70-601">
            https://nebraskalegislature.gov/laws/statutes.php?statute=70-601</a>.
          </li>

          <li>
            See also David C. Levy, “Public Power District Was Not Liable,” Baird Holm LLP, Published Aug. 26th, 2014, Accessed Mar. 9, 2025, {" "}
            <a target="_blank" className="contactPageLink" 
            href="https://www.bairdholm.com/blog/public-power-district-was-not-liable-for-property-taxes-on-land-it-leased-for-commercial-and-residential-uses-because-it-paid-in-lieu-of-taxes/">
            https://www.bairdholm.com/blog/public-power-district-was-not-liable-for-property-taxes-on-land-it-leased-for-commercial-and-residential-uses-because-it-paid-in-lieu-of-taxes/</a>.
          </li>

          <li>
            Nebraska Legislative Research Office, “Payments in Lieu of Taxes: Who Pays and How Much?”, LRO Snapshot, Published April, 2022, Accessed
            Mar. 9th, 2025, {" "} <a target="_blank" className="contactPageLink" href="https://nebraskalegislature.gov/pdf/reports/research/snapshot_payments_2022.pdf">
            https://nebraskalegislature.gov/pdf/reports/research/snapshot_payments_2022.pdf</a>.
          </li>

          <li>
            U.S. Energy Information Administration, “Nebraska: State Profile and Energy Estimates,” Updated Aug. 15th, 2024, Accessed Mar. 9, 2025, {" "}
            <a target="_blank" className="contactPageLink" href="https://www.eia.gov/state/analysis.php?sid=NE">
            https://www.eia.gov/state/analysis.php?sid=NE</a>.
          </li>

          <li>
            Peter F. Biedenweg, “Propelling Nebraska’s Wind Power,” Nebraska Law Review, Published Jun. 15th, 2024, Accessed Mar. 9, 2025, {" "}
            <a target="_blank" className="contactPageLink" href="https://lawreview.unl.edu/propelling-nebraskas-wind-power/">
            https://lawreview.unl.edu/propelling-nebraskas-wind-power/</a>.
          </li>

          <li>
            Eric Thompson, “The Economic and Tax Revenue Impact of the Nebraska Wind Energy Industry,” Bureau of Business Research at the University of
            Nebraska - Lincoln, Published Dec. 30th, 2014, Accessed Mar. 9th, 2025, {" s"}
            <a target="_blank" className="contactPageLink" href="https://digitalcommons.unl.edu/cgi/viewcontent.cgi?article=1048&context=bbrpub">
            https://digitalcommons.unl.edu/cgi/viewcontent.cgi?article=1048&context=bbrpub</a>.
          </li>

          <li>
            Eric Thompson, “The Economic and Tax Revenue Impact of the Pierce County Energy Center,” Bureau of Business Research at the University of
            Nebraska - Lincoln, Published Jul. 6, 2024, Accessed Mar. 9, 2025, {" "}
            <a target="_blank" className="contactPageLink" href="https://business.unl.edu/research/bureau-of-business-research/bureau-reports/documents/Pierce_County_Solar_Economic_Impact_Memo_07062024.pdf">
            https://business.unl.edu/research/bureau-of-business-research/bureau-reports/documents/Pierce_County_Solar_Economic_Impact_Memo_07062024.pdf</a>.
          </li>

          <li>
            Directive 24-3: Assessment of Renewable Energy Generation Facilities, Nebraska Department of Revenue, Published Sep. 30, 2024, Accessed
            Mar. 9, 2025, {" "}
            <a target="_blank" className="contactPageLink" href="https://revenue.nebraska.gov/sites/default/files/doc/pad/legal/dir24-3.pdf">
            https://revenue.nebraska.gov/sites/default/files/doc/pad/legal/dir24-3.pdf</a>.
          </li>

          <li>
            Interviews with Jane Klassen, Deputy Assessor of Boone County, Nebraska (Jan. 8th, 2025) and Kamisah O’Donnell, Senior Tax Specialist, Property
            Assessment Division, Nebraska Department of Revenue (Jan. 8th, 2025).
          </li>

          <li>
            Neb. Rev. Stat. § 77-6203(4).
          </li>

          <li>
            Nameplate Capacity Tax FAQ, Nebraska Department of Revenue, accessed June 10, 2025. {" "}
            <a target="_blank" className="contactPageLink" href="https://revenue.nebraska.gov/about/frequently-asked-questions/nameplate-capacity-tax-faq">
            https://revenue.nebraska.gov/about/frequently-asked-questions/nameplate-capacity-tax-faq</a>.
          </li>

          <li>
            Neb. Rev. Stat. § 77-1359(1)(b).
          </li>

          <li>
            David Levy, “Nebraska Department of Revenue’s Directive 24-3 Clarifies Taxation Updates for Renewable Energy Developers,” Baird Holm LLP,
            Published Oct. 8th, 2024, Accessed Mar. 9th, 2025, {" s"}
            <a target="_blank" className="contactPageLink" href="https://www.bairdholm.com/blog/nebraska-department-of-revenues-directive-24-3-clarifies-taxation-updates-for-renewable-energy-developers/">
            https://www.bairdholm.com/blog/nebraska-department-of-revenues-directive-24-3-clarifies-taxation-updates-for-renewable-energy-developers/</a>.
          </li>

          <li>
            Jim Jansen, “Nebraska Farm Real Estate Report,” University of Nebraska - Lincoln Center for Agricultural Profitability. Last updated March 12th,
            2025, {" "}
            <a target="_blank" className="contactPageLink" href="https://cap.unl.edu/realestate/">
            https://cap.unl.edu/realestate/</a>.
          </li>

          <li>
            David C. Levy & Lee E. Greenwald, “Impacts of Wind and Solar Energy Development on Property Taxes and Rural Economies in Nebraska,” Baird
            Holm LLP, Published 2023, Accessed Mar. 9th, 2025, {" "}
            <a target="_blank" className="contactPageLink" href="https://issuu.com/bairdholm/docs/impact_of_wind_and_solar_energy_development_on_pro?fr=xKAE9_zU1NQ">
            https://issuu.com/bairdholm/docs/impact_of_wind_and_solar_energy_development_on_pro?fr=xKAE9_zU1NQ</a>.
          </li>

          <li>
            Elizabeth Rembert, “Here’s how Nebraska funds its public schools. It involves a lot of ‘bells and whistles,’” Nebraska Public Radio, Published May 2,
            2023, Accessed Mar. 9th, 2025, {" "}
            <a target="_blank" className="contactPageLink" href="https://nebraskapublicmedia.org/en/news/news-articles/heres-how-nebraska-funds-its-public-schools-it-involves-a-lot-of-bells-and-whistles/">
            https://nebraskapublicmedia.org/en/news/news-articles/heres-how-nebraska-funds-its-public-schools-it-involves-a-lot-of-bells-and-whistles/</a>.
          </li>

          <li>
            Educational Service Unit #2, “Nebraska ESUs”, {" "}
            <a target="_blank" className="contactPageLink" href="https://www.esu2.org/about-educational-service-unit-2/nebraska-esus/">
            https://www.esu2.org/about-educational-service-unit-2/nebraska-esus/, Accessed June 1st, 2025</a>.
          </li>

          <li>
            Nebraska Department of Revenue, Property Assessment of Division, “SCHOOL DISTRICT REFERENCE LIST -- Effective for JULY 2020 - JUNE
            2021,” June 12th, 2020, {" "}
            <a target="_blank" className="contactPageLink" href="https://revenue.nebraska.gov/sites/default/files/doc/pad/research/esu/School_District_Reference_List_2020-2021.pdf">
            https://revenue.nebraska.gov/sites/default/files/doc/pad/research/esu/School_District_Reference_List_2020-2021.pdf</a>, Accessed
            June 1, 2025.
          </li>

          <li>
            GWorks, “Saunders County, Nebraska,” accessed Feb. 18th, 2025, {" "}
            <a target="_blank" className="contactPageLink" href="https://saunders.gworks.com/">
            https://saunders.gworks.com/</a>.
          </li>

          <li>
            Center for Agricultural Profitability, Department of Agricultural Economics, University of Nebraska, “Nebraska Farm Real Estate Report,” accessed
            June 3rd, 2025, {" "}
            <a target="_blank" className="contactPageLink" href="https://cap.unl.edu/realestate/">
            https://cap.unl.edu/realestate/</a>.
          </li>

          <li>
            Center for Agricultural Profitability, Department of Agricultural Economics, University of Nebraska, “Nebraska Farm Real Estate Report,” accessed
            June 3rd, 2025, {" "}
            <a target="_blank" className="contactPageLink" href="https://cap.unl.edu/realestate/">
            https://cap.unl.edu/realestate/</a>.
          </li>

          <li>
            Bungaran, Y. (n.d.). Firefighter. In The Noun Project. Retrieved from https://thenounproject.com/search/icons/?q=firefighter; Hermawan. (n.d.). Road.
            In The Noun Project. Retrieved from {" "}
            <a target="_blank" className="contactPageLink" href="https://thenounproject.com/search/icons/?q=road">
            https://thenounproject.com/search/icons/?q=road</a>; Hikami, E. (n.d.). Fire Truck. In The Noun Project. Retrieved
            from 
            <a target="_blank" className="contactPageLink" href="https://thenounproject.com/search/icons/?q=firetruck">
            https://thenounproject.com/search/icons/?q=firetruck</a>.
          </li>

          <li>
            Bungaran, Y. (n.d.). Firefighter. In The Noun Project. Retrieved from {" "}
            <a target="_blank" className="contactPageLink" href=" https://thenounproject.com/search/icons/?q=firefighter">
            https://thenounproject.com/search/icons/?q=firefighter</a>; Hermawan. (n.d.). Road.
            In The Noun Project. Retrieved from {" "}
            <a target="_blank" className="contactPageLink" href="https://thenounproject.com/search/icons/?q=road">
            https://thenounproject.com/search/icons/?q=road</a>; Hikami, E. (n.d.). Fire Truck. In The Noun Project. Retrieved
            from {" "}
            <a target="_blank" className="contactPageLink" href="https://thenounproject.com/search/icons/?q=firetruck">
            https://thenounproject.com/search/icons/?q=firetruck</a>.
          </li>

          <li>
            Baruch Feigenbaum, Truong Bui, Jay Derr, Thuy Nguyen, and Nicholas Montano, “28th Annual Highway Report,” Reason Foundation, March 2025. {" "}
            <a target="_blank" className="contactPageLink" href="https://reason.org/highway-report/28th-annual-highway-report/">
            https://reason.org/highway-report/28th-annual-highway-report/</a>.
          </li>

          <li>
            United States Bureau of Labor Statistics, “May 2023 State Occupational Employment and Wage Estimates: Nebraska,” May, 2023. {" "}
            <a target="_blank" className="contactPageLink" href="https://www.bls.gov/oes/2023/may/oes_wi.htm">
            https://www.bls.gov/oes/2023/may/oes_ne.htm</a>; United States Bureau of Labor Statistics, “EMPLOYER COSTS FOR EMPLOYEE COMPENSATION – JUNE 2025,”
            September 12 2025, 
            <a target="_blank" className="contactPageLink" href="https://www.bls.gov/news.release/pdf/ecec.pdf">
            https://www.bls.gov/news.release/pdf/ecec.pdf</a>.
          </li>

          <li>
            Lincoln (NE) Fire & Rescue Welcomes New $1.08M Ladder Truck,” Fire Apparatus Magazine, April 10th, 2023, {" "}
            <a target="_blank" className="contactPageLink" href="https://www.fireapparatusmagazine.com/fire-apparatus/ladder-trucks/lincoln-ne-fire-rescue-welcomes-new-1-08m-ladder-truck/">
            https://www.fireapparatusmagazine.com/fire-apparatus/ladder-trucks/lincoln-ne-fire-rescue-welcomes-new-1-08m-ladder-truck/</a>; Jartavius Edmond, “City Council approves new
            upgrades for Kearney Volunteer Fire Department,” June 11th, 2025, {" "}
            <a target="_blank" className="contactPageLink" href="https://www.ksnblocal4.com/2025/06/11/city-council-approves-new-upgrades-kearney-volunteer-fire-department/">
            https://www.ksnblocal4.com/2025/06/11/city-council-approves-new-upgrades-kearney-volunteer-fire-department/</a>.
          </li>

          <li>
            National Education Association, “Educator Pay Data 2025,” {" "}
            <a target="_blank" href="https://www.nea.org/resource-library/educator-pay-and-student-spending-how-doesyour-state-rank"
            className="contactPageLink">
            https://www.nea.org/resource-library/educator-pay-and-student-spending-how-doesyour-state-rank</a>; 
            United States Bureau of Labor Statistics, “EMPLOYER COSTS FOR EMPLOYEE COMPENSATION – JUNE 2025,” September 12th,
            2025, {" "}
            <a target="_blank" href="https://a8d50b36.delivery.rocketcdn.me/wp-content/uploads/28th-annual-highway-report.pdf"
            className="contactPageLink">https://a8d50b36.delivery.rocketcdn.me/wp-content/uploads/28th-annual-highway-report.pdf</a>.
          </li>

          <li>
            United States Bureau of Labor Statistics, “25-4022 Librarians and Media Collections Specialists,” Occupational Employment and Wages, May, 2023, {" "}
            <a target="_blank" className="contactPageLink" href="https://www.bls.gov/oes/2023/may/oes254022.htm.">
            https://www.bls.gov/oes/2023/may/oes254022.htm.</a>; United States Bureau of Labor Statistics, “EMPLOYER COSTS FOR EMPLOYEE COMPENSATION
            – JUNE 2025,” September 12th, 2025, {" "}
            <a target="_blank" className="contactPageLink" href="https://www.bls.gov/news.release/pdf/ecec.pdf">
            https://www.bls.gov/news.release/pdf/ecec.pdf</a>.
          </li>

          <li>
            Carol Bryant, “G.I. Public Schools Superintendent Matt Fisher gives presentation about 3-phase facility plan,” Central Nebraska Today, Feb. 13th, {" "}
            2026, <a target="_blank" className="contactPageLink" href="https://www.centralnebraskatoday.com/2026/02/13/g-i-public-schools-superintendent-matt-fisher-gives-presentation-about-3-phase-facility-plan/#:~:text=The%20first%20project%20for%20Phase,Phase%203">
            https://www.centralnebraskatoday.com/2026/02/13/g-i-public-schools-superintendent-matt-fisher-gives-presentation-about-3-phase-facility-plan/#:~:text=The%20first%20project%20for%20Phase,Phase%203</a>.
          </li>
        </ol>
      </div>
    </section>

      <br></br>

      <section className="about-section-divider">
        <div className="button-title"
          >
            <h1 className="page-section-title" style={{ margin: 0 }}>
              Ohio
            </h1>

            <a
              className="inPageButton"
              href="/ohio/Ohio-Property-Tax-Final.pdf"
              download="Ohio-Policy-Brief.pdf"
            >
              Download the Ohio policy brief
            </a>
        </div>

        <div>
          <ol className="ref-list">

            <li>
              Washburn, B, General Information. County Auditor Website, Pickaway County, Ohio {" "}
              <a target="_blank" href="https://auditor.pickawaycountyohio.gov/Posts?category=Current%20Agricultural%20Use%20Valuation%20(CAUV)"
              className="contactPageLink">
              https://auditor.pickawaycountyohio.gov/Posts?category=Current%20Agricultural%20Use%20Valuation%20(CAUV)</a>. 
            </li>

            <li>
              Ohio Farm Bureau, “CAUV” (accessed Feb. 1, 2025), {" "} 
              <a target="_blank" href="https://ofbf.org/tag/cauv/" className="contactPageLink">
              https://ofbf.org/tag/cauv/</a>. 
            </li>

            <li>
              EXPLANATION OF THE CALCULATION OF VALUES FOR TAX YEAR 2024. July 25, 2024. Ohio Department of Taxation, “Current Agricultural Use
              Value (CAUV)” (accessed Feb. 1, 2025), {" "}
              <a target="_blank" href="https://tax.ohio.gov/government/real-state/cauv" className="contactPageLink">
              https://tax.ohio.gov/government/real-state/cauv</a>. 
            </li>

            <li>
              Ohio Laws and Administrative Rules, “Section 5727.01 | Public utilities definitions,” Ohio Revised Code, Title 57 Taxation, Chapter 5727 Public
              Utilities, <a target="_blank" href="https://codes.ohio.gov/ohio-revised-code/section-5727.01" className="contactPageLink">
              https://codes.ohio.gov/ohio-revised-code/section-5727.01</a>.
            </li>

            <li>
              Dylan Borchers, Kara Herrnstein and William Liss, “Qualified Energy Project Tax Abatements for Ohio Solar Projects,” Brucker Graydon, November
              2023, {" "}
              <a target="_blank" href="https://www.brickergraydon.com/assets/htmldocuments/Resource-Center/Solar/QEP-White-Paper.pdf"
              className="contactPageLink">
              https://www.brickergraydon.com/assets/htmldocuments/Resource-Center/Solar/QEP-White-Paper.pdf</a>.
            </li>

            <li>
              Dylan Borchers et al, “Qualified Energy Project Tax Abatements for Ohio Solar Projects,” Bricker Graydon (Nov. 2023), {" "}
              <a target="_blank" href="www.brickergraydon.com/assets/htmldocuments/Resource-Center/Solar/QEP-White-Paper.pdf" className="contactPageLink">
              www.brickergraydon.com/assets/htmldocuments/Resource-Center/Solar/QEP-White-Paper.pdf</a>.
            </li>

            <li>
              ORC 5727.75(B)(1); Ohio Department of Development, “Qualified Energy Project Tax Exemption” (accessed Feb. 2, 2025), {" "}
              <a target="_blank" href="https://development.ohio.gov/business/state-incentives/qualified-energy-project-tax-exemption"
              className="contactPageLink">
              https://development.ohio.gov/business/state-incentives/qualified-energy-project-tax-exemption</a>.
            </li>

            <li>
              County Commissioners Association of Ohio, “Commissioners’ Manual For Renewable Energy Generation Facilities: Siting And Taxation Of Certain
              Wind And Solar Projects” (Dec. 2021), 
              <a target="_blank" href="https://ccao.org/aws/CCAO/pt/sp/manuals-handbooks" className="contactPageLink">
              https://ccao.org/aws/CCAO/pt/sp/manuals-handbooks</a>.
            </li>

            <li>
              Gilbert Michuad et al., “Impact Analysis of the Ohio Pilot Program,” Chambers for Innovation and Clean Energy, p. 7-8 (2024) {" "}
              <a target="_blank" href="https://static1.squarespace.com/static/56a8596376d99c0164fc16bd/t/67238431ed32fc4f30c7f56a/1730380856677/V2+Final+Full+Report_Impact+Analysis+of+the+Ohio+PILOT+Program+2024.pdf"
              className="contactPageLink">
              https://static1.squarespace.com/static/56a8596376d99c0164fc16bd/t/67238431ed32fc4f30c7f56a/1730380856677/V2+Final+Full+Report_Impact+Analysis+of+the+Ohio+PILOT+Program+2024.pdf</a>.
            </li>

            <li>
              County Commissioners Association of Ohio, “Commissioners’ Manual For Renewable Energy Generation Facilities: Siting And Taxation Of Certain
              Wind And Solar Projects” (Dec. 2021), {" "}
              <a target="_blank" href="https://ccao.org/aws/CCAO/pt/sp/manuals-handbooks" className="contactPageLink">
              https://ccao.org/aws/CCAO/pt/sp/manuals-handbooks</a>.
            </li>

            <li>
              Michaud et. al., Chambers for Innovation and Clean Energy, IMPACT ANALYSIS OF THE OHIO PILOT PROGRAM, 2024 {" "}
              <a target="_blank" href="https://static1.squarespace.com/static/56a8596376d99c0164fc16bd/t/67238431ed32fc4f30c7f56a/1730380856677/V2+Final+Full+Report_Impact+Analysis+of+the+Ohio+PILOT+Program+2024.pdf"
              className="contactPageLink">
              https://static1.squarespace.com/static/56a8596376d99c0164fc16bd/t/67238431ed32fc4f30c7f56a/1730380856677/V2+Final+Full+Report_Impact+Analysis+of+the+Ohio+PILOT+Program+2024.pdf</a>.
            </li>

            <li>
              “Commissioners’ Manual For Renewable Energy Generation Facilities,” p. 23
            </li>

            <li>
              Ohio Department of Taxation, “Annual Report Fiscal Year 2023,” {" "}
              <a target="_blank" href="https://dam.assets.ohio.gov/image/upload/tax.ohio.gov/communications/publications/annual_reports/2023annualreport.pdf (p. 135)"
              className="contactPageLink">https://dam.assets.ohio.gov/image/upload/tax.ohio.gov/communications/publications/annual_reports/2023annualreport.pdf (p. 135)</a>.
            </li>

            <li>
              3.06 Comparing Pilot Revenues To Property Taxes, Chapter 14 Local Property Taxes, Commissioners’ Manual For Renewable Energy Generation
              Facilities: Siting And Taxation Of Certain Wind And Solar Projects {" "}
              <a target="_blank" href="https://www.ccao.org/aws/CCAO/asset_manager/get_file/712778?ver=0"
              className="contactPageLink">
              https://www.ccao.org/aws/CCAO/asset_manager/get_file/712778?ver=0</a>.
            </li>

            <li>
              Id; Borchers et al., supra note 17. 
            </li>

            <li>
              Ohio Department of Taxation, Real Property Taxation in Ohio (2009), {" "}
              <a target="_blank" href="https://dam.assets.ohio.gov/image/upload/tax.ohio.gov/communications/publications/property_tax_real_property.pdf"
              className="contactPageLink">
              https://dam.assets.ohio.gov/image/upload/tax.ohio.gov/communications/publications/property_tax_real_property.pdf</a>.
            </li>

            <li>
              Ohio Department of Taxation, “Real Property Tax - General,” {" "}
              <a target="_blank" href="https://tax.ohio.gov/help-center/faqs/real-property-tax-general/real-property-tax--general" className="contactPageLink">
              https://tax.ohio.gov/help-center/faqs/real-property-tax-general/real-property-tax--general</a>. 
            </li>

            <li>
              House Bill 920: Ohio’s Unique Method for Controlling Tax Increases (p. 3 footnote) {" "}
              <a target="_blank" href="http://www.oepiohio.org/wp-content/uploads/2023/12/OEPIHB-920-Explanation-Revised.FINAL-SG.pdf" className="contactPageLink">
              http://www.oepiohio.org/wp-content/uploads/2023/12/OEPIHB-920-Explanation-Revised.FINAL-SG.pdf</a>.
            </li>

            <li>
              Garrett Watson, “States Should Continue to Reform Taxes on Tangible Personal Property,” Tax Foundation (Aug. 6, 2019), {" "}
              <a target="_blank" href="https://taxfoundation.org/research/all/state/tangible-personal-property-tax/" className="contactPageLink">
              https://taxfoundation.org/research/all/state/tangible-personal-property-tax/</a>.
            </li>

            <li>
              Ohio Department of Taxation, “Public Utility Property” (accessed Feb. 4, 2025), {" "}
              <a target="_blank" href="https://tax.ohio.gov/help-center/faqs/public-utility-property" className="contactPageLink">
              https://tax.ohio.gov/help-center/faqs/public-utility-property</a>.
            </li>

            <li>
              ORC 5727.01
            </li>

            <li>
              Ohio Department of Taxation, “Instructions and Valuation Procedures for Filing Ohio Public Utility Property Tax Reports,” 
              {" "}
              <a target="_blank" href="https://dam.assets.ohio.gov/image/upload/v1739290822/tax.ohio.gov/forms/public_utility_property/2025/pupp-instructions.pdf"
              className="contactPageLink">
              https://dam.assets.ohio.gov/image/upload/v1739290822/tax.ohio.gov/forms/public_utility_property/2025/pupp-instructions.pdf</a>.
            </li>

            <li>
              Ohio Laws and Administrative Rules, “Section 5703-3-11 | Tangible personal property tax; “true value” or “302” computation,” Ohio Revised Code,
              Chapter 5703-3 Property Tax, {" "}
              <a target="_blank" href="https://codes.ohio.gov/ohio-administrative-code/rule-5703-3-11" className="contactPageLink">
              https://codes.ohio.gov/ohio-administrative-code/rule-5703-3-11</a>.
            </li>

            <li>
              Keven Kuhns & Jason Mumma, “Public Utility Personal Property Tax: Basic Overview,” Ohio Department of Taxation, Excise & Energy Tax Division
              (May 2016), {" "}
              <a target="_blank" href="https://dam.assets.ohio.gov/image/upload/tax.ohio.gov/research/vta/may2016/session%201.pdf"
              className="contactPageLink">
              https://dam.assets.ohio.gov/image/upload/tax.ohio.gov/research/vta/may2016/session%201.pdf</a>.
            </li>

            <li>
              Ohio Department of Tax, “Property Tax - Public Utility Property” (2008), {" "}
              <a target="_blank" href="https://dam.assets.ohio.gov/image/upload/tax.ohio.gov/communications/publications/property_tax_public_utility_property.pdf"
              className="contactPageLink">
              https://dam.assets.ohio.gov/image/upload/tax.ohio.gov/communications/publications/property_tax_public_utility_property.pdf</a>.
            </li>

            <li>
              Livengood, M. General Information - County Auditor Website, Washington County, Ohio, Accessed 1 Jan. 2025. {" "}
              <a target="_blank" href="https://auditorwashingtoncountyohio.gov/Posts" className="contactPageLink">
              https://auditorwashingtoncountyohio.gov/Posts</a>.
            </li>

            <li>
              “Section 5713.34: Portion of Tax Savings on Converted Lands May Be Recouped.” - Ohio Revised Code | Ohio Laws, {" "}
              <a target="_blank" href="codes.ohio.gov/ohio-revisedcode/section-5713.34" className="contactPageLink">
              codes.ohio.gov/ohio-revisedcode/section-5713.34</a>.
            </li>

            <li>
              Eric Romich & Chris Bruynis, Ohioline, “Renewable Energy Policy Series: The Effect of Renewable Energy Projects on Current Agricultural Use
              Value” (Mar. 28, 2012), {" "}
              <a target="_blank" href="https://ohioline.osu.edu/factsheet/CDFS-4003-12" className="contactPageLink">
              https://ohioline.osu.edu/factsheet/CDFS-4003-12</a>. 
            </li>

            <li>
              See e.g., Caitlin Forsha, Highland County Press, “County Invoicing $373K in Recoupment for Land Taken Out of CAUV Due to Solar Development”
              (Jan. 24, 2024).
            </li>

            <li>
              See Aaron Churchill, “Ohio’s New School Funding Formula: An Introduction,” Thomas B. Fordham Institute (Jan. 26, 2023), {" "}
              <a target="_blank" href="https://fordhaminstitute.org/ohio/commentary/ohios-new-school-funding-formula-introduction" className="contactPageLink">
              https://fordhaminstitute.org/ohio/commentary/ohios-new-school-funding-formula-introduction</a>. 
            </li>

            <li>
              Michaud et. al., Chambers for Innovation and Clean Energy, IMPACT ANALYSIS OF THE OHIO PILOT PROGRAM, 2024 {" "}
              <a target="_blank" 
              href="https://static1.squarespace.com/static/56a8596376d99c0164fc16bd/t/67238431ed32fc4f30c7f56a/1730380856677/V2+Final+Full+Report_Impact+Analysis+of+the+Ohio+PILOT+Program+2024.pdf"
              className="contactPageLink">
              https://static1.squarespace.com/static/56a8596376d99c0164fc16bd/t/67238431ed32fc4f30c7f56a/1730380856677/V2+Final+Full+Report_Impact+Analysis+of+the+Ohio+PILOT+Program+2024.pdf</a>. 
            </li>

            <li>
              County Commissioners Association of Ohio, “Commissioners’ Manual For Renewable Energy Generation Facilities: Siting And Taxation Of Certain
              Wind And Solar Projects” (Dec. 2021), {" "}
              <a target="_blank" href="https://ccao.org/aws/CCAO/pt/sp/manuals-handbooks" className="contactPageLink">
              https://ccao.org/aws/CCAO/pt/sp/manuals-handbooks</a>.
            </li>

            <li>
              Baruch Feigenbaum, Truong Bui, Jay Derr, Thuy Nguyen, and Nicholas Montano, “28th Annual Highway Report,” Reason Foundation, March 2025. {" "}
              <a target="_blank" href="https://reason.org/highway-report/28th-annual-highway-report/"
              className="contactPageLink">
              https://reason.org/highway-report/28th-annual-highway-report/</a>.
            </li>

            <li>
              United States Bureau of Labor Statistics, “May 2023 State Occupational Employment and Wage Estimates: Ohio,” May 2023. {" "}
              <a target="_blank" href="https://www.bls.gov/oes/2023/may/oes_oh.htm" className="contactPageLink">
              https://www.bls.gov/oes/2023/may/oes_il.htm</a>; United States Bureau of Labor Statistics, “EMPLOYER COSTS FOR EMPLOYEE COMPENSATION – JUNE 2025,”
              September 12 2025, {" "}<a target="_blank" href="https://www.bls.gov/news.release/pdf/ecec.pdf" className="contactPageLink">https://www.bls.gov/news.release/pdf/ecec.pdf</a>.
            </li>

            <li>
              National Education Association, “Educator Pay Data 2025,” {" "}
              <a target="_blank" href="https://www.nea.org/resource-library/educator-pay-and-student-spending-how-doesyour-state-rank"
              className="contactPageLink">
              https://www.nea.org/resource-library/educator-pay-and-student-spending-how-doesyour-state-rank</a>; 
              United States Bureau of Labor Statistics, “EMPLOYER COSTS FOR EMPLOYEE COMPENSATION – JUNE 2025,” September 12
              2025, {" "}
              <a target="_blank" href="https://a8d50b36.delivery.rocketcdn.me/wp-content/uploads/28th-annual-highway-report.pdf"
              className="contactPageLink">https://a8d50b36.delivery.rocketcdn.me/wp-content/uploads/28th-annual-highway-report.pdf</a>.
            </li>

            <li>
              United States Bureau of Labor Statistics, “25-4022 Librarians and Media Collections Specialists,” Occupational Employment and Wages, May 2023, {" "}
              <a target="_blank" href="https://www.bls.gov/oes/2023/may/oes254022.htm"
              className="contactPageLink"> https://www.bls.gov/oes/2023/may/oes254022.htm</a>;
              United States Bureau of Labor Statistics, “EMPLOYER COSTS FOR EMPLOYEE COMPENSATION – JUNE 2025,” September 12th 2025, {" "}
              <a target="_blank" href="https://www.bls.gov/news.release/pdf/ecec.pdf" className="contactPageLink">
              https://www.bls.gov/news.release/pdf/ecec.pdf</a>.
            </li>

            <li>
              United States Bureau of Labor Statistics, “33-2011 Firefighters,” Occupational Employment and Wages, May 2023, {" "}
              <a target="_blank" href="https://www.bls.gov/news.release/pdf/ecec.pdf"
              className="contactPageLink"> https://www.bls.gov/news.release/pdf/ecec.pdf</a>;
              United States Bureau of Labor Statistics, “EMPLOYER COSTS FOR EMPLOYEE COMPENSATION – JUNE 2025,” September 12th 2025, {" "}
              <a target="_blank" href="https://www.bls.gov/news.release/pdf/ecec.pdf" className="contactPageLink">
              https://www.bls.gov/news.release/pdf/ecec.pdf</a>.
            </li>

            <li>
              Abby Bammerlin, “Marion FD’s $1.7M ladder truck enters service soon - here’s what firefighters have to say,” Marion Star, July 28 2025, {" "}
              <a target="_blank" href="https://www.marionstar.com/story/news/local/2025/07/28/marion-city-fire-department-buys-ladder-truck-with-100-foot-ladder-ohio-technology-training/85339132007/?gnt-cfr=1&gca-cat=p&gca-uir=false&gca-epti=z112505p002550c002550e007600v112505&gca-ft=161&gca-ds=sophi" 
              className="contactPageLink">
              https://www.marionstar.com/story/news/local/2025/07/28/marion-city-fire-department-buys-ladder-truck-with-100-foot-ladder-ohio-technology-training/85339132007/?gnt-cfr=1&gca-cat=p&gca-uir=false&gca-epti=z112505p002550c002550e007600v112505&gca-ft=161&gca-ds=sophi</a>.
            </li>

            <li>
              Stan Boney, “$3M approved for Youngstown school renovation,” WKBN27, March 10th, 2026 {" "}
              <a target="_blank" href="https://www.wkbn.com/news/local-news/youngstown-news/3m-approved-for-youngstown-school-renovation/" 
              className="contactPageLink">
              https://www.wkbn.com/news/local-news/youngstown-news/3m-approved-for-youngstown-school-renovation/</a>; 
              Katie Millard, “Bexley City Schools considers heading to 2026 ballot for $113 million facilities project,” NBC4i, November 30 2025.
            </li>

          </ol>
        </div>
      </section>

      <section className="about-section-divider">

        <div className="button-title"
        >
          <h1 className="page-section-title" style={{ margin: 0 }}>
            Wisconsin
          </h1>

          <a
            className="inPageButton"
            href="/wisconsin/Wisconsin-Property-Tax-Final.pdf"
            download="Wisconsin-Policy-Brief.pdf"
          >
            Download the Wisconsin policy brief
          </a>
      </div>

        <div>
          <ol className="ref-list">
            <li>
              Wisconsin State Legislature, “Wis. Stat. § 70.111”. {" "}
              <a target="_blank" href="https://docs.legis.wisconsin.gov/statutes/statutes/70/111/18"
              className="contactPageLink">
              https://docs.legis.wisconsin.gov/statutes/statutes/70/111/18</a>.
            </li>

            <li>
              Wisconsin State Legislature, “Wis. Stat. § 79.04”. {" "}
              <a target="_blank" href="https://docs.legis.wisconsin.gov/statutes/statutes/79/i/04/6"
              className="contactPageLink">https://docs.legis.wisconsin.gov/statutes/statutes/79/i/04/6</a>.
            </li>

            <li>
              Wisconsin Legislative Fiscal Bureau, “Shared Revenue Program: County and Municipal Aid, and Utility Aid” (Informational Paper 22, January 2023). {" "}
              <a target="_blank" href="https://docs.legis.wisconsin.gov/misc/lfb/informational_papers/january_2023" className="contactPageLink">https://docs.legis.wisconsin.gov/misc/lfb/informational_papers/january_2023</a>.
            </li>

            <li>
              Conversation with township official, 1/10/25.
            </li>

            <li>
              “Wisconsin Shared Revenue Utility Aid Summary.” 2024. Wisconsin Department of Revenue Local Government Services Bureau. {" "}
              <a target="_blank" href="https://www.revenue.wi.gov/DORReports/sharedrevutilityaid2024.pdf" className="contactPageLink">
              https://www.revenue.wi.gov/DORReports/sharedrevutilityaid2024.pdf</a>.
            </li>

            <li>
              “Agricultural Land Conversion Charge.” 2025. Wisconsin Department of Revenue. {" "}
              <a target="_blank" href="https://www.revenue.wi.gov/Pages/Report/UseValueCharge.aspx" className="contactPageLink">
              https://www.revenue.wi.gov/Pages/Report/UseValueCharge.aspx</a>.
            </li>

            <li>
              “Property Tax Administration,” Wisconsin Legislative Fiscal Bureau, January 2023. {" "}
              <a target="_blank" href="https://docs.legis.wisconsin.gov/misc/lfb/informational_papers/january_2023"
              className="contactPageLink">https://docs.legis.wisconsin.gov/misc/lfb/informational_papers/january_2023</a>
              https://docs.legis.wisconsin.gov/misc/lfb/informational_papers/january_2023.
            </li>

            <li>
              “2025 Agricultural Assessment Guide for WI Property Owners,” Wisconsin Department of Revenue, 2025. {" "}
              <a target="_blank" href="https://www.revenue.wi.gov/DOR%20Publications/pb061.pdf" className="contactPageLink">
              https://www.revenue.wi.gov/DOR%20Publications/pb061.pdf</a>.
            </li>

            <li>
              “Agricultural Use Value Conversion Charge,” Fond Du Lac County Wisconsin website. {" "}
              <a target="_blank" href="https://www.fdlco.wi.gov/departments/departments-n-z/treasurer/agricultural-use-value-conversion-charge"
              className="contactPageLink">
              https://www.fdlco.wi.gov/departments/departments-n-z/treasurer/agricultural-use-value-conversion-charge</a>.
            </li>

            <li>
              Wisconsin Administrative Code, Chapter Tax 18: Assessment of Agricultural Property. {" "}
              <a target="_blank" href="https://docs.legis.wisconsin.gov/code/admin_code/tax/18" className="contactPageLink">
              https://docs.legis.wisconsin.gov/code/admin_code/tax/18</a>.
            </li>

            <li>
              Wisconsin Legislative Fiscal Bureau, “Shared Revenue Program: County and Municipal Aid, and Utility Aid” (Informational Paper 22, January 2023). {" "}
              <a target="_blank" href="https://docs.legis.wisconsin.gov/misc/lfb/informational_papers/january_2023" className="contactPageLink">
              https://docs.legis.wisconsin.gov/misc/lfb/informational_papers/january_2023</a>.
            </li>

            <li>
              Interview with Department of Revenue property tax specialist, 3/31/25.
            </li>

            <li>
              Wisconsin State Legislature, “Wis. Stat. §79.02”. <a target="_blank" href="https://docs.legis.wisconsin.gov/statutes/statutes/79/title"
              className="contactPageLink">
              https://docs.legis.wisconsin.gov/statutes/statutes/79/title</a>.
            </li>

            <li>
              Payment increased $1,500/MW each for municipality and county beginning 2024, Wisconsin Act 19, Section 358 (enacted July 5, 2023). {" "}
              <a target="_blank" href="https://docs.legis.wisconsin.gov/2023/related/acts/19.pdf" className="contactPageLink">
              https://docs.legis.wisconsin.gov/2023/related/acts/19.pdf</a>.
            </li>

            <li>
              “Public Utility Aid,” Division of Research and Policy, Wisconsin Department of Revenue, October 16, 2024. {" "}
              <a target="_blank" href="https://www.revenue.wi.gov/DORReports/sharedrevutilityaid2024.pdf" className="contactPageLink">
              https://www.revenue.wi.gov/DORReports/sharedrevutilityaid2024.pdf</a>.
            </li>

            <li>
              "Agricultural Land Conversion Charge FAQs,” State of Wisconsin Department of Revenue. {" "}
              <a target="_blank" href="https://www.revenue.wi.gov/Pages/FAQS/slf-usevalue.aspx#use24" className="contactPageLink">
              https://www.revenue.wi.gov/Pages/FAQS/slf-usevalue.aspx#use24</a>.
            </li>

            <li>
              “Telco & Manufacturing,” Doris Video, YouTube. {" "}
              <a target="_blank" href="https://www.youtube.com/watch?v=cD6kFZF_7fE" className="contactPageLink">
              https://www.youtube.com/watch?v=cD6kFZF_7fE</a>.
            </li>

            <li>
              “Use-Value Charge for Converting Agricultural Land s.74.485: 2022 Agricultural Land Conversion Charge,” State of Wisconsin Department of Revenue, pg. 13. {" "}
              <a target="_blank" href="https://www.revenue.wi.gov/Pages/Report/UseValueCharge.aspx" className="contactPageLink">
              https://www.revenue.wi.gov/Pages/Report/UseValueCharge.aspx</a>.
            </li>

            <li>
              “Use-Value Assessment of Farmland,” Wisconsin Farm Bureau Federation. {" "}
              <a target="_blank" href="https://wfbf.com/issue-backgrounders/use-value-assessment-of-farmland/"
              className="contactPageLink">https://wfbf.com/issue-backgrounders/use-value-assessment-of-farmland/</a>.
            </li>

            <li>
              “2026 Agricultural Assessment Guide for WI Property Owners,” Wisconsin Department of Revenue, 2026. {" "}
              <a target="_blank" href="https://www.revenue.wi.gov/DOR%20Publications/pb061.pdf" className="contactPageLink">
              https://www.revenue.wi.gov/DOR%20Publications/pb061.pdf</a>.
            </li>

            <li>
              Wisconsin Administrative Code, Chapter Tax 18: Assessment of Agricultural Property. {" "} 
              <a target="_blank" href="https://docs.legis.wisconsin.gov/code/admin_code/tax/18" className="contactPageLink">
              https://docs.legis.wisconsin.gov/code/admin_code/tax/18</a>.
            </li>

            <li>
              Interview with the Legislative Fiscal Bureau, 4/4/24.
            </li>

            <li>
              Email correspondence with the Legislative Fiscal Bureau, 4/9/24.
            </li>

            <li>
              Email correspondence with Department of Revenue Director for Bureau of Manufacturing & Utilities, 4/24/24.
            </li>

            <li>
              Conversation with township official 1/10/25.
            </li>

            <li>
              Legislative Fiscal Bureau. “Assembly Bill 480/Senate Bill 468: Eligibility for Farmland Preservation Tax Credits.” February 7, 2024. {" "}
              <a target="_blank" href="https://docs.legis.wisconsin.gov/misc/lfb/bill_summaries/2023_25" className="contactPageLink">
              https://docs.legis.wisconsin.gov/misc/lfb/bill_summaries/2023_25</a>.
            </li>

            <li>
              Wisconsin Farm Bureau Federation, “Solar Development and Taxes Backgrounder,” Wisconsin Farm Bureau Federation, 2023. {" "}
              <a target="_blank" href="https://wfbf.com/wp-content/uploads/2023/08/2023-Solar-Development-and-Taxes-Backgrounder.pdf" 
              className="contactPageLink">https://wfbf.com/wp-content/uploads/2023/08/2023-Solar-Development-and-Taxes-Backgrounder.pdf</a>.
            </li>

            <li>
              Email correspondence with Jesse Larson. October 28, 2024. State Assessed Property Section, Revenue Tax Specialist Sr. 
              <a target="_blank" href="mailto:sa.property@state.mn.us">sa.property@state.mn.us</a>.
            </li>

            <li>
              City of Franklin, “CITY OF FRANKLIN SIGNS CONTRACT FOR PURCHASE OF TWO NEW FIRE TRUCKS FOR THE FRANKLIN FIRE DEPARTMENT,”
              December 2024, {" "}
              <a target="_blank" href="https://www.franklinwi.gov/Files/PressReleases/City-of-Franklin-Signs-3.2-Million-Fire-Truck-Purchase-Agreement-12-18-2024pdf#:~:text=On%20December%2017%2C%20the%20City%20of%20Franklin,Pierce%20Manufacturing%2C%20a%20subsidiary%20of%20Oshkosh%20Corporation"
              className="contactPageLink">
              https://www.franklinwi.gov/Files/PressReleases/City-of-Franklin-Signs-3.2-Million-Fire-Truck-Purchase-Agreement-12-18-2024pdf#:~:text=On%20December%2017%2C%20the%20City%20of%20Franklin,Pierce%20Manufacturing%2C%20a%20subsidiary%20of%20Oshkosh%20Corporation</a>.
            </li>

            <li>
              Bungaran, Y. (n.d.). Firefighter. In The Noun Project. 
              Retrieved from {" "}
              <a target="_blank" href="https://thenounproject.com/search/icons/?q=firefighter" className="contactPageLink">
              https://thenounproject.com/search/icons/?q=firefighter</a>; Hermawan. (n.d.). Road.
              In The Noun Project. Retrieved from {" "}
              <a target="_blank" href="https://thenounproject.com/search/icons/?q=road" className="contactPageLink">
              https://thenounproject.com/search/icons/?q=road</a>; Hikami, E. (n.d.). Fire Truck. In The Noun Project. 
              Retrieved from {" "}<a target="_blank" href="https://thenounproject.com/search/icons/?q=firetruck" className="contactPageLink">
              https://thenounproject.com/search/icons/?q=firetruck</a>.
            </li>

            <li>
              Baruch Feigenbaum, Truong Bui, Jay Derr, Thuy Nguyen, and Nicholas Montano, “28th Annual Highway Report,” Reason Foundation, March 2025. {" "}
              <a target="_blank" href="https://a8d50b36.delivery.rocketcdn.me/wp-content/uploads/28th-annual-highway-report.pdf"
              className="contactPageLink">
              https://a8d50b36.delivery.rocketcdn.me/wp-content/uploads/28th-annual-highway-report.pdf</a>.
            </li>

            <li>
              United States Bureau of Labor Statistics, “May 2023 State Occupational Employment and Wage Estimates: Michigan,” May 2023. {" "}
              <a target="_blank" href="https://www.bls.gov/oes/2023/may/oes_wi.htm" className="contactPageLink">
              https://www.bls.gov/oes/2023/may/oes_wi.htm</a>; United States Bureau of Labor Statistics, “EMPLOYER COSTS FOR EMPLOYEE COMPENSATION – JUNE 2025,”
              September 12 2025, {" "}<a target="_blank" href="https://www.bls.gov/news.release/pdf/ecec.pdf" className="contactPageLink">https://www.bls.gov/news.release/pdf/ecec.pdf</a>.
            </li>

          </ol>
        </div>

      </section>
      <br></br>

    </main>

    <FooterComp />
    <Analytics />
    </div>
    </>
  );
}

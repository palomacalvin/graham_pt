import React, { useState } from "react";
import Link from "next/link";


export default function Instructions ( {state}: { state: string } ) {

    const fileName = `${state}-Property-Tax-Final.pdf`

    return (
        <main className="landing-container">

        <div className="landing-body-text">

        <div className="info-callout-box" style={{marginBottom: "0"}}>
            
                <p><strong>About this resource</strong></p>
                This calculator is a resource for community members, local government officials, researchers, and others to 
                estimate the property tax implications of renewable energy projects in a specific jurisdiction. You can use 
                these calculators to understand property tax implications from year one through the life of a renewable energy project.
                Additionally, you may use the community benefits tables to visualize the potential uses of revenue from 
                property taxes across a project's lifespan.

                <br></br>
                <br></br>
                All calculations are estimates.

                <br></br>
                <br></br>
                Go to the <a className="accent-link" href="https://graham.umich.edu/project/renewable-energy-tax-impacts">project landing page</a> to get more resources and read our policy briefs.
           
            <div className="about-section-divider">
            <p>
                <p><strong>Instructions</strong></p>
                Fill in the fields below with values relevant to your project. Default values
                are available for each county, city/township, and school district; these values
                have been compiled from state-by-state research. See the{" "}
                <Link className="boxLinkText" href="references">
                    References
                </Link>{" "}
                page for more details.

                Hover over the information icons next to each field to learn more about individual inputs.
            </p>
            </div>

            <div className="about-section-divider">
                <p><strong>Have feedback?</strong></p>
                We appreciate your perspective! If you have feedback to share, please fill out {" "}
                <a className="accent-link" href="https://docs.google.com/forms/d/e/1FAIpQLSeQAkqsU5jzojgh0W-Q8KQIs_8j3LmOq0NgpKYjhvr8CXLa6Q/viewform?usp=dialog">this Google form</a>. 
                The form is anonymous, but you can leave your name and email address if you'd like to be contacted by the Center for EmPowering Communities. Otherwise, you may 
                contact us directly by emailing <a href="mailto:empoweringcommunities@umich.edu" className="mailto">empoweringcommunities@umich.edu</a> with any questions,
                comments, or feedback.
            </div>

            <br></br>

            <a
                className="inPageButton basicLinkText"
                href={`/${state.toLowerCase()}/${fileName}`}
                download={`${state}-Policy-Brief.pdf`}
            >
                Click to download the policy brief
            </a>
            
        </div>

        </div>

        </main>

    )
}
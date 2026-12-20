import { ProjectData } from "@/types/MNproject";

export function getProductionRate(nameplateCapacity: number): number {
  if (nameplateCapacity < 0) return 0;
  if (nameplateCapacity < 2) return 1.2; // Check if update needed yearly.
  if (nameplateCapacity >= 2 && nameplateCapacity <= 12) return 3.6; // Check if update needed yearly.
  return 12.0; // Check if update needed yearly.
}

export function getAnnualEnergyMWh(projectData: ProjectData): number {
  const HOURS_PER_YEAR = 8760;
  const capacityFactor =
    projectData.userCapacityFactor && projectData.userCapacityFactor > 0
      ? projectData.userCapacityFactor
      : projectData.useEstimatedCapacityFactor;

  return projectData.nameplateCapacity * capacityFactor * HOURS_PER_YEAR;
}

export function calculateCityRealPropertyTax(
  landArea: number,
  landValuePerAcre: number,
  newPropertyClass: string,
  agriculturalType: "Homestead" | "Non-homestead" | undefined,
  cityTaxRates: { ag_homestead_effective_rate: number; 
    ag_non_homestead_effective_rate: number; 
    commercial_effective_rate: number;
  }
  ): number {

  let chosenRate = 0;

  switch (newPropertyClass) {
    case "Agriculture":
      chosenRate = agriculturalType === "Homestead" ? cityTaxRates.ag_homestead_effective_rate : cityTaxRates.ag_non_homestead_effective_rate;
      break;
    case "RuralLand":
      chosenRate =
        agriculturalType === "Homestead"
          ? cityTaxRates.ag_homestead_effective_rate
          : cityTaxRates.ag_non_homestead_effective_rate;
      break;
    case "Commercial":
      chosenRate = cityTaxRates.commercial_effective_rate;
      break;
    default:
      return 0;
  }

  let calculatedValue = landArea * landValuePerAcre * chosenRate;
  return landArea * landValuePerAcre * chosenRate;
}

export function calculateFormerCityRealPropertyTax(
  landArea: number,
  landValuePerAcre: number,
  previousPropertyClass: string,
  agriculturalType: "Homestead" | "Non-homestead" | undefined,
  cityTaxRates: { ag_homestead_effective_rate: number; 
    ag_non_homestead_effective_rate: number; 
    commercial_effective_rate: number;
  }
  ): number {

  let chosenRate = 0;

  switch (previousPropertyClass) {
    case "Agriculture":
      chosenRate = agriculturalType === "Homestead" ? cityTaxRates.ag_homestead_effective_rate : cityTaxRates.ag_non_homestead_effective_rate;
      break;
    case "RuralLand":
      chosenRate =
        agriculturalType === "Homestead"
          ? cityTaxRates.ag_homestead_effective_rate
          : cityTaxRates.ag_non_homestead_effective_rate;
      break;
    case "Commercial":
      chosenRate = cityTaxRates.commercial_effective_rate;
      break;
    default:
      return 0;
  }

  let calculatedValue = landArea * landValuePerAcre * chosenRate;

  return landArea * landValuePerAcre * chosenRate;
}
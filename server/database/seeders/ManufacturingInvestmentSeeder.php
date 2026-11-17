<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Opportunity;
use App\Models\ParentOpportunity;
use Illuminate\Database\Seeder;

class ManufacturingInvestmentSeeder extends Seeder
{
    /**
     * Seed additional high-impact Manufacturing parent portfolios and projects.
     */
    public function run(): void
    {
        // 1. Ensure Manufacturing Category
        $mfg = Category::firstOrCreate(['name' => 'Manufacturing']);

        $defaultIncentiveSummary = 'CAPIZ PROVINCE INVESTMENT AND INCENTIVES CODE: 1st Year (100%), 2nd Year (100%), 3rd Year (100%), 4th Year (50%), 5th Year (25%) local tax exemption rates.';
        $defaultIncentivePackage = "Graduated local tax exemptions under the Capiz Province Investment and Incentives Code:\n• 1st Year: 100% Exemption\n• 2nd Year: 100% Exemption\n• 3rd Year: 100% Exemption\n• 4th Year: 50% Exemption\n• 5th Year: 25% Exemption\nEnd-to-end manufacturing investment facilitation by PEDIPO Investment Services Division.";

        // 2. Parent Opportunities under Manufacturing (Expanding to 5 total groups in Manufacturing)
        $pAgro = ParentOpportunity::firstOrCreate(
            ['name' => 'Agro-Industrial & Qualified Manufacturing'],
            [
                'category_id' => $mfg->id,
                'description' => 'All qualified manufacturing activities including agro-processing, feed milling, food processing plants, high-value crop production, and cold storage.',
                'status' => 'Published',
                'image_path' => 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
            ]
        );

        $pEcoPackaging = ParentOpportunity::firstOrCreate(
            ['name' => 'Eco-Packaging & Biodegradable Materials Fabrication'],
            [
                'category_id' => $mfg->id,
                'description' => 'Commercial manufacturing of biodegradable food containers, molded sugarcane bagasse packaging, and cassava starch compostable alternatives to single-use plastics.',
                'status' => 'Published',
                'image_path' => 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
            ]
        );

        $pCapizShell = ParentOpportunity::firstOrCreate(
            ['name' => 'Capiz Shell Architectural Tiles & Decorative Crafts'],
            [
                'category_id' => $mfg->id,
                'description' => 'Export-quality processing of indigenous Placuna placenta (Capiz shell) into decorative wall panels, translucent architectural tiles, lampshades, and luxury giftware.',
                'status' => 'Published',
                'image_path' => 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=800&q=80',
            ]
        );

        $pMarineBoat = ParentOpportunity::firstOrCreate(
            ['name' => 'Marine Vessel & Commercial Fiberglass Boat Building'],
            [
                'category_id' => $mfg->id,
                'description' => 'Modern boatyard specialized in fiberglass-reinforced plastic (FRP) commercial fishing vessels, passenger water taxis, and coastal marine enforcement patrol crafts.',
                'status' => 'Published',
                'image_path' => 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
            ]
        );

        $pBambooPrefab = ParentOpportunity::firstOrCreate(
            ['name' => 'Engineered Bamboo & Modular Prefab Materials'],
            [
                'category_id' => $mfg->id,
                'description' => 'Industrial manufacturing of high-density bamboo structural beams, laminated flooring panels, and modular prefabricated housing components for sustainable building.',
                'status' => 'Published',
                'image_path' => 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=800&q=80',
            ]
        );

        // 3. Definition of 5 high-impact Manufacturing projects
        $projects = [
            [
                'project_name' => 'Biodegradable Sugarcane Bagasse & Cassava Food Packaging Plant',
                'parent_opportunity_id' => $pEcoPackaging->id,
                'category_id' => $mfg->id,
                'municipality_id' => 5, // President Roxas
                'roi_estimate' => 15.60,
                'land_area' => 4.50,
                'key_incentives' => 'CLEAN MANUFACTURING INCENTIVES, ' . $defaultIncentiveSummary . ', DUTY-FREE THERMOFORMING PULP EQUIPMENT',
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Commercial thermoforming facility transforming sugarcane bagasse and industrial cassava starch into certified 100% biodegradable food takeout boxes, trays, and cups.',
                'image_path' => 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Agro-Industrial Ecozone, President Roxas, Capiz',
                'source_name' => 'DOST / DTI / PEDIPO',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Capiz Shell (Placuna Placenta) Architectural Tiles & Decor Facility',
                'parent_opportunity_id' => $pCapizShell->id,
                'category_id' => $mfg->id,
                'municipality_id' => 1, // Roxas City
                'roi_estimate' => 16.80,
                'land_area' => 2.50,
                'key_incentives' => 'EXPORT PIONEER STATUS, ' . $defaultIncentiveSummary . ', ZERO-RATED VAT ON EXPORT SALES',
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'State-of-the-art cutting, resin-bonding, and polishing plant manufacturing translucent Capiz shell wall panels, ceiling tiles, and designer lighting fixtures for global export.',
                'image_path' => 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Brgy. Barra Craft District, Roxas City, Capiz',
                'source_name' => 'DTI Capiz / PEDIPO',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Marine-Grade Fiberglass Fishing Boat & Hull Fabrication Yard',
                'parent_opportunity_id' => $pMarineBoat->id,
                'category_id' => $mfg->id,
                'municipality_id' => 12, // Ivisan
                'roi_estimate' => 15.20,
                'land_area' => 3.80,
                'key_incentives' => 'MARINA ACCREDITATION FAST-TRACK, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Modern boatyard fabricating unsinkable molded fiberglass bancas, tuna longline hulls, and coastal catamaran eco-patrol vessels with composite resin infusion technology.',
                'image_path' => 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Balaring Coastal Industrial Site, Ivisan, Capiz',
                'source_name' => 'MARINA / PEDIPO Capiz',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Engineered Bamboo Modular Prefab Building Materials Mill',
                'parent_opportunity_id' => $pBambooPrefab->id,
                'category_id' => $mfg->id,
                'municipality_id' => 6, // Maayon
                'roi_estimate' => 14.90,
                'land_area' => 5.20,
                'key_incentives' => 'GREEN ARCHITECTURE SUBSIDIES, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Industrial manufacturing plant converting giant bamboo into laminated structural timber, tongue-and-groove exterior wall siding, and earthquake-resilient modular house panels.',
                'image_path' => 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Brgy. Canapian Industrial Zone, Maayon, Capiz',
                'source_name' => 'DENR / DTI / PEDIPO',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Natural Herbal Essential Oils & Botanical Soap Formulation Lab',
                'parent_opportunity_id' => $pAgro->id,
                'category_id' => $mfg->id,
                'municipality_id' => 15, // Dumalag
                'roi_estimate' => 14.40,
                'land_area' => 2.00,
                'key_incentives' => 'FDA GMP COMPLIANCE GRANTS, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Supercritical steam distillation facility extracting pure lemongrass, citronella, and patchouli essential oils, combined with organic virgin coconut oil for commercial skincare manufacturing.',
                'image_path' => 'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Brgy. San Jose Agro-Industrial Area, Dumalag, Capiz',
                'source_name' => 'DOST / DTI / PEDIPO',
                'source_url' => 'https://capiz.gov.ph',
            ],
        ];

        // 4. Seed all projects using updateOrCreate
        $count = 0;
        foreach ($projects as $item) {
            Opportunity::updateOrCreate(
                ['project_name' => $item['project_name']],
                $item
            );
            $count++;
        }

        $this->command->info("ManufacturingInvestmentSeeder successfully seeded {$count} Manufacturing opportunities!");
    }
}

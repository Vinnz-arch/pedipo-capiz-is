<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Opportunity;
use App\Models\ParentOpportunity;
use Illuminate\Database\Seeder;

class MultiCategoryInvestmentSeeder extends Seeder
{
    /**
     * Seed additional parent opportunities and projects across:
     * Agri-Industrial, Information Tech, Tourism/Hospitality, and Infrastructure.
     */
    public function run(): void
    {
        // 1. Retrieve Categories
        $agri = Category::firstOrCreate(['name' => 'Agri-Industrial']);
        $it = Category::firstOrCreate(['name' => 'Information Tech']);
        $tourism = Category::firstOrCreate(['name' => 'Tourism/Hospitality']);
        $infra = Category::firstOrCreate(['name' => 'Infrastructure']);

        $defaultIncentiveSummary = 'CAPIZ PROVINCE INVESTMENT AND INCENTIVES CODE: 1st Year (100%), 2nd Year (100%), 3rd Year (100%), 4th Year (50%), 5th Year (25%) local tax exemption rates.';
        $defaultIncentivePackage = "Graduated local tax exemptions under the Capiz Province Investment and Incentives Code:\n• 1st Year: 100% Exemption\n• 2nd Year: 100% Exemption\n• 3rd Year: 100% Exemption\n• 4th Year: 50% Exemption\n• 5th Year: 25% Exemption\nEnd-to-end investment facilitation by PEDIPO Investment Services Division.";

        // =========================================================================
        // SECTION 1: AGRI-INDUSTRIAL (Adding 4 New Parent Portfolios)
        // =========================================================================
        $pGrains = ParentOpportunity::firstOrCreate(
            ['name' => 'Grain Processing, Silos & Modern Milling Centers'],
            [
                'category_id' => $agri->id,
                'description' => 'Modern mechanical grain drying complexes, bulk steel silos, automated rice milling, and grain quality testing centers across the agricultural heartland of Capiz.',
                'status' => 'Published',
                'image_path' => 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=800&q=80',
            ]
        );

        $pHighlandCrops = ParentOpportunity::firstOrCreate(
            ['name' => 'Highland Crops, Cacao & Coffee Agritech Plantations'],
            [
                'category_id' => $agri->id,
                'description' => 'Upland specialty Robusta coffee estates, certified cacao clonal scion groves, high-density banana plantations, and rootcrop consolidation zones in upland Capiz.',
                'status' => 'Published',
                'image_path' => 'https://images.unsplash.com/photo-1507269811115-4c6d9322b260?auto=format&fit=crop&w=800&q=80',
            ]
        );

        $pLivestock = ParentOpportunity::firstOrCreate(
            ['name' => 'Commercial Livestock, Dairy & Bio-Secure Poultry Complexes'],
            [
                'category_id' => $agri->id,
                'description' => 'Climate-controlled automated broiler poultry growing, egg layer complexes, goat dairy production, and cattle pasture improvement stations.',
                'status' => 'Published',
                'image_path' => 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80',
            ]
        );

        $pAgroForestry = ParentOpportunity::firstOrCreate(
            ['name' => 'Sustainable Agro-Forestry, Bamboo & Organic Farm Estates'],
            [
                'category_id' => $agri->id,
                'description' => 'Commercial giant bamboo plantations, sericulture silkworm mulberry groves, certified organic vermiculture centers, and watershed agro-forestry zones.',
                'status' => 'Published',
                'image_path' => 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=800&q=80',
            ]
        );

        // =========================================================================
        // SECTION 2: INFORMATION TECH (Adding 4 New Parent Portfolios)
        // =========================================================================
        $pSoftware = ParentOpportunity::firstOrCreate(
            ['name' => 'Software Engineering, Cloud & Cybersecurity Hubs'],
            [
                'category_id' => $it->id,
                'description' => 'Enterprise software engineering labs, cloud architecture centers, DevOps consulting suites, and specialized cybersecurity security operations centers (SOC).',
                'status' => 'Published',
                'image_path' => 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
            ]
        );

        $pDigitalMedia = ParentOpportunity::firstOrCreate(
            ['name' => 'Digital Creative Media, Game Development & Animation Studios'],
            [
                'category_id' => $it->id,
                'description' => 'Digital content creation studios, 2D/3D animation rendering farms, game development co-working spaces, and virtual reality (VR) simulation labs.',
                'status' => 'Published',
                'image_path' => 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80',
            ]
        );

        $pRuralBpo = ParentOpportunity::firstOrCreate(
            ['name' => 'Countryside IT-BPM, Rural Freelancer & Telework Centers'],
            [
                'category_id' => $it->id,
                'description' => 'Rural BPO facilities, co-working workstations with satellite fiber redundancy, and digital career training centers across municipal districts.',
                'status' => 'Published',
                'image_path' => 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80',
            ]
        );

        $pAgtech = ParentOpportunity::firstOrCreate(
            ['name' => 'AgTech, Mariculture IoT & Smart Agriculture Systems'],
            [
                'category_id' => $it->id,
                'description' => 'Sensor-based smart aquaculture pond monitors, drone crop spraying logistics, and blockchain seafood supply-chain traceability platforms.',
                'status' => 'Published',
                'image_path' => 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
            ]
        );

        // =========================================================================
        // SECTION 3: TOURISM/HOSPITALITY (Adding 4 New Parent Portfolios)
        // =========================================================================
        $pEcoAdventure = ParentOpportunity::firstOrCreate(
            ['name' => 'Ecotourism, Spelunking & Adventure Parks'],
            [
                'category_id' => $tourism->id,
                'description' => 'Mountain trekking camps, guided cave spelunking circuits, ziplining adventures, lakeside lodges, and river cruise exploration hubs.',
                'status' => 'Published',
                'image_path' => 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=800&q=80',
            ]
        );

        $pHeritageTourism = ParentOpportunity::firstOrCreate(
            ['name' => 'Heritage, Cultural & Faith Pilgrimage Tourism'],
            [
                'category_id' => $tourism->id,
                'description' => 'Historic walking trails, colonial church heritage inns, religious pilgrimage visitor centers, ancestral home dining, and local arts museums.',
                'status' => 'Published',
                'image_path' => 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
            ]
        );

        $pCoastalResorts = ParentOpportunity::firstOrCreate(
            ['name' => 'Coastal, Beach & Marine Sanctuary Leisure Resorts'],
            [
                'category_id' => $tourism->id,
                'description' => 'Beachfront boutique villas, island glamping sanctuaries, mangrove boardwalk pavilions, and scuba diving marine reserve centers.',
                'status' => 'Published',
                'image_path' => 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
            ]
        );

        $pMiceHospitality = ParentOpportunity::firstOrCreate(
            ['name' => 'MICE Convention Hotels & Culinary Tourism Hubs'],
            [
                'category_id' => $tourism->id,
                'description' => 'Large-scale business convention hotels, coastal banquet pavilions, seafood culinary tasting academies, and regional event facilities.',
                'status' => 'Published',
                'image_path' => 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
            ]
        );

        // =========================================================================
        // SECTION 4: INFRASTRUCTURE (Adding 2 New Parent Portfolios to reach 5 total)
        // =========================================================================
        $pWaterInfra = ParentOpportunity::firstOrCreate(
            ['name' => 'Water Utilities, Bulk Supply & Irrigation Infrastructure'],
            [
                'category_id' => $infra->id,
                'description' => 'Bulk water treatment plants, river basin irrigation distribution canals, smart municipal water metering systems, and flood-resilient drainage systems.',
                'status' => 'Published',
                'image_path' => 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=800&q=80',
            ]
        );

        $pTelecomInfra = ParentOpportunity::firstOrCreate(
            ['name' => 'Digital Telecommunications & Fiber Optic Connectivity'],
            [
                'category_id' => $infra->id,
                'description' => 'Redundant underground fiber-optic ring backbones, rural satellite broadband towers (Starlink / LEO gateways), and commercial data center facilities.',
                'status' => 'Published',
                'image_path' => 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=800&q=80',
            ]
        );

        // =========================================================================
        // CHILD PROJECTS FOR ALL THE NEW PARENT PORTFOLIOS
        // =========================================================================
        $projects = [
            // --- AGRI-INDUSTRIAL PROJECTS ---
            [
                'project_name' => 'Cuartero Central Rice Processing & Mechanized Drying Complex',
                'parent_opportunity_id' => $pGrains->id,
                'category_id' => $agri->id,
                'municipality_id' => 7, // Cuartero
                'roi_estimate' => 15.30,
                'land_area' => 6.20,
                'key_incentives' => 'RICE TARIFF COMPETITIVENESS FUND MATCHING, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Modern automated rice processing facility with multi-stage color sorters, grain pre-cleaning, and recirculating dryers with 120-ton daily milling capacity.',
                'image_path' => 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Brgy. Poblacion Ilawod, Cuartero, Capiz',
                'source_name' => 'DA Region VI / PEDIPO',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Dumarao Commercial Corn Grain Storage Silos',
                'parent_opportunity_id' => $pGrains->id,
                'category_id' => $agri->id,
                'municipality_id' => 16, // Dumarao
                'roi_estimate' => 15.80,
                'land_area' => 8.50,
                'key_incentives' => 'POST-HARVEST LOSS REDUCTION INCENTIVE, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Temperature-controlled corrugated steel silos storing 15,000 metric tons of yellow corn with automated aeration to prevent mycotoxins.',
                'image_path' => 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'National Highway Grain Corridor, Dumarao, Capiz',
                'source_name' => 'PEDIPO Capiz',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Tapaz Highland Robusta Coffee Estate & Nursery',
                'parent_opportunity_id' => $pHighlandCrops->id,
                'category_id' => $agri->id,
                'municipality_id' => 14, // Tapaz
                'roi_estimate' => 16.20,
                'land_area' => 18.00,
                'key_incentives' => 'HIGH-ALTITUDE AGRI-COMMERCE GRANTS, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'High-elevation shade-grown Robusta coffee plantation and nursery producing premium beans with registered geographic denomination for Capiz highlands.',
                'image_path' => 'https://images.unsplash.com/photo-1507269811115-4c6d9322b260?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'San Antonio Plateau, Tapaz, Capiz',
                'source_name' => 'DA Region VI / PEDIPO',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Jamindan Cardaba & Saba Banana Plantation Modernization',
                'parent_opportunity_id' => $pHighlandCrops->id,
                'category_id' => $agri->id,
                'municipality_id' => 13, // Jamindan
                'roi_estimate' => 14.80,
                'land_area' => 25.00,
                'key_incentives' => 'BANANA INDUSTRY VALUE-CHAIN SCHEME, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Tissue-cultured disease-free banana plantation with drip irrigation and centralized packing houses supplying banana chip export processors.',
                'image_path' => 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Brgy. Pangurangan, Jamindan, Capiz',
                'source_name' => 'PEDIPO Capiz',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Dao Climate-Controlled Layer Poultry Farm',
                'parent_opportunity_id' => $pLivestock->id,
                'category_id' => $agri->id,
                'municipality_id' => 8, // Dao
                'roi_estimate' => 16.50,
                'land_area' => 7.00,
                'key_incentives' => 'LIVESTOCK MODERNIZATION TAX CREDITS, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Fully enclosed evaporative cooled layer poultry complex for 120,000 hens with automated feeding, egg collection, and manure drying belts.',
                'image_path' => 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Brgy. Duyoc, Dao, Capiz',
                'source_name' => 'BAI / PEDIPO Capiz',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Maayon Commercial Bamboo Plantation Estate',
                'parent_opportunity_id' => $pAgroForestry->id,
                'category_id' => $agri->id,
                'municipality_id' => 6, // Maayon
                'roi_estimate' => 14.20,
                'land_area' => 40.00,
                'key_incentives' => 'CARBON OFFSET RENEWABLE FORESTRY PERKS, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Commercial plantation of Kawayan Tinik and Dendrocalamus Asper for engineered bamboo processing, riverbank soil stabilization, and carbon credits.',
                'image_path' => 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Brgy. Canapian Watershed, Maayon, Capiz',
                'source_name' => 'DENR / PEDIPO Capiz',
                'source_url' => 'https://capiz.gov.ph',
            ],

            // --- INFORMATION TECH PROJECTS ---
            [
                'project_name' => 'Roxas City Enterprise Cloud & DevOps Engineering Lab',
                'parent_opportunity_id' => $pSoftware->id,
                'category_id' => $it->id,
                'municipality_id' => 1, // Roxas City
                'roi_estimate' => 16.90,
                'land_area' => 1.20,
                'key_incentives' => 'PEZA IT ENTERPRISE ACCREDITATION, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Grade-A tech facility focused on building enterprise Kubernetes cloud architectures, continuous integration pipelines, and automated site reliability testing for multinational clients.',
                'image_path' => 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Pueblo de Panay IT Zone, Roxas City, Capiz',
                'source_name' => 'DICT / PEDIPO Capiz',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Capiz Cybersecurity Operations & Threat Monitoring Center',
                'parent_opportunity_id' => $pSoftware->id,
                'category_id' => $it->id,
                'municipality_id' => 1, // Roxas City
                'roi_estimate' => 17.20,
                'land_area' => 0.90,
                'key_incentives' => 'NATIONAL CYBERSECURITY DEFENSE INCENTIVE, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'A 24/7 managed Security Operations Center (SOC) offering automated intrusion detection, SIEM analytics, and ethical penetration testing services for ASEAN banking networks.',
                'image_path' => 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Capiz Technopark Tower, Roxas City, Capiz',
                'source_name' => 'DICT / PEDIPO Capiz',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Roxas City 3D Animation & VFX Post-Production Studio',
                'parent_opportunity_id' => $pDigitalMedia->id,
                'category_id' => $it->id,
                'municipality_id' => 1, // Roxas City
                'roi_estimate' => 16.00,
                'land_area' => 1.00,
                'key_incentives' => 'CREATIVE INDUSTRIES DEVELOPMENT ACT PERKS, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Commercial digital production facility equipped with high-speed GPU render nodes, motion capture soundstages, and color grading suites for international film animation.',
                'image_path' => 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'ICT Creative Park, Roxas City, Capiz',
                'source_name' => 'DTI / PEDIPO Capiz',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Mambusao Countryside BPO & Tech Training Center',
                'parent_opportunity_id' => $pRuralBpo->id,
                'category_id' => $it->id,
                'municipality_id' => 10, // Mambusao
                'roi_estimate' => 15.00,
                'land_area' => 1.50,
                'key_incentives' => 'DIGITAL CITIES PROVINCIAL SUBSIDY, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Rural contact center and computer training academy providing voice and non-voice data annotation services, partnering with CAPSU Mambusao computer science graduates.',
                'image_path' => 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Poblacion Plaza Corridor, Mambusao, Capiz',
                'source_name' => 'PEDIPO Capiz',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Pontevedra Smart Aquaculture IoT Sensor & Analytics Lab',
                'parent_opportunity_id' => $pAgtech->id,
                'category_id' => $it->id,
                'municipality_id' => 4, // Pontevedra
                'roi_estimate' => 16.40,
                'land_area' => 0.80,
                'key_incentives' => 'DOST SMART AGRICULTURE GRANT, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Hardware-software research lab developing IoT dissolved oxygen water sensors, solar-powered auto-feeders, and mobile pond telemetry dashboards for prawn and crab farmers.',
                'image_path' => 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Brgy. Sublangon Tech Zone, Pontevedra, Capiz',
                'source_name' => 'DOST / BFAR / PEDIPO',
                'source_url' => 'https://capiz.gov.ph',
            ],

            // --- TOURISM/HOSPITALITY PROJECTS ---
            [
                'project_name' => 'Dumalag Suhot Cave & Karst Adventure Eco-Park',
                'parent_opportunity_id' => $pEcoAdventure->id,
                'category_id' => $tourism->id,
                'municipality_id' => 15, // Dumalag
                'roi_estimate' => 15.50,
                'land_area' => 15.00,
                'key_incentives' => 'ECOTOURISM ADVENTURE FAST-TRACK, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Comprehensive eco-adventure destination with guided subterranean cave river spelunking, suspension canopy footbridges, spring water pools, and eco-lodges.',
                'image_path' => 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Brgy. Dolores Karst Reserve, Dumalag, Capiz',
                'source_name' => 'DOT / PEDIPO Capiz',
                'source_url' => 'https://tourism.gov.ph',
            ],
            [
                'project_name' => 'Panay Santa Monica Historical Quarter Pilgrimage Inn',
                'parent_opportunity_id' => $pHeritageTourism->id,
                'category_id' => $tourism->id,
                'municipality_id' => 2, // Panay
                'roi_estimate' => 14.80,
                'land_area' => 2.20,
                'key_incentives' => 'HERITAGE TOURISM REBATES, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Colonial heritage inn and museum hotel adjacent to the historical Santa Monica Church, accommodating cultural pilgrims and history buffs visiting Asia\'s largest church bell.',
                'image_path' => 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Poblacion Heritage Plaza, Panay, Capiz',
                'source_name' => 'DOT / PEDIPO Capiz',
                'source_url' => 'https://tourism.gov.ph',
            ],
            [
                'project_name' => 'Ivisan Basiao Beach Boutique Seaside Resort',
                'parent_opportunity_id' => $pCoastalResorts->id,
                'category_id' => $tourism->id,
                'municipality_id' => 12, // Ivisan
                'roi_estimate' => 16.20,
                'land_area' => 4.80,
                'key_incentives' => 'TOURISM ENTERPRISE ZONE (TEZ) BENEFITS, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Luxury coastal retreat with 35 cliffside pool villas, fine dining seafood restaurant, water sports marina, and wellness spa overlooking pristine Basiao Cove.',
                'image_path' => 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Basiao Beach Cove, Ivisan, Capiz',
                'source_name' => 'DOT / TIEZA / PEDIPO',
                'source_url' => 'https://tourism.gov.ph',
            ],
            [
                'project_name' => 'Roxas City Seafood Culinary & Gastronomic Pavilion',
                'parent_opportunity_id' => $pMiceHospitality->id,
                'category_id' => $tourism->id,
                'municipality_id' => 1, // Roxas City
                'roi_estimate' => 16.50,
                'land_area' => 3.50,
                'key_incentives' => 'SEAFOOD CAPITAL GASTRONOMY INCENTIVE, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Culinary convention and demonstration center celebrating Capiz as the Seafood Capital of the Philippines, featuring seafood masterclasses, tasting banquets, and cooking auditoriums.',
                'image_path' => 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Baybay Boulevard Frontage, Roxas City, Capiz',
                'source_name' => 'DOT / PEDIPO Capiz',
                'source_url' => 'https://tourism.gov.ph',
            ],

            // --- INFRASTRUCTURE PROJECTS ---
            [
                'project_name' => 'Panay River Basin Bulk Water Treatment & Supply Facility',
                'parent_opportunity_id' => $pWaterInfra->id,
                'category_id' => $infra->id,
                'municipality_id' => 17, // Panitan
                'roi_estimate' => 14.50,
                'land_area' => 5.50,
                'key_incentives' => 'BULK WATER PUBLIC-PRIVATE PARTNERSHIP CODE, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'A 50-million-liter-per-day (MLD) surface water treatment plant treating raw water from the upper Panay River to supply piped potable water to Metro Roxas and coastal towns.',
                'image_path' => 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Panay River Head, Panitan, Capiz',
                'source_name' => 'NWRB / LWUA / PEDIPO',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Capiz Provincial Gigabit Fiber-Optic Ring Backbone',
                'parent_opportunity_id' => $pTelecomInfra->id,
                'category_id' => $infra->id,
                'municipality_id' => 1, // Roxas City
                'roi_estimate' => 15.60,
                'land_area' => 2.00,
                'key_incentives' => 'DIGITAL INFRASTRUCTURE ACT FISCAL PERKS, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'A 280-kilometer redundant underground fiber-optic ring network connecting all 17 municipal town halls, district hospitals, schools, and IT parks to high-speed internet.',
                'image_path' => 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Provincial ICT Corridor, Roxas City, Capiz',
                'source_name' => 'DICT / PEDIPO Capiz',
                'source_url' => 'https://dict.gov.ph',
            ],
            [
                'project_name' => 'Highland Rural Satellite Starlink Internet Gateway Station',
                'parent_opportunity_id' => $pTelecomInfra->id,
                'category_id' => $infra->id,
                'municipality_id' => 14, // Tapaz
                'roi_estimate' => 14.10,
                'land_area' => 1.50,
                'key_incentives' => 'REMOTE BROADBAND EXPANSION REBATE, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Solar-powered LEO satellite downlink gateway and high-power microwave relay station delivering broadband connectivity to 24 remote upland indigenous barangays.',
                'image_path' => 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'San Antonio Highland Ridge, Tapaz, Capiz',
                'source_name' => 'DICT / PEDIPO Capiz',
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

        $this->command->info("MultiCategoryInvestmentSeeder successfully seeded {$count} opportunities across 14 new parent portfolios!");
    }
}

<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Opportunity;
use App\Models\ParentOpportunity;
use Illuminate\Database\Seeder;

class CommercialInvestmentSeeder extends Seeder
{
    /**
     * Seed extensive Commercial investment opportunities across Capiz LGUs.
     */
    public function run(): void
    {
        // 1. Ensure Commercial Category
        $comm = Category::firstOrCreate(['name' => 'Commercial']);

        $defaultIncentiveSummary = 'CAPIZ PROVINCE INVESTMENT AND INCENTIVES CODE: 1st Year (100%), 2nd Year (100%), 3rd Year (100%), 4th Year (50%), 5th Year (25%) local tax exemption rates.';
        $defaultIncentivePackage = "Graduated local tax exemptions under the Capiz Province Investment and Incentives Code:\n• 1st Year: 100% Exemption\n• 2nd Year: 100% Exemption\n• 3rd Year: 100% Exemption\n• 4th Year: 50% Exemption\n• 5th Year: 25% Exemption\nEnd-to-end commercial development facilitation by PEDIPO Investment Services Division.";

        // 2. Parent Opportunity 1: Commercial Retail & Masterplanned Townships (Existing / Expanded)
        $pTownships = ParentOpportunity::firstOrCreate(
            ['name' => 'Commercial Retail & Masterplanned Townships'],
            [
                'category_id' => $comm->id,
                'description' => 'Modern commercial centers, mixed-use commercial strips, lifestyle dining districts, civic trade centers, and student housing developments across urban centers.',
                'status' => 'Published',
                'image_path' => 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
            ]
        );

        // Parent Opportunity 2: Agri-Commercial Trading Centers & Wholesale Terminals
        $pTrading = ParentOpportunity::firstOrCreate(
            ['name' => 'Agri-Commercial Trading Centers & Wholesale Terminals'],
            [
                'category_id' => $comm->id,
                'description' => 'Regional agricultural bagsakan centers, seafood auction complexes, wholesale food trading posts, and livestock trading markets connecting farmers and fishers to commercial retailers.',
                'status' => 'Published',
                'image_path' => 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',
            ]
        );

        // Parent Opportunity 3: Business Parks, Corporate Centers & Financial Districts
        $pBusinessParks = ParentOpportunity::firstOrCreate(
            ['name' => 'Business Parks, Corporate Centers & Financial Districts'],
            [
                'category_id' => $comm->id,
                'description' => 'Grade-A corporate office towers, commercial banking and finance rows, professional services plazas, convention exposition halls, and executive commercial suites.',
                'status' => 'Published',
                'image_path' => 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
            ]
        );

        // Parent Opportunity 4: Community Commercial Arcades & Modern Public Markets
        $pMarkets = ParentOpportunity::firstOrCreate(
            ['name' => 'Community Commercial Arcades & Modern Public Markets'],
            [
                'category_id' => $comm->id,
                'description' => 'Modernized municipal public markets, neighborhood commercial arcades, lifestyle food parks, and franchise retail strips across all Capiz municipalities.',
                'status' => 'Published',
                'image_path' => 'https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=800&q=80',
            ]
        );

        // 3. Child Investment Projects definition (26 new commercial projects)
        $projects = [
            // =========================================================================
            // GROUP A: Additional projects for Commercial Retail & Masterplanned Townships
            // =========================================================================
            [
                'project_name' => 'Roxas City Eco-Park Commercial Strip & Artisan Village',
                'parent_opportunity_id' => $pTownships->id,
                'category_id' => $comm->id,
                'municipality_id' => 1, // Roxas City
                'roi_estimate' => 15.80,
                'land_area' => 3.20,
                'key_incentives' => 'URBAN GREEN COMMERCIAL REBATE, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Open-air lifestyle dining and retail pavilion featuring native Capiz handicrafts, eco-fashion boutiques, specialty coffee roasters, and weekend organic farmers bazaar.',
                'image_path' => 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'San Roque Eco-Zone, Roxas City, Capiz',
                'source_name' => 'PEDIPO Capiz',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Tapaz Mountain View Commercial Village & Rest Stop',
                'parent_opportunity_id' => $pTownships->id,
                'category_id' => $comm->id,
                'municipality_id' => 14, // Tapaz
                'roi_estimate' => 14.50,
                'land_area' => 4.50,
                'key_incentives' => 'HIGHLAND TOURISM-COMMERCIAL INCENTIVE, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Highland scenic travelers rest village featuring coffee shops, native restaurants, fresh mountain produce souvenir stalls, and fuel station overlooking the central Panay ranges.',
                'image_path' => 'https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'San Antonio Ridge Highway, Tapaz, Capiz',
                'source_name' => 'PEDIPO Capiz',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Dumarao Commercial Triangle Strip Mall',
                'parent_opportunity_id' => $pTownships->id,
                'category_id' => $comm->id,
                'municipality_id' => 16, // Dumarao
                'roi_estimate' => 15.20,
                'land_area' => 3.80,
                'key_incentives' => 'INTER-PROVINCIAL ARTERY TRADE INCENTIVES, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Retail strip mall featuring regional drugstore franchises, convenience marts, quick-service restaurants, and agricultural hardware depots along the Capiz-Iloilo Highway.',
                'image_path' => 'https://images.unsplash.com/photo-1567449303078-57ad995bd301?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Highway Junction Triangle, Dumarao, Capiz',
                'source_name' => 'PEDIPO Capiz',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Ivisan Beachfront Commercial Promenade',
                'parent_opportunity_id' => $pTownships->id,
                'category_id' => $comm->id,
                'municipality_id' => 12, // Ivisan
                'roi_estimate' => 15.00,
                'land_area' => 2.90,
                'key_incentives' => 'COASTAL TOURISM-COMMERCE REBATE, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Waterfront boardwalk featuring open-air seafood barbecue restaurants, sunset lounges, water sports rental shops, and local specialty food souvenir kiosks.',
                'image_path' => 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Basiao Coastal Boulevard, Ivisan, Capiz',
                'source_name' => 'PEDIPO Capiz',
                'source_url' => 'https://capiz.gov.ph',
            ],

            // =========================================================================
            // GROUP B: Agri-Commercial Trading Centers & Wholesale Terminals
            // =========================================================================
            [
                'project_name' => 'Roxas City Seafood Wholesale Auction Complex & Trading Port',
                'parent_opportunity_id' => $pTrading->id,
                'category_id' => $comm->id,
                'municipality_id' => 1, // Roxas City
                'roi_estimate' => 17.20,
                'land_area' => 6.80,
                'key_incentives' => 'WHOLESALE SEAFOOD LOGISTICS GRANT, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Modern digitized seafood auction trading floor with cold display bays, blast-chilled transit storage, electronic price bidding boards, and logistics staging berths.',
                'image_path' => 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Port of Libas Access Area, Roxas City, Capiz',
                'source_name' => 'PEDIPO Capiz / BFAR',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Central Panay Regional Food Terminal & Bagsakan Center',
                'parent_opportunity_id' => $pTrading->id,
                'category_id' => $comm->id,
                'municipality_id' => 16, // Dumarao
                'roi_estimate' => 16.50,
                'land_area' => 12.00,
                'key_incentives' => 'DA FOOD TERMINAL MATCHING SUBSIDY, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'High-capacity inter-provincial wholesale trading depot where Capiz vegetables, grains, and fruits are auctioned and dispatched to Iloilo, Aklan, and Antique wholesale buyers.',
                'image_path' => 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'National Highway Agro-Corridor, Dumarao, Capiz',
                'source_name' => 'DA Region VI / PEDIPO',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Panitan Provincial Livestock Auction & Trading Market',
                'parent_opportunity_id' => $pTrading->id,
                'category_id' => $comm->id,
                'municipality_id' => 17, // Panitan
                'roi_estimate' => 15.40,
                'land_area' => 5.50,
                'key_incentives' => 'LIVESTOCK TRADE FACILITATION CODE, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Bio-secure livestock auction arena with animal holding corrals, veterinary inspection station, automated weigh scales, and electronic cattle trading registry.',
                'image_path' => 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Brgy. Timpas Plain, Panitan, Capiz',
                'source_name' => 'PEDIPO Capiz / BAI',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Mambusao Agricultural Inputs & Machinery Commercial Depot',
                'parent_opportunity_id' => $pTrading->id,
                'category_id' => $comm->id,
                'municipality_id' => 10, // Mambusao
                'roi_estimate' => 14.80,
                'land_area' => 4.20,
                'key_incentives' => 'AGRI-MACHINERY IMPORT TARIFF CONCESSIONS, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Wholesale showroom, spare parts distribution hub, and equipment servicing facility for tractors, harvesters, irrigation pumps, and certified seeds in Western Capiz.',
                'image_path' => 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Poblacion Commercial Zone, Mambusao, Capiz',
                'source_name' => 'PEDIPO Capiz',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Tapaz Upland Agro-Commercial Trading Post',
                'parent_opportunity_id' => $pTrading->id,
                'category_id' => $comm->id,
                'municipality_id' => 14, // Tapaz
                'roi_estimate' => 14.20,
                'land_area' => 3.50,
                'key_incentives' => 'HIGHLAND FARMER MARKETING SUBSIDY, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Direct wholesale trade consolidation station for highland coffee, cacao, sweet potatoes, and organic bananas harvested by indigenous community farmers.',
                'image_path' => 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Brgy. San Vicente, Tapaz, Capiz',
                'source_name' => 'PEDIPO Capiz',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Sigma Organic Produce & Farmers Market Hub',
                'parent_opportunity_id' => $pTrading->id,
                'category_id' => $comm->id,
                'municipality_id' => 9, // Sigma
                'roi_estimate' => 14.60,
                'land_area' => 2.80,
                'key_incentives' => 'ORGANIC AGRICULTURE TRADE PERKS, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Dedicated trading terminal and cold display pavilion for certified organic vegetables, herbs, and bio-fertilizers catering to regional supermarket buyers.',
                'image_path' => 'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Brgy. Mangoso Trade Center, Sigma, Capiz',
                'source_name' => 'PEDIPO Capiz',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Cuartero Rice & Grain Commercial Trading Exchange',
                'parent_opportunity_id' => $pTrading->id,
                'category_id' => $comm->id,
                'municipality_id' => 7, // Cuartero
                'roi_estimate' => 15.10,
                'land_area' => 4.00,
                'key_incentives' => 'GRAIN TRADING ENTERPRISE INCENTIVE, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Commercial palletized warehouse and grain transaction exchange floor linking Central Capiz rice farmers with institutional rice millers and wholesalers.',
                'image_path' => 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'National Road Grain Strip, Cuartero, Capiz',
                'source_name' => 'PEDIPO Capiz',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Dao Commercial Poultry & Egg Wholesale Depot',
                'parent_opportunity_id' => $pTrading->id,
                'category_id' => $comm->id,
                'municipality_id' => 8, // Dao
                'roi_estimate' => 15.50,
                'land_area' => 3.00,
                'key_incentives' => 'POULTRY SUPPLY STABILIZATION BENEFIT, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Wholesale egg packaging, grading, and broiler dispatch hub supplying hotel, restaurant, and bakery chains throughout Capiz and northern Iloilo.',
                'image_path' => 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Brgy. Matagnop Trade Zone, Dao, Capiz',
                'source_name' => 'PEDIPO Capiz',
                'source_url' => 'https://capiz.gov.ph',
            ],

            // =========================================================================
            // GROUP C: Business Parks, Corporate Centers & Financial Districts
            // =========================================================================
            [
                'project_name' => 'Roxas City Financial Center & Banking Row Strip',
                'parent_opportunity_id' => $pBusinessParks->id,
                'category_id' => $comm->id,
                'municipality_id' => 1, // Roxas City
                'roi_estimate' => 16.80,
                'land_area' => 3.50,
                'key_incentives' => 'FINANCIAL DISTRICT INCENTIVE SCHEME, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Masterplanned financial avenue designed for universal banks, microfinance institutions, insurance headquarters, and fintech commercial branches.',
                'image_path' => 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Commercial Boulevard District, Roxas City, Capiz',
                'source_name' => 'PEDIPO Capiz',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Pueblo de Panay Corporate Center & Professional Suites',
                'parent_opportunity_id' => $pBusinessParks->id,
                'category_id' => $comm->id,
                'municipality_id' => 1, // Roxas City
                'roi_estimate' => 16.00,
                'land_area' => 2.50,
                'key_incentives' => 'PEZA IT-ZONE ADJACENT FISCAL PERKS, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Eight-story premium commercial building providing ready-to-occupy executive office suites, boardrooms, legal and auditing firm offices, and ground-floor cafes.',
                'image_path' => 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Pueblo de Panay Central Business District, Roxas City, Capiz',
                'source_name' => 'PEDIPO Capiz',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Capiz Provincial Trade, Expo & Convention Center',
                'parent_opportunity_id' => $pBusinessParks->id,
                'category_id' => $comm->id,
                'municipality_id' => 1, // Roxas City
                'roi_estimate' => 15.20,
                'land_area' => 4.80,
                'key_incentives' => 'MICE PROMOTION INCENTIVE PACKAGE, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'A 3,000-seat multi-purpose commercial exposition hall hosting regional trade fairs, agricultural expos, investment summits, and corporate conventions.',
                'image_path' => 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Capiz Civic Complex, Roxas City, Capiz',
                'source_name' => 'PEDIPO Capiz / DOT',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Ivisan Gateway Commercial Office & Logistics Complex',
                'parent_opportunity_id' => $pBusinessParks->id,
                'category_id' => $comm->id,
                'municipality_id' => 12, // Ivisan
                'roi_estimate' => 14.90,
                'land_area' => 3.80,
                'key_incentives' => 'GATEWAY TRANSIT COMMERCE REBATE, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Four-story commercial logistics office facility housing maritime shipping agencies, freight forwarders, customs brokerages, and courier headquarters.',
                'image_path' => 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'National Highway Junction, Ivisan, Capiz',
                'source_name' => 'PEDIPO Capiz',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Panay Heritage Commercial & Professional Center',
                'parent_opportunity_id' => $pBusinessParks->id,
                'category_id' => $comm->id,
                'municipality_id' => 2, // Panay
                'roi_estimate' => 14.10,
                'land_area' => 1.80,
                'key_incentives' => 'HERITAGE COMMERCIAL DISTRICT INCENTIVES, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Colonial-inspired commercial arcade accommodating rural banks, legal notary offices, souvenir shops, and heritage culinary dining near Santa Monica Plaza.',
                'image_path' => 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Poblacion Plaza Corridor, Panay, Capiz',
                'source_name' => 'PEDIPO Capiz',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Pilar Agtalin Pilgrimage Commercial Arcade & Visitors Center',
                'parent_opportunity_id' => $pBusinessParks->id,
                'category_id' => $comm->id,
                'municipality_id' => 3, // Pilar
                'roi_estimate' => 14.60,
                'land_area' => 2.50,
                'key_incentives' => 'FAITH TOURISM COMMERCE SUPPORT, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Commercial retail promenade for religious art souvenirs, native woven vestments, pasalubong delicacies, and family dining pavilions near Agtalin Shrine.',
                'image_path' => 'https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Agtalin Shrine Foothills, Pilar, Capiz',
                'source_name' => 'PEDIPO Capiz',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'President Roxas Commercial Trade & Finance Hub',
                'parent_opportunity_id' => $pBusinessParks->id,
                'category_id' => $comm->id,
                'municipality_id' => 5, // President Roxas
                'roi_estimate' => 14.40,
                'land_area' => 2.20,
                'key_incentives' => 'SUGAR ZONE COMMERCIAL CODE, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Commercial building housing cooperative banks, sugarcane planters associations, farm equipment loan centers, and commercial retail stores.',
                'image_path' => 'https://images.unsplash.com/photo-1567449303078-57ad995bd301?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Poblacion Commercial Strip, President Roxas, Capiz',
                'source_name' => 'PEDIPO Capiz',
                'source_url' => 'https://capiz.gov.ph',
            ],

            // =========================================================================
            // GROUP D: Community Commercial Arcades & Modern Public Markets
            // =========================================================================
            [
                'project_name' => 'Teodoro Arcenas Trade Center (TATC) Commercial Redevelopment',
                'parent_opportunity_id' => $pMarkets->id,
                'category_id' => $comm->id,
                'municipality_id' => 1, // Roxas City
                'roi_estimate' => 17.50,
                'land_area' => 4.50,
                'key_incentives' => 'URBAN PUBLIC-PRIVATE PARTNERSHIP CODE, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Comprehensive modernization of Roxas City\'s central trade center into a multi-level commercial complex with air-conditioned retail floors, parking, and rooftop dining.',
                'image_path' => 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Rizal Street, Downtown Roxas City, Capiz',
                'source_name' => 'City Government of Roxas / PEDIPO',
                'source_url' => 'https://roxascity.gov.ph',
            ],
            [
                'project_name' => 'Sapi-an Coastal Commercial Market & Seafood Boardwalk',
                'parent_opportunity_id' => $pMarkets->id,
                'category_id' => $comm->id,
                'municipality_id' => 11, // Sapi-an
                'roi_estimate' => 14.80,
                'land_area' => 2.40,
                'key_incentives' => 'COASTAL MUNICIPAL TRADE INCENTIVE, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Shoreline commercial marketplace featuring live oyster and mussel direct-sales stalls, grilled seafood pavilions, and souvenir retail shops along Sapian Bay.',
                'image_path' => 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Poblacion Waterfront, Sapi-an, Capiz',
                'source_name' => 'PEDIPO Capiz',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Jamindan Highland Community Market & Commercial Plaza',
                'parent_opportunity_id' => $pMarkets->id,
                'category_id' => $comm->id,
                'municipality_id' => 13, // Jamindan
                'roi_estimate' => 13.90,
                'land_area' => 3.00,
                'key_incentives' => 'UPLAND MUNICIPAL MARKET REVITALIZATION, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Modernized municipal trading arcade providing dry goods retail spaces, grocery anchors, and an organized public utility transport staging terminal.',
                'image_path' => 'https://images.unsplash.com/photo-1567449303078-57ad995bd301?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Poblacion Market Square, Jamindan, Capiz',
                'source_name' => 'PEDIPO Capiz',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Dumalag Karst Commercial Pavilion & Eco-Craft Center',
                'parent_opportunity_id' => $pMarkets->id,
                'category_id' => $comm->id,
                'municipality_id' => 15, // Dumalag
                'roi_estimate' => 14.20,
                'land_area' => 2.00,
                'key_incentives' => 'LOCAL CRAFTS COMMERCE EXEMPTION, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Community commercial venue showcasing indigenous limestone carvings, handwoven bamboo baskets, local snacks, and outdoor gear for visiting spelunkers.',
                'image_path' => 'https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Poblacion Center, Dumalag, Capiz',
                'source_name' => 'PEDIPO Capiz',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Maayon Bamboo Craft Commercial Market & Trade Strip',
                'parent_opportunity_id' => $pMarkets->id,
                'category_id' => $comm->id,
                'municipality_id' => 6, // Maayon
                'roi_estimate' => 14.00,
                'land_area' => 2.20,
                'key_incentives' => 'OTOP BAMBOO RETAIL SUPPORT, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Commercial retail gallery and trading hub for engineered bamboo furniture, household novelties, native hats, and organic honey harvested from Maayon forests.',
                'image_path' => 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Brgy. Poblacion Ilaya, Maayon, Capiz',
                'source_name' => 'PEDIPO Capiz',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Pontevedra Riverfront Marine Commercial Promenade',
                'parent_opportunity_id' => $pMarkets->id,
                'category_id' => $comm->id,
                'municipality_id' => 4, // Pontevedra
                'roi_estimate' => 15.30,
                'land_area' => 3.00,
                'key_incentives' => 'RIVERFRONT COMMERCIAL PPP PERKS, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Pedestrianized riverfront commercial arcade with fresh mud crab holding tanks, seafood dining terraces, convenience shops, and recreational river boat berths.',
                'image_path' => 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Poblacion Riverwalk, Pontevedra, Capiz',
                'source_name' => 'PEDIPO Capiz',
                'source_url' => 'https://capiz.gov.ph',
            ],
            [
                'project_name' => 'Panitan Riverside Commercial Center Phase II',
                'parent_opportunity_id' => $pMarkets->id,
                'category_id' => $comm->id,
                'municipality_id' => 17, // Panitan
                'roi_estimate' => 14.60,
                'land_area' => 2.60,
                'key_incentives' => 'COMMUNITY RETAIL INCENTIVE PACKAGE, ' . $defaultIncentiveSummary,
                'incentive_package' => $defaultIncentivePackage,
                'description' => 'Expansion phase of the town center commercial complex adding a modern grocery supermarket anchor, appliance center, and food court overlooking the Panay River.',
                'image_path' => 'https://images.unsplash.com/photo-1567449303078-57ad995bd301?auto=format&fit=crop&w=800&q=80',
                'status' => 'Published',
                'location' => 'Poblacion Riverside Road, Panitan, Capiz',
                'source_name' => 'PEDIPO Capiz',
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

        $this->command->info("CommercialInvestmentSeeder successfully seeded {$count} Commercial opportunities!");
    }
}

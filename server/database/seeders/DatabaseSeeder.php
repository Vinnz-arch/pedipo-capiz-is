<?php

namespace Database\Seeders;

use App\Models\Admin;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call([
            AdminUserSeeder::class,
            UserSeeder::class,
            CategorySeeder::class,
            // MunicipalitySeeder::class,
            IndicatorSourceSeeder::class,
            IndicatorSeeder::class,
            IndicatorValueSeeder::class,
            OpportunitySeeder::class,
            ParentOpportunitySeeder::class,
            ComprehensiveInvestmentSeeder::class,
            CommercialInvestmentSeeder::class,
            ManufacturingInvestmentSeeder::class,
            MultiCategoryInvestmentSeeder::class,
            InquirySeeder::class,
            LandingPageSettingSeeder::class,
            NewsArticleSeeder::class,
            MsmeAssistanceRequestSeeder::class,
            MsmeSeeder::class,
        ]);
    }
}

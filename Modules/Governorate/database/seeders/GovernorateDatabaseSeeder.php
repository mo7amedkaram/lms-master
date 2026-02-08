<?php

namespace Modules\Governorate\Database\Seeders;

use Illuminate\Database\Seeder;
use Modules\Governorate\Models\Governorate;

class GovernorateDatabaseSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $governorates = [
            ['identifier' => 'CA', 'en' => 'Cairo', 'ar' => 'القاهرة'],
            ['identifier' => 'GZ', 'en' => 'Giza', 'ar' => 'الجيزة'],
            ['identifier' => 'AX', 'en' => 'Alexandria', 'ar' => 'الإسكندرية'],
            ['identifier' => 'DK', 'en' => 'Dakahlia', 'ar' => 'الدقهلية'],
            ['identifier' => 'RS', 'en' => 'Red Sea', 'ar' => 'البحر الأحمر'],
            ['identifier' => 'BH', 'en' => 'Beheira', 'ar' => 'البحيرة'],
            ['identifier' => 'FY', 'en' => 'Fayoum', 'ar' => 'الفيوم'],
            ['identifier' => 'GH', 'en' => 'Gharbia', 'ar' => 'الغربية'],
            ['identifier' => 'IS', 'en' => 'Ismailia', 'ar' => 'الإسماعيلية'],
            ['identifier' => 'MN', 'en' => 'Menofia', 'ar' => 'المنوفية'],
            ['identifier' => 'MY', 'en' => 'Minya', 'ar' => 'المنيا'],
            ['identifier' => 'QA', 'en' => 'Qaliubia', 'ar' => 'القليوبية'],
            ['identifier' => 'NV', 'en' => 'New Valley', 'ar' => 'الوادي الجديد'],
            ['identifier' => 'SZ', 'en' => 'Suez', 'ar' => 'السويس'],
            ['identifier' => 'AS', 'en' => 'Aswan', 'ar' => 'أسوان'],
            ['identifier' => 'AT', 'en' => 'Assiut', 'ar' => 'أسيوط'],
            ['identifier' => 'BS', 'en' => 'Beni Suef', 'ar' => 'بني سويف'],
            ['identifier' => 'PS', 'en' => 'Port Said', 'ar' => 'بورسعيد'],
            ['identifier' => 'DT', 'en' => 'Damietta', 'ar' => 'دمياط'],
            ['identifier' => 'SH', 'en' => 'Sharkia', 'ar' => 'الشرقية'],
            ['identifier' => 'SS', 'en' => 'South Sinai', 'ar' => 'جنوب سيناء'],
            ['identifier' => 'KS', 'en' => 'Kafr El Sheikh', 'ar' => 'كفر الشيخ'],
            ['identifier' => 'MT', 'en' => 'Matrouh', 'ar' => 'مطروح'],
            ['identifier' => 'LX', 'en' => 'Luxor', 'ar' => 'الأقصر'],
            ['identifier' => 'QN', 'en' => 'Qena', 'ar' => 'قنا'],
            ['identifier' => 'NS', 'en' => 'North Sinai', 'ar' => 'شمال سيناء'],
            ['identifier' => 'SG', 'en' => 'Sohag', 'ar' => 'سوهاج'],
        ];

        foreach ($governorates as $governorate) {
            Governorate::query()->firstOrCreate(
                ['identifier' => $governorate['identifier']],
                [
                    'identifier' => $governorate['identifier'],
                    'name' => ['en' => $governorate['en'], 'ar' => $governorate['ar']],
                ]
            );
        }
    }
}

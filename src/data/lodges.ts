export interface Lodge {
    title: string
    img: string
    link: string
    category: string
    location?: string // shown on the card — fill in the TODOs with confirmed locations
    activities?: {
        title: string
        description: string
    }[]
}
export const lodges: Lodge[] = [
    {
        title: 'Zuri Zanzibar Hotel & Resort',
        img: '/assets/images/gallery/lodges/zuri-zanzibar/zuri-zanzibar-header.webp',
        link: 'zuri-zanzibar-hotel-and-resort',
        category: 'Beach',
        location: 'Zanzibar',
    },
    {
        title: 'Siringit Camp',
        img: 'https://res.cloudinary.com/drhl0yu7y/image/upload/v1720097340/lodges/siringit-camps/1_jvlzqc.jpg',
        link: 'siringit-camps',
        category: 'Safari',
        location: 'TODO', // couldn't confirm publicly — please fill in
    },
    {
        title: 'Upendo Beach Zanzibar',
        img: 'https://res.cloudinary.com/drhl0yu7y/image/upload/v1720099589/lodges/upendo-beach-zanzibar/6_dx1r30.jpg',
        link: 'upendo-beach-zanzibar',
        category: 'Beach',
        location: 'Zanzibar',
    },
    {
        title: 'Lemala Camps & Lodges (Nanyukie)',
        img: 'https://res.cloudinary.com/drhl0yu7y/image/upload/v1720091588/lodges/lemala-camps/lemala-nanyukie-card_q7trjz.jpg',
        link: 'lemala-camps-and-lodges',
        category: 'Safari',
        location: 'Eastern Serengeti',
    },
    {
        title: 'Namiri Plains Camp',
        img: 'https://res.cloudinary.com/drhl0yu7y/image/upload/v1720093607/lodges/namiri-camps/gallery/4_ldzaaa.jpg',
        link: 'namiri-plains-camp',
        category: 'Safari',
        location: 'Eastern Serengeti',
    },
    {
        title: 'Tulia Beach Resort',
        img: 'https://res.cloudinary.com/drhl0yu7y/image/upload/v1720098478/lodges/tulia-beach-resort/gallery/3_i1rqdt.jpg',
        link: 'tulia-beach-resort',
        category: 'Beach',
        location: 'Zanzibar',
    },
    {
        title: 'Nimali Central Serengeti Camps',
        img: 'https://res.cloudinary.com/drhl0yu7y/image/upload/v1720096139/lodges/nimali-camps/3_fct7pe.jpg',
        link: 'nimali-central-serengeti-camps',
        category: 'Safari',
        location: 'Central Serengeti',
    },
    {
        title: 'Konokono Beach Resort & Spa',
        img: 'https://res.cloudinary.com/drhl0yu7y/image/upload/v1729687202/lodges/konokono-lodge/Screenshot_2024-10-23_153806_ib3uts.png',
        link: 'konokono-beach-resort',
        category: 'Beach',
        location: 'Zanzibar',
    },
    {
        title: 'Matemwe Retreat',
        img: 'https://res.cloudinary.com/drhl0yu7y/image/upload/v1729843950/lodges/matemwe-retreat/matemwe-retreat-guest-suite_yogzka.jpg',
        link: 'matemwe-retreat',
        category: 'Beach',
        location: 'Matemwe, Zanzibar',
    },
    {
        title: 'The Nest Boutique Resort',
        img: 'https://res.cloudinary.com/drhl0yu7y/image/upload/v1730108115/lodges/the-nest/the-nest-boutique-resort-2_frfhar.jpg',
        link: 'the-nest-boutique-resort',
        category: 'Beach',
        location: 'TODO', // likely Zanzibar but not confirmed — please fill in
    },
    {
        title: 'Lake Natron Camp',
        img: 'https://res.cloudinary.com/drhl0yu7y/image/upload/v1730116842/lodges/lake-natron-camp/_G8A1129_HDR_bd3xi1.jpg',
        link: 'lake-natron-camp',
        category: 'Safari',
        location: 'Lake Natron',
    },
    {
        title: 'Gibb\'s Farm',
        img: 'https://res.cloudinary.com/drhl0yu7y/image/upload/v1730192116/lodges/gibbs-farm/gibbs-farm_401024-310_bldzlv.jpg',
        link: 'gibbs-farm',
        category: 'Safari',
        location: 'Karatu, near Ngorongoro Crater',
    },
    {
        title: 'Manyara\'s Secret',
        img: 'https://res.cloudinary.com/drhl0yu7y/image/upload/v1730193689/lodges/manyaras-secret/ManyarasSecret_2020_1164-1536x1024_klqe6n.jpg',
        link: 'manyaras-secret',
        category: 'Safari',
        location: 'Lake Manyara',
    },
    {
        title: 'Elephant Springs Camps',
        img: 'https://res.cloudinary.com/drhl0yu7y/image/upload/v1730202291/lodges/elephant-springs/gallery/ES_Swimming_Pool_2-scaled_tyybzb.jpg',
        link: 'elephants-springs',
        category: 'Safari',
        location: 'TODO', // couldn't confirm publicly — please fill in
    },
    {
        title: 'Lion\'s Paw',
        img: 'https://res.cloudinary.com/drhl0yu7y/image/upload/v1730205397/lodges/lions-paw/LP_Lounge_Bar_10-min-scaled_o2kfqj.webp',
        link: 'lions-paw',
        category: 'Safari',
        location: 'TODO', // couldn't confirm publicly — please fill in
    },
    {
        title: 'Sametu Camp',
        img: 'https://res.cloudinary.com/drhl0yu7y/image/upload/v1730209772/lodges/sametu-camp/SC_Swimming_Pool_3-1_kbkjx3.jpg',
        link: 'sametu-camp',
        category: 'Safari',
        location: 'Central Serengeti',
    },
    {
        title: 'Katambuga House',
        img: 'https://res.cloudinary.com/drhl0yu7y/image/upload/v1730283901/lodges/katambuga_house/Katambuga_House_loung_sff4rg.jpg',
        link: 'katambuga-house',
        category: 'Safari',
        location: 'TODO', // couldn't confirm publicly — please fill in
    },
    {
        title: 'Roho ya Selous',
        img: 'https://res.cloudinary.com/drhl0yu7y/image/upload/v1730286554/lodges/roho_ya_selous/Roho_ya_Selous_The_lounge_and_Bar_area_flwshq.jpg',
        link: 'roho-ya-selous',
        category: 'Safari',
        location: 'Selous (Nyerere National Park)',
    },
    {
        title: 'Jabali Ridge',
        img: 'https://res.cloudinary.com/drhl0yu7y/image/upload/v1730364059/lodges/jabali_ridge/Jabali_Ridge_View_From_the_Bedroom_zpeyrg.jpg',
        link: 'jabali-ridge',
        category: 'Safari',
        location: 'Ruaha National Park',
    },
    {
        title: 'Faru Faru Lodge',
        img: 'https://res.cloudinary.com/drhl0yu7y/image/upload/v1730366198/lodges/farufaru/Singita_Faru_Faru_Lodge_Exterior_josbxi.jpg',
        link: 'farufaru',
        category: 'Safari',
        location: 'Serengeti (Grumeti Reserves)',
    },
    {
        title: 'Four Seasons Safari Lodge',
        img: 'https://res.cloudinary.com/drhl0yu7y/image/upload/v1730455373/lodges/four-seasons/SBT_061_original_q1ejsr.jpg',
        link: 'four-seasons-safari-lodge',
        category: 'Safari',
        location: 'Serengeti National Park',
    }
]
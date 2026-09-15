import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import ContentSection from '~/components/ContentSection'
import PrimaryHeader from '~/components/PrimaryHeader'
import { Tab, Tabs } from '~/components/Tabs'
import HeadSEO from '~/components/ui/Head'
import { lodges } from '~/data/lodges'
import { base_keywords } from '~/lib/constants'

const LodgeCard = ({ lodge, featured = false }) => (
    <Link
        href={`/lodges/${lodge.link}`}
        className={`group block ${featured ? 'col-span-2 md:col-span-4' : 'col-span-1 md:col-span-2'}`}
    >
        <div
            className={`relative w-full overflow-hidden rounded-2xl ${
                featured ? 'h-80 md:h-[32rem]' : 'h-56 md:h-64'
            }`}
        >
            <img
                src={lodge.img}
                alt={lodge.title}
                className='w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]'
            />
            <div className='absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 via-black/10 to-transparent' />

            <div className='absolute inset-x-0 bottom-0 p-4 md:p-5'>
                <p className='text-white text-lg md:text-xl leading-tight'>{lodge.title}</p>
                {lodge.location && (
                    <p className='text-white/75 text-sm mt-1 flex items-center gap-1.5'>
                        <svg width='12' height='12' viewBox='0 0 24 24' fill='none' className='shrink-0'>
                            <path
                                d='M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z'
                                stroke='currentColor'
                                strokeWidth='1.6'
                            />
                            <circle cx='12' cy='9.5' r='2.2' stroke='currentColor' strokeWidth='1.6' />
                        </svg>
                        {lodge.location}
                    </p>
                )}
            </div>
        </div>
    </Link>
)

const LodgeGrid = ({ items }) => (
    <div className='grid grid-cols-2 md:grid-cols-6 gap-3 md:gap-4'>
        {items.map((lodge, index) => (
            <LodgeCard key={lodge.link} lodge={lodge} featured={index % 5 === 0} />
        ))}
    </div>
)

const Page = () => {

    const content = [
        {
            title: "Rest in our exclusive safari lodges in the heart of nature",
            description: "Immerse yourself in the heart of Africa with our luxurious safari lodges. Nestled in prime wildlife areas, our lodges offer intimate and exclusive experiences with guided game drives, walking safaris, and cultural visits. Relax in elegantly designed accommodations that blend seamlessly with the natural surroundings, and indulge in gourmet cuisine prepared with fresh, local ingredients. Discover the magic of the African wilderness in unparalleled luxury.",
            img: "https://res.cloudinary.com/drhl0yu7y/image/upload/v1720091325/lodges/namiri-plains_lngoxm.jpg"
        },
        {
            title: "Experience bliss with in one our of a kind beach resorts and hotels",
            description: "Escape to paradise with our exclusive beach resorts located on the pristine shores of Zanzibar. Bask in the sun, swim in crystal-clear waters, and unwind in luxurious accommodations with stunning ocean views. Enjoy a range of water sports, rejuvenating spa treatments, and exquisite dining experiences. Our beach resorts promise a serene and indulgent retreat where you can relax and rejuvenate amidst tropical beauty.",
            img: "https://res.cloudinary.com/drhl0yu7y/image/upload/v1720091326/lodges/zuri-zanzibar-img_bbbap2.jpg"
        },
    ]

    return (
        <>
            <HeadSEO 
                title='Luxury Safari Lodges & Beach Resorts | Tazama Africa Safari' 
                description="Discover Tazama Africa Safari's handpicked collection of luxury lodges and beach resorts in Tanzania. From exclusive safari camps in pristine wilderness to idyllic Zanzibar beach retreats, experience exceptional comfort and hospitality."
            />
            <PrimaryHeader title={'Lodges'} image={'lodges/lemala-camps/lemala-nanyukie-header.jpg'} />
            <div className='mx-auto my-20'>
                <div className='flex flex-col gap-y-16'>
                    {
                        content.map((item, id) => (
                            <ContentSection key={id} rank={id} image={item.img} title={item.title} reverse={id % 2 === 0 ? true : false} description={item.description} />
                        ))
                    }
                </div>

                <section className='max-w-6xl mx-auto mt-20 px-4'>
                    <div className='mb-12 max-w-2xl'>
                        <h4 className='text-4xl md:text-5xl mb-4 text-primary leading-tight'>
                            A collection built for the people you travel with
                        </h4>
                        <p className='text-neutral-600'>
                            Tanzania's most pristine wilderness and beach settings, chosen for friends and families who want to celebrate their most precious connections surrounded by nothing but nature.
                        </p>
                    </div>

                    <Tabs>
                        <Tab label={'All'}>
                            <LodgeGrid items={lodges} />
                        </Tab>
                        <Tab label={'Beach'}>
                            <LodgeGrid items={lodges.filter(lodge => lodge.category === "Beach")} />
                        </Tab>
                        <Tab label={'Safari'}>
                            <LodgeGrid items={lodges.filter(lodge => lodge.category === "Safari")} />
                        </Tab>
                    </Tabs>
                </section>
            </div>
        </>
    )
}

export default Page
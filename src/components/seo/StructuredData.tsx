import { useEffect } from 'react';

interface StructuredDataProps {
    type: 'LocalBusiness' | 'Service' | 'Organization';
}

export const StructuredData = ({ type }: StructuredDataProps) => {
    useEffect(() => {
        const script = document.createElement('script');
        script.type = 'application/ld+json';

        let data = {};

        if (type === 'LocalBusiness') {
            data = {
                '@context': 'https://schema.org',
                '@type': 'LocalBusiness',
                'name': '간병24',
                'description': '24시간 언제든지 간병 서비스를 신청하고, 경력과 자격을 갖춘 전문 간병사를 만나보세요.',
                'url': 'https://ganbyeong24.com',
                'telephone': '+82-10-0000-0000',
                'address': {
                    '@type': 'PostalAddress',
                    'addressCountry': 'KR',
                    'addressLocality': '서울',
                },
                'geo': {
                    '@type': 'GeoCoordinates',
                    'latitude': 37.5665,
                    'longitude': 126.9780,
                },
                'openingHours': 'Mo-Su 00:00-24:00',
                'priceRange': '₩₩',
            };
        } else if (type === 'Service') {
            data = {
                '@context': 'https://schema.org',
                '@type': 'Service',
                'serviceType': '간병 서비스',
                'provider': {
                    '@type': 'Organization',
                    'name': '간병24',
                    'url': 'https://ganbyeong24.com',
                },
                'areaServed': {
                    '@type': 'Country',
                    'name': '대한민국',
                },
                'hasOfferCatalog': {
                    '@type': 'OfferCatalog',
                    'name': '간병 서비스',
                    'itemListElement': [
                        {
                            '@type': 'Offer',
                            'itemOffered': {
                                '@type': 'Service',
                                'name': '병원 간병',
                                'description': '병원에서 환자를 돌보는 전문 간병 서비스',
                            },
                        },
                        {
                            '@type': 'Offer',
                            'itemOffered': {
                                '@type': 'Service',
                                'name': '요양 간병',
                                'description': '요양원 및 가정에서의 간병 서비스',
                            },
                        },
                    ],
                },
            };
        } else if (type === 'Organization') {
            data = {
                '@context': 'https://schema.org',
                '@type': 'Organization',
                'name': '간병24',
                'url': 'https://ganbyeong24.com',
                'logo': 'https://ganbyeong24.com/logo.png',
                'contactPoint': {
                    '@type': 'ContactPoint',
                    'telephone': '+82-10-0000-0000',
                    'contactType': 'customer service',
                    'availableLanguage': 'Korean',
                },
                'sameAs': [
                    'https://www.facebook.com/ganbyeong24',
                    'https://www.instagram.com/ganbyeong24',
                ],
            };
        }

        script.text = JSON.stringify(data);
        document.head.appendChild(script);

        return () => {
            document.head.removeChild(script);
        };
    }, [type]);

    return null;
};

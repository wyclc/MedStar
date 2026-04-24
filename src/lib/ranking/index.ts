import type { ClinicSearchResult, SearchFilters, Treatment } from '@/types';
import { clinics } from '@/mocks/seeds/clinics';
import { treatments } from '@/mocks/seeds/treatments';

export function parseSearchFilters(searchParams: URLSearchParams): SearchFilters {
  const parseNumber = (val: string | null) => val ? parseInt(val, 10) : undefined;
  
  return {
    treatment: searchParams.get('treatment') || undefined,
    category: searchParams.get('category') || undefined,
    isInvasive: searchParams.has('isInvasive') ? searchParams.get('isInvasive') === 'true' : undefined,
    priceMin: parseNumber(searchParams.get('priceMin')),
    priceMax: parseNumber(searchParams.get('priceMax')),
    city: searchParams.get('city') || undefined,
    district: searchParams.get('district') || undefined,
    bookable: searchParams.has('bookable') ? searchParams.get('bookable') === 'true' : undefined,
    view: (searchParams.get('view') as 'list' | 'map') || 'list',
  };
}

export function applySearchFilters(filters: SearchFilters): ClinicSearchResult[] {
  let matchedClinics = [...clinics];

  // Map clinicId to its matching treatments to later build the result payload.
  const clinicToTreatmentsMap = new Map<string, Treatment[]>();

  for (const t of treatments) {
    if (!clinicToTreatmentsMap.has(t.clinicId)) {
      clinicToTreatmentsMap.set(t.clinicId, []);
    }
    clinicToTreatmentsMap.get(t.clinicId)!.push(t);
  }

  // Filter clinics
  if (filters.city) {
    matchedClinics = matchedClinics.filter(c => c.city === filters.city);
  }
  if (filters.district) {
    matchedClinics = matchedClinics.filter(c => c.district === filters.district);
  }

  // Treatment-related filters
  if (filters.treatment || filters.category || filters.isInvasive !== undefined || filters.priceMin !== undefined || filters.priceMax !== undefined || filters.bookable !== undefined) {
    matchedClinics = matchedClinics.filter(clinic => {
      let clinicTreatments = clinicToTreatmentsMap.get(clinic.id) || [];

      if (filters.treatment) {
        clinicTreatments = clinicTreatments.filter(t => t.name.includes(filters.treatment!));
      }
      if (filters.category) {
        clinicTreatments = clinicTreatments.filter(t => t.category === filters.category);
      }
      if (filters.isInvasive !== undefined) {
        clinicTreatments = clinicTreatments.filter(t => t.isInvasive === filters.isInvasive);
      }
      if (filters.bookable) {
        clinicTreatments = clinicTreatments.filter(t => t.directBookingEnabled);
      }
      if (filters.priceMin !== undefined) {
        clinicTreatments = clinicTreatments.filter(t => t.priceMin && t.priceMin >= filters.priceMin!);
      }
      if (filters.priceMax !== undefined) {
        clinicTreatments = clinicTreatments.filter(t => t.priceMax && t.priceMax <= filters.priceMax!);
      }

      return clinicTreatments.length > 0;
    });
  }

  // Transform into ClinicSearchResult
  return matchedClinics.map(clinic => {
    const clinicTreatments = clinicToTreatmentsMap.get(clinic.id) || [];
    return {
      clinicId: clinic.id,
      name: clinic.name,
      city: clinic.city,
      district: clinic.district,
      coverImageUrl: clinic.coverImageUrl,
      tags: clinic.trustTags,
      distanceLabel: '2.5 km', // Mock distance
      topTreatments: clinicTreatments.slice(0, 3).map(t => t.name),
      reviewSummary: {
        avgRating: clinic.avgRating,
        count: clinic.reviewCount,
      },
      hasDirectBooking: clinicTreatments.some(t => t.directBookingEnabled),
    };
  });
}

export function rankClinics(results: ClinicSearchResult[]): ClinicSearchResult[] {
  // Simple ranking: Primary by rating, secondary by number of reviews
  return [...results].sort((a, b) => {
    if (b.reviewSummary.avgRating !== a.reviewSummary.avgRating) {
      return b.reviewSummary.avgRating - a.reviewSummary.avgRating;
    }
    return b.reviewSummary.count - a.reviewSummary.count;
  });
}

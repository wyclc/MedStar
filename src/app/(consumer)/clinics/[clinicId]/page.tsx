import Link from 'next/link';
import { notFound } from 'next/navigation';
import { clinics } from '@/mocks/seeds/clinics';
import { doctors } from '@/mocks/seeds/doctors';
import { treatments } from '@/mocks/seeds/treatments';
import { reviews } from '@/mocks/seeds/reviews';

export async function generateMetadata(props: { params: Promise<{ clinicId: string }> }) {
  const params = await props.params;
  const clinic = clinics.find(c => c.id === params.clinicId);
  if (!clinic) return { title: '診所不存在 | MedStar' };
  
  return {
    title: `${clinic.name} | MedStar`,
    description: clinic.intro,
  };
}

export default async function ClinicDetailPage(props: { params: Promise<{ clinicId: string }> }) {
  const params = await props.params;
  const clinic = clinics.find(c => c.id === params.clinicId);
  
  if (!clinic) {
    notFound();
  }

  const clinicDoctors = doctors.filter(d => d.clinicId === clinic.id);
  const clinicTreatments = treatments.filter(t => t.clinicId === clinic.id);
  const clinicReviews = reviews.filter(r => r.clinicId === clinic.id && r.status === 'PUBLISHED');

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="bg-white rounded-2xl border overflow-hidden mb-8 shadow-sm">
        <div className="h-64 bg-gray-200 flex items-center justify-center text-gray-500">
          Cover Image Placeholder
        </div>
        <div className="p-6 md:p-8">
          <div className="flex flex-col md:flex-row justify-between items-start mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{clinic.name}</h1>
              <p className="text-gray-600 mb-4">{clinic.city} {clinic.district}</p>
              <div className="flex gap-2 mb-4">
                {clinic.trustTags.map(tag => (
                  <span key={tag} className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded uppercase font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center space-x-2 bg-yellow-50 px-4 py-2 rounded-lg">
              <span className="text-xl">⭐</span>
              <span className="font-bold text-lg">{clinic.avgRating.toFixed(1)}</span>
              <span className="text-gray-500 text-sm">({clinic.reviewCount} 則評論)</span>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">{clinic.intro}</p>
          <div className="flex flex-col sm:flex-row gap-4 border-t pt-6">
             <Link 
               href={`/clinics/${clinic.id}/chat`}
               className="flex-1 text-center py-3 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 font-medium"
             >
               💬 向診所諮詢
             </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Details */}
        <div className="lg:col-span-2 space-y-12">
          
          {/* Doctors */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">專業醫師團隊</h2>
            {clinicDoctors.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {clinicDoctors.map(doctor => (
                  <div key={doctor.id} className="border rounded-xl p-4 flex gap-4 bg-white">
                     <div className="w-20 h-20 bg-gray-200 rounded-full flex-shrink-0 flex items-center justify-center text-xs text-gray-400">
                       Photo
                     </div>
                     <div>
                       <h3 className="font-bold text-lg">{doctor.name}</h3>
                       <p className="text-sm text-gray-500 mb-2">{doctor.specialties.join('、')}</p>
                       <p className="text-xs text-gray-400 line-clamp-2">{doctor.intro}</p>
                     </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">資料待補</p>
            )}
          </section>

          {/* Treatments */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">療程與價格</h2>
            <p className="text-sm text-gray-500 mb-6">實際金額依醫師現場評估為準</p>
            
            {clinicTreatments.length > 0 ? (
              <div className="space-y-4">
                {clinicTreatments.map(treatment => (
                  <div key={treatment.id} className="border rounded-xl p-5 bg-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-lg">{treatment.name}</h3>
                        <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded">
                          {treatment.category}
                        </span>
                        {treatment.isInvasive && (
                          <span className="text-xs px-2 py-0.5 bg-red-100 text-red-700 rounded font-medium">
                            需評估後報價
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{treatment.description}</p>
                      <p className="text-indigo-600 font-medium">
                        {treatment.priceMin !== null && treatment.priceMax !== null 
                          ? `$${treatment.priceMin.toLocaleString()} - $${treatment.priceMax.toLocaleString()}`
                          : '價格待確認'}
                      </p>
                    </div>
                    <div>
                      {treatment.directBookingEnabled ? (
                        <Link 
                          href={`/booking/${clinic.id}/${treatment.id}`}
                          className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm font-medium block text-center whitespace-nowrap"
                        >
                          立即預約
                        </Link>
                      ) : (
                        <Link 
                          href={`/booking/${clinic.id}/${treatment.id}`}
                          className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm font-medium block text-center whitespace-nowrap"
                        >
                          人工預約
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">資料待補</p>
            )}
          </section>

          {/* Reviews */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">真實評價</h2>
            {clinicReviews.length > 0 ? (
              <div className="space-y-6">
                {clinicReviews.map(review => (
                  <div key={review.id} className="border-b pb-6 last:border-0">
                    <div className="flex justify-between items-start mb-2">
                       <div>
                         <div className="font-medium text-gray-900">用戶 {review.consumerId.slice(-4)}</div>
                         <div className="text-xs text-gray-400">{review.createdAt}</div>
                       </div>
                       <div className="text-yellow-500 text-sm">
                         {'⭐'.repeat(review.rating)}
                       </div>
                    </div>
                    <p className="text-gray-700 text-sm mb-3">{review.content}</p>
                    {review.tags && review.tags.length > 0 && (
                      <div className="flex gap-2">
                        {review.tags.map(tag => (
                          <span key={tag} className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-gray-50 rounded-xl p-8 text-center text-gray-500">
                目前尚無評價
              </div>
            )}
          </section>

        </div>

        {/* Right Column: Sticky Info Box */}
        <div className="lg:col-span-1">
          <div className="sticky top-6 border rounded-xl p-6 bg-white shadow-sm">
            <h3 className="font-bold text-lg mb-4 border-b pb-2">診所資訊</h3>
            
            <div className="space-y-4 text-sm">
              <div>
                <strong className="block text-gray-700 font-medium mb-1">📍 地址</strong>
                <p className="text-gray-600">{clinic.address}</p>
              </div>
              
              <div>
                <strong className="block text-gray-700 font-medium mb-1">🚇 交通資訊</strong>
                <p className="text-gray-600">{clinic.transportInfo}</p>
              </div>
              
              <div>
                <strong className="block text-gray-700 font-medium mb-1">📞 電話</strong>
                <p className="text-gray-600">{clinic.phone}</p>
              </div>
              
              <div>
                <strong className="block text-gray-700 font-medium mb-2">🕒 營業時間</strong>
                <ul className="space-y-1 text-gray-600">
                   {clinic.businessHours.map((bh, idx) => (
                     <li key={idx} className="flex justify-between">
                       <span>{bh.day}</span>
                       <span>{bh.isClosed ? '休息' : `${bh.open} - ${bh.close}`}</span>
                     </li>
                   ))}
                </ul>
              </div>
            </div>
            
          </div>
        </div>

      </div>

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4 md:hidden flex gap-3 shadow-[0_-4px_6px_rgba(0,0,0,0.05)] z-50">
        <Link 
          href={`/clinics/${clinic.id}/chat`}
          className="flex-1 text-center py-3 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 font-medium"
        >
          向診所諮詢
        </Link>
      </div>

    </div>
  );
}

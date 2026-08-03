import { prisma } from '../../lib/prisma';
import Link from 'next/link';

export const revalidate = 0;

export default async function ListingsPage() {
  const rawProperties = await prisma.property.findMany({ 
    orderBy: { createdAt: 'desc' } 
  });

  const properties = rawProperties.map((p) => ({
    ...p,
    parsedImages: JSON.parse(p.images || '[]') as string[],
  }));

  return (
    <div className="min-h-screen bg-slate-50 w-full">
      <div className="w-full px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-7xl flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-start mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {`Property Listings (${properties.length})`}
          </h1>
          <p className="text-slate-600 text-sm mt-1">Active verified property listings</p>
        </div>
        <Link 
          href="/dashboard/properties/add" 
          className="inline-flex items-center justify-center bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-4 py-2 rounded-lg transition-all w-full sm:w-auto"
        >
          + Add Property
        </Link>
      </div>

      {properties.length === 0 ? (
        <div className="bg-white p-12 text-center rounded-xl border border-slate-200 shadow-sm">
          <p className="text-slate-500 mb-4">No properties listed yet.</p>
          <Link href="/dashboard/properties/add" className="text-emerald-600 font-semibold hover:underline">
            Create your first listing →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
          {properties.map((p) => (
            <div key={p.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="h-44 sm:h-48 bg-slate-100 relative">
                {p.parsedImages[0] ? (
                  <img src={p.parsedImages[0]} alt={p.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="flex items-center justify-center h-full text-slate-400 text-sm">No Photo Available</div>
                )}
                <span className="absolute top-3 left-3 bg-slate-900/80 text-white text-xs font-semibold px-2.5 py-1 rounded">
                  {p.purpose === 'FOR_SALE' ? 'For Sale' : 'For Rent'}
                </span>
              </div>

              <div className="p-4 sm:p-5">
                <p className="text-xs font-bold text-emerald-600 uppercase tracking-wide">
                  {p.subType} • {p.city}
                </p>
                <h3 className="font-bold text-slate-900 text-lg mt-1 line-clamp-2">{p.title}</h3>
                <p className="text-slate-500 text-sm mt-0.5 line-clamp-2">{p.location}</p>

                <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-center">
                  <span className="text-lg sm:text-xl font-bold text-slate-900">
                    PKR {p.price.toLocaleString()}
                  </span>
                  <span className="text-xs font-medium text-slate-600 bg-slate-100 px-2.5 py-1 rounded self-start sm:self-auto">
                    {p.areaSize} {p.areaUnit}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      </div>
    </div>
  );
}
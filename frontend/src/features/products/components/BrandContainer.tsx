import type { Brand } from '../types'
import { BrandCard } from './BrandCard'

export function BrandContainer({ brands }: { brands: Brand[] }) {
    return (
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {brands.map((brand) => (
        <li
            key={brand.id}
            id={`brand-${brand.id}`}
            tabIndex={-1}
            className="min-w-0 rounded-xl focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-teal-800"
        >
            <BrandCard brand={brand} />
        </li>
        ))}
    </ul>
    )
}

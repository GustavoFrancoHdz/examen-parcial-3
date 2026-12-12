export interface Product {
  id: number
  name: string
  description: string
  price: number
  stock: number
  imageUrl: string | null
  brandId: number
}

export interface ProductsResponse {
  data: Product[]
  page: number
  limit: number
  count: number
}

export interface Brand {
  id: number
  name: string
  description: string
}

export interface BrandsResponse {
  data: Brand[]
  page: number
  limit: number
  count: number
}
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

export type HealthResponse = {
  status: string
  service: string
}

export type ModelInfoResponse = {
  model_type: string
  serving_mode: string
  total_rows: number
  total_source_products: number
  total_recommended_products: number
}

export type CartProduct = {
  product_id: number
  product_name: string
  aisle_id: number
  department_id: number
}

export type Recommendation = {
  recommended_product_id: number
  product_name: string
  aisle_id: number
  department_id: number
  score: number
  cooccurrence_count: number
  matched_cart_products: number
}

export type RecommendResponse = {
  cart_products: CartProduct[]
  recommendations: Recommendation[]
}

export type MetricsResponse = {
  total_requests: number
  avg_latency_ms: number | null
  avg_recommendation_count: number | null
  last_request_at: string | null
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  let response: Response

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    })
  } catch {
    throw new Error('No se pudo conectar con la API. Confirma que el backend esté corriendo.')
  }

  if (!response.ok) {
    const body = await response.json().catch(() => null)
    const detail =
      body && typeof body.detail === 'string'
        ? body.detail
        : `El request falló con HTTP ${response.status}.`
    throw new Error(detail)
  }

  return response.json() as Promise<T>
}

export const api = {
  health: () => request<HealthResponse>('/health'),
  modelInfo: () => request<ModelInfoResponse>('/model-info'),
  metrics: () => request<MetricsResponse>('/metrics/summary'),
  recommend: (cartProductIds: number[], topK: number) =>
    request<RecommendResponse>('/recommend', {
      method: 'POST',
      body: JSON.stringify({
        cart_product_ids: cartProductIds,
        top_k: topK,
      }),
    }),
}
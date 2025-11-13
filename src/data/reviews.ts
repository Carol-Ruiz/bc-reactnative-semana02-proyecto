import type { Review } from '../types'

export const REVIEWS: Review[] = [
  {
    id: 1,
    productId: 1,
    userName: 'John Doe',
    userAvatar: 'https://i.pravatar.cc/150?img=1',
    rating: 5,
    comment: 'Amazing phone! The camera quality is outstanding and the battery life is excellent.',
    date: '2025-01-15',
    helpful: 45,
  },
  {
    id: 2,
    productId: 1,
    userName: 'Sarah Smith',
    userAvatar: 'https://i.pravatar.cc/150?img=2',
    rating: 4,
    comment: 'Great phone but a bit pricey. The titanium design looks premium.',
    date: '2025-01-10',
    helpful: 23,
  },
  {
    id: 3,
    productId: 2,
    userName: 'Mike Johnson',
    userAvatar: 'https://i.pravatar.cc/150?img=3',
    rating: 5,
    comment: 'Best laptop for developers. M3 Max is incredibly fast!',
    date: '2025-01-08',
    helpful: 67,
  },
]

export const getReviewsByProductId = (productId: number): Review[] => {
  return REVIEWS.filter((review) => review.productId === productId)
}
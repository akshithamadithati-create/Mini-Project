
export type Hotel = {
  id: number;
  name: string;
  city: string;
  pricePerNight: number;
  rating?: number;
  amenities: string[];
  image: string;
};

export type CartItem = {
  hotelId: number;
  nights: number;
};

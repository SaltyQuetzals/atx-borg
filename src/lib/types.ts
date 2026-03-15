export interface Restaurant {
	id: number;
	name: string;
	address: string | null;
	visited_on: string | null;
	price: number | null;
	photo_url: string | null;
	notes: string | null;
	rank: number | null;
	created_at: string;
}

export interface RankedRestaurant extends Restaurant {
	rank: number;
}

export interface NewRestaurant {
	name: string;
	address: string | null;
	visited_on: string | null;
	price: number | null;
	photo_url: string | null;
	notes: string | null;
}

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingBag, Star } from 'lucide-react';
import { productsAPI } from '../../services/api';

const mockProducts = [
  {
    id: 1,
    name: 'Eco-Friendly Water Bottle',
    description: 'Reusable stainless steel water bottle with double-wall insulation. Keeps drinks cold for 24 hours or hot for 12 hours.',
    price: 29.99,
    imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400',
    category: 'Accessories',
    seller: { username: 'EcoStore', photoUrl: 'https://ui-avatars.com/api/?name=EcoStore&background=10b981&color=fff' },
  },
  {
    id: 2,
    name: 'Bamboo Toothbrush Set',
    description: 'Sustainable bamboo toothbrushes with soft bristles. Biodegradable and eco-friendly packaging.',
    price: 12.99,
    imageUrl: 'https://images.unsplash.com/photo-1607613009820-a38f9e3f6ec7?w=400',
    category: 'Personal Care',
    seller: { username: 'GreenLife', photoUrl: 'https://ui-avatars.com/api/?name=GreenLife&background=10b981&color=fff' },
  },
  {
    id: 3,
    name: 'Organic Cotton Tote Bag',
    description: 'Large capacity organic cotton tote bag. Perfect for shopping, groceries, or daily use.',
    price: 18.99,
    imageUrl: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400',
    category: 'Accessories',
    seller: { username: 'SustainableStyle', photoUrl: 'https://ui-avatars.com/api/?name=SustainableStyle&background=10b981&color=fff' },
  },
  {
    id: 4,
    name: 'Solar-Powered Phone Charger',
    description: 'Portable solar charger with 20,000mAh battery. Charges devices using renewable solar energy.',
    price: 49.99,
    imageUrl: 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=400',
    category: 'Electronics',
    seller: { username: 'SolarTech', photoUrl: 'https://ui-avatars.com/api/?name=SolarTech&background=10b981&color=fff' },
  },
  {
    id: 5,
    name: 'Reusable Coffee Cup',
    description: 'Insulated travel mug made from recycled materials. Leak-proof lid and ergonomic design.',
    price: 24.99,
    imageUrl: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400',
    category: 'Accessories',
    seller: { username: 'EcoStore', photoUrl: 'https://ui-avatars.com/api/?name=EcoStore&background=10b981&color=fff' },
  },
  {
    id: 6,
    name: 'Natural Beeswax Food Wraps',
    description: 'Set of 3 reusable beeswax wraps. Alternative to plastic wrap for food storage.',
    price: 19.99,
    imageUrl: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400',
    category: 'Home & Kitchen',
    seller: { username: 'GreenLife', photoUrl: 'https://ui-avatars.com/api/?name=GreenLife&background=10b981&color=fff' },
  },
];

export default function ProductsListing() {
  const [products, setProducts] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  const categories = ['all', 'Accessories', 'Personal Care', 'Electronics', 'Home & Kitchen'];

  useEffect(() => {
    loadProducts();
  }, [selectedCategory]);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await productsAPI.getAll(selectedCategory === 'all' ? undefined : { category: selectedCategory });
      if (Array.isArray(data) && data.length > 0) {
        setProducts(data);
      } else {
        // Use mock data if backend returns empty
        setProducts(mockProducts);
      }
    } catch (error) {
      console.error('Error loading products:', error);
      // Use mock data on error
      setProducts(mockProducts);
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter(product => {
    const query = searchQuery.toLowerCase();
    const name = product.name?.toLowerCase() || '';
    const description = product.description?.toLowerCase() || '';
    return name.includes(query) || description.includes(query);
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-gray-900 mb-2">Marketplace</h1>
          <p className="text-gray-600">Discover eco-friendly products from sustainable sellers</p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none"
              />
            </div>
            <div className="flex gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg transition ${
                    selectedCategory === cat
                      ? 'bg-green-600 text-white'
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {cat === 'all' ? 'All' : cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading products...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
            <ShoppingBag className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No products found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <Link
                key={product.id}
                to={`/marketplace/product/${product.id}`}
                className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition"
              >
                <img
                  src={product.imageUrl || 'https://via.placeholder.com/400x300?text=Product'}
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-gray-900 font-medium line-clamp-1">{product.name}</h3>
                    <span className="text-green-600 font-bold">${product.price?.toFixed(2)}</span>
                  </div>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <img
                        src={product.seller?.photoUrl || 'https://ui-avatars.com/api/?name=Seller&background=10b981&color=fff'}
                        alt={product.seller?.username || 'Seller'}
                        className="w-6 h-6 rounded-full"
                      />
                      <span className="text-gray-600 text-xs">{product.seller?.username || 'Seller'}</span>
                    </div>
                    {product.category && (
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {product.category}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

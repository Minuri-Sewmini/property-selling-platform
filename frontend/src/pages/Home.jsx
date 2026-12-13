
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

import {
    Search,
    MapPin,
    BedDouble,
    Bath,
    Maximize,
    Plus,
    RefreshCw,
    X
} from 'lucide-react';

import Header from '../components/Header';
import Footer from '../components/Footer';

function Home() {
    const navigate = useNavigate();

    const [properties, setProperties] = useState([]);
    const [location, setLocation] = useState('');
    const [propertyType, setPropertyType] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Fetch properties from database
    const fetchProperties = async () => {
        try {
            setLoading(true);
            setError('');

            const response = await axios.get(
                'http://localhost:5000/api/properties'
            );

            setProperties(response.data.properties || []);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to load properties. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProperties();
    }, []);

    // Add property
    const handleAddProperty = () => {
        const token = localStorage.getItem('token');

        if (!token) {
            navigate('/login');
            return;
        }

        navigate('/add-property');
    };

    // Filter properties
    const filteredProperties = properties.filter((property) => {
        const matchesLocation = property.location
            ?.toLowerCase()
            .includes(searchTerm.toLowerCase());

        const matchesType =
            propertyType === 'All' ||
            property.propertyType === propertyType;

        return matchesLocation && matchesType;
    });

    // Search
    const handleSearch = (e) => {
        e.preventDefault();
        setSearchTerm(location.trim());
    };

    // Clear filters
    const clearSearch = () => {
        setLocation('');
        setSearchTerm('');
        setPropertyType('All');
    };

    // Format price
    const formatPrice = (price) => {
        return `Rs. ${Number(price).toLocaleString('en-US')}`;
    };

    return (
        <div className="min-h-screen w-full bg-white text-slate-800">

            <Header />

            <main className="w-full">

                {/* SEARCH SECTION */}
                <section className="w-full border-b border-slate-200 bg-white">
                    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 py-7">

                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">

                            <div>
                                <h1 className="text-2xl font-semibold text-slate-900">
                                    Find a property
                                </h1>

                                <p className="text-sm text-slate-500 mt-1">
                                    Houses, apartments and land across Sri Lanka
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={handleAddProperty}
                                className="inline-flex items-center justify-center gap-2 bg-green-800 hover:bg-green-900 text-white px-5 py-3 rounded-md text-sm font-medium transition"
                            >
                                <Plus size={17} />
                                Add Property
                            </button>

                        </div>

                        <form
                            onSubmit={handleSearch}
                            className="grid grid-cols-1 md:grid-cols-[1fr_240px_auto] gap-3"
                        >

                            {/* LOCATION SEARCH */}
                            <div>
                                <label
                                    htmlFor="location"
                                    className="block text-xs font-semibold text-slate-600 mb-2"
                                >
                                    LOCATION
                                </label>

                                <div className="flex items-center border border-slate-300 rounded-md px-3 bg-white focus-within:border-green-800">
                                    <MapPin
                                        size={18}
                                        className="text-slate-400 shrink-0"
                                    />

                                    <input
                                        id="location"
                                        type="text"
                                        value={location}
                                        onChange={(e) => setLocation(e.target.value)}
                                        placeholder="Enter city, town or location"
                                        className="w-full px-3 py-3 outline-none text-sm bg-transparent"
                                    />
                                </div>
                            </div>

                            {/* PROPERTY TYPE */}
                            <div>
                                <label
                                    htmlFor="propertyType"
                                    className="block text-xs font-semibold text-slate-600 mb-2"
                                >
                                    PROPERTY TYPE
                                </label>

                                <select
                                    id="propertyType"
                                    value={propertyType}
                                    onChange={(e) => setPropertyType(e.target.value)}
                                    className="w-full border border-slate-300 rounded-md px-3 py-3 text-sm bg-white outline-none focus:border-green-800"
                                >
                                    <option value="All">All Properties</option>
                                    <option value="House">Houses</option>
                                    <option value="Apartment">Apartments</option>
                                    <option value="Land">Land</option>
                                    <option value="Commercial">Commercial</option>
                                </select>
                            </div>

                            {/* SEARCH BUTTON */}
                            <div className="flex items-end">
                                <button
                                    type="submit"
                                    className="w-full md:w-auto h-[46px] px-8 bg-green-800 hover:bg-green-900 text-white rounded-md flex items-center justify-center gap-2 text-sm font-medium transition"
                                >
                                    <Search size={17} />
                                    Search
                                </button>
                            </div>

                        </form>

                    </div>
                </section>

                {/* PROPERTY LISTINGS */}
                <section className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 py-8">

                    {/* LISTING HEADER */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">

                        <div>
                            <h2 className="text-xl font-semibold text-slate-900">
                                Properties for sale
                            </h2>

                            <p className="text-sm text-slate-500 mt-1">
                                {loading
                                    ? 'Loading properties...'
                                    : `${filteredProperties.length} properties found`}
                            </p>
                        </div>

                        <div className="flex items-center gap-3">

                            {(searchTerm || propertyType !== 'All') && (
                                <button
                                    type="button"
                                    onClick={clearSearch}
                                    className="flex items-center gap-1 text-sm text-slate-600 hover:text-green-800"
                                >
                                    <X size={15} />
                                    Clear filters
                                </button>
                            )}

                            <button
                                type="button"
                                onClick={fetchProperties}
                                disabled={loading}
                                className="flex items-center gap-2 border border-slate-300 rounded-md px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-50 transition"
                            >
                                <RefreshCw size={15} />
                                Refresh
                            </button>

                        </div>

                    </div>

                    {/* LOADING */}
                    {loading && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">

                            {[1, 2, 3, 4].map((item) => (
                                <div
                                    key={item}
                                    className="border border-slate-200 rounded-md overflow-hidden animate-pulse"
                                >
                                    <div className="aspect-[4/3] bg-slate-200" />

                                    <div className="p-4 space-y-3">
                                        <div className="h-5 bg-slate-200 rounded w-2/3" />
                                        <div className="h-4 bg-slate-200 rounded w-1/2" />
                                        <div className="h-4 bg-slate-200 rounded w-full" />
                                    </div>
                                </div>
                            ))}

                        </div>
                    )}

                    {/* ERROR */}
                    {!loading && error && (
                        <div className="border border-red-200 bg-red-50 p-6 rounded-md">
                            <p className="text-sm text-red-700">
                                {error}
                            </p>

                            <button
                                onClick={fetchProperties}
                                className="mt-4 bg-green-800 text-white px-5 py-2.5 rounded-md text-sm"
                            >
                                Try Again
                            </button>
                        </div>
                    )}

                    {/* PROPERTY CARDS */}
                    {!loading && !error && filteredProperties.length > 0 && (

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">

                            {filteredProperties.map((property) => (

                                <article
                                    key={property._id}
                                    className="border border-slate-200 rounded-md overflow-hidden bg-white hover:shadow-md transition-shadow duration-200"
                                >

                                    {/* IMAGE */}
                                    <button
                                        type="button"
                                        onClick={() => navigate(`/property/${property._id}`)}
                                        className="block w-full text-left"
                                    >
                                        <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">

                                            <img
                                                src={
                                                    property.image ||
                                                    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=85'
                                                }
                                                alt={property.title}
                                                className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-200"
                                                onError={(e) => {
                                                    e.currentTarget.src =
                                                        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=85';
                                                }}
                                            />

                                            <span className="absolute top-3 left-3 bg-white px-2.5 py-1 rounded-sm text-xs font-medium text-slate-700">
                                                {property.propertyType}
                                            </span>

                                        </div>
                                    </button>

                                    {/* PROPERTY DETAILS */}
                                    <div className="p-4">

                                        <p className="text-lg font-semibold text-green-800">
                                            {formatPrice(property.price)}
                                        </p>

                                        <h3 className="text-base font-semibold text-slate-900 mt-2 truncate">
                                            {property.title}
                                        </h3>

                                        <p className="flex items-center gap-1.5 text-sm text-slate-500 mt-2">
                                            <MapPin size={15} className="shrink-0" />

                                            <span className="truncate">
                                                {property.location}
                                            </span>
                                        </p>

                                        {/* FEATURES */}
                                        <div className="flex items-center justify-between border-t border-slate-200 mt-4 pt-4">

                                            <div className="flex items-center gap-1.5 text-sm text-slate-600">
                                                <BedDouble size={16} />
                                                <span>{property.bedrooms || 0} Beds</span>
                                            </div>

                                            <div className="flex items-center gap-1.5 text-sm text-slate-600">
                                                <Bath size={16} />
                                                <span>{property.bathrooms || 0} Baths</span>
                                            </div>

                                            <div className="flex items-center gap-1.5 text-sm text-slate-600">
                                                <Maximize size={16} />
                                                <span>{Number(property.area).toLocaleString('en-US')} sqft</span>
                                            </div>

                                        </div>

                                        {/* OWNER */}
                                        <div className="border-t border-slate-200 mt-4 pt-3">
                                            <p className="text-xs text-slate-500">
                                                Listed by
                                            </p>

                                            <p className="text-sm font-medium text-slate-800 mt-1 truncate">
                                                {property.owner?.name || 'Houseobay User'}
                                            </p>
                                        </div>

                                        {/* DETAILS BUTTON */}
                                        <button
                                            type="button"
                                            onClick={() => navigate(`/property/${property._id}`)}
                                            className="w-full mt-4 border border-green-800 text-green-800 hover:bg-green-800 hover:text-white rounded-md py-2.5 text-sm font-medium transition"
                                        >
                                            View Details
                                        </button>

                                    </div>

                                </article>

                            ))}

                        </div>
                    )}

                    {/* NO RESULTS */}
                    {!loading && !error && filteredProperties.length === 0 && (

                        <div className="border border-slate-200 rounded-md text-center py-16 px-5">

                            <h3 className="text-lg font-semibold text-slate-900">
                                {properties.length === 0
                                    ? 'No properties listed yet'
                                    : 'No matching properties found'}
                            </h3>

                            <p className="text-sm text-slate-500 mt-2">
                                {properties.length === 0
                                    ? 'You can add the first property to Houseobay.'
                                    : 'Try another location or property type.'}
                            </p>

                            {properties.length === 0 ? (
                                <button
                                    type="button"
                                    onClick={handleAddProperty}
                                    className="mt-5 bg-green-800 hover:bg-green-900 text-white px-5 py-3 rounded-md text-sm font-medium"
                                >
                                    Add Property
                                </button>
                            ) : (
                                <button
                                    type="button"
                                    onClick={clearSearch}
                                    className="mt-5 border border-slate-300 hover:bg-slate-50 px-5 py-3 rounded-md text-sm font-medium"
                                >
                                    Clear Filters
                                </button>
                            )}

                        </div>
                    )}

                </section>

            </main>

            <Footer />

        </div>
    );
}

export default Home;

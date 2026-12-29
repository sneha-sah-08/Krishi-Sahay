import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, ExternalLink, IndianRupee, Sprout, Droplets, Bug } from 'lucide-react';
import { useAppStore, t } from '@/lib/store';

const schemes = [
  {
    id: 1,
    title: 'PM-KISAN Samman Nidhi',
    description: '₹6,000 annual income support for small and marginal farmers in three equal installments.',
    category: 'subsidy',
    icon: IndianRupee,
  },
  {
    id: 2,
    title: 'Soil Health Card Scheme',
    description: 'Get your soil tested and receive a health card with crop-wise fertilizer recommendations.',
    category: 'advisory',
    icon: Sprout,
  },
  {
    id: 3,
    title: 'Pradhan Mantri Fasal Bima',
    description: 'Crop insurance scheme providing financial support against crop loss due to natural calamities.',
    category: 'insurance',
    icon: Bug,
  },
  {
    id: 4,
    title: 'Micro Irrigation Fund',
    description: 'Subsidized drip and sprinkler irrigation systems to improve water use efficiency.',
    category: 'subsidy',
    icon: Droplets,
  },
  {
    id: 5,
    title: 'Organic Farming Tips',
    description: 'Learn how to prepare natural pesticides and compost at home for healthier crops.',
    category: 'tip',
    icon: Sprout,
  },
  {
    id: 6,
    title: 'Kisan Credit Card',
    description: 'Easy access to affordable credit for crop production and other farming needs.',
    category: 'subsidy',
    icon: IndianRupee,
  },
];

const categories = ['all', 'subsidy', 'insurance', 'advisory', 'tip'];

const SchemeScreen = () => {
  const { language } = useAppStore();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered = schemes.filter((s) => {
    const matchesSearch = s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === 'all' || s.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="bg-gradient-primary px-4 py-3 shadow-card">
        <h1 className="text-primary-foreground font-bold text-lg">{t('schemes', language)}</h1>
        <p className="text-primary-foreground/70 text-xs font-medium">Government schemes & farming tips</p>
      </div>

      {/* Search */}
      <div className="px-4 pt-4 pb-2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t('searchSchemes', language)}
            className="w-full bg-muted rounded-xl pl-10 pr-4 py-2.5 text-sm font-medium text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
      </div>

      {/* Category filters */}
      <div className="px-4 pb-3 flex gap-2 overflow-x-auto no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold capitalize whitespace-nowrap transition-all ${
              activeCategory === cat
                ? 'bg-gradient-primary text-primary-foreground shadow-soft'
                : 'bg-muted text-muted-foreground'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-3">
        {filtered.map((scheme, i) => {
          const Icon = scheme.icon;
          return (
            <motion.div
              key={scheme.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-card rounded-2xl border border-border p-4 shadow-soft hover:shadow-card transition-shadow"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-foreground text-sm leading-tight">{scheme.title}</h3>
                  <p className="text-muted-foreground text-xs mt-1 leading-relaxed">{scheme.description}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground text-[10px] font-bold uppercase">
                      {scheme.category}
                    </span>
                    <button className="flex items-center gap-1 text-primary text-xs font-bold">
                      Learn more <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default SchemeScreen;

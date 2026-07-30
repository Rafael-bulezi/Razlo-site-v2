import { motion } from 'motion/react';
import { cn } from '../../lib/utils';
import { CATEGORIES } from '../../data/projects';
import { Category } from '../../types/project';

interface FilterBarProps {
  activeCategory: Category;
  onCategoryChange: (cat: Category) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ activeCategory, onCategoryChange }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          onClick={() => onCategoryChange(cat)}
          className={cn(
            'relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B15D2E]',
            activeCategory === cat
              ? 'text-white dark:text-[#0E0E0E]'
              : 'text-[#0E0E0E]/60 dark:text-white/60 hover:text-[#0E0E0E] dark:hover:text-white hover:bg-[#0E0E0E]/5 dark:hover:bg-white/5'
          )}
        >
          {activeCategory === cat && (
            <motion.span
              layoutId="filter-pill"
              className="absolute inset-0 rounded-full bg-[#0E0E0E] dark:bg-white"
              transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
            />
          )}
          <span className="relative z-10">{cat}</span>
        </button>
      ))}
    </div>
  );
};

export default FilterBar;

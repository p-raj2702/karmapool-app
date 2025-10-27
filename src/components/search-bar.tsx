'use client';

import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

type SearchBarProps = {
  placeholder: string;
  onSearch: (value: string) => void;
};

export function SearchBar({ placeholder, onSearch }: SearchBarProps) {
  return (
    <div className="relative w-full">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
      <Input
        type="search"
        placeholder={placeholder}
        className="pl-10"
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  );
}

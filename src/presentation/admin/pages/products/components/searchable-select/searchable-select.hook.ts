import { useState, useRef, useEffect } from 'react';
import { SearchableSelectProps, Option } from './searchable-select.types';

export const useSearchableSelect = ({ options, value, onChange }: SearchableSelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const wrapperRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt: Option) => opt.id === value);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredOptions = options.filter((opt: Option) => 
    opt.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleToggleOpen = () => {
    setIsOpen(!isOpen);
  };

  const handleSelectOption = (optionId: string) => {
    onChange(optionId);
    setIsOpen(false);
    setSearchQuery('');
  };

  return {
    isOpen,
    searchQuery,
    setSearchQuery,
    wrapperRef,
    selectedOption,
    filteredOptions,
    handleToggleOpen,
    handleSelectOption
  };
};

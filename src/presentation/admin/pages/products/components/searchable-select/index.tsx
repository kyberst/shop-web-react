import React from 'react';
import { SearchableSelectProps } from './searchable-select.types';
import { useSearchableSelect } from './searchable-select.hook';
import { SearchableSelectView } from './searchable-select.view';

export const SearchableSelect: React.FC<SearchableSelectProps> = (props) => {
  const hookProps = useSearchableSelect(props);
  return <SearchableSelectView {...props} {...hookProps} />;
};

export default SearchableSelect;

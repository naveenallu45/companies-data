import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { fetchCompanies } from '../api/companyService.js';

export const PAGE_SIZE_OPTIONS = [10, 20, 30];

const DEFAULT_SORT = {
  field: 'name',
  direction: 'asc',
};

const DEFAULT_FILTER = {
  location: 'all',
  industry: 'all',
};

function normalize(value) {
  return String(value ?? '').toLowerCase();
}

function compareValues(a, b, direction) {
  if (a === b) return 0;
  const multiplier = direction === 'desc' ? -1 : 1;
  if (typeof a === 'number' && typeof b === 'number') {
    return (a - b) * multiplier;
  }
  return a.localeCompare(b, undefined, { sensitivity: 'base' }) * multiplier;
}

export function useCompanies() {
  const [rawCompanies, setRawCompanies] = useState([]);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState(DEFAULT_FILTER);
  const [sort, setSort] = useState(DEFAULT_SORT);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);

  const activeRequestRef = useRef();

  const loadCompanies = useCallback(
    async (signal) => {
      setStatus('loading');
      setError(null);

      try {
        const data = await fetchCompanies({ signal });
        setRawCompanies(data);
        setStatus('success');
      } catch (err) {
        if (err?.name === 'AbortError') {
          return;
        }
        setError(err instanceof Error ? err.message : 'Unexpected error occurred.');
        setStatus('error');
      }
    },
    [],
  );

  const executeFetch = useCallback(() => {
    if (activeRequestRef.current) {
      activeRequestRef.current.abort();
    }
    const controller = new AbortController();
    activeRequestRef.current = controller;
    loadCompanies(controller.signal).finally(() => {
      if (activeRequestRef.current === controller) {
        activeRequestRef.current = undefined;
      }
    });
    return controller;
  }, [loadCompanies]);

  useEffect(() => {
    const controller = executeFetch();
    return () => controller?.abort();
  }, [executeFetch]);

  const refetch = useCallback(() => {
    executeFetch();
  }, [executeFetch]);

  const updateSearch = useCallback((value) => {
    setSearchTerm(value);
    setPage(1);
  }, []);

  const updateFilter = useCallback((key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
    setPage(1);
  }, []);

  const updateSort = useCallback((config) => {
    setSort(config);
    setPage(1);
  }, []);

  const updatePage = useCallback((value) => {
    setPage(value);
  }, []);

  const updatePageSize = useCallback((value) => {
    setPageSize(value);
    setPage(1);
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTER);
    setSearchTerm('');
    setSort(DEFAULT_SORT);
    setPage(1);
    setPageSize(PAGE_SIZE_OPTIONS[0]);
  }, []);

  const searchValue = normalize(searchTerm);

  const filteredCompanies = useMemo(() => {
    if (!rawCompanies.length) {
      return [];
    }

    return rawCompanies.filter((company) => {
      const matchesSearch =
        !searchValue || normalize(company.name).includes(searchValue);

      const matchesLocation =
        filters.location === 'all' || company.location === filters.location;

      const matchesIndustry =
        filters.industry === 'all' || company.industry === filters.industry;

      return matchesSearch && matchesLocation && matchesIndustry;
    });
  }, [rawCompanies, searchValue, filters.location, filters.industry]);

  const sortedCompanies = useMemo(() => {
    const data = [...filteredCompanies];
    data.sort((a, b) => {
      const valueA = a[sort.field];
      const valueB = b[sort.field];
      return compareValues(valueA, valueB, sort.direction);
    });
    return data;
  }, [filteredCompanies, sort.field, sort.direction]);

  const totalItems = sortedCompanies.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  const paginatedCompanies = useMemo(() => {
    if (!sortedCompanies.length) {
      return [];
    }
    const start = (page - 1) * pageSize;
    return sortedCompanies.slice(start, start + pageSize);
  }, [sortedCompanies, page, pageSize]);

  const locationOptions = useMemo(() => {
    const set = new Set(rawCompanies.map((company) => company.location));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [rawCompanies]);

  const industryOptions = useMemo(() => {
    const set = new Set(rawCompanies.map((company) => company.industry));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [rawCompanies]);

  return {
    data: paginatedCompanies,
    totalItems,
    totalPages,
    page,
    pageSize,
    searchTerm,
    filters,
    sort,
    locationOptions,
    industryOptions,
    isLoading: status === 'loading',
    isError: status === 'error',
    error,
    updateSearch,
    updateFilter,
    updateSort,
    updatePage,
    updatePageSize,
    resetFilters,
    refetch,
    rawCount: rawCompanies.length,
    filteredCount: filteredCompanies.length,
  };
}


import { useMemo } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Pagination from '@mui/material/Pagination';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import FiltersBar from '../components/filters/FiltersBar.jsx';
import CompanyTable from '../components/CompanyTable.jsx';
import CompanyCards from '../components/CompanyCards.jsx';
import { EmptyState, ErrorState, LoadingState } from '../components/StateIndicators.jsx';
import { PAGE_SIZE_OPTIONS, useCompanies } from '../hooks/useCompanies.js';

export function CompanyDashboard() {
  const theme = useTheme();
  const isCompact = useMediaQuery(theme.breakpoints.down('md'));

  const {
    data,
    totalPages,
    page,
    pageSize,
    searchTerm,
    filters,
    sort,
    locationOptions,
    industryOptions,
    isLoading,
    isError,
    error,
    updateSearch,
    updateFilter,
    updateSort,
    updatePage,
    updatePageSize,
    resetFilters,
    refetch,
    filteredCount,
  } = useCompanies();

  const paginationLabel = useMemo(() => {
    if (!filteredCount) {
      return 'Showing 0 of 0';
    }
    const start = (page - 1) * pageSize + 1;
    const end = Math.min(page * pageSize, filteredCount);
    return `Showing ${start}-${end} of ${filteredCount}`;
  }, [page, pageSize, filteredCount]);

  const renderDataView = () => {
    if (isLoading) {
      return <LoadingState />;
    }

    if (isError) {
      return <ErrorState message={error ?? 'Unknown error'} onRetry={refetch} />;
    }

    if (!data.length) {
      return <EmptyState onReset={resetFilters} />;
    }

    if (isCompact) {
      return (
        <Box className="h-full overflow-y-auto pr-1">
          <CompanyCards companies={data} />
        </Box>
      );
    }

    return (
      <Box className="h-full">
        <CompanyTable companies={data} />
      </Box>
    );
  };

  return (
    <Box className="mx-auto flex h-full w-full max-w-6xl flex-col px-4 py-8">
      <div className="shrink-0">
        <FiltersBar
          searchTerm={searchTerm}
          onSearchChange={updateSearch}
          locationOptions={locationOptions}
          industryOptions={industryOptions}
          selectedLocation={filters.location}
          selectedIndustry={filters.industry}
          sortConfig={sort}
          onSortFieldChange={updateSort}
          onSortDirectionChange={updateSort}
          onLocationChange={(value) => updateFilter('location', value)}
          onIndustryChange={(value) => updateFilter('industry', value)}
          onReset={resetFilters}
        />
      </div>

      <Box className="mt-6 flex-1 overflow-hidden">
        <Box className="flex h-full flex-col gap-4">
          <Box className="flex-1 overflow-hidden">{renderDataView()}</Box>

          {!isLoading && !isError && data.length > 0 && (
            <Paper
              elevation={0}
              className="flex flex-col gap-4 border border-neutral-200 bg-surface-light p-4 shadow-sm md:flex-row md:items-center md:justify-between"
            >
              <Typography variant="body2" color="text.secondary">
                {paginationLabel}
              </Typography>
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={2}
                alignItems={{ xs: 'flex-start', sm: 'center' }}
              >
                <FormControl size="small">
                  <InputLabel id="page-size-label">Rows</InputLabel>
                  <Select
                    labelId="page-size-label"
                    id="page-size"
                    value={pageSize}
                    label="Rows"
                    onChange={(event) => updatePageSize(Number(event.target.value))}
                  >
                    {PAGE_SIZE_OPTIONS.map((option) => (
                      <MenuItem key={option} value={option}>
                        {option} per page
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <Pagination
                  count={totalPages}
                  page={page}
                  onChange={(_, value) => updatePage(value)}
                  color="primary"
                  shape="rounded"
                  siblingCount={0}
                  boundaryCount={1}
                />
              </Stack>
            </Paper>
          )}
        </Box>
      </Box>
    </Box>
  );
}

export default CompanyDashboard;


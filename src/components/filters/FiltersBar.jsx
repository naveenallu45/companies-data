import PropTypes from 'prop-types';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';

const SORT_FIELDS = [
  { value: 'name', label: 'Company Name' },
  { value: 'location', label: 'Location' },
  { value: 'foundedYear', label: 'Founded Year' },
  { value: 'employees', label: 'Employees' },
];

export function FiltersBar({
  searchTerm,
  onSearchChange,
  locationOptions,
  industryOptions,
  selectedLocation,
  selectedIndustry,
  sortConfig,
  onSortFieldChange,
  onSortDirectionChange,
  onLocationChange,
  onIndustryChange,
  onReset,
}) {
  return (
    <Paper
      elevation={0}
      className="border border-neutral-200 bg-surface-light shadow-sm"
    >
      <div className="flex flex-col gap-6 p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          <TextField
            id="company-search"
            label="Search"
            placeholder="Search by company name"
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            size="small"
            InputLabelProps={{ shrink: Boolean(searchTerm) }}
          />

          <FormControl size="small">
            <InputLabel id="location-filter-label">Location</InputLabel>
            <Select
              labelId="location-filter-label"
              id="location-filter"
              value={selectedLocation}
              label="Location"
              onChange={(event) => onLocationChange(event.target.value)}
            >
              <MenuItem value="all">All locations</MenuItem>
              {locationOptions.map((location) => (
                <MenuItem key={location} value={location}>
                  {location}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl size="small">
            <InputLabel id="industry-filter-label">Industry</InputLabel>
            <Select
              labelId="industry-filter-label"
              id="industry-filter"
              value={selectedIndustry}
              label="Industry"
              onChange={(event) => onIndustryChange(event.target.value)}
            >
              <MenuItem value="all">All industries</MenuItem>
              {industryOptions.map((industry) => (
                <MenuItem key={industry} value={industry}>
                  {industry}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl size="small">
            <InputLabel id="sort-field-label">Sort By</InputLabel>
            <Select
              labelId="sort-field-label"
              id="sort-field"
              value={sortConfig.field}
              label="Sort By"
              onChange={(event) =>
                onSortFieldChange({ field: event.target.value, direction: sortConfig.direction })
              }
            >
              {SORT_FIELDS.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center">
          <Stack direction="row" spacing={2} alignItems="center">
            <span className="text-sm font-medium text-neutral-600">Direction</span>
            <ToggleButtonGroup
              exclusive
              size="small"
              value={sortConfig.direction}
              onChange={(_, value) => value && onSortDirectionChange({ ...sortConfig, direction: value })}
              aria-label="Sort direction"
            >
              <ToggleButton value="asc" aria-label="ascending sort">
                Asc
              </ToggleButton>
              <ToggleButton value="desc" aria-label="descending sort">
                Desc
              </ToggleButton>
            </ToggleButtonGroup>
          </Stack>

          <Tooltip title="Clear all filters and reset table">
            <Button
              variant="outlined"
              color="primary"
              onClick={onReset}
              className="self-stretch lg:self-auto"
            >
              Reset filters
            </Button>
          </Tooltip>
        </div>
      </div>
    </Paper>
  );
}

FiltersBar.propTypes = {
  searchTerm: PropTypes.string.isRequired,
  onSearchChange: PropTypes.func.isRequired,
  locationOptions: PropTypes.arrayOf(PropTypes.string).isRequired,
  industryOptions: PropTypes.arrayOf(PropTypes.string).isRequired,
  selectedLocation: PropTypes.string.isRequired,
  selectedIndustry: PropTypes.string.isRequired,
  sortConfig: PropTypes.shape({
    field: PropTypes.string.isRequired,
    direction: PropTypes.oneOf(['asc', 'desc']).isRequired,
  }).isRequired,
  onSortFieldChange: PropTypes.func.isRequired,
  onSortDirectionChange: PropTypes.func.isRequired,
  onLocationChange: PropTypes.func.isRequired,
  onIndustryChange: PropTypes.func.isRequired,
  onReset: PropTypes.func.isRequired,
};

export default FiltersBar;


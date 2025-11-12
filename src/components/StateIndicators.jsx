import PropTypes from 'prop-types';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Skeleton from '@mui/material/Skeleton';

export function LoadingState() {
  return (
    <Paper
      elevation={0}
      className="space-y-3 border border-neutral-200 bg-surface-light p-6 shadow-sm"
    >
      <Stack spacing={2}>
        <Skeleton variant="text" width="40%" height={32} />
        <Skeleton variant="rectangular" height={24} />
        <Skeleton variant="rectangular" height={24} />
        <Skeleton variant="rectangular" height={24} />
        <Skeleton variant="rectangular" height={24} />
      </Stack>
    </Paper>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <Paper
      elevation={0}
      className="border border-red-200 bg-red-50 p-6 shadow-sm"
    >
      <Stack spacing={2} alignItems="flex-start">
        <Typography variant="h6" className="text-red-700">
          Unable to load companies
        </Typography>
        <Typography variant="body2" className="text-red-600">
          {message}
        </Typography>
        <Button variant="contained" color="primary" onClick={onRetry}>
          Try again
        </Button>
      </Stack>
    </Paper>
  );
}

ErrorState.propTypes = {
  message: PropTypes.string.isRequired,
  onRetry: PropTypes.func.isRequired,
};

export function EmptyState({ onReset }) {
  return (
    <Paper
      elevation={0}
      className="border border-neutral-200 bg-surface-light p-8 text-center shadow-sm"
    >
      <Stack spacing={2} alignItems="center">
        <Typography variant="h6" fontWeight={600}>
          No companies match your filters
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Adjust the search terms or filter selections to see companies again.
        </Typography>
        <Button variant="outlined" color="primary" onClick={onReset}>
          Clear filters
        </Button>
      </Stack>
    </Paper>
  );
}

EmptyState.propTypes = {
  onReset: PropTypes.func.isRequired,
};


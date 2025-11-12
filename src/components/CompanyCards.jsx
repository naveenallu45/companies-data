import PropTypes from 'prop-types';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Box from '@mui/material/Box';

export function CompanyCards({ companies }) {
  return (
    <div className="grid grid-cols-1 gap-4">
      {companies.map((company) => (
        <Paper
          key={company.id}
          elevation={0}
          className="border border-neutral-200 bg-surface-light p-4 shadow-sm"
        >
          <Stack spacing={2}>
            <Typography variant="subtitle1" fontWeight={600}>
              {company.name}
            </Typography>
            <Divider className="bg-neutral-200" />

            <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" rowGap={1}>
              <Chip
                label={company.industry}
                variant="outlined"
                size="small"
                className="border-neutral-300 text-neutral-700"
              />
              <Chip
                label={company.location}
                variant="outlined"
                size="small"
                className="border-neutral-300 text-neutral-700"
              />
            </Stack>

            <Divider className="bg-neutral-200" />

            <Box className="grid grid-cols-2 gap-3 text-sm text-neutral-600">
              <div>
                <Typography variant="overline" color="text.secondary">
                  Founded
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                  {company.foundedYear}
                </Typography>
              </div>
              <div>
                <Typography variant="overline" color="text.secondary">
                  Employees
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                  {company.employees}
                </Typography>
              </div>
              <div className="col-span-2">
                <Typography variant="overline" color="text.secondary">
                  Revenue
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                  {company.revenueMillions}
                </Typography>
              </div>
            </Box>
          </Stack>
        </Paper>
      ))}
    </div>
  );
}

CompanyCards.propTypes = {
  companies: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      industry: PropTypes.string.isRequired,
      location: PropTypes.string.isRequired,
      foundedYear: PropTypes.number.isRequired,
      employees: PropTypes.number.isRequired,
      revenueMillions: PropTypes.number.isRequired,
    }),
  ).isRequired,
};

export default CompanyCards;


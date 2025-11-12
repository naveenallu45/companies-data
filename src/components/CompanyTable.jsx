import PropTypes from 'prop-types';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import { flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table';

const columns = [
  {
    accessorKey: 'name',
    header: 'Company',
    cell: ({ getValue }) => (
      <Typography variant="subtitle1" fontWeight={600}>
        {getValue()}
      </Typography>
    ),
  },
  {
    accessorKey: 'industry',
    header: 'Industry',
    cell: ({ getValue }) => (
      <Chip
        label={getValue()}
        variant="outlined"
        size="small"
        className="text-neutral-700"
        sx={{ border: 'none', backgroundColor: 'transparent' }}
      />
    ),
  },
  {
    accessorKey: 'location',
    header: 'Location',
    cell: ({ getValue }) => <Typography variant="body2">{getValue()}</Typography>,
  },
  {
    accessorKey: 'foundedYear',
    header: 'Founded',
    cell: ({ getValue }) => <Typography variant="body2">{getValue()}</Typography>,
  },
  {
    accessorKey: 'employees',
    header: 'Employees',
    cell: ({ getValue }) => <Typography variant="body2">{getValue()}</Typography>,
  },
  {
    accessorKey: 'revenueMillions',
    header: 'Revenue',
    cell: ({ getValue }) => <Typography variant="body2">{getValue()}</Typography>,
  },
];

export function CompanyTable({ companies }) {
  const table = useReactTable({
    data: companies,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <Paper
      elevation={0}
      className="flex h-full flex-col border border-neutral-200 bg-surface-light shadow-sm"
    >
      <TableContainer sx={{ flex: 1, overflowY: 'auto' }}>
        <Table stickyHeader size="medium">
          <TableHead>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="bg-neutral-100">
                {headerGroup.headers.map((header) => (
                  <TableCell
                    key={header.id}
                    className="bg-neutral-100 text-xs font-semibold uppercase tracking-wide text-neutral-600"
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableHead>
          <TableBody>
            {table.getRowModel().rows.map((row) => (
              <TableRow key={row.id} hover className="transition-colors">
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id} className="align-top">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Divider className="bg-neutral-200" />
      <Box className="p-4 text-sm text-neutral-500">
        Showing {companies.length} {companies.length === 1 ? 'company' : 'companies'} in this page.
      </Box>
    </Paper>
  );
}

CompanyTable.propTypes = {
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

export default CompanyTable;


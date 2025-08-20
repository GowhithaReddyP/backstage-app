import React from 'react';
import { Grid, FormControl, InputLabel, Select, MenuItem } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';

const useStyles = makeStyles((theme: any) => ({
  formControl: {
    minWidth: 120,
    marginRight: theme.spacing(2),
  },
}));

type BuildStatusFilterProps = {
  statusFilter: string;
  systemFilter: string;
  systems: string[];
  onStatusFilterChange: (status: string) => void;
  onSystemFilterChange: (system: string) => void;
};

export const BuildStatusFilter = ({
  statusFilter,
  systemFilter,
  systems,
  onStatusFilterChange,
  onSystemFilterChange,
}: BuildStatusFilterProps) => {
  const classes = useStyles();

  return (
    <Grid container spacing={2}>
      <Grid item>
        <FormControl className={classes.formControl}>
          <InputLabel id="status-filter-label">Status</InputLabel>
          <Select
            labelId="status-filter-label"
            id="status-filter"
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value as string)}
          >
            <MenuItem value="all">All</MenuItem>
            <MenuItem value="success">Success</MenuItem>
            <MenuItem value="failed">Failed</MenuItem>
            <MenuItem value="running">Running</MenuItem>
            <MenuItem value="warning">Warning</MenuItem>
          </Select>
        </FormControl>
      </Grid>
      <Grid item>
        <FormControl className={classes.formControl}>
          <InputLabel id="system-filter-label">System</InputLabel>
          <Select
            labelId="system-filter-label"
            id="system-filter"
            value={systemFilter}
            onChange={(e) => onSystemFilterChange(e.target.value as string)}
          >
            <MenuItem value="all">All</MenuItem>
            {systems.map(system => (
              <MenuItem key={system} value={system}>{system}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>
    </Grid>
  );
};
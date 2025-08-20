import React, { useState, useEffect } from 'react';
import { Grid, Typography, Paper } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import { InfoCard, Header, Page, Content, ContentHeader, SupportButton } from '@backstage/core-components';
import { BuildStatusTable } from '../BuildStatusTable';
import { BuildStatusFilter } from '../BuildStatusFilter';
import { mockBuildData } from '../../mocks/mockData';
import { BuildStatus } from '../../types';

const useStyles = makeStyles((theme: any) => ({
  root: {
    maxWidth: 1200,
    margin: '0 auto',
  },
  title: {
    marginBottom: theme.spacing(2),
  },
  infoCard: {
    marginBottom: theme.spacing(3),
  },
  filters: {
    padding: theme.spacing(2),
    marginBottom: theme.spacing(2),
  },
}));

export const BuildStatusPage = () => {
  const classes = useStyles();
  const [builds, setBuilds] = useState<BuildStatus[]>([]);
  const [filteredBuilds, setFilteredBuilds] = useState<BuildStatus[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [systemFilter, setSystemFilter] = useState<string>('all');

  useEffect(() => {
    // In a real implementation, this would fetch data from an API
    setBuilds(mockBuildData);
    setFilteredBuilds(mockBuildData);
  }, []);

  useEffect(() => {
    let result = [...builds];
    
    if (statusFilter !== 'all') {
      result = result.filter(build => build.status === statusFilter);
    }
    
    if (systemFilter !== 'all') {
      result = result.filter(build => build.system === systemFilter);
    }
    
    setFilteredBuilds(result);
  }, [builds, statusFilter, systemFilter]);

  const handleStatusFilterChange = (status: string) => {
    setStatusFilter(status);
  };

  const handleSystemFilterChange = (system: string) => {
    setSystemFilter(system);
  };

  const systems = [...new Set(builds.map(build => build.system))];

  return (
    <Page themeId="tool">
      <Header title="Build & Deploy Status" subtitle="Monitor your CI/CD pipelines">
        <SupportButton>
          Monitor the status of your builds and deployments across different systems.
        </SupportButton>
      </Header>
      <Content>
        <ContentHeader title="" />
        <Grid container spacing={3} className={classes.root}>
          <Grid item xs={12}>
            <Paper className={classes.filters}>
              <Typography variant="h6" gutterBottom>
                Filters
              </Typography>
              <BuildStatusFilter 
                statusFilter={statusFilter} 
                systemFilter={systemFilter}
                systems={systems}
                onStatusFilterChange={handleStatusFilterChange}
                onSystemFilterChange={handleSystemFilterChange}
              />
            </Paper>
          </Grid>
          <Grid item xs={12}>
            <InfoCard title="Recent Builds" className={classes.infoCard}>
              <BuildStatusTable builds={filteredBuilds} />
            </InfoCard>
          </Grid>
        </Grid>
      </Content>
    </Page>
  );
};
import React from 'react';
import { Grid, Typography, makeStyles, Paper, Button } from '@material-ui/core';
import {
  Header,
  Page,
  Content,
  ContentHeader,
  HeaderLabel,
  SupportButton,
} from '@backstage/core-components';
import EmojiPeopleIcon from '@material-ui/icons/EmojiPeople';
import BuildIcon from '@material-ui/icons/Build';
import StorageIcon from '@material-ui/icons/Storage';
import CodeIcon from '@material-ui/icons/Code';

const useStyles = makeStyles(theme => ({
  root: {
    height: '100%',
  },
  card: {
    padding: theme.spacing(3),
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
  },
  cardContent: {
    flex: 1,
  },
  cardIcon: {
    fontSize: 60,
    marginBottom: theme.spacing(2),
    color: theme.palette.primary.main,
  },
  actionButton: {
    marginTop: theme.spacing(2),
  },
}));

export const WelcomePage = () => {
  const classes = useStyles();

  return (
    <Page themeId="tool" className={classes.root}>
      <Header title="Welcome to Backstage" subtitle="Your developer portal">
        <HeaderLabel label="Owner" value="Team Platform" />
        <HeaderLabel label="Lifecycle" value="Alpha" />
      </Header>
      <Content>
        <ContentHeader title="Getting Started">
          <SupportButton>
            This is a custom welcome plugin that demonstrates how to create and deploy
            a React plugin inside Backstage.
          </SupportButton>
        </ContentHeader>

        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Paper className={classes.card}>
              <EmojiPeopleIcon className={classes.cardIcon} />
              <Typography variant="h5" gutterBottom>
                Explore the Catalog
              </Typography>
              <Typography variant="body1" className={classes.cardContent}>
                Discover all the software components in your ecosystem. The catalog
                contains everything from services to libraries, websites, ML models,
                and documentation.
              </Typography>
              <Button
                variant="contained"
                color="primary"
                href="/catalog"
                className={classes.actionButton}
              >
                Browse Catalog
              </Button>
            </Paper>
          </Grid>

          <Grid item xs={12} md={6}>
            <Paper className={classes.card}>
              <BuildIcon className={classes.cardIcon} />
              <Typography variant="h5" gutterBottom>
                Monitor Build Status
              </Typography>
              <Typography variant="body1" className={classes.cardContent}>
                Check the status of your CI/CD pipelines across different systems.
                Track builds, deployments, and quickly identify issues in your
                delivery pipeline.
              </Typography>
              <Button
                variant="contained"
                color="primary"
                href="/build-status"
                className={classes.actionButton}
              >
                View Build Status
              </Button>
            </Paper>
          </Grid>

          <Grid item xs={12} md={6}>
            <Paper className={classes.card}>
              <StorageIcon className={classes.cardIcon} />
              <Typography variant="h5" gutterBottom>
                Create New Components
              </Typography>
              <Typography variant="body1" className={classes.cardContent}>
                Quickly scaffold new projects using our templates. Create
                microservices, frontend applications, and more with just a few clicks.
              </Typography>
              <Button
                variant="contained"
                color="primary"
                href="/create"
                className={classes.actionButton}
              >
                Create Component
              </Button>
            </Paper>
          </Grid>

          <Grid item xs={12} md={6}>
            <Paper className={classes.card}>
              <CodeIcon className={classes.cardIcon} />
              <Typography variant="h5" gutterBottom>
                Read Documentation
              </Typography>
              <Typography variant="body1" className={classes.cardContent}>
                Access documentation for all your services and components. Find
                API references, architecture diagrams, and implementation guides.
              </Typography>
              <Button
                variant="contained"
                color="primary"
                href="/docs"
                className={classes.actionButton}
              >
                Browse Docs
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Content>
    </Page>
  );
};
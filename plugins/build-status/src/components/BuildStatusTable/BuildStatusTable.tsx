import React from 'react';
import { Table, TableColumn, StatusOK, StatusError, StatusWarning, StatusRunning, Link } from '@backstage/core-components';
import { BuildStatus } from '../../types';

type BuildStatusTableProps = {
  builds: BuildStatus[];
};

export const BuildStatusTable = ({ builds }: BuildStatusTableProps) => {
  const columns: TableColumn<BuildStatus>[] = [
    {
      title: 'Name',
      field: 'name',
      highlight: true,
      render: (row: BuildStatus) => (
        <Link to={row.url}>{row.name}</Link>
      ),
    },
    {
      title: 'System',
      field: 'system',
    },
    {
      title: 'Status',
      field: 'status',
      render: (row: BuildStatus) => {
        switch (row.status) {
          case 'success':
            return <StatusOK>Success</StatusOK>;
          case 'failed':
            return <StatusError>Failed</StatusError>;
          case 'running':
            return <StatusRunning>Running</StatusRunning>;
          case 'warning':
            return <StatusWarning>Warning</StatusWarning>;
          default:
            return <>{row.status}</>;
        }
      },
    },
    {
      title: 'Branch',
      field: 'branch',
    },
    {
      title: 'Started',
      field: 'startTime',
      render: (row: BuildStatus) => new Date(row.startTime).toLocaleString(),
    },
    {
      title: 'Duration',
      field: 'duration',
      render: (row: BuildStatus) => {
        if (row.status === 'running') {
          return 'In progress';
        }
        return `${row.duration} min`;
      },
    },
  ];

  return (
    <Table
      options={{ paging: true, pageSize: 10, search: true }}
      data={builds}
      columns={columns}
      title=""
    />
  );
};
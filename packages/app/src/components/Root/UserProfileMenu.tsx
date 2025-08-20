import React from 'react';
import { useApi, identityApiRef } from '@backstage/core-plugin-api';
import { UserSettingsMenu } from '@backstage/plugin-user-settings';
import { Box, Typography, makeStyles } from '@material-ui/core';

const useStyles = makeStyles(theme => ({
  roleIndicator: {
    display: 'inline-block',
    padding: '2px 6px',
    borderRadius: '4px',
    fontSize: '0.7rem',
    fontWeight: 'bold',
    marginLeft: theme.spacing(1),
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
  },
}));

/**
 * Enhanced user profile menu that displays the user's role
 */
export const UserProfileMenu = () => {
  const classes = useStyles();
  const identityApi = useApi(identityApiRef);
  const [userEntity, setUserEntity] = React.useState<string | undefined>();

  React.useEffect(() => {
    // Get the user identity when component mounts
    const getUserEntity = async () => {
      try {
        const identity = await identityApi.getBackstageIdentity();
        if (identity.userEntityRef) {
          // Extract user entity name from the entity reference
          const userEntityName = identity.userEntityRef.split('/')[1];
          setUserEntity(userEntityName);
        }
      } catch (error) {
        console.error('Error fetching user identity', error);
      }
    };

    getUserEntity();
  }, [identityApi]);

  // Determine user role based on entity name
  const getUserRole = () => {
    if (!userEntity) return 'guest';
    
    if (userEntity === 'admin-user') return 'Admin';
    if (userEntity === 'developer-user') return 'Developer';
    if (userEntity === 'viewer-user') return 'Viewer';
    
    return 'Guest';
  };

  return (
    <Box display="flex" alignItems="center">
      {userEntity && (
        <Typography variant="body2">
          {userEntity}
          <span className={classes.roleIndicator}>{getUserRole()}</span>
        </Typography>
      )}
      <UserSettingsMenu />
    </Box>
  );
};
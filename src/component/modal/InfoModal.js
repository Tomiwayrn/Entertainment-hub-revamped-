import React from 'react';
import { Alert, Box, CircularProgress, Drawer, IconButton } from '@mui/material';
import Close from '@mui/icons-material/Close';
import Item from './Item';
import { fetchTmdb } from '../../services/tmdb';

const InfoModal = ({ open, setOpen, type, id }) => {
  const [state, setState] = React.useState({ status: 'loading', content: null, video: '', error: '' });

  React.useEffect(() => {
    if (!open || !id) return undefined;
    let active = true;
    setState({ status: 'loading', content: null, video: '', error: '' });

    Promise.all([
      fetchTmdb(`/${type}/${id}`),
      fetchTmdb(`/${type}/${id}/videos`),
    ])
      .then(([content, videos]) => {
        if (!active) return;
        const trailer = (videos.results || []).find(video => video.site === 'YouTube' && video.type === 'Trailer')
          || (videos.results || []).find(video => video.site === 'YouTube');
        setState({
          status: 'success',
          content,
          video: trailer?.key || '',
          error: '',
        });
      })
      .catch(error => {
        if (active) setState({ status: 'error', content: null, video: '', error: error.message });
      });

    return () => { active = false; };
  }, [open, type, id]);

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={() => setOpen(false)}
      PaperProps={{ className: 'detail-drawer' }}
      aria-label="Title details"
    >
      <IconButton
        className="detail-drawer__close"
        aria-label="Close title details"
        onClick={() => setOpen(false)}
      >
        <Close />
      </IconButton>
      {state.status === 'loading' && (
        <Box className="detail-drawer__loading" role="status" aria-label="Loading title details">
          <CircularProgress color="primary" />
        </Box>
      )}
      {state.status === 'error' && (
        <Alert severity="error" className="detail-drawer__error">{state.error}</Alert>
      )}
      {state.status === 'success' && state.content && (
        <Item content={state.content} video={state.video} />
      )}
    </Drawer>
  );
};

export default InfoModal;

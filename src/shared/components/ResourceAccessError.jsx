/**
 * Estado de erro padronizado para recursos inacessíveis (403), inexistentes (404) ou falhas de carga.
 */

import { Box, Button, Card, Stack, Typography } from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import SearchOffRoundedIcon from '@mui/icons-material/SearchOffRounded';
import ErrorOutlineRoundedIcon from '@mui/icons-material/ErrorOutlineRounded';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';

function getErrorConfig(status) {
  if (status === 403) {
    return {
      icon: LockOutlinedIcon,
      title: 'Acesso não permitido',
      hint: 'Este recurso pertence a outro usuário ou a uma turma à qual você não tem acesso.',
      bg: '#FEF2F2',
      color: '#DC2626',
    };
  }
  if (status === 404) {
    return {
      icon: SearchOffRoundedIcon,
      title: 'Recurso não encontrado',
      hint: 'O item solicitado não existe, foi removido ou não está disponível para a sua conta.',
      bg: '#FFFBEB',
      color: '#D97706',
    };
  }
  return {
    icon: ErrorOutlineRoundedIcon,
    title: 'Não foi possível carregar',
    hint: 'Ocorreu um problema ao consultar o servidor. Tente novamente em instantes.',
    bg: '#F1F5F9',
    color: '#475569',
  };
}

export default function ResourceAccessError({
  status = null,
  title,
  message,
  primaryLabel = 'Voltar',
  onPrimaryClick,
  secondaryLabel = 'Minhas turmas',
  onSecondaryClick,
}) {
  const cfg = getErrorConfig(status);
  const Icon = cfg.icon;

  return (
    <Box sx={{ maxWidth: 560, mx: 'auto', py: { xs: 4, md: 8 }, px: 2 }}>
      <Card
        variant="outlined"
        sx={{
          p: { xs: 3, sm: 4 },
          borderRadius: 3,
          borderColor: 'divider',
          boxShadow: '0 4px 20px rgba(15, 23, 42, 0.05)',
          textAlign: 'center',
        }}
      >
        <Box
          sx={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            bgcolor: cfg.bg,
            color: cfg.color,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            mb: 2,
          }}
        >
          <Icon sx={{ fontSize: 32 }} />
        </Box>

        <Typography variant="h6" sx={{ fontWeight: 750, color: 'text.primary', mb: 1 }}>
          {title || cfg.title}
        </Typography>

        <Typography variant="body1" sx={{ color: 'text.primary', fontWeight: 500, mb: 1 }}>
          {message || cfg.hint}
        </Typography>

        {message && (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            {cfg.hint}
          </Typography>
        )}

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1.5}
          justifyContent="center"
          sx={{ mt: message ? 0 : 3 }}
        >
          {onPrimaryClick && (
            <Button
              variant="contained"
              startIcon={<ArrowBackRoundedIcon />}
              onClick={onPrimaryClick}
              sx={{ textTransform: 'none', borderRadius: 2, fontWeight: 600 }}
            >
              {primaryLabel}
            </Button>
          )}
          {onSecondaryClick && (
            <Button
              variant="outlined"
              startIcon={<GroupsOutlinedIcon />}
              onClick={onSecondaryClick}
              sx={{ textTransform: 'none', borderRadius: 2, fontWeight: 600 }}
            >
              {secondaryLabel}
            </Button>
          )}
        </Stack>
      </Card>
    </Box>
  );
}

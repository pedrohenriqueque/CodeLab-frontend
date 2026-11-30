/**
 * Hook para buscar detalhe de uma atividade (com funções).
 */

import { useState, useEffect, useCallback } from 'react';
import { getAtividade, getFuncoesAtividade } from '../api';

export default function useAtividadeDetail(uuid) {
  const [atividade, setAtividade] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [errorStatus, setErrorStatus] = useState(null);

  const fetchData = useCallback(async () => {
    if (!uuid) return;
    setLoading(true);
    setError(null);
    setErrorStatus(null);
    try {
      const [data, funcoes] = await Promise.all([getAtividade(uuid), getFuncoesAtividade(uuid)]);
      setAtividade({ ...data, funcoes });
    } catch (err) {
      setErrorStatus(err.response?.status ?? null);
      setError(err.response?.data?.detail || err.response?.data?.erro || err.message || 'Erro ao carregar atividade');
    } finally {
      setLoading(false);
    }
  }, [uuid]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { atividade, loading, error, errorStatus, refetch: fetchData };
}

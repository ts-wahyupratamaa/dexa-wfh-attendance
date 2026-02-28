export const extractDashboardErrorMessage = (error: unknown, fallback: string) => {
  const message = (error as any)?.response?.data?.message;
  if (Array.isArray(message)) return message.join(', ');
  if (typeof message === 'string' && message.trim()) return message;
  if (error instanceof Error && error.message.trim()) return error.message;
  return fallback;
};

export function normalizeDashboardListData<TItem>(
  payload: unknown,
): { data: TItem[]; meta: { page: number; limit: number; total: number; totalPages: number } } {
  if (Array.isArray(payload)) {
    return {
      data: payload as TItem[],
      meta: {
        page: 1,
        limit: payload.length,
        total: payload.length,
        totalPages: 1,
      },
    };
  }

  if (payload && typeof payload === 'object') {
    const maybeData = (payload as any).data;
    const maybeMeta = (payload as any).meta;
    if (Array.isArray(maybeData)) {
      return {
        data: maybeData as TItem[],
        meta: {
          page: Number(maybeMeta?.page ?? 1),
          limit: Number(maybeMeta?.limit ?? maybeData.length),
          total: Number(maybeMeta?.total ?? maybeData.length),
          totalPages: Number(maybeMeta?.totalPages ?? 1),
        },
      };
    }
  }

  throw new Error('Invalid list response');
}

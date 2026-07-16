export const tableQueryKeys = {
  list: (
    resource: string,
    page: number,
    limit: number,
    search: string,
    sortBy: string,
    sortOrder: string,
    filters: Record<string, unknown>
  ) => [resource, { page, limit, search, sortBy, sortOrder, ...filters }] as const,
};

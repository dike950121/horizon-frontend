/* eslint-disable  @typescript-eslint/no-explicit-any */
export const cn = (...args: any[]) => args.filter(Boolean).join(" ");

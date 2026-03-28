import { unstable_cache } from "next/cache";

export function createCachedFn<TArgs extends unknown[], TResult>(
  keyParts: string[],
  revalidate: number,
  fn: (...args: TArgs) => Promise<TResult>,
) {
  return unstable_cache(fn, keyParts, { revalidate });
}

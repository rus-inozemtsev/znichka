/**
 * @see https://bun.sh/docs/test
 */
import { expect, test } from "bun:test";
import { archiveNames } from "@/lib/files";

test("makes the names in an archive unique and safe", () => {
  expect(
    archiveNames(["a.txt", "A.txt", "a (2).txt", "../b", ".env", ".env"]),
  ).toEqual([
    "a.txt",
    "A (2).txt",
    "a (2) (2).txt",
    ".._b",
    ".env",
    ".env (2)",
  ]);
});

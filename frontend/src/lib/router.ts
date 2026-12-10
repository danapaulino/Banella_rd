import { useEffect, useState } from "preact/hooks";

export function currentPath(): string {
  const raw = window.location.hash.replace(/^#/, "");
  return raw || "/";
}

export function useRoute(): string {
  const [path, setPath] = useState(currentPath);

  useEffect(() => {
    const onChange = () => setPath(currentPath());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return path;
}

export function navigate(path: string): void {
  window.location.hash = path;
}

export function pathParts(path: string): string[] {
  return path.split("?")[0].split("/").filter(Boolean);
}

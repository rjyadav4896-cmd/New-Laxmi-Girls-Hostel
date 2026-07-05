import { useEffect } from "react";

const blockedKeyCombos = new Set([
  "Control+s",
  "Meta+s",
  "Control+p",
  "Meta+p",
  "Control+u",
  "Meta+u",
  "Control+Shift+i",
  "Meta+Alt+i",
  "Control+Shift+j",
  "Meta+Alt+j",
  "Control+Shift+c",
  "Meta+Alt+c",
]);

function keyCombo(event: KeyboardEvent) {
  const keys = [];
  if (event.ctrlKey) keys.push("Control");
  if (event.metaKey) keys.push("Meta");
  if (event.altKey) keys.push("Alt");
  if (event.shiftKey) keys.push("Shift");
  keys.push(event.key.length === 1 ? event.key.toLowerCase() : event.key);
  return keys.join("+");
}

function isProtectedTarget(target: EventTarget | null) {
  if (!(target instanceof Element)) return false;
  return Boolean(target.closest("img, picture, video, canvas, .protected-asset"));
}

export default function AssetProtection() {
  useEffect(() => {
    const prevent = (event: Event) => event.preventDefault();
    const preventProtectedSelection = (event: Event) => {
      if (isProtectedTarget(event.target)) event.preventDefault();
    };

    const handleContextMenu = (event: MouseEvent) => {
      if (isProtectedTarget(event.target) || event.target instanceof Element) {
        event.preventDefault();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      const combo = keyCombo(event);
      if (
        blockedKeyCombos.has(combo) ||
        event.key === "PrintScreen" ||
        event.key === "F12"
      ) {
        event.preventDefault();
        event.stopPropagation();
      }
    };

    const handleCopy = (event: ClipboardEvent) => {
      if (isProtectedTarget(event.target)) event.preventDefault();
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("dragstart", prevent);
    document.addEventListener("selectstart", preventProtectedSelection);
    document.addEventListener("copy", handleCopy);
    document.addEventListener("keydown", handleKeyDown, true);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("dragstart", prevent);
      document.removeEventListener("selectstart", preventProtectedSelection);
      document.removeEventListener("copy", handleCopy);
      document.removeEventListener("keydown", handleKeyDown, true);
    };
  }, []);

  return null;
}

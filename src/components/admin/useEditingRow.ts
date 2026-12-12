"use client";

import { useState } from "react";

/**
 * Tracks the row being edited by id, so the editor always reads the latest
 * server data instead of a snapshot taken when "Edit" was clicked.
 */
export function useEditingRow<T extends { id: string }>(
  rows: T[],
  initialId: string | null = null,
) {
  const [editingId, setEditingId] = useState<string | null>(initialId);
  const editing = rows.find((row) => row.id === editingId) ?? null;
  const setEditing = (row: T | null) => setEditingId(row?.id ?? null);
  return [editing, setEditing] as const;
}

import React from 'react';
import { Pressable } from 'react-native';

/** Long press goes straight to the delete confirmation, since delete is the menu's only item. */
export function DeviceContextMenu({
  children,
  onDelete,
}: {
  children: React.ReactNode;
  onDelete: () => void;
}) {
  return (
    <Pressable onLongPress={onDelete} accessibilityHint="Long press to delete">
      {children}
    </Pressable>
  );
}

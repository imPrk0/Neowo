import { z } from 'zod';

export const WINDOW_CONTROL_CHANNELS = {
    action: 'neowo:window-action',
    maximized: 'neowo:window-maximized',
    maximizedChanged: 'neowo:window-maximized-changed'
} as const;

export const windowActionSchema = z.enum(['minimize', 'toggle-maximize', 'close']);
export type WindowAction = z.infer<typeof windowActionSchema>;

export interface WindowControlsApi {
    perform(action: WindowAction): Promise<void>;
    isMaximized(): Promise<boolean>;
    onMaximizedChanged(listener: (maximized: boolean) => void): () => void;
}

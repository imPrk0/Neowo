<script setup lang="ts">
import type { RequestStatus } from '../workbench/request-metadata';

defineProps<{ status: RequestStatus }>();

const icons: Record<RequestStatus, string> = {
    developing: 'i-lucide-circle',
    completed: 'i-lucide-circle-check',
    needsChanges: 'i-lucide-circle-alert',
    deprecated: 'i-lucide-circle-minus'
};
</script>

<template>
    <i class="icon-ui request-status-mark" :class="icons[status]" :data-status="status" aria-hidden="true" />
</template>

<style lang="scss" scoped>
.request-status-mark {
    flex: none;
    width: 13px;
    height: 13px;
    color: var(--blue);

    &[data-status='completed'] {
        color: var(--green);
    }
    &[data-status='needsChanges'] {
        color: var(--amber);
    }
    &[data-status='deprecated'] {
        color: var(--red);
    }
}
</style>

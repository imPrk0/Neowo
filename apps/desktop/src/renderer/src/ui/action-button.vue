<script setup lang="ts">
import { Primitive } from 'reka-ui';

withDefaults(defineProps<{ variant?: 'primary' | 'outline' | 'ghost'; type?: 'button' | 'submit' }>(), {
    variant: 'outline',
    type: 'button'
});
</script>

<template>
    <Primitive as="button" :type="type" class="button-ui ui-button" :data-variant="variant">
        <slot />
    </Primitive>
</template>

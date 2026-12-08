<script setup lang="ts">
import { computed, ref } from 'vue';
import ActionButton from '../ui/action-button.vue';
import { createDesignField, fieldTypes } from '../workbench/endpoint-definition';
import type { DesignField } from '../workbench/endpoint-definition';
import { useLocale } from '../workbench/use-locale';

const props = defineProps<{ depth?: number; root?: boolean; arrayItem?: boolean; mandatory?: boolean }>();
const field = defineModel<DesignField>({ required: true });
const emit = defineEmits<{ remove: [] }>();
const { text } = useLocale();
const expanded = ref(true);
const types = computed(() => (props.depth === undefined ? fieldTypes.slice(0, 4) : fieldTypes));
const children = computed(() => {
    if (props.depth === undefined) return [];
    if (field.value.type === 'object') return field.value.children;
    return field.value.type === 'array' ? field.value.children.slice(0, 1) : [];
});
const canAdd = computed(
    () =>
        props.depth !== undefined &&
        (field.value.type === 'object' || (field.value.type === 'array' && !children.value.length))
);

function addChild() {
    field.value.children.push(createDesignField());
    expanded.value = true;
}
</script>

<template>
    <tr>
        <td>
            <div class="design-field-name" :style="{ paddingInlineStart: `${Math.min(depth ?? 0, 8) * 14}px` }">
                <ActionButton
                    v-if="children.length"
                    variant="ghost"
                    :aria-label="text.nestedFields"
                    :aria-expanded="expanded"
                    @click="expanded = !expanded"
                >
                    <i
                        :class="expanded ? 'i-lucide-chevron-down' : 'i-lucide-chevron-right'"
                        class="icon-ui"
                        aria-hidden="true"
                    />
                </ActionButton>
                <span v-if="root">{{ text.schemaRoot }}</span>
                <span v-else-if="arrayItem">{{ text.arrayItem }}</span>
                <input v-else v-model="field.name" :aria-label="text.fieldName" maxlength="128" />
            </div>
        </td>
        <td>
            <select v-model="field.type" :aria-label="text.dataType">
                <option v-for="type in types" :key="type" :value="type">{{ type }}</option>
            </select>
        </td>
        <td class="design-required">
            <input
                v-model="field.required"
                type="checkbox"
                :aria-label="text.requiredField"
                :disabled="mandatory || arrayItem"
            />
        </td>
        <td><input v-model="field.description" :aria-label="text.notes" maxlength="500" /></td>
        <td>
            <div class="design-field-actions">
                <ActionButton v-if="canAdd" variant="ghost" :aria-label="text.addChildField" @click="addChild">
                    <i class="icon-ui i-lucide-plus" aria-hidden="true" />
                </ActionButton>
                <ActionButton v-if="!root" variant="ghost" :aria-label="text.removeField" @click="emit('remove')">
                    <i class="icon-ui i-lucide-trash-2" aria-hidden="true" />
                </ActionButton>
            </div>
        </td>
    </tr>
    <template v-if="depth !== undefined && expanded">
        <DesignFieldRow
            v-for="(child, index) in children"
            :key="child.id"
            :model-value="child"
            :depth="depth + 1"
            :array-item="field.type === 'array'"
            @update:model-value="field.children.splice(index, 1, $event)"
            @remove="field.children.splice(index, 1)"
        />
    </template>
</template>

<script setup lang="ts">
import ActionButton from '../ui/action-button.vue';
import { createDesignField } from '../workbench/endpoint-definition';
import type { DesignField } from '../workbench/endpoint-definition';
import { useLocale } from '../workbench/use-locale';
import DesignFieldRow from './design-field-row.vue';

const props = defineProps<{ label: string; mandatory?: boolean }>();
const fields = defineModel<DesignField[]>('fields');
const root = defineModel<DesignField>('root');
const { text } = useLocale();

function addField() {
    fields.value?.push(createDesignField({ required: props.mandatory ?? false }));
}
</script>

<template>
    <div class="design-fields">
        <div class="design-table-scroll">
            <table class="parameter-table design-table" :aria-label="label">
                <thead>
                    <tr>
                        <th scope="col">{{ text.fieldName }}</th>
                        <th scope="col">{{ text.dataType }}</th>
                        <th scope="col">{{ text.requiredField }}</th>
                        <th scope="col">{{ text.notes }}</th>
                        <th scope="col">
                            <span class="sr-only">{{ text.fieldActions }}</span>
                        </th>
                    </tr>
                </thead>
                <tbody>
                    <DesignFieldRow v-if="root" v-model="root" :depth="0" root />
                    <DesignFieldRow
                        v-for="(field, index) in fields"
                        :key="field.id"
                        :model-value="field"
                        :mandatory="mandatory"
                        @update:model-value="fields?.splice(index, 1, $event)"
                        @remove="fields?.splice(index, 1)"
                    />
                </tbody>
            </table>
        </div>
        <ActionButton v-if="fields" variant="ghost" @click="addField">
            <i class="icon-ui i-lucide-plus" aria-hidden="true" />
            {{ text.addField }}
        </ActionButton>
    </div>
</template>

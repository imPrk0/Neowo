<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue';
import { PopoverAnchor, PopoverContent, PopoverPortal, PopoverRoot } from 'reka-ui';
import { environmentVariables, RANDOM_INT_VARIABLE } from '../workbench/environment';
import { useLocale } from '../workbench/use-locale';
import { useWorkbench } from '../workbench/store';

defineOptions({ inheritAttrs: false });
defineProps<{ multiline?: boolean }>();
const model = defineModel<string>({ required: true });
const workbench = useWorkbench();
const { text } = useLocale();
const listId = useId();
const field = ref<HTMLInputElement | HTMLTextAreaElement>();
const token = ref<{ start: number; end: number; prefix: string; spaced: boolean }>();
const activeIndex = ref(0);
const suggestions = computed(() => {
    if (!token.value) return [];
    const prefix = token.value.prefix.toLowerCase();
    const options = Array.from(workbench.environment ? environmentVariables(workbench.environment) : []);
    options.push([RANDOM_INT_VARIABLE, text.value.randomIntDescription]);
    return options.filter(([name]) => name.toLowerCase().startsWith(prefix));
});
const active = computed(() => suggestions.value[activeIndex.value]);

function optionId(index: number) {
    return `${listId}-${index}`;
}

function close() {
    token.value = undefined;
}

watch(activeIndex, (index) => document.getElementById(optionId(index))?.scrollIntoView({ block: 'nearest' }), {
    flush: 'post'
});

function updateToken() {
    const input = field.value;
    close();
    if (!input || input.selectionStart === null || input.selectionStart !== input.selectionEnd) return;
    const caret = input.selectionStart;
    const source = input.value;
    const start = source.lastIndexOf('{{', caret - 2);
    if (start < 0 || start + 2 > caret) return;

    const prefix = /^([ \t]*)(\$?[\w.-]*)([ \t]*)$/.exec(source.slice(start + 2, caret));
    if (!prefix) return;
    const suffix = /^[\w.$-]*(?:\([^{}\r\n]*\))?([ \t]*)}{1,2}/.exec(source.slice(caret));
    token.value = {
        start,
        end: caret + (suffix?.[0].length ?? 0),
        prefix: prefix[2] ?? '',
        spaced: Boolean(prefix[1] || prefix[3] || suffix?.[1])
    };
    activeIndex.value = 0;
}

function onInput(event: Event) {
    if (!field.value || (event instanceof InputEvent && event.isComposing)) return;
    model.value = field.value.value;
    updateToken();
}

function choose(name: string) {
    const input = field.value;
    if (!input || !token.value) return;
    const { start, end, spaced } = token.value;
    const expression = name === RANDOM_INT_VARIABLE ? `${name}(,)` : name;
    const replacement = spaced ? `{{ ${expression} }}` : `{{${expression}}}`;
    if (input.maxLength >= 0 && input.value.length - (end - start) + replacement.length > input.maxLength) return;
    input.setRangeText(replacement, start, end, 'end');
    if (name === RANDOM_INT_VARIABLE) {
        const caret = start + replacement.indexOf(',');
        input.setSelectionRange(caret, caret);
    }
    model.value = input.value;
    close();
}

function onKeydown(event: KeyboardEvent) {
    if (!token.value || event.isComposing) return;
    if (event.key === 'Escape') {
        event.preventDefault();
        close();
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        if (!suggestions.value.length) return;
        event.preventDefault();
        const step = event.key === 'ArrowDown' ? 1 : -1;
        activeIndex.value = (activeIndex.value + step + suggestions.value.length) % suggestions.value.length;
    } else if (event.key === 'Enter' && active.value) {
        event.preventDefault();
        choose(active.value[0]);
    }
}
</script>

<template>
    <PopoverRoot :open="!!token" @update:open="(open) => !open && close()">
        <PopoverAnchor as-child>
            <component
                :is="multiline ? 'textarea' : 'input'"
                ref="field"
                v-bind="$attrs"
                :value="model"
                :role="multiline ? undefined : 'combobox'"
                :aria-expanded="multiline ? undefined : !!token"
                aria-autocomplete="list"
                :aria-controls="token ? listId : undefined"
                :aria-activedescendant="active ? optionId(activeIndex) : undefined"
                autocomplete="off"
                spellcheck="false"
                @input="onInput"
                @compositionend="onInput"
                @keydown="onKeydown"
                @keyup.left.right.home.end="token && updateToken()"
                @click="token && updateToken()"
                @blur="close"
            />
        </PopoverAnchor>
        <PopoverPortal>
            <PopoverContent
                class="variable-popup"
                role="presentation"
                align="start"
                :side-offset="5"
                :collision-padding="12"
                @open-auto-focus.prevent
                @close-auto-focus.prevent
            >
                <div :id="listId" class="variable-options" role="listbox" :aria-label="text.variableSuggestions">
                    <div
                        v-for="([name], index) in suggestions"
                        :id="optionId(index)"
                        :key="name"
                        class="variable-option"
                        role="option"
                        :aria-selected="activeIndex === index"
                        @pointermove="activeIndex = index"
                        @mousedown.prevent
                        @click="choose(name)"
                    >
                        {{ name }}
                    </div>
                </div>
                <dl v-if="active" class="variable-preview">
                    <dt>{{ text.value }}</dt>
                    <dd>{{ active[1] || text.emptyVariableValue }}</dd>
                    <dt>{{ active[0] === RANDOM_INT_VARIABLE ? text.variableScope : text.environment }}</dt>
                    <dd>
                        {{
                            active[0] === RANDOM_INT_VARIABLE
                                ? text.builtInVariable
                                : workbench.environment?.name || text.local
                        }}
                    </dd>
                </dl>
                <p v-else class="variable-empty" role="status">{{ text.noVariableSuggestions }}</p>
            </PopoverContent>
        </PopoverPortal>
    </PopoverRoot>
</template>

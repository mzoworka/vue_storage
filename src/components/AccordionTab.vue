<script setup>
import { inject } from 'vue';

const props = defineProps({
  index: {
    type: Number,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  className: {
    type: String,
    required: false,
  },
})

const selected = inject("selected");
</script>
<template>
    <input
        name="accordion"
        type="radio"
        :checked="(selected==props.index) ?? false"
        disabled
    />
    <div class="accordionInner" >
        <slot>
            inner data: {{ props.name }}
        </slot>
    </div>
</template>

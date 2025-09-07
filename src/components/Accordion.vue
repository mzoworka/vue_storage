<script setup>
import { provide, ref } from 'vue';

const props = defineProps({
  className: {
    type: String,
    required: false,
  },
  tabs: {
    type: Array,
    required: true,
  },
  selected: {
    type: Number,
    required: false,
  }
})

const on_select = (e, index) => {
  e.preventDefault();
  tab.value = index;
}

const tab = ref(props.selected ?? 0);

provide("selected", tab);

</script>

<template>
    <div :class="'accordion ' + (props.className ?? '')">
      <form>
        <div class="accordion_head">
          <div v-for="name, index in props.tabs"
              :key="index">
            <label
                :htmlFor="'accordionItem_' + index"
              >
                  {{ name }}
              </label>
              <input
                :id="'accordionItem_' + index"
                name="accordion"
                type="radio"
                :onChange="(e) => on_select(e, index)"
                :checked="(selected==index) ?? false"
              />
            </div>      
        </div>
      </form>
      <div class="accordion_body">
        <slot>
          Accordion items
        </slot>
      </div>
    </div>
</template>

<style>
.accordion {
  min-height: 0;
  display: flex;
  flex-direction: column;
  position: relative;
  width: 100%;
  padding-top: 20px;
}

.accordion input[type="radio"] {
  position: absolute;
  cursor: pointer;
  z-index: 1;
  opacity: 0;
  margin-left: 20px;
}

.accordion [type="radio"]:not(:checked) + .accordionInner {
  margin-top: 0;
  max-height: 0;
  display: none;
}

.accordionInner {
  opacity: 1;
  margin-top: 14px;
  z-index: 2;
  width: 100%;
  left: 0px;
  padding: 10px;
  height: 100%;
  overflow-y: auto;
}

.accordion_head {
  display: flex;
  flex-direction: row;
  margin-right: 20px;
  background-color: #EEEEEE;
}

.accordion_head div {
  padding:10px;
  background-color: #EEEEEE;
}

.accordion_head div:hover {
  background-color: #DDDDDD;
}

.accordion_head label {
  padding:10px;
}


.accordion_head input {
  display: none;
}

.accordion_body {
  flex-grow:1;
  flex-shrink: 1;
  min-height: 0px;
}

.accordionItem > label {
  width: 100%;
  height: 100%;
  display: block;
  margin-left: 20px;
}

</style>

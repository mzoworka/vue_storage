<script setup>
import Accordion from './components/Accordion.vue';
import AccordionTab from './components/AccordionTab.vue';
import { ref, watch, onMounted  } from 'vue';
import StorageTable from './StorageTable.vue'
import BomsTable from './BomsTable.vue'

const props = defineProps({
  saved_data: {
    type: Object,
    required: true,
  },
  save_data: {
    type: Function,
    required: true,
  },
})

const storage = ref([]);
const boms = ref([]);

const storage_update = (index, value) => {
  if (index !== null)
  {
    if (value !== null) {
      var values = storage.value;
      values[index] = value;
      storage.value = values;
    } else {
      var copy = [...storage.value.slice(0, index), ...storage.value.slice(index+1)];
      storage.value = copy;
    }    
  } else {
    storage.value.push(value);
  }
}

const boms_update = (index, value) => {
  if (index !== null)
  {
    if (value !== null) {
      var values = boms.value;
      values[index] = value;
      boms.value = values;
    } else {
      var copy = [...boms.value.slice(0, index), ...boms.value.slice(index+1)];
      boms.value = copy;
    }
  } else {
    boms.value.push(value);
  }
}

onMounted(() => {
  if (props.saved_data["storage"]) storage.value = props.saved_data["storage"];
  if (props.saved_data["boms"]) boms.value = props.saved_data["boms"];
});

watch(storage, async (newValue, _oldValue) => {
  props.save_data("storage", newValue);
},
  { deep: true },
);

watch(boms, async (newValue, _oldValue) => {
  props.save_data("boms", newValue);
},
  { deep: true },
);
</script>

<template>
  <main>
    <Accordion :tabs='["Storage", "BoMs"]' :selected="0" className="stretch flexVert">
      <AccordionTab
        :index="0"
        name="Storage"
      >
        <StorageTable :storage="storage" :storage_update="storage_update" />
      </AccordionTab>
      <AccordionTab
        :index="1"
        name="BoMs"
      >
        <BomsTable :boms="boms" :boms_update="boms_update" :storage="storage" />
      </AccordionTab>
    </Accordion>
    
  </main>
</template>

<style>
body, html, #app, main{
  height: 100%;
  padding: 0px;
  margin: 0px;
  overflow: hidden;
}

.flexVert {
  display: flex;
  flex-direction: column;
  padding-bottom: 10px;
}

.flexStretch {
  flex-grow: 1;
  flex-shrink: 1;
  min-height: 0px;
  overflow-y: auto;
}

.stretch {
  height: 100%;
}

</style>

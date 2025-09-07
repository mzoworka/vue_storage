<script setup>
import { ref } from 'vue';

const fields = {
  symbol: {},
  manuSymbol: {},
  name: {class: "storageWideColumn"},
  value: {},
  mount: {options: ["SMD", "THT"]},
  size: {},
  amount: {},
  price: {},
  location: {},
  source: {},
}


const props = defineProps({ 
	storage: { 
		Array,
	    required: true, 
	},
	storage_update: { 
		Function,
	    required: true, 
	},
})

const storage_filter = ref({});
const storage_filter_maxid = ref(0);

const storage_filter_set = (value) => {
  let filter = storage_filter.value;
  value = {...filter, ...value};
  for (let field in value) {
    if (value[field] === "") {
      delete value[field];
    }
  }
  storage_filter.value = value;
  storage_filter_maxid.value = Object.keys(props.storage).length;
}

const add_item = (event) => {
  event.preventDefault();
  props.storage_update(null, {
    symbol: "?",
    name: "name",
    value: 0,
    amount: 0,
    price: 0,
    source: "unknown",
  });
}

const del_item = (event, index) => {
  event.preventDefault();
  props.storage_update(index, null);
}

const storage_filter_check = (index, item) => {
  if (!Object.keys(storage_filter.value).length)
  {
    return "filterDefault";
  }

  if (index >= storage_filter_maxid.value)
  {
	return "filterDefault";
  }

  for (let field in storage_filter.value) {
    if (!(item[field] ?? "").toString().toUpperCase().includes(storage_filter.value[field].toUpperCase())) {
      return "filterNotMatched";
    }
  }
  return "filterMatched";
}

</script>

<template>
<div class="stretch flexVert">
	<div class="flexStretch">
		<table class="storageTable">
			<thead>
				<tr>
					<th>index</th>
					<th v-for="field,field_index in fields"
					:key="field_index"
					:class="[field.class??''].join(' ')">{{ field_index }}</th>
					<th>del</th>
				</tr>
				<tr>
					<th></th>
					<th v-for="field,field_index in fields"
					:key="field_index"
					:class="[field.class??''].join(' ')">
					<input type="text" @input="(e) => {
						e.preventDefault();
						e.stopPropagation();
						storage_filter_set({[field_index]: e.target.value});
					}"/>
					</th>
				</tr>
			</thead>
			<tbody>
				<tr v-for="item,index in props.storage"
					:key="index"
					:class="['itemTable', storage_filter_check(index, item)].join(' ')">
					<td>{{ index }}</td>
					<td v-for="field,field_index in fields"
					:key="field_index"
					:class="[field.class??''].join(' ')">
					<input type="text" :value="item[field_index]" @input="(e) => {
						e.preventDefault();
						e.stopPropagation();
						props.storage_update(index, {...item, [field_index]: e.target.value});
					}"/>
					</td>
					<td>
						<button @click="(e) => del_item(e, index)">x</button>
					</td>
				</tr>
			</tbody>
		</table>
	</div>
	<div>
		<button @click="(e) => add_item(e)">add</button>
	</div>
</div>
</template>
<style scoped>
.filterNotMatched {
    display: None;
  }

.storageWideColumn {
    width: 300px;
  }
.storageTable input {
    width: 100%;
  }

.storageTable {
	border-spacing: 0px 2px;
	border-collapse: collapse;
  }

.storageTable tr:focus-within {
	background-color: #CCCCCC;
	border: 1px solid #AAAAAA;
  }

th, td {
  padding: 0.25em 0.5em 0.25em 1em;
  vertical-align: text-top;
  text-align: left;
  text-indent: -0.5em;
}

th {
  vertical-align: bottom;
  background-color: #666;
  color: #fff;
}

tr:nth-child(even) {
  background-color: rgba(0, 0, 0, 0.05);
}

tr:nth-child(odd) {
  background-color: rgba(255, 255, 255, 0.05);
}

thead {
  position: -webkit-sticky;
  position: sticky;
  top: 0;
  z-index: 2;
}

.storageTable th {
position: sticky;
top: 0;
}


</style>

<script setup>
import { ref } from 'vue';

const props = defineProps({ 
	boms: { 
		Array,
	    required: true, 
	},
	boms_update: { 
		Function,
	    required: true, 
	},
    storage: { 
		Array,
	    required: true, 
	},
})

const add_item = (event) => {
  event.preventDefault();
  props.boms_update(null, {
    name: "name",
    bom: []
  });
}

const del_item = (event, index) => {
  event.preventDefault();
  props.boms_update(index, null);
}

const add_bom = (event, index) => {
  event.preventDefault();
  var item = {...props.boms[index]};
  item.bom = [...(item.bom ?? []), {
    amount: 0,
    symbol: "?",
  }];
  props.boms_update(index, item);
}


const update_bom = (event, index, bom_index, val) => {
  event.preventDefault();
  var item = {...props.boms[index]};
  var updated_val = {...item.bom[bom_index], ...val};
  item.bom = [...((item.bom ?? []).slice(0, bom_index)), updated_val, ...((item.bom ?? []).slice(bom_index+1))];
  props.boms_update(index, item);
}

const del_bom = (event, index, bom_index) => {
  event.preventDefault();
  var item = {...props.boms[index]};
  item.bom = [...((item.bom ?? []).slice(0, bom_index)), ...((item.bom ?? []).slice(bom_index+1))];
  props.boms_update(index, item);
}

const boms_check_amount = (bom) => {
    let filter = props.storage.filter((item) => item.symbol == bom.symbol);
    if (filter.length > 0)
    {
        if (parseInt(filter[0].amount) >= parseInt(bom.amount)) {
            return "bomsAmountOk";
        } else {
            return "bomsAmountNotEnough";
        }
    } else {
        return "bomsAmountUnknown";
    }}

const boms_check_symbol = (bom) => {
    if (props.storage.filter((item) => item.symbol == bom.symbol).length > 0)
    {
        return "bomsSymbolOk";
    } else {
        return "bomsSymbolNotFound";
    }
}

const get_price = (symbol) => {
  var item = props.storage.filter((it) => it.symbol == symbol);
  if (item && item.length > 0)
  {
    return parseFloat(item[0].price ?? 0.0);
  }
  return 0.0;
}

</script>

<template>
<div>
	<div>
		<div v-for="item,index in props.boms"
			:key="index"
            class="bomList">
            <div class="bomIndex">
                {{ index }}
            </div>
            <div class="bomName">
                <input type="text" :value="item.name" @input="(e) => {
                        props.boms_update(index, {...item, name: e.target.value});
                    }"/>
            </div>
            <div v-for="bom,bom_index in item.bom"
			    :key="bom_index"
                class="bomItem">
                <div class="bomAmount">
                    <input type="text" :value="bom.amount" :class="[boms_check_amount(bom)].join(' ')" @input="(e) => {
                        update_bom(e, index, bom_index, {amount: e.target.value});
                    }"/>                
                </div>
                <div class="bomSymbol">
                    <input type="text" :value="bom.symbol" :class="[boms_check_symbol(bom)].join(' ')" @input="(e) => {
                        update_bom(e, index, bom_index, {symbol: e.target.value});
                    }"/>       
                </div>
                <div class="bomDel">
                    <button @click="(e) => del_bom(e, index, bom_index)">x</button>
                </div>
            </div>
            <div class="bomSum">
              cost: {{ item.bom.reduce((p, c) => (p ?? 0.0) + (c.amount * get_price(c.symbol)), 0.0).toFixed(2) }}
            </div>
            <div class="flexBreak"></div>
            <div class="bomAdd">
                <button @click="(e) => add_bom(e, index)">+</button>
                <button @click="(e) => del_item(e, index)">del</button>
            </div>
        </div>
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
  
  .bomIndex {
    margin-right: 10px;
  }

  .bomItem {
    margin-right: 20px;
    display: flex;
  }

  .bomList {
  /*  display: flex;
    flex-wrap: wrap;*/
    width:100%;
  }


  .bomAmount::after {
    content: "x";
  }

  .flexBreak {
    flex-basis: 100%;
    height: 0;
  }

  .bomsSymbolNotFound {
    color: red;
  }

  .bomsAmountNotEnough {
    color: red;
  }

</style>

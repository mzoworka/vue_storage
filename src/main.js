import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'

const getSavedData = () => {
    var data = {};
    for (let i = 0; i<localStorage.length; i++)
    {
        const key = localStorage.key(i);
        data[key] = JSON.parse(localStorage.getItem(key));
    }
    return data;
}

const saveData = (data_name, data_value) => {
    console.log("saving: ", data_name);
    localStorage.setItem(data_name, JSON.stringify(data_value))      
}

createApp(App, {
    saved_data: getSavedData(),
    save_data: saveData,
}).mount('#app')

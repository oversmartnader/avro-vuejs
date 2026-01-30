# Avro Phonetic for Vue.js

A Vue.js plugin for Avro Phonetic Bangla typing. This plugin allows users to type Bangla (Bengali) text using English keyboard by transliterating English characters to Bangla using the Avro Phonetic system.

Compatible with **Vue.js 2.x**, **Vue.js 3.x**, and legacy browsers.

## Credits

- **Vue.js Port & Maintenance**: Nader Mahbub Khan
- **Original jsAvroPhonetic**: [Rifat Nabi](mailto:to.rifat@gmail.com)
- **Copyright**: [OmicronLab](http://www.omicronlab.com)

## License

This software is distributed under the [Mozilla Public License Version 1.1 (MPL 1.1)](http://www.mozilla.org/MPL/).

## Installation

### Via Script Tag (CDN/Direct)

```html
<!-- Vue.js 2.x -->
<script src="https://cdn.jsdelivr.net/npm/vue@2/dist/vue.min.js"></script>
<script src="path/to/avro-vue.js"></script>

<!-- Vue.js 3.x -->
<script src="https://cdn.jsdelivr.net/npm/vue@3/dist/vue.global.min.js"></script>
<script src="path/to/avro-vue.js"></script>
```

### Via NPM/Module System

```javascript
// ES6 Module
import AvroPhonetic from './avro-vue.js';

// CommonJS
const AvroPhonetic = require('./avro-vue.js');
```

## Setup

### Vue.js 2.x

```javascript
import Vue from 'vue';
import AvroPhonetic from './avro-vue.js';

// Install as plugin
Vue.use(AvroPhonetic);

// Or with custom directive name
Vue.use(AvroPhonetic, { directiveName: 'bangla' });
```

### Vue.js 3.x

```javascript
import { createApp } from 'vue';
import App from './App.vue';
import AvroPhonetic from './avro-vue.js';

const app = createApp(App);

// Install as plugin
app.use(AvroPhonetic);

// Or with custom directive name
app.use(AvroPhonetic, { directiveName: 'bangla' });

app.mount('#app');
```

### Auto-Registration (Script Tag)

When included via script tag with Vue.js already loaded, the plugin automatically registers:
- `v-avro` directive
- `<avro-input>` component
- `<avro-textarea>` component
- `$avro` instance property

## Usage

### Using the Directive

The `v-avro` directive can be applied to any `<input>` or `<textarea>` element.

#### Basic Usage

```html
<template>
  <div>
    <input type="text" v-avro placeholder="Type in Bangla...">
    <textarea v-avro placeholder="Type in Bangla..."></textarea>
  </div>
</template>
```

#### With Options

```html
<template>
  <div>
    <input 
      type="text" 
      v-avro="{ bangla: isBanglaMode, callback: onModeChange }"
      placeholder="Type here..."
    >
    <p>Current Mode: {{ isBanglaMode ? 'Bangla' : 'English' }}</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      isBanglaMode: true
    };
  },
  methods: {
    onModeChange(isBangla) {
      this.isBanglaMode = isBangla;
      console.log('Keyboard mode:', isBangla ? 'Bangla' : 'English');
    }
  }
};
</script>
```

### Using Components

#### AvroInput Component

```html
<template>
  <div>
    <!-- Vue 2.x -->
    <avro-input 
      v-model="text"
      :bangla="isBanglaMode"
      placeholder="Type in Bangla..."
      @switch="onModeChange"
    />

    <!-- Vue 3.x -->
    <avro-input 
      v-model="text"
      :bangla="isBanglaMode"
      placeholder="Type in Bangla..."
      @switch="onModeChange"
    />
  </div>
</template>

<script>
export default {
  data() {
    return {
      text: '',
      isBanglaMode: true
    };
  },
  methods: {
    onModeChange(isBangla) {
      this.isBanglaMode = isBangla;
    }
  }
};
</script>
```

#### AvroInput Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` / `modelValue` | String | `''` | The input value (v-model) |
| `bangla` | Boolean | `true` | Enable/disable Bangla mode |
| `placeholder` | String | `''` | Input placeholder text |
| `disabled` | Boolean | `false` | Disable the input |
| `readonly` | Boolean | `false` | Make input readonly |
| `type` | String | `'text'` | Input type attribute |

#### AvroInput Events

| Event | Payload | Description |
|-------|---------|-------------|
| `input` | String | Emitted on input (Vue 2.x v-model) |
| `update:modelValue` | String | Emitted on input (Vue 3.x v-model) |
| `switch` | Boolean | Emitted when keyboard mode changes |
| `focus` | Event | Emitted on focus |
| `blur` | Event | Emitted on blur |

#### AvroInput Methods

| Method | Description |
|--------|-------------|
| `switchMode(state?)` | Toggle or set keyboard mode |
| `focus()` | Focus the input |
| `blur()` | Blur the input |

#### AvroTextarea Component

```html
<template>
  <div>
    <avro-textarea 
      v-model="text"
      :bangla="isBanglaMode"
      :rows="5"
      placeholder="Type in Bangla..."
      @switch="onModeChange"
    />
  </div>
</template>

<script>
export default {
  data() {
    return {
      text: '',
      isBanglaMode: true
    };
  },
  methods: {
    onModeChange(isBangla) {
      this.isBanglaMode = isBangla;
    }
  }
};
</script>
```

#### AvroTextarea Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` / `modelValue` | String | `''` | The textarea value (v-model) |
| `bangla` | Boolean | `true` | Enable/disable Bangla mode |
| `placeholder` | String | `''` | Textarea placeholder text |
| `disabled` | Boolean | `false` | Disable the textarea |
| `readonly` | Boolean | `false` | Make textarea readonly |
| `rows` | Number/String | `3` | Number of visible rows |
| `cols` | Number/String | `null` | Number of visible columns |

#### AvroTextarea Events

| Event | Payload | Description |
|-------|---------|-------------|
| `input` | String | Emitted on input (Vue 2.x v-model) |
| `update:modelValue` | String | Emitted on input (Vue 3.x v-model) |
| `switch` | Boolean | Emitted when keyboard mode changes |
| `focus` | Event | Emitted on focus |
| `blur` | Event | Emitted on blur |

### Using the API Directly

```javascript
// Access via instance property
this.$avro.parse('ami banglay gan gai');
// Output: আমি বাংলায় গান গাই

// Access via global
AvroPhonetic.parse('bangladesh');
// Output: বাংলাদেশ

// Access OmicronLab namespace
OmicronLab.Avro.Phonetic.parse('dhaka');
// Output: ঢাকা
```

### Manual Component Registration

```javascript
// Vue 2.x
import Vue from 'vue';
import AvroPhonetic from './avro-vue.js';

Vue.component('avro-input', AvroPhonetic.AvroInput);
Vue.component('avro-textarea', AvroPhonetic.AvroTextarea);
Vue.directive('avro', AvroPhonetic.directive);

// Vue 3.x
import { createApp } from 'vue';
import AvroPhonetic from './avro-vue.js';

const app = createApp(App);
app.component('avro-input', AvroPhonetic.AvroInput);
app.component('avro-textarea', AvroPhonetic.AvroTextarea);
app.directive('avro', AvroPhonetic.vue3Directive);
```

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl + M` | Toggle between Bangla and English mode |
| `Space` | Convert typed English text to Bangla |
| `Enter` | Convert typed English text to Bangla |
| `Tab` | Convert typed English text to Bangla |

## Typing Guide

Avro Phonetic uses intuitive English to Bangla transliteration. Here are some examples:

| English | Bangla |
|---------|--------|
| `ami` | আমি |
| `bangla` | বাংলা |
| `bangladesh` | বাংলাদেশ |
| `dhaka` | ঢাকা |
| `shundor` | সুন্দর |
| `bhalObasa` | ভালোবাসা |
| `pani` | পানি |
| `mach` | মাছ |
| `ful` | ফুল |
| `ghor` | ঘর |

### Special Characters

| English | Bangla | Description |
|---------|--------|-------------|
| `.` | । | Dari (full stop) |
| `..` | ।। | Double dari |
| `:` | ঃ | Bisarga |
| `^` | ঁ | Chandrabindu |
| `$` | ৳ | Taka sign |
| `0-9` | ০-৯ | Bangla numerals |

### Consonant Conjuncts (Juktakkhor)

| English | Bangla |
|---------|--------|
| `kk` | ক্ক |
| `kkh` / `kSh` / `kx` | ক্ষ |
| `ng` | ং |
| `Ng` | ঙ |
| `nj` | ঞ্জ |
| `nc` | ঞ্চ |
| `gg` | জ্ঞ |
| `TT` | ট্ট |
| `DD` | ড্ড |

## Complete Example

### Vue 2.x

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Avro Phonetic Vue.js Example</title>
</head>
<body>
  <div id="app">
    <h1>Avro Phonetic for Vue.js</h1>
    
    <div>
      <label>
        <input type="checkbox" v-model="isBangla">
        Bangla Mode (or press Ctrl+M)
      </label>
    </div>
    
    <h3>Using Directive</h3>
    <input 
      type="text" 
      v-avro="{ bangla: isBangla, callback: onSwitch }"
      placeholder="Type here..."
      style="width: 300px; padding: 8px;"
    >
    
    <h3>Using Component</h3>
    <avro-input 
      v-model="inputText"
      :bangla="isBangla"
      placeholder="Type here..."
      @switch="onSwitch"
      style="width: 300px; padding: 8px;"
    />
    
    <h3>Textarea</h3>
    <avro-textarea 
      v-model="textareaText"
      :bangla="isBangla"
      :rows="4"
      placeholder="Type here..."
      @switch="onSwitch"
      style="width: 300px; padding: 8px;"
    />
    
    <h3>Direct API</h3>
    <input 
      type="text" 
      v-model="englishText"
      placeholder="Type English..."
      style="width: 200px; padding: 8px;"
    >
    <button @click="convert">Convert</button>
    <p>Result: {{ banglaText }}</p>
  </div>

  <script src="https://cdn.jsdelivr.net/npm/vue@2/dist/vue.min.js"></script>
  <script src="avro-vue.js"></script>
  <script>
    new Vue({
      el: '#app',
      data: {
        isBangla: true,
        inputText: '',
        textareaText: '',
        englishText: '',
        banglaText: ''
      },
      methods: {
        onSwitch(isBangla) {
          this.isBangla = isBangla;
        },
        convert() {
          this.banglaText = this.$avro.parse(this.englishText);
        }
      }
    });
  </script>
</body>
</html>
```

### Vue 3.x

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Avro Phonetic Vue.js 3 Example</title>
</head>
<body>
  <div id="app">
    <h1>Avro Phonetic for Vue.js 3</h1>
    
    <div>
      <label>
        <input type="checkbox" v-model="isBangla">
        Bangla Mode (or press Ctrl+M)
      </label>
    </div>
    
    <h3>Using Directive</h3>
    <input 
      type="text" 
      v-avro="{ bangla: isBangla, callback: onSwitch }"
      placeholder="Type here..."
      style="width: 300px; padding: 8px;"
    >
    
    <h3>Using Component</h3>
    <avro-input 
      v-model="inputText"
      :bangla="isBangla"
      placeholder="Type here..."
      @switch="onSwitch"
      style="width: 300px; padding: 8px;"
    />
    
    <h3>Textarea</h3>
    <avro-textarea 
      v-model="textareaText"
      :bangla="isBangla"
      :rows="4"
      placeholder="Type here..."
      @switch="onSwitch"
      style="width: 300px; padding: 8px;"
    />
    
    <h3>Direct API</h3>
    <input 
      type="text" 
      v-model="englishText"
      placeholder="Type English..."
      style="width: 200px; padding: 8px;"
    >
    <button @click="convert">Convert</button>
    <p>Result: {{ banglaText }}</p>
  </div>

  <script src="https://cdn.jsdelivr.net/npm/vue@3/dist/vue.global.min.js"></script>
  <script src="avro-vue.js"></script>
  <script>
    const { createApp, ref } = Vue;
    
    createApp({
      setup() {
        const isBangla = ref(true);
        const inputText = ref('');
        const textareaText = ref('');
        const englishText = ref('');
        const banglaText = ref('');
        
        const onSwitch = (val) => {
          isBangla.value = val;
        };
        
        const convert = () => {
          banglaText.value = AvroPhonetic.parse(englishText.value);
        };
        
        return {
          isBangla,
          inputText,
          textareaText,
          englishText,
          banglaText,
          onSwitch,
          convert
        };
      }
    }).use(AvroPhonetic).mount('#app');
  </script>
</body>
</html>
```

## Browser Support

- Chrome (all versions)
- Firefox (all versions)
- Safari (all versions)
- Edge (all versions)
- Internet Explorer 9+ (with Vue.js 2.x)
- Opera (all versions)

## API Reference

### AvroPhonetic

| Property/Method | Description |
|-----------------|-------------|
| `parse(input)` | Convert English text to Bangla |
| `install(Vue, options)` | Vue plugin install method |
| `directive` | Vue 2.x directive definition |
| `vue3Directive` | Vue 3.x directive definition |
| `AvroInput` | Input component definition |
| `AvroTextarea` | Textarea component definition |
| `OmicronLab` | Original OmicronLab namespace |
| `getCaret(el)` | Get caret position in element |
| `findLast(el, cur)` | Find last word boundary |
| `replaceText(el)` | Replace text with Bangla conversion |
| `handleKeydown(el, e, isBangla, onSwitch)` | Handle keydown event |

### Global Objects

When loaded via script tag:

| Object | Description |
|--------|-------------|
| `window.AvroPhonetic` | Main plugin object |
| `window.OmicronLab` | Original OmicronLab namespace |
| `window.OmicronLab.Avro.Phonetic` | Original phonetic parser |

## Troubleshooting

### Text not converting

1. Make sure Bangla mode is enabled (check with `Ctrl+M`)
2. Press `Space`, `Enter`, or `Tab` to trigger conversion
3. Ensure the directive or component is properly initialized

### Keyboard shortcut not working

1. Make sure the input/textarea has focus
2. Check for conflicting keyboard shortcuts in your application
3. Verify that `Ctrl` key is not being captured by other handlers

### Vue 3 compatibility issues

1. Make sure you're using the correct directive (`vue3Directive`)
2. Use `v-model` with `modelValue` for Vue 3.x
3. Check that the plugin is properly installed with `app.use()`

## Contributing

Contributions are welcome! Please feel free to submit issues and pull requests.

## Acknowledgments

- [Avro Keyboard](https://www.omicronlab.com/avro-keyboard.html) - The original Avro Keyboard software
- [jsAvroPhonetic](https://github.com/torifat/jsAvroPhonetic) - Original JavaScript implementation by Rifat Nabi
- [OmicronLab](http://www.omicronlab.com) - Original developers of Avro Phonetic

## Support

For issues and feature requests, please create an issue in the repository.

---

Made with ❤️ for the Bangla-speaking community.

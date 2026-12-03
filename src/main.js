/* LIVING TOMORROW — entry point */
import '@fontsource/fraunces/300.css';
import '@fontsource/fraunces/300-italic.css';
import '@fontsource/fraunces/400.css';
import '@fontsource/inter-tight/300.css';
import '@fontsource/inter-tight/400.css';
import '@fontsource/inter-tight/500.css';
import '@fontsource/inter-tight/600.css';
import './styles.css';

import templateMarkup from './template.html?raw';
import { mount } from './runtime.js';
import { Component } from './app.js';

/* Change the accent colour of the whole site here */
const props = { accent: '#B8742A' };

const tpl = document.createElement('template');
tpl.innerHTML = templateMarkup;
mount(Component, tpl, document.getElementById('app'), props);

import { initAuth } from './auth.js';
initAuth(props.accent);

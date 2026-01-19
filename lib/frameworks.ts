export interface Framework {
  id: string;
  name: string;
  description: string;
  icon: string;
  template: () => { name: string; content: string; language: string }[];
}

export const frameworks: Framework[] = [
  {
    id: 'react',
    name: 'React',
    description: 'A JavaScript library for building user interfaces',
    icon: '⚛️',
    template: () => [
      {
        name: 'App.jsx',
        language: 'javascript',
        content: `import React, { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to React</h1>
        <p>Count: {count}</p>
        <button onClick={() => setCount(count + 1)}>
          Increment
        </button>
      </header>
    </div>
  );
}

export default App;`
      },
      {
        name: 'App.css',
        language: 'css',
        content: `.App {
  text-align: center;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.App-header {
  color: white;
}

.App-header h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.App-header button {
  padding: 12px 24px;
  font-size: 1rem;
  border: none;
  border-radius: 8px;
  background: white;
  color: #667eea;
  cursor: pointer;
  transition: transform 0.2s;
}

.App-header button:hover {
  transform: scale(1.05);
}`
      },
      {
        name: 'index.html',
        language: 'html',
        content: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>React App</title>
</head>
<body>
  <div id="root"></div>
  <script type="module" src="/src/main.jsx"></script>
</body>
</html>`
      }
    ]
  },
  {
    id: 'vue',
    name: 'Vue.js',
    description: 'The Progressive JavaScript Framework',
    icon: '💚',
    template: () => [
      {
        name: 'App.vue',
        language: 'html',
        content: `<template>
  <div id="app">
    <header class="app-header">
      <h1>Welcome to Vue.js</h1>
      <p>Count: {{ count }}</p>
      <button @click="increment">Increment</button>
    </header>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      count: 0
    }
  },
  methods: {
    increment() {
      this.count++
    }
  }
}
</script>

<style>
#app {
  text-align: center;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #42b883 0%, #35495e 100%);
}

.app-header {
  color: white;
}

.app-header h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.app-header button {
  padding: 12px 24px;
  font-size: 1rem;
  border: none;
  border-radius: 8px;
  background: white;
  color: #42b883;
  cursor: pointer;
  transition: transform 0.2s;
}

.app-header button:hover {
  transform: scale(1.05);
}
</style>`
      }
    ]
  },
  {
    id: 'svelte',
    name: 'Svelte',
    description: 'Cybernetically enhanced web apps',
    icon: '🔥',
    template: () => [
      {
        name: 'App.svelte',
        language: 'html',
        content: `<script>
  let count = 0;
  
  function increment() {
    count += 1;
  }
</script>

<main>
  <div class="app-header">
    <h1>Welcome to Svelte</h1>
    <p>Count: {count}</p>
    <button on:click={increment}>
      Increment
    </button>
  </div>
</main>

<style>
  main {
    text-align: center;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #ff3e00 0%, #ff8a00 100%);
  }

  .app-header {
    color: white;
  }

  h1 {
    font-size: 3rem;
    margin-bottom: 1rem;
  }

  button {
    padding: 12px 24px;
    font-size: 1rem;
    border: none;
    border-radius: 8px;
    background: white;
    color: #ff3e00;
    cursor: pointer;
    transition: transform 0.2s;
  }

  button:hover {
    transform: scale(1.05);
  }
</style>`
      }
    ]
  },
  {
    id: 'angular',
    name: 'Angular',
    description: 'Platform for building mobile and desktop web applications',
    icon: '🅰️',
    template: () => [
      {
        name: 'app.component.ts',
        language: 'typescript',
        content: `import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  count = 0;

  increment() {
    this.count++;
  }
}`
      },
      {
        name: 'app.component.html',
        language: 'html',
        content: `<div class="app">
  <header class="app-header">
    <h1>Welcome to Angular</h1>
    <p>Count: {{ count }}</p>
    <button (click)="increment()">Increment</button>
  </header>
</div>`
      },
      {
        name: 'app.component.css',
        language: 'css',
        content: `.app {
  text-align: center;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #dd0031 0%, #c3002f 100%);
}

.app-header {
  color: white;
}

.app-header h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.app-header button {
  padding: 12px 24px;
  font-size: 1rem;
  border: none;
  border-radius: 8px;
  background: white;
  color: #dd0031;
  cursor: pointer;
  transition: transform 0.2s;
}

.app-header button:hover {
  transform: scale(1.05);
}`
      }
    ]
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    description: 'The React Framework for Production',
    icon: '▲',
    template: () => [
      {
        name: 'page.tsx',
        language: 'typescript',
        content: `'use client';

import { useState } from 'react';
import './page.css';

export default function Home() {
  const [count, setCount] = useState(0);

  return (
    <main className="main">
      <div className="header">
        <h1>Welcome to Next.js</h1>
        <p>Count: {count}</p>
        <button onClick={() => setCount(count + 1)}>
          Increment
        </button>
      </div>
    </main>
  );
}`
      },
      {
        name: 'page.css',
        language: 'css',
        content: `.main {
  text-align: center;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #000000 0%, #434343 100%);
}

.header {
  color: white;
}

.header h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.header button {
  padding: 12px 24px;
  font-size: 1rem;
  border: none;
  border-radius: 8px;
  background: white;
  color: #000000;
  cursor: pointer;
  transition: transform 0.2s;
}

.header button:hover {
  transform: scale(1.05);
}`
      }
    ]
  },
  {
    id: 'html',
    name: 'HTML/CSS/JS',
    description: 'Pure HTML, CSS, and JavaScript',
    icon: '🌐',
    template: () => [
      {
        name: 'index.html',
        language: 'html',
        content: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Website</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="container">
    <header>
      <h1>Welcome to My Website</h1>
      <p>Count: <span id="count">0</span></p>
      <button id="incrementBtn">Increment</button>
    </header>
  </div>
  <script src="script.js"></script>
</body>
</html>`
      },
      {
        name: 'style.css',
        language: 'css',
        content: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.container {
  text-align: center;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

header {
  color: white;
}

h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
}

p {
  font-size: 1.5rem;
  margin-bottom: 1rem;
}

button {
  padding: 12px 24px;
  font-size: 1rem;
  border: none;
  border-radius: 8px;
  background: white;
  color: #667eea;
  cursor: pointer;
  transition: transform 0.2s;
}

button:hover {
  transform: scale(1.05);
}`
      },
      {
        name: 'script.js',
        language: 'javascript',
        content: `let count = 0;

const countElement = document.getElementById('count');
const incrementBtn = document.getElementById('incrementBtn');

incrementBtn.addEventListener('click', () => {
  count++;
  countElement.textContent = count;
});`
      }
    ]
  }
];

export function getFrameworkById(id: string): Framework | undefined {
  return frameworks.find(f => f.id === id);
}

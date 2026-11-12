import './style.css'
import heroImg from './assets/hero.png'
import javascriptLogo from './assets/javascript.svg'
import viteLogo from './assets/vite.svg'
import { setupCounter } from './counter.js'
import { makeCards } from './cards.js'

let genericStartData = [
  {
    "title" : "Semantic and Accessible HTML",
    "completed" : true,
    "peer-pass-off" : "",
    "slices" : [
        {
            "title" : "Choose HTML elements according to meaning and structure.",
            "completed" : false
        },
        {
            "title" : "Create headings, landmarks, navigation, forms, labels, buttons, and meaningful links.",
            "completed" : false
        },
        {
            "title" : "Support keyboard navigation, visible focus, readable text, useful alt text, and appropriate names for interactive controls.",
            "completed" : false
        },
        {
            "title" : "Check a page with keyboard-only navigation, browser tools, and an accessibility checker.",
            "completed" : false
        }
        
    ]
  },
  {
      "title" : "Responsive CSS and Inclusive Visual Design",
      "completed" : false,
      "peer-pass-off" : "",
      "slices" : [
          {
              "title" : "Build a mobile-first layout with Flexbox, Grid, media queries, and relative sizing.",
              "completed" : false
          },
          {
              "title" : "Create a visual system with custom properties, spacing, typography, and color choices.",
              "completed" : false
          }
      ]
  }
];

document.querySelector('#app').innerHTML = `
<section>
  <div>
    pie chart placeholder
    competancies list
  </div>
  <div>
    card section
    ${makeCards(genericStartData)}
  </div>
</section>`;

// setupCounter(document.querySelector('#counter'))


// <section id="center">
//   <div class="hero">
//     <img src="${heroImg}" class="base" width="170" height="179">
//     <img src="${javascriptLogo}" class="framework" alt="JavaScript logo"/>
//     <img src="${viteLogo}" class="vite" alt="Vite logo" />
//   </div>
//   <div>
//     <h1>Get started</h1>
//     <p>Edit <code>src/main.js</code> and save to test <code>HMR</code></p>
//   </div>
//   <button id="counter" type="button" class="counter"></button>
// </section>
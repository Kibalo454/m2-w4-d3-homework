// ----- Vue local components -----

// 1) Nav bar (required local component)
Vue.component('nav-bar', {
  template: `
    <nav class="navbar navbar-expand-lg navbar-light bg-light mb-2">
      <div class="container">
        <a class="navbar-brand" href="#">Food Blog</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMain">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div id="navMain" class="collapse navbar-collapse">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item"><a class="nav-link" href="#">Home</a></li>
            <li class="nav-item"><a class="nav-link" href="#">Recipes</a></li>
            <li class="nav-item"><a class="nav-link" href="#">Lifestyles</a></li>
            <li class="nav-item"><a class="nav-link" href="#">Videos</a></li>
            <li class="nav-item"><a class="nav-link" href="#">About</a></li>
          </ul>
        </div>
      </div>
    </nav>
  `
});

// 2) Food image as a Vue component (requirement)
Vue.component('food-image', {
  props: ['src', 'alt'],
  template: `
    <img :src="src" :alt="alt"
         class="img-fluid rounded shadow"
         width="180"
         @error="e => e.target.src = 'https://via.placeholder.com/220x220?text=Missing+Image'">
  `
});

// 3) Single comment post
Vue.component('comment-post', {
  props: ['comment'],
  methods: {
    reply() { alert('Reply clicked for ' + this.comment.author); }
  },
  template: `
    <article>
      <div class="post-header">
        <img class="avatar" src="profile.png" alt="Avatar"
             onerror="this.style.display='none'">
        <div class="meta">
          <span class="author">{{ comment.author }}</span> —
          <span class="date">{{ comment.date }}</span>
        </div>
        <span class="reply" @click="reply">REPLY</span>
      </div>
      <p class="mb-0">{{ comment.text }}</p>
    </article>
  `
});

// 4) Footer
Vue.component('site-footer', {
  props: ['copyright'],
  template: `<footer>&copy; {{ copyright }}</footer>`
});

// ----- Root Vue -----
new Vue({
  el: '#app',
  data: {
    // Chili image rendered through Vue component
    hero: { src: 'chili.jpg', alt: 'White Chicken Chili' },

    // Comment content
    comments: [
      {
        id: 1,
        author: 'Brianna',
        date: 'February 18, 2021 @ 3:30 pm',
        text: `Was amazing! My Walmart didn’t have coriander in stock and didn’t have ground cumin. I used serrano instead of jalapeño. It was just like my favorite tortilla soup from BJs. I am sending this recipe to my family. I want everyone to try it!`
      },
      {
        id: 2,
        author: 'LINH',
        date: 'February 15, 2021 @ 9:46 am',
        text: `I just made this soup today and it’s so tasty! didn’t have corn at home but still turned out very good. It’s a winner! I made beef chili for my parents; but since my dad has gout he can’t eat beef; this white chicken chili is perfect for him. Thank you Lisa!`
      },
      {
        id: 3,
        author: 'CATHERINE LEONARDO',
        date: 'February 13, 2021 @ 12:58 pm',
        text: `I LOVE this White Chicken Chili! You are right, it is satiating meal—delicious with toasted bread. Refreshingly different taste than any chicken chili I’ve made in the past. I made it exactly as written and added some chopped zucchini, carrots, and celery. Instead of shredding the chicken, I chopped it into small pieces. It freezes very well. Will be an all-time favorite, for sure.`
      },
      {
        id: 4,
        author: 'KALI',
        date: 'February 13, 2021 @ 11:31 am',
        text: `This recipe is dynamite! My partner usually won’t eat beans but he finished the whole pot (darn was hoping to have some for leftovers haha). This is crowd-pleaser that I am going to add to my regular recipe rotation. Thanks so much, Lisa!`
      }
    ],

    footerText: 'Copyright FOOD BLOG'
  }
});

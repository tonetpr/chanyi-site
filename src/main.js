import { ViteSSG } from "vite-ssg";
import App from "./App.vue";
import Home from "./views/Home.vue";
import { ready } from "./data/games";
import "./styles/tokens.css";
import "./styles/base.css";
const boards = import.meta.glob("./games/*/index.vue"),
  lore = import.meta.glob("./content/lore/*.md"),
  posts = import.meta.glob("./content/posts/*.md");
function page(game, view, article, board) {
  const meta = { game };
  return {
    meta,
    component: async () => {
      const [page, text, play] = await Promise.all([
        view(),
        article(),
        board?.(),
      ]);
      meta.article = text.default;
      meta.board = play?.default;
      return page.default;
    },
  };
}
const routes = [
  { path: "/", component: Home },
  { path: "/posts", component: () => import("./views/PostDetail.vue") },
  { path: "/records", component: () => import("./views/Records.vue") },
  { path: "/about", component: () => import("./views/About.vue") },
  { path: "/updates", component: () => import("./views/Updates.vue") },
  { path: "/daily", component: () => import("./views/Daily.vue") },
  ...ready.flatMap((game) => {
    const id = game.id;
    return [
      {
        path: "/games/" + id,
        ...page(
          game,
          () => import("./views/GameDetail.vue"),
          lore["./content/lore/" + id + ".md"],
          boards["./games/" + id + "/index.vue"],
        ),
      },
      {
        path: "/posts/" + id,
        ...page(
          game,
          () => import("./views/PostDetail.vue"),
          posts["./content/posts/" + id + ".md"],
        ),
      },
    ];
  }),
];
export const createApp = ViteSSG(App, {
  routes,
  scrollBehavior(to) {
    return to.hash ? { el: to.hash } : { top: 0 };
  },
});

// One shared layout for every page, so the header and footer are not
// re-created when navigating. Paths are unchanged to keep existing links working.
const routes = [
  {
    path: "/",
    component: () => import("layouts/MainLayout.vue"),
    children: [
      { path: "", component: () => import("pages/IndexPage.vue") },
      { path: "CV", component: () => import("pages/CVsPage.vue") },
      { path: "ArtistLife", component: () => import("pages/ArtistLifePage.vue") },
    ],
  },

  // Always leave this as last one
  {
    path: "/:catchAll(.*)*",
    component: () => import("pages/ErrorNotFound.vue"),
  },
];

export default routes;

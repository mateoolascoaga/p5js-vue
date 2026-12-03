import { createRouter, createWebHashHistory } from "vue-router";
import Dashboard from "../components/DashBoard.vue";

export const router = createRouter({
    history: createWebHashHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: "/",
            name: "Home",
            component: Dashboard,

    }


    ]


})
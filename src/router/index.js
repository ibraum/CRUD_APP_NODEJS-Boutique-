import path from 'path';
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
    {
        path: "/",
        name: "login",
        component: () => import('@/pages/index.vue')
    },
    {
        path: "/dashboard",
        name: "dashboard",
        component: () => import('@/pages/dashboard.vue'),
        children: [

        ]
    },
    {
        path: "/admin",
        name: "admin",
        redirect: "/admin/produits",
        component: () => import('@/pages/admin.vue'),
        children: [
            {
                path: "/admin/produits",
                component: () => import('@/pages/produits/index.vue')
            },
            {
                path: "/admin/produits/add",
                component: () => import('@/pages/produits/add.vue')
            },
            {
                path: "/admin/commandes",
                component: () => import('@/pages/commandes/index.vue')
            },
            {
                path: "/admin/commandes/add",
                component: () => import('@/pages/commandes/add.vue')
            },
            {
                path: "/admin/utilisateurs",
                component: () => import('@/pages/utilisateurs/index.vue')
            },
            {
                path: "/admin/utilisateurs/add",
                component: () => import('@/pages/utilisateurs/add.vue')
            }
        ]
    }
];

const router = createRouter(
    {
        history: createWebHistory(),
        routes
    }
)
export default router
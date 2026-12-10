// Les chemins sont ceux du cahier des charges (section 7.4).
// L'accès attendu est indiqué en commentaire : les gardes de navigation sont à écrire.
const routes = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      // Public
      { path: '', name: 'home', component: () => import('@/pages/HomePage.vue') },
      { path: 'events', name: 'events', component: () => import('@/pages/events/EventListPage.vue') },
      { path: 'events/:id', name: 'event', component: () => import('@/pages/events/EventPage.vue') },

      // Visiteur
      { path: 'register', name: 'register', component: () => import('@/pages/auth/RegisterPage.vue') },
      { path: 'login', name: 'login', component: () => import('@/pages/auth/LoginPage.vue') },

      // Propriétaire
      { path: 'bookings/:id', name: 'booking', component: () => import('@/pages/bookings/BookingPage.vue') },

      // Connecté
      { path: 'tickets', name: 'tickets', component: () => import('@/pages/tickets/TicketListPage.vue') },
      // Propriétaire
      { path: 'tickets/:id', name: 'ticket', component: () => import('@/pages/tickets/TicketPage.vue') },
    ],
  },

  {
    path: '/organizer',
    component: () => import('@/layouts/OrganizerLayout.vue'),
    children: [
      // Organisateur
      {
        path: 'events',
        name: 'organizer-events',
        component: () => import('@/pages/organizer/OrganizerEventListPage.vue'),
      },
      {
        path: 'events/new',
        name: 'organizer-event-new',
        component: () => import('@/pages/organizer/OrganizerEventNewPage.vue'),
      },
      // Propriétaire
      {
        path: 'events/:id/edit',
        name: 'organizer-event-edit',
        component: () => import('@/pages/organizer/OrganizerEventEditPage.vue'),
      },
    ],
  },

  // Public
  {
    path: '/:pathMatch(.*)*',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [{ path: '', name: 'not-found', component: () => import('@/pages/NotFoundPage.vue') }],
  },
]

export default routes

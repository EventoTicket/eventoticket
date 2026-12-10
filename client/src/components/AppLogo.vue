<template>
  <router-link to="/" class="app-logo">
    <q-icon name="confirmation_number" color="primary" size="26px" />
    <span>Eventoticket</span>
  </router-link>
</template>

<style scoped lang="scss">
.app-logo {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 1rem;
  font-weight: 800;
  text-transform: uppercase;
  white-space: nowrap;

  @media (max-width: $breakpoint-xs-max) {
    gap: 6px;
    font-size: 0.8rem;
  }
}
</style>

<template>
  <q-layout view="lHh Lpr lFf">
    <q-header class="bg-grey-9 text-white">
      <q-toolbar>
        <q-btn flat round dense icon="menu" @click="drawer = !drawer" />
        <q-toolbar-title>FieldLog</q-toolbar-title>
        <span v-if="currentUser">{{ currentUser.ime }}</span>
      </q-toolbar>
    </q-header>
 
    <q-drawer v-model="drawer" show-if-above bordered>
      <q-list>
        <q-item clickable to="/" exact>
          <q-item-section>Početna</q-item-section>
        </q-item>
        <template v-if="!currentUser">
          <q-item clickable to="/prijava" exact>
            <q-item-section>Prijava</q-item-section>
          </q-item>
          <q-item clickable to="/registracija" exact>
            <q-item-section>Registracija</q-item-section>
          </q-item>
        </template>
        <template v-else>
          <q-item v-for="item in privateMenu" :key="item.to"
            clickable :to="item.to" exact>
            <q-item-section>{{ item.label }}</q-item-section>
          </q-item>
          <q-item clickable @click="odjavi">
            <q-item-section>Odjava</q-item-section>
          </q-item>
        </template>
      </q-list>
    </q-drawer>
    <q-page-container><router-view /></q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { currentUser, logout } from '../services/auth.js';
const router = useRouter();
const drawer = ref(false);
const privateMenu = [
  { label: 'Pregled opažanja', to: '/opazanja' },
  { label: 'Novo opažanje', to: '/novo-opazanje' },
  { label: 'Detalji opažanja', to: '/opazanje/1' },
  { label: 'Senzori', to: '/senzori' },
  { label: 'Profil', to: '/profil' }
];
function odjavi() {
  logout();
  router.push('/');
}
</script>



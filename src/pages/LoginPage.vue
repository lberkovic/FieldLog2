<template>
  <q-page class="q-pa-lg">
    <div class="text-h5 q-mb-md">Prijava</div>
    <q-form @submit="prijavi" class="q-gutter-md" style="max-width: 420px">
      <q-input v-model="email" label="E-adresa" type="email" outlined
        :rules="[v => !!v.trim() || 'Unesite e-adresu']" />
      <q-input v-model="lozinka" label="Lozinka" type="password" outlined
        :rules="[v => !!v || 'Unesite lozinku']" />
      <q-banner v-if="greska" class="bg-grey-3 text-dark">{{ greska }}</q-banner>
      <q-btn type="submit" label="Prijavi se" color="dark" />
      <div>Nemate račun? <router-link to="/registracija">Registracija</router-link></div>
    </q-form>
  </q-page>
</template>
 
<script setup>
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { login } from '../services/auth.js';
const route = useRoute();
const router = useRouter();
const email = ref('');
const lozinka = ref('');
const greska = ref('');
 
function prijavi() {
  greska.value = '';
  try {
    login(email.value, lozinka.value);
    const next = route.query.redirect;
    const destination = typeof next === 'string' &&
      next.startsWith('/') && !next.startsWith('//') ? next : '/profil';
    router.push(destination);
  } catch (e) {
    greska.value = e.message;
  }
}
</script>

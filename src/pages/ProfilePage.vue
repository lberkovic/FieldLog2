<template>
  <q-page class="q-pa-md">
    <h1 class="text-h5">Profil</h1>
    <p>Ovdje će se prikazivati podaci korisnika.</p>
    <div>
      Ova stranica služi za prikaz podataka korisnika. Možete ih pregledavati.
    </div>
  </q-page>
    <q-page class="q-pa-lg" v-if="currentUser">
    <div class="text-h5 q-mb-sm">Korisnički profil</div>
    <p>Prijavljeni ste kao: {{ currentUser.ime }} {{ currentUser.prezime }}</p>
    <q-form @submit="spremi" class="q-gutter-md" style="max-width: 420px">
      <q-input v-model="ime" label="Ime" outlined
        :rules="[v => !!v.trim() || 'Unesite ime']" />
      <q-input v-model="prezime" label="Prezime" outlined
        :rules="[v => !!v.trim() || 'Unesite prezime']" />
      <q-input v-model="email" label="E-adresa" type="email" outlined
        :rules="[v => /.+@.+\..+/.test(v) || 'Unesite valjanu e-adresu']" />
      <q-banner v-if="poruka" class="bg-grey-3 text-dark">{{ poruka }}</q-banner>
      <q-btn type="submit" label="Spremi promjene" color="dark" />
      <q-btn label="Odjava" outline color="dark" @click="odjavi" />
    </q-form>
  </q-page>

</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { currentUser, updateProfile, logout } from '..auth/services/auth.js';
const router = useRouter();
const ime = ref(currentUser.value?.ime || '');
const prezime = ref(currentUser.value?.prezime || '');
const email = ref(currentUser.value?.email || '');
const poruka = ref('');
 
function spremi() {
  try {
    updateProfile(ime.value, prezime.value, email.value);
    poruka.value = 'Promjene su spremljene.';
  } catch (e) {
    poruka.value = e.message;
  }
}
 
function odjavi() {
  logout();
  router.push('/');
}
</script>

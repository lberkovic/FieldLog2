<template>
  <q-page class="q-pa-md">

    <h1 class="text-h5">Registracija</h1>

    <p>
      Molimo Vas unesite svoje podatke.
      Na taj način moći ćete pristupiti našoj aplikaciji.
    </p>

    <q-form @submit="registriraj" class="q-gutter-md" style="max-width: 420px">

      <q-input v-model="ime" label="Ime" outlined :rules="[v => !!v.trim() || 'Unesite ime']" />

      <q-input v-model="prezime" label="Prezime" outlined :rules="[v => !!v.trim() || 'Unesite prezime']" />

      <q-input v-model="grad" label="Grad" outlined :rules="[v => !!v.trim() || 'Unesite grad']" />
      
        <q-input v-model="email" label="E-adresa" type="email" outlined
        :rules="[v => /.+@.+\..+/.test(v) || 'Unesite valjanu e-adresu']" />

      <q-input v-model="lozinka" label="Lozinka" type="password" outlined
        :rules="[v => v.length >= 8 || 'Najmanje 8 znakova']" />

      <q-input v-model="potvrda" label="Ponovite lozinku" type="password" outlined
        :rules="[v => v === lozinka || 'Lozinke se ne podudaraju']" />

      <q-banner v-if="greska" class="bg-grey-3 text-dark">
        {{ greska }}
      </q-banner>

      <q-btn type="submit" label="Registriraj se" color="dark" />

    </q-form>

  </q-page>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { register } from '../services/auth.js';

const router = useRouter();

const ime = ref('');
const prezime = ref('');
const email = ref('');
const lozinka = ref('');
const potvrda = ref('');
const greska = ref('');

function registriraj() {
  greska.value = '';

  try {
    register(
      ime.value,
      prezime.value,
      email.value,
      lozinka.value
    );

    router.push('/profil');

  } catch (e) {
    greska.value = e.message;
  }
}
</script>
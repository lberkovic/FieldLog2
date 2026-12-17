<template>
<q-page padding>
  <h5> Lokacija i kamera </h5>

  <q-btn label="Pokreni kameru" color="primary" @click="pokreniKameru"></q-btn>
  <q-btn label="Fotografiraj" color="primary" @click="fotografiraj"></q-btn>

  <div class="q-my-md">
    <video ref="video" autoplay playsinline muted width="300"></video>
  </div>

  <img v-if="fotografija" :src="fotografija" width="300" alt="Nova fotografija">

  <div class="q-my-md">
    <q-btn label="Dohvati lokaciju" color="primary" @click="dohvatiLokaciju"/>
    <p>Širina: {{ latitude }}</p>
    <p>Dužina: {{ longitude }}</p>
  </div>

  <q-input outlined v-model="opis" label="Opis fotografije" />
  <q-btn class="q-mt-md" label="Spremi" color="primary" @click="spremi" />

  <p>{{ poruka }}</p>

  <h5>Spremljeni zapisi</h5>
  <q-card v-for="zapis in zapisi" :key="zapis.id" class="q-mb-md q-pa-md">
    <img :src="zapis.fotografija" width="200" alt="Spremljena fotografija">
    <p>{{ zapis.opis }}</p>
    <p>{{ zapis.latitude }}</p>
    <p>{{ zapis.latitude }}</p>
    <p>{{ zapis.datum }}</p>
    <q-btn label="Obriši" color="negative" @click="obrisi(zapis.id)"/>
  </q-card>
</q-page>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import Dexie from 'dexie'

const db = new Dexie('MobilniResursiDB')
db.version(1).stores({
  zapisi: '++id, opis, datum'
})

const video = ref(null)
const fotografija = ref('')
const latitude = ref(null)
const longitude = ref(null)
const opis = ref('')
const zapisi = ref([])
const poruka = ref('')

let stream = null

async function pokreniKameru() {
  try {
    zaustaviKameru()
    stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'environment' },
      audio: false
    })
    video.value.srcObject = stream
  } catch (error) {
    poruka.value = 'Kamera: ' + error.message
  }
}

function fotografiraj() {
  if (!video.value.videoWidth || !stream) {
    poruka.value = 'Prvo pokrenite kameru.'
    return
  }

  const canvas = document.createElement('canvas')
  canvas.width = video.value.videoWidth
  canvas.height = video.value.videoHeight

  const ctx = canvas.getContext('2d')
  ctx.drawImage(video.value, 0, 0)

  fotografija.value = canvas.toDataURL('image/jpeg', 0.8)
  zaustaviKameru()
  poruka.value = 'Fotografija je snimljena.'
}

function zaustaviKameru() {
  if (stream) {
    stream.getTracks().forEach(track => track.stop())
    stream = null
  }
  if (video.value) {
    video.value.srcObject = null
  }
}

function dohvatiLokaciju() {
  if (!navigator.geolocation) {
    poruka.value = 'Geolokacija nije dostupna.'
    return
  }

  navigator.geolocation.getCurrentPosition(
    position => {
      latitude.value = position.coords.latitude
      longitude.value = position.coords.longitude
      poruka.value = 'Lokacija je dohvaćena.'
    },
    error => {
      poruka.value = 'Lokacija: ' + error.message
    },
    { enableHighAccuracy: true, timeout: 15000 }
  )
}

async function spremi() {
  if (!fotografija.value || !opis.value.trim() ||
      latitude.value === null || longitude.value === null) {
    poruka.value = 'Unesite sve podatke.'
    return
  }

  try {
    await db.zapisi.add({
      opis: opis.value,
      fotografija: fotografija.value,
      latitude: latitude.value,
      longitude: longitude.value,
      datum: new Date().toLocaleString('hr-HR')
    })

    opis.value = ''
    fotografija.value = ''
    latitude.value = null
    longitude.value = null

    await dohvatiZapise()
    poruka.value = 'Zapis je spremljen.'
  } catch (error) {
    poruka.value = 'Spremanje: ' + error.message
  }
}

async function dohvatiZapise() {
  zapisi.value = await db.zapisi.toArray()
}

async function obrisi(id) {
  try {
    await db.zapisi.delete(id)
    await dohvatiZapise()
    poruka.value = 'Zapis je obrisan.'
  } catch (error) {
    poruka.value = 'Brisanje: ' + error.message
  }
}

onMounted(dohvatiZapise)
onBeforeUnmount(zaustaviKameru)
</script>

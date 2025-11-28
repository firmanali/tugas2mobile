<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Cuaca Hari Ini</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content :fullscreen="true" class="ion-padding">
      <ion-button expand="block" @click="refreshData" :disabled="isLoading">
        <span v-if="!isLoading">Tampilkan Data</span>
        <span v-else>Memuat</span>
      </ion-button>
      <div v-if="isLoading" class="loading-container">
        <ion-spinner name="crescent" color="primary" size="lg"></ion-spinner>
      </div>
      <div v-if="data && data.hourly" class="card-container">
        <ion-card v-for="(waktu, index) in data.hourly.time" :key="waktu">
          <ion-card-header>
            <ion-card-title>{{formatWaktu(waktu)}}</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <h2>
              Suhu: {{data.hourly.temperature_2m[index]}}
            </h2>
          </ion-card-content>
        </ion-card>
      </div>
    </ion-content>
  </ion-page>
</template>

<script lang="ts">
import { IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonCard,
  IonSpinner
} from '@ionic/vue';
import EndPointAccess from "@/services";
import {defineComponent} from "vue";

let resData: any;
const url = 'https://api.open-meteo.com/v1/forecast?latitude=-6.2&longitude=106.8&hourly=temperature_2m&timezone=Asia%2FBangkok';

export default defineComponent({
  name: 'Weather',
  data() {
    return {
      data: null,
      isLoading: false,
    }
  },
  methods: {
    refreshData() {
      this.isLoading = true
      resData = new EndPointAccess(url);
      resData.getRes()
          .then((response: any) => (this.data = response.data))
          .catch((error: any) => {
            console.error(error);
          })
          .finally(() => {
            this.isLoading = false;
          });
    },
    formatWaktu(isoString:string) :string {
      const tgl = new Date(isoString);
      return tgl.toLocaleString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    }
  },
  components: {
    IonContent,
    IonHeader,
    IonPage,
    IonTitle,
    IonToolbar,
    IonButton,
    IonCard,
    IonSpinner
  }
});
</script>

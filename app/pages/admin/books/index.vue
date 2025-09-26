
<template>
  <div v-if="loading"
    class="absolute inset-0 bg-black/20 dark:bg-white/10 flex items-center justify-center z-50 rounded-xl">
    <Loader style="width:50px;height:50px" />
  </div>
  <MyBreadcrumb :breadcrumbs="[
    { name: 'Dashboard', to: '', icon: 'pi pi-home' },
    { name: 'Books', to: '#' }
  ]" :actions="[
      { name: 'Add Book', type: 'link', to: '/admin/books/create', icon: 'pi pi-plus' },
    ]" @action="handleAction" />

  <section
    class="p-6 bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100 min-h-screen transition-colors duration-300 relative">

    <!-- ✅ Loading Overlay -->
    <div class="flex gap-4">
      <DataTable :value="books" size="large" class="w-full" stripedRows paginator :rows="5" :rowsPerPageOptions="[5, 10, 20, 50]">
        <template #header>
        <div class="flex justify-end">
            <IconField>
                <InputIcon>
                    <i class="pi pi-search" />
                </InputIcon>
                <InputText v-model="filters['global'].value" placeholder="Keyword Search" />
            </IconField>
        </div>
    </template>
    <template #empty> No customers found. </template>    
        <Column field="title" header="Code"></Column>
            <Column field="author" header="Name"></Column>
            <Column field="isbn" header="Category"></Column>
            <Column field="library_code" header="Quantity"></Column>
            <Column field="category.name" header="Quantity"></Column>
        </DataTable>
    </div>
  </section>

  <!-- confirm popup -->
 
</template>

<script setup>
import { ref, onMounted } from "vue";
import MyBreadcrumb from '~/components/common/MyBreadcrumb.vue';
import Loader from '~/components/Loader.vue';

// datatable:
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';



const books = ref();
const loading = ref(false);       // ✅ loading for fetching books
const filters = ref({ global: { value: null, matchMode: 'contains' } });

async function fetchBooks() {
  try {
    loading.value = true;

    const response = await useFetch("/api/books");
    const apiResult = response.data.value; // this is { data: [...], message, success }

    // assign only the array of books to DataTable
    books.value = apiResult?.data || [];

    console.log("books.value", books.value);
  } catch (error) {
    console.log(error);
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  fetchBooks();
});

const handleAction = (action) => {
  if (action.name === "Add Book") {
    alert("Add Book clicked");
  } else if (action.name === "Export CSV") {
    alert("Export CSV clicked");
  } else if (action.name === "CSV") {
    alert("CSV clicked");
  }
};


</script>

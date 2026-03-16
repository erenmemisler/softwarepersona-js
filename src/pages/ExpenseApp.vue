<template>
  <div class="app-background min-vh-100 position-relative pb-5">
    <div class="blob blob-1"></div>
    <div class="blob blob-2"></div>
    
    <div class="container position-relative z-1 pt-5">
      <header class="d-flex align-items-center justify-content-between pb-4 mb-5 border-bottom border-light">
        <div class="d-flex align-items-center">
          <div class="brand-icon me-3 bg-white text-primary rounded-circle d-flex align-items-center justify-content-center shadow-sm" style="width: 50px; height: 50px;">
            <i class="bi bi-wallet2 fs-4"></i>
          </div>
          <div>
            <h1 class="h3 fw-bold text-dark mb-0 form-title">Bütçe Takip</h1>
            <p class="text-muted small mb-0 fw-medium">Finans yönetimi hiç bu kadar şık olmamıştı</p>
          </div>
        </div>
      </header>

      <div class="row g-5">
        <div class="col-lg-4">
          <!-- Summary Card -->
          <div class="premium-summary-card mb-4 position-relative overflow-hidden">
            <div class="card-body p-4 position-relative z-1 text-white">
              <div class="d-flex justify-content-between align-items-start mb-3">
                <p class="text-white-50 fw-semibold mb-0 text-uppercase tracking-wider small">Toplam Harcama</p>
                <div class="bg-white bg-opacity-25 rounded-circle p-2 d-flex align-items-center justify-content-center" style="width: 40px; height: 40px;">
                  <i class="bi bi-graph-up-arrow fs-5"></i>
                </div>
              </div>
              <h2 class="display-3 fw-bold mb-0">₺{{ totalExpenses.toFixed(2) }}</h2>
              <p class="text-white-50 small mt-2 mb-0"><i class="bi bi-calendar-check me-1"></i> Tüm zamanların harcaması</p>
            </div>
            
            <!-- Decorative elements inside summary card -->
            <div class="summary-blob-1 position-absolute bg-white bg-opacity-10 rounded-circle w-75 h-75" style="top: -20%; right: -10%;"></div>
            <div class="summary-blob-2 position-absolute bg-white bg-opacity-10 rounded-circle w-50 h-50" style="bottom: -10%; left: -10%;"></div>
          </div>
          
          <!-- Form Component -->
          <ExpenseForm 
            @add-expense="handleAddExpense" 
            @update-expense="handleUpdateExpense"
            @cancel-edit="expenseToEdit = null"
            :expense-to-edit="expenseToEdit"
          />
        </div>

        <div class="col-lg-8">
          <!-- List Component -->
          <div class="d-flex justify-content-between align-items-center mb-4">
            <h5 class="fw-bold text-dark mb-0 form-title">Son İşlemler</h5>
            <span class="badge bg-white text-primary shadow-sm rounded-pill px-3 py-2 border">Toplam {{ expenses.length }} Kayıt</span>
          </div>
          
          <div class="expense-list-container">
            <div v-if="expenses.length === 0" class="empty-state p-5 text-center bg-white rounded-4 shadow-sm">
              <div class="empty-icon bg-light rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style="width: 80px; height: 80px;">
                <i class="bi bi-inbox fs-1 text-muted opacity-50"></i>
              </div>
              <h5 class="fw-bold text-dark">Henüz harcama yok</h5>
              <p class="text-muted small">Sol taraftaki formu kullanarak ilk harcamanızı ekleyin.</p>
            </div>
            
            <ExpenseItem 
              v-for="expense in sortedExpenses" 
              :key="expense.id" 
              :expense="expense"
              @edit="handleEditRequest"
              @delete="handleDeleteExpense"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import ExpenseForm from '../components/ExpenseForm.vue';
import ExpenseItem from '../components/ExpenseItem.vue';

const expenses = ref([]);

// Load data from LocalStorage
onMounted(() => {
  const savedExpenses = localStorage.getItem('vue-expenses');
  if (savedExpenses) {
    expenses.value = JSON.parse(savedExpenses);
  } else {
    // Initial dummy data if storage is empty
    expenses.value = [
      { id: '1', title: 'Haftalık Market', amount: 850.50, category: 'Gıda', date: '2026-03-10' },
      { id: '2', title: 'Elektrik Faturası', amount: 420.00, category: 'Faturalar', date: '2026-03-01' },
      { id: '3', title: 'Akaryakıt', amount: 1250.00, category: 'Ulaşım', date: '2026-02-28' },
      { id: '4', title: 'Sinema Bileti', amount: 350.00, category: 'Eğlence', date: '2026-02-25' }
    ];
  }
});

// Save data to LocalStorage whenever expenses array changes
watch(expenses, (newExpenses) => {
  localStorage.setItem('vue-expenses', JSON.stringify(newExpenses));
}, { deep: true });

const expenseToEdit = ref(null);

const totalExpenses = computed(() => {
  return expenses.value.reduce((total, exp) => total + Number(exp.amount), 0);
});

const sortedExpenses = computed(() => {
  return [...expenses.value].sort((a, b) => new Date(b.date) - new Date(a.date));
});

const handleAddExpense = (newExpense) => {
  expenses.value.push(newExpense);
};

const handleUpdateExpense = (updatedExpense) => {
  const index = expenses.value.findIndex(e => e.id === updatedExpense.id);
  if (index !== -1) {
    expenses.value[index] = updatedExpense;
  }
  expenseToEdit.value = null;
};

const handleEditRequest = (expense) => {
  expenseToEdit.value = { ...expense };
};

const handleDeleteExpense = (id) => {
  if (confirm('Bu harcamayı kalıcı olarak silmek istediğinize emin misiniz?')) {
    expenses.value = expenses.value.filter(e => e.id !== id);
  }
};
</script>

<style scoped>
.app-background {
  background-color: #f7f9fc;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  overflow-x: hidden;
}

/* Background animated blobs for aesthetic */
.blob {
  position: absolute;
  filter: blur(80px);
  z-index: 0;
  opacity: 0.6;
  border-radius: 50%;
  animation: float 10s ease-in-out infinite alternate;
}

.blob-1 {
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(139,92,246,0.3) 0%, rgba(139,92,246,0) 70%);
  top: -100px;
  right: -100px;
}

.blob-2 {
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, rgba(59,130,246,0.25) 0%, rgba(59,130,246,0) 70%);
  bottom: -200px;
  left: -200px;
  animation-delay: -5s;
}

@keyframes float {
  0% { transform: translate(0, 0) scale(1); }
  100% { transform: translate(-30px, 30px) scale(1.1); }
}

.form-title {
  letter-spacing: -0.02em;
}

.tracking-wider {
  letter-spacing: 0.05em;
}

.premium-summary-card {
  background: linear-gradient(135deg, #111827 0%, #374151 100%);
  border-radius: 24px;
  box-shadow: 0 20px 40px -10px rgba(17, 24, 39, 0.4);
}

.expense-list-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>

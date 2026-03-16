<template>
  <div class="premium-form-card mb-4">
    <div class="card-header p-4 pb-0 bg-transparent border-0 d-flex justify-content-between align-items-center">
      <h5 class="mb-0 fw-bold d-flex align-items-center gap-2 form-title">
        <div class="icon-circle" :class="isEditing ? 'bg-warning-subtle text-warning' : 'bg-primary-subtle text-primary'">
          <i :class="isEditing ? 'bi bi-pencil-square' : 'bi bi-plus-lg'"></i>
        </div>
        {{ isEditing ? 'İşlemi Düzenle' : 'Yeni İşlem' }}
      </h5>
      <button v-if="isEditing" @click="cancelEdit" class="btn-close" aria-label="Kapat"></button>
    </div>
    
    <div class="card-body p-4">
      <form @submit.prevent="handleSubmit">
        <div class="row g-4">
          <div class="col-12">
            <div class="modern-input-group">
              <label for="title" class="modern-label">Harca Başlığı</label>
              <input type="text" class="modern-input" id="title" v-model="form.title" placeholder="Market, Fatura vb." required>
            </div>
          </div>
          
          <div class="col-sm-6">
            <div class="modern-input-group">
              <label for="amount" class="modern-label">Tutar</label>
              <div class="input-with-icon">
                <span class="currency-icon">₺</span>
                <input type="number" step="0.01" class="modern-input ps-5" id="amount" v-model="form.amount" placeholder="0.00" required>
              </div>
            </div>
          </div>
          
          <div class="col-sm-6">
            <div class="modern-input-group">
              <label for="date" class="modern-label">Tarih</label>
              <input type="date" class="modern-input" id="date" v-model="form.date" required>
            </div>
          </div>

          <div class="col-12">
            <div class="modern-input-group">
              <label class="modern-label">Kategori</label>
              <div class="category-selector">
                <label class="category-radio" v-for="cat in categories" :key="cat.value">
                  <input type="radio" name="category" :value="cat.value" v-model="form.category" required>
                  <div class="category-btn" :class="cat.colorClass">
                    <i :class="cat.icon"></i>
                    <span>{{ cat.value }}</span>
                  </div>
                </label>
              </div>
            </div>
          </div>
        </div>

        <div class="mt-5">
          <button type="submit" class="btn btn-primary w-100 py-3 fw-bold rounded-pill submit-btn d-flex align-items-center justify-content-center gap-2">
            <i :class="isEditing ? 'bi bi-check2-circle' : 'bi bi-plus-circle'"></i>
            {{ isEditing ? 'Değişiklikleri Kaydet' : 'Harcamayı Ekle' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';

const props = defineProps({
  expenseToEdit: {
    type: Object,
    default: null
  }
});

const emit = defineEmits(['add-expense', 'update-expense', 'cancel-edit']);

const categories = [
  { value: 'Barınma', icon: 'bi-house-heart-fill', colorClass: 'cat-primary' },
  { value: 'Gıda', icon: 'bi-basket2-fill', colorClass: 'cat-warning' },
  { value: 'Ulaşım', icon: 'bi-car-front-fill', colorClass: 'cat-info' },
  { value: 'Faturalar', icon: 'bi-lightning-charge-fill', colorClass: 'cat-danger' },
  { value: 'Eğlence', icon: 'bi-controller', colorClass: 'cat-success' },
  { value: 'Diğer', icon: 'bi-box-seam-fill', colorClass: 'cat-secondary' }
];

const isEditing = ref(false);
const form = ref({
  id: null,
  title: '',
  amount: '',
  category: '',
  date: new Date().toISOString().split('T')[0]
});

const resetForm = () => {
  isEditing.value = false;
  form.value = {
    id: null,
    title: '',
    amount: '',
    category: '',
    date: new Date().toISOString().split('T')[0]
  };
};

watch(() => props.expenseToEdit, (newVal) => {
  if (newVal) {
    isEditing.value = true;
    form.value = { ...newVal };
  } else {
    resetForm();
  }
}, { immediate: true });

const handleSubmit = () => {
  if (isEditing.value) {
    emit('update-expense', { ...form.value });
  } else {
    emit('add-expense', {
      ...form.value,
      id: Date.now().toString()
    });
  }
  resetForm();
};

const cancelEdit = () => {
  emit('cancel-edit');
  resetForm();
};
</script>

<style scoped>
.premium-form-card {
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 24px;
  border: 1px solid rgba(255, 255, 255, 0.4);
  box-shadow: 0 20px 40px -10px rgba(0,0,0,0.1);
}

.icon-circle {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
}

.form-title {
  color: #111827;
  letter-spacing: -0.02em;
}

.modern-input-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.modern-label {
  font-size: 0.85rem;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding-left: 4px;
}

.modern-input {
  width: 100%;
  padding: 14px 16px;
  background-color: #f9fafb;
  border: 2px solid transparent;
  border-radius: 12px;
  font-size: 1rem;
  color: #111827;
  transition: all 0.3s ease;
  outline: none;
}

.modern-input:focus {
  background-color: #fff;
  border-color: #4f46e5;
  box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.1);
}

.input-with-icon {
  position: relative;
}

.currency-icon {
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  font-weight: 600;
  color: #6b7280;
  font-size: 1.1rem;
  pointer-events: none;
}

/* Category Grid selector */
.category-selector {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.category-radio {
  cursor: pointer;
}

.category-radio input {
  display: none;
}

.category-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 8px;
  background-color: #f9fafb;
  border: 2px solid transparent;
  border-radius: 16px;
  transition: all 0.2s ease;
  color: #6b7280;
}

.category-btn i {
  font-size: 1.5rem;
}

.category-btn span {
  font-size: 0.8rem;
  font-weight: 600;
}

.category-radio input:checked + .category-btn {
  background-color: #fff;
  transform: scale(1.05);
  box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1);
}

.category-radio input:checked + .cat-primary { border-color: #0d6efd; color: #0d6efd; }
.category-radio input:checked + .cat-warning { border-color: #ffc107; color: #ffc107; }
.category-radio input:checked + .cat-info { border-color: #0dcaf0; color: #0dcaf0; }
.category-radio input:checked + .cat-danger { border-color: #dc3545; color: #dc3545; }
.category-radio input:checked + .cat-success { border-color: #198754; color: #198754; }
.category-radio input:checked + .cat-secondary { border-color: #6c757d; color: #6c757d; }

.submit-btn {
  background: linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%);
  border: none;
  font-size: 1.1rem;
  box-shadow: 0 8px 20px -6px rgba(79, 70, 229, 0.6);
  transition: all 0.3s ease;
}

.submit-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 25px -6px rgba(79, 70, 229, 0.8);
}

.submit-btn:active {
  transform: translateY(0);
}
</style>

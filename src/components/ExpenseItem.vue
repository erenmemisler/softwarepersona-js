<template>
  <div class="expense-item-card mb-3 p-4 bg-white shadow-sm d-flex align-items-center justify-content-between">
    <div class="d-flex align-items-center gap-4">
      <!-- Icon representation of category -->
      <div class="category-icon" :class="getCategoryIconClass(expense.category)">
        <i :class="getCategoryIcon(expense.category)"></i>
      </div>
      <div>
        <h5 class="mb-1 fw-bold text-dark item-title">{{ expense.title }}</h5>
        <div class="d-flex align-items-center gap-3 text-muted small fw-medium">
          <span><i class="bi bi-calendar3 me-1"></i>{{ formatDate(expense.date) }}</span>
          <span class="badge rounded-pill" :class="getCategoryBadgeClass(expense.category)">
            {{ expense.category }}
          </span>
        </div>
      </div>
    </div>
    
    <div class="d-flex align-items-center gap-4">
      <div class="text-end">
        <h4 class="mb-0 fw-bold expense-amount">₺{{ Number(expense.amount).toFixed(2) }}</h4>
      </div>
      <div class="action-buttons d-flex gap-2">
        <button type="button" class="btn btn-icon btn-light text-primary" @click="$emit('edit', expense)" title="Düzenle">
          <i class="bi bi-pencil-fill"></i>
        </button>
        <button type="button" class="btn btn-icon btn-light text-danger" @click="$emit('delete', expense.id)" title="Sil">
          <i class="bi bi-trash3-fill"></i>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  expense: {
    type: Object,
    required: true
  }
});

defineEmits(['edit', 'delete']);

const formatDate = (dateString) => {
  if (!dateString) return '';
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('tr-TR', options);
};

const categoryMap = {
  'Barınma': { icon: 'bi-house-heart-fill', colorClass: 'primary' },
  'Gıda': { icon: 'bi-basket2-fill', colorClass: 'warning' },
  'Ulaşım': { icon: 'bi-car-front-fill', colorClass: 'info' },
  'Faturalar': { icon: 'bi-lightning-charge-fill', colorClass: 'danger' },
  'Eğlence': { icon: 'bi-controller', colorClass: 'success' },
  'Diğer': { icon: 'bi-box-seam-fill', colorClass: 'secondary' }
};

const getCategoryIcon = (category) => {
  return categoryMap[category]?.icon || 'bi-tag-fill';
};

const getCategoryIconClass = (category) => {
  const color = categoryMap[category]?.colorClass || 'secondary';
  return `text-${color} bg-${color}-subtle`;
};

const getCategoryBadgeClass = (category) => {
  const color = categoryMap[category]?.colorClass || 'secondary';
  return `bg-${color}-subtle text-${color}-emphasis border border-${color}-subtle`;
};
</script>

<style scoped>
.expense-item-card {
  border-radius: 20px;
  border: 1px solid rgba(0,0,0,0.03);
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
}

.expense-item-card:hover {
  transform: translateY(-4px) scale(1.01);
  box-shadow: 0 15px 30px -5px rgba(0,0,0,0.08) !important;
  border-color: rgba(0,0,0,0.05);
}

.category-icon {
  width: 56px;
  height: 56px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
}

.item-title {
  font-size: 1.15rem;
  letter-spacing: -0.01em;
}

.expense-amount {
  font-family: 'Inter', sans-serif;
  letter-spacing: -0.03em;
  color: #1f2937;
}

.btn-icon {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  background-color: #f3f4f6;
  transition: all 0.2s ease;
}

.btn-icon:hover {
  transform: translateY(-2px);
  filter: brightness(0.95);
}

.btn-icon:active {
  transform: translateY(0);
}
</style>

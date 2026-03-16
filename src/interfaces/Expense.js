export class Expense {
  /**
   * @param {string} id
   * @param {string} title
   * @param {number} amount
   * @param {string} category
   * @param {string} date
   */
  constructor(id, title, amount, category, date) {
    this.id = id;
    this.title = title;
    this.amount = amount;
    this.category = category;
    this.date = date;
  }
}

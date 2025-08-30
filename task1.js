class Product {
    static productCount = 0
  
    constructor(name, price) {
      Product.productCount += 1
      this.id = Product.productCount
      this.name = name
      this.price = price
    }
  
    totalPrice() {
      return this.price
    }
  }
  
  class CareProduct extends Product {
    constructor(name, price, warrantyPeriod) {
      super(name, price)
      this.warrantyPeriod = warrantyPeriod
    }
  
    totalPrice() {
      let discount = 0
  
      if (this.warrantyPeriod <= 5 && this.warrantyPeriod >= 1) {
        discount = this.warrantyPeriod * 0.10
      }
  
      return this.price * (1 - discount)
    }
  }
const p1 = new Product("Stol", 100);
console.log(`${p1.name} narxi: ${p1.totalPrice()} so'm`)

const cp1 = new CareProduct("Kir yuvish mashinasi", 2000, 3)
console.log(`${cp1.name} narxi: ${cp1.totalPrice()} so'm`)

const cp2 = new CareProduct("Muzlatkich", 3000, 1);
console.log(`${cp2.name} narxi: ${cp2.totalPrice()} so'm`)

console.log(`Mahsulotlar soni: ${Product.productCount}`)

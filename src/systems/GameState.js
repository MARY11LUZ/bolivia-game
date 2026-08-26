// Sistema central del estado del juego
class GameState {
  constructor() {
    this.money = 100
    this.hunger = 100
    this.hour = 8
    this.day = 1
    this.location = 'ElPrado'
    this.working = false
    this.shopping = false
    this.danger = false
    this.reputation = 0
    this.inventory = []
    this.temperature = 15 // En La Paz varía según hora
    this.isDayTime = true
  }

  updateHour(newHour) {
    this.hour = newHour % 24
    this.isDayTime = this.hour >= 6 && this.hour < 20
    this.danger = this.hour >= 20 || this.hour < 6
    this.updateTemperature()
  }

  updateTemperature() {
    // La Paz tiene clima frío - varía según hora
    const baseTemp = 12
    const variation = Math.sin((this.hour - 6) * Math.PI / 12) * 5
    this.temperature = baseTemp + variation
  }

  addMoney(amount) {
    this.money += amount
  }

  removeMoney(amount) {
    if (this.money >= amount) {
      this.money -= amount
      return true
    }
    return false
  }

  addHunger(amount) {
    this.hunger = Math.min(100, this.hunger + amount)
  }

  removeHunger(amount) {
    this.hunger = Math.max(0, this.hunger - amount)
  }

  addReputation(amount) {
    this.reputation += amount
  }

  addToInventory(item) {
    this.inventory.push(item)
  }

  removeFromInventory(itemName) {
    const index = this.inventory.findIndex(item => item.name === itemName)
    if (index > -1) {
      this.inventory.splice(index, 1)
      return true
    }
    return false
  }
}

export default GameState
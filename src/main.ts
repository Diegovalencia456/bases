// Enum para los tipos de combustible

enum FuelType {
  Gasolina,
  Diesel,
  Electrico
}

// Interfaz que define la información básica de un vehículo

interface VehicleInfo {
  marca: string
  modelo: string
  año: number
  tipoCombustible: FuelType
}

// Clase abstracta base para todos los vehículos

abstract class Vehicle {
  protected info: VehicleInfo
  protected kilometers: number = 0

  constructor(info: VehicleInfo) {
    this.info = info
  }

  // Métodos abstractos que las clases hijas deben implementar

  abstract start(): void
  abstract stop(): void

  // Método que simula conducir y aumenta los kilómetros

  drive(distance: number): void {
    this.kilometers += distance
    console.log(`${this.info.marca} ${this.info.modelo} ha recorrido ${distance} km.`)
  }

  // Método que retorna la información del vehículo

  getInfo(): string {
    return `Marca: ${this.info.marca}, Modelo: ${this.info.modelo}, Año: ${this.info.año}, Tipo: ${FuelType[this.info.tipoCombustible]}, Kilómetros: ${this.kilometers}`
  }
}

// Clase Car que hereda de Vehicle

class Car extends Vehicle {
  start(): void {
    console.log(`El carro ${this.info.marca} ${this.info.modelo} ha sido encendido.`)
  }

  stop(): void {
    console.log(`El carro ${this.info.marca} ${this.info.modelo} ha sido apagado.`)
  }
}

// Clase Truck que hereda de Vehicle

class Truck extends Vehicle {
  start(): void {
    console.log(`El camión ${this.info.marca} ${this.info.modelo} ha sido encendido.`)
  }

  stop(): void {
    console.log(`El camión ${this.info.marca} ${this.info.modelo} ha sido apagado.`)
  }

  // Metodo adicional para cargar peso

  loadCargo(weight: number): void {
    console.log(`El camión ${this.info.marca} ha cargado ${weight} kg de peso.`)
  }
}

// Función asincrona que simula un viaje

async function simulateTrip(vehicle: Vehicle, distance: number, time: number): Promise<void> {
  console.log(`Iniciando viaje con ${vehicle.getInfo()}`)
  vehicle.start()

  // Espera simulada usando Promise y setTimeout

  await new Promise(resolve => setTimeout(resolve, time))

  vehicle.drive(distance)
  vehicle.stop()
  console.log(`El viaje con ${vehicle.getInfo()} ha finalizado después de recorrer ${distance} km.`)
}

// Pruebas

const miCarro = new Car({
  marca: "Toyota",
  modelo: "TXL",
  año: 2020,
  tipoCombustible: FuelType.Gasolina
})

const miCamion = new Truck({
  marca: "Volvo",
  modelo: "FH16",
  año: 2022,
  tipoCombustible: FuelType.Diesel
})

// Ejecución de los viajes

simulateTrip(miCarro, 120, 2000)
simulateTrip(miCamion, 200, 3000)
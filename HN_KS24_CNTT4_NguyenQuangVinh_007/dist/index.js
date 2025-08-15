"use strict";
class Vehicle {
    constructor(type, rentalPricePerDay) {
        this.id = Vehicle.nextId++;
        this.type = type;
        this.rentalPricePerDay = rentalPricePerDay;
        this.isAvailable = true;
    }
    rent() { this.isAvailable = false; }
    returnVehicle() { this.isAvailable = true; }
}
Vehicle.nextId = 1;
class Car extends Vehicle {
    calculateRentalCost(days) { return this.rentalPricePerDay * days; }
    getFeatures() { return ["Điều hòa", "GPS dẫn đường"]; }
    getInsurancePolicy() { return "Bảo hiểm toàn diện, miễn thường $500"; }
}
class Motorcycle extends Vehicle {
    calculateRentalCost(days) { return this.rentalPricePerDay * days; }
    getFeatures() { return ["Mũ bảo hiểm đi kèm"]; }
    getInsurancePolicy() { return "Bảo hiểm trách nhiệm dân sự cơ bản"; }
}
class Truck extends Vehicle {
    calculateRentalCost(days) { return this.rentalPricePerDay * days; }
    getFeatures() { return ["Thùng hàng lớn", "Bửng nâng thủy lực"]; }
    getInsurancePolicy() { return "Bảo hiểm hàng hóa và phương tiện thương mại"; }
}
class Customer {
    constructor(name, email, phone) {
        this.id = Customer.nextId++;
        this.name = name;
        this.email = email;
        this.phone = phone;
    }
    getDetails() {
        return `ID: ${this.id}, Tên: ${this.name}, Email: ${this.email}, SĐT: ${this.phone}`;
    }
}
Customer.nextId = 1;
class Rental {
    constructor(customer, vehicle, days) {
        this.rentalId = Rental.nextId++;
        this.customer = customer;
        this.vehicle = vehicle;
        this.days = days;
        this.totalCost = vehicle.calculateRentalCost(days);
    }
    getDetails() {
        return `HĐ: ${this.rentalId}, KH: ${this.customer.name}, Xe: ${this.vehicle.type}, Ngày: ${this.days}, Tổng: ${this.totalCost}`;
    }
}
Rental.nextId = 1;
class RentalAgency {
    constructor() {
        this.vehicles = [];
        this.customers = [];
        this.rentals = [];
    }
    addVehicle(vehicle) { this.vehicles.push(vehicle); }
    addCustomer(name, email, phone) {
        const c = new Customer(name, email, phone);
        this.customers.push(c);
        return c;
    }
    rentVehicle(customerId, vehicleId, days) {
        const c = this.customers.find(c => c.id === customerId);
        const v = this.vehicles.find(v => v.id === vehicleId && v.isAvailable);
        if (c && v) {
            v.rent();
            const r = new Rental(c, v, days);
            this.rentals.push(r);
            return r;
        }
        return null;
    }
    returnVehicle(vehicleId) {
        const v = this.vehicles.find(v => v.id === vehicleId);
        if (v)
            v.returnVehicle();
    }
    listAvailableVehicles() {
        return this.vehicles.filter(v => v.isAvailable);
    }
    listCustomerRentals(customerId) {
        return this.rentals.filter(r => r.customer.id === customerId);
    }
    calculateTotalRevenue() {
        return this.rentals.reduce((sum, r) => sum + r.totalCost, 0);
    }
}
const agency = new RentalAgency();
while (true) {
    const choice = prompt("1. Thêm khách hàng\n" +
        "2. Thêm phương tiện\n" +
        "3. Thuê xe\n" +
        "4. Trả xe\n" +
        "5. Danh sách xe còn trống\n" +
        "6. Danh sách hợp đồng của khách hàng\n" +
        "7. Tính và hiển thị tổng doanh thu\n" +
        "0. Thoát");
    if (choice === "0")
        break;
    if (choice === "1") {
        const name = prompt("Tên khách hàng:") || "";
        const email = prompt("Email:") || "";
        const phone = prompt("Số điện thoại:") || "";
        const c = agency.addCustomer(name, email, phone);
        alert("Đã thêm: " + c.getDetails());
    }
    else if (choice === "2") {
        const type = prompt("Loại xe (Car/Motorcycle/Truck):") || "";
        const price = parseFloat(prompt("Giá thuê/ngày:") || "0");
        let v;
        if (type.toLowerCase() === "car")
            v = new Car("Car", price);
        else if (type.toLowerCase() === "motorcycle")
            v = new Motorcycle("Motorcycle", price);
        else
            v = new Truck("Truck", price);
        agency.addVehicle(v);
        alert("Đã thêm xe ID: " + v.id);
    }
    else if (choice === "3") {
        const cid = parseInt(prompt("ID khách hàng:") || "0");
        const vid = parseInt(prompt("ID xe:") || "0");
        const days = parseInt(prompt("Số ngày thuê:") || "0");
        const r = agency.rentVehicle(cid, vid, days);
        alert(r ? "Đã thuê: " + r.getDetails() : "Thuê thất bại");
    }
    else if (choice === "4") {
        const vid = parseInt(prompt("ID xe trả:") || "0");
        agency.returnVehicle(vid);
        alert("Xe đã được trả");
    }
    else if (choice === "5") {
        const list = agency.listAvailableVehicles();
        alert(list.map(v => `ID: ${v.id}, Loại: ${v.type}, Giá: ${v.rentalPricePerDay}`).join("\n") || "Không có xe trống");
    }
    else if (choice === "6") {
        const cid = parseInt(prompt("ID khách hàng:") || "0");
        const list = agency.listCustomerRentals(cid);
        alert(list.map(r => r.getDetails()).join("\n") || "Không có hợp đồng");
    }
    else if (choice === "7") {
        alert("Tổng doanh thu: " + agency.calculateTotalRevenue());
    }
}

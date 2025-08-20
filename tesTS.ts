console.log("----------------------------------------------------------------------------------");
console.log("                                    NOMOR 1");
console.log("----------------------------------------------------------------------------------");

const employee = [
    {id: 1, name: "Alice", department: "Engineering", salary: 9000, rating: 5},
    {id: 2, name: "Bob", department: "HR", salary: 7000, rating: 3},
    {id: 3, name: "Charlie", department: "Engineering", salary: 8500, rating: 4},
    {id: 4, name: "Diana", department: "Sales", salary: 6000, rating: 5},
    {id: 5, name: "Ethan", department: "Engineering", salary: 10000, rating: 2}
];

console.table(employee);

console.log("Get names in uppercase.");
const upperCase = employee.map(
    employee => {
        const upperCasedName = employee.name.toUpperCase();
        return upperCasedName;
    }
);

console.table(upperCase);

console.log("Filter employees with salary > 8000 and rating ≥ 4.");
const salaryRating = employee
    .filter(
        employee => {
            const salaryFilter = employee.salary > 8000;
            const ratingFilter = employee.rating >= 4;
            return salaryFilter && ratingFilter;
        }
    );

console.table(salaryRating);

console.log("Find the first employee in Engineering with rating = 5.");
const bestemployee = employee
    .find(
        employee => {
            const bestRating = employee.rating === 5;
            return bestRating;
        }
    );

console.table(bestemployee);

console.log("----------------------------------------------------------------------------------");
console.log("                                    NOMOR 2");
console.log("----------------------------------------------------------------------------------");


const library = [
    {isbn: 111, title: "1994", author: "George Orwell", year: 1949, available: true},
    {isbn: 222, title: "The Hobbit", author: "J.R.R. Tolkien", year: 1937, available: false},
    {isbn: 333, title: "Sapiens", author: "Yuval N. Harari", year: 2011, available: true},
    {isbn: 444, title: "Animal Farm", author: "George Orwell", year: 1945, available: true},
    {isbn: 555, title: "Harry Potter", author: "J.K. Rowling", year: 1997, available: false}
];

console.table(library);

console.log("Append '(Serial)' to titles published before 2000 exp. “Serial The Hobbit”.");
library.forEach(buku => {
    if (buku.year < 2000) {
        buku.title = `(Serial) ${buku.title}`;
    }
});

console.table(library);

console.log("Filter available books by George Orwell.");
const booksGeorgeOrwell = library
    .filter(
        library => {
            const booksBy = library.author === "George Orwell";
            return booksBy;
        }
    );

console.table(booksGeorgeOrwell);

console.log("Find the first unavailable book.");
const unavailableBook = library
    .filter(
        library => {
            const ThisUnavailable = library.available === false;
            return ThisUnavailable;
        }
    );

console.table(unavailableBook);

console.log("----------------------------------------------------------------------------------");
console.log("                                    NOMOR 3");
console.log("----------------------------------------------------------------------------------");

const onlineCourses = [
    {id: 1, title: "JavaScript Mastery", category: "Programming", students: 6000, rating: 4.8},
    {id: 2, title: "UI/UX Basics", category: "Design", students: 2000, rating: 4.2},
    {id: 3, title: "React Advanced", category: "Programming", students: 4500, rating: 4.6},
    {id: 4, title: "Digital Marketing", category: "Marketing", students: 3500, rating: 4.0},
    {id: 5, title: "TypeScript Complete", category: "Programming", students: 2500, rating: 4.9}
];

console.table(onlineCourses);

console.log("Map titles into 'Title (Rating)'.");
const mapTitles = onlineCourses
    .map(
        onlineCourses => {
            const { title, rating } = onlineCourses;
            const formatted = `${title} (${rating})`;
            return formatted;
        }
    );

    console.table(mapTitles);

console.log("Filter Programming courses with rating ≥ 4.5.");
const ratingCourses = onlineCourses
    .filter(
        onlineCourses => {
            const whenRating = onlineCourses.rating >= 4.5;
            return whenRating;
        }
    );

console.table(ratingCourses);

console.log("Find the first course with > 5000 students.");
const fiveThousandStudents = onlineCourses
    .find(
        onlineCourses => {
            const moreThanFiveThousand = onlineCourses.students > 5000;
            return moreThanFiveThousand;
        }
    );

console.table(fiveThousandStudents);

console.log("----------------------------------------------------------------------------------");
console.log("                                    NOMOR 4");
console.log("----------------------------------------------------------------------------------");

const flightTickets =  [
    {id: 1, arline: "AirAsia", destination: "Bangkok", price: 300, available: true},
    {id: 2, arline: "Japan Airlines", destination: "Tokyo", price: 1200, available: true},
    {id: 3, arline: "Garuda", destination: "Jakarta", price: 450, available: false},
    {id: 4, arline: "Singapore Airlines", destination: "Singapore", price: 350, available: true},
    {id: 5, arline: "ANA", destination: "Tokyo", price: 800, available: true}
];

console.table(flightTickets);

console.log("Map into 'Airline - Destination ($Price)'.");
const airlinesPrice = flightTickets
    .map(
        flightTickets => {
            const { arline, destination, price } = flightTickets;
            const formatted = `${arline} - ${destination} (${price})`;
            return formatted;
        }
    );

console.table(airlinesPrice);

console.log("Filter flights < $500 and available.");
const availableFlights = flightTickets
    .filter(
        flightTickets => {
            const priceLessThan = flightTickets.price < 500;
            const availables = flightTickets.available === true;
            return priceLessThan && availables;
        }
    );

console.table(availableFlights);

console.log("Find the first flight to Tokyo.");
const flightToTokyo = flightTickets
    .find(
        flightTickets => {
            const tokyoBolo = flightTickets.destination === "Tokyo";
            return tokyoBolo;
        }
    );

console.table(flightToTokyo);

console.log("----------------------------------------------------------------------------------");
console.log("                                    NOMOR 5");
console.log("----------------------------------------------------------------------------------");

const eCommerce = [
    {id: 1, name: "Laptop", category: "Electronics", price: 1500, discount: 10, inStock: true},
    {id: 2, name: "Shoes", category: "Fashion", price: 80, discount: 20, inStock: false},
    {id: 3, name: "Smartphone", category: "Electronics", price: 900, discount: 15, inStock: false},
    {id: 4, name: "Book", category: "Education", price: 40, discount: 0, inStock: true},
    {id: 5, name: "Headphones", category: "Electronics", price: 200, discount: 5, inStock: true}
];


console.table(eCommerce);

console.log("Map to { name, finalPrice } (after discount)");
const afterDiscount = eCommerce
    .map(
        eCommerce => {
            const { name, price, discount } = eCommerce;
            const finalPrice = price - (price * discount) / 100;
            return { name, price, discount, finalPrice, inStock: eCommerce.inStock };
        }
    );

console.table(afterDiscount);

console.log("Filter products in stock and final price > $100.");
const inStockItems = afterDiscount
    .filter(
        eCommerce => {
            const inStock = eCommerce.finalPrice > 100 && eCommerce.inStock === true;
            return inStock;
        }
    );

console.table(inStockItems);

console.log("Find the first product in category Electronics.");
const categoryElectronics = eCommerce
    .find(
        eCommerce => {
            const isElectronics = eCommerce.category === "Electronics";
            return isElectronics;
        }
    );

console.table(categoryElectronics);


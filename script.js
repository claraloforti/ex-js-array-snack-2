const books = [
    {
        title: "React Billionaire",
        pages: 250,
        author: {
            name: 'Alice',
            age: 35
        },
        available: false,
        price: '101€',
        tags: ['advanced', 'js', 'react', 'senior']
    },
    {
        title: "Advanced JS",
        pages: 500,
        author: {
            name: 'Bob',
            age: 20
        },
        available: true,
        price: '25€',
        tags: ['advanced', 'js', 'mid-senior']
    },
    {
        title: "CSS Secrets",
        pages: 320,
        author: {
            name: 'Alice',
            age: 17
        },
        available: true,
        price: '8€',
        tags: ['html', 'css', 'junior']
    },
    {
        title: "HTML Mastery",
        pages: 200,
        author: {
            name: 'Charlie',
            age: 50
        },
        available: false,
        price: '48€',
        tags: ['html', 'advanced', 'junior', 'mid-senior']
    },
];

// SNACK 1 - Filtra e Modifica
const longBooks = books.filter(book => book.pages > 300);

const longBooksTitles = longBooks.map(book => book.title);

longBooksTitles.forEach(title => {
    console.log(title);
});

// SNACK 2 - Il primo libro scontato
const availableBooks = books.filter(book => book.available);

const discountedBooks = availableBooks.map(book => {
    const discountedPrice = parseFloat(book.price) * 0.8;
    return {
        ...book,
        price: `${discountedPrice.toFixed(2)}€`
    };
});
console.log("Libri scontati:", discountedBooks);

const fullPricedBook = discountedBooks.find(book => {
    const discountedPrice = parseFloat(book.price);
    return discountedPrice % 1 === 0;
})
console.log("Il primo libro scontato con prezzo intero:", fullPricedBook);


// SNACK 3 - Ordinare gli Autori
const authors = books.map(book => {
    return book.author;
});
console.log("Autori:", authors);

const areAuthorsAdults = authors.every(author => {
    return author.age >= 18;
})
console.log("Sono tutti maggiorenni?", areAuthorsAdults);

authors.sort((a, b) => {
    if (areAuthorsAdults) {
        return a.age - b.age;
    } else {
        return b.age - a.age;
    }
});
console.log("Autori ordinati per età:", authors);

// SNACK 4 - Calcola l’età media
const ages = authors.map(author => {
    return author.age;
});
console.log("Età degli autori:", ages);

const agesSum = ages.reduce((acc, age) => {
    return acc + age;
}, 0);
const averageAge = agesSum / ages.length;
console.log("Età media:", averageAge);

// SNACK 5 (Bonus) - Raccogli i libri
const ids = [2, 13, 7, 21, 19];

async function getBooks(ids) {

    const baseUrl = `http://localhost:3333/books/`;

    const bookPromises = ids.map(id => fetch(`${baseUrl}${id}`).then(res => res.json()));

    const books = await Promise.all(bookPromises);

    return books;
}

getBooks(ids).then(books => console.log("Array libri con id:", books));

// SNACK 6 (Bonus) - Ordina i libri
const areThereAvailableBooks = books.some(book => book.available);
console.log("Almeno un libro è disponibile?", areThereAvailableBooks);

const booksByPrice = [...books].sort((a, b) => {
    const priceA = parseFloat(a.price.replace('€', ''));
    const priceB = parseFloat(b.price.replace('€', ''));
    return priceA - priceB;
});
console.log("Libri ordinati per prezzo:", booksByPrice);

booksByPrice.sort((a, b) => {
    return a.available === b.available ? 0 : a.available ? -1 : 1;
});
console.log("Libri disponibili prima:", booksByPrice);

// SNACK 7 (Bonus) - Analizza i tag
const tagCounts = books.reduce((acc, book) => {
    book.tags.forEach(tag => {
        if (acc[tag]) {
            acc[tag]++;
        } else {
            acc[tag] = 1;
        }
    });
    return acc;
}, {});

console.log("Per ogni tag quante volte è stato usato:", tagCounts);
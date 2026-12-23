
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #f4f7f8;
}

.navbar {
    background: #064e3b;
    color: white;
    padding: 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 15px;
}

.navbar ul {
    display: flex;
    list-style: none;
    gap: 20px;
}

.navbar a {
    color: white;
    text-decoration: none;
}

.search-box {
    display: flex;
    gap: 8px;
}

.search-box input {
    padding: 10px;
    border-radius: 5px;
    border: none;
}

button {
    padding: 10px 15px;
    border: none;
    border-radius: 5px;
    background: #10b981;
    color: white;
    cursor: pointer;
}

button:hover {
    background: #059669;
}

.hero {
    background: #0f766e;
    color: white;
    text-align: center;
    padding: 70px 20px;
}

.hero h1 {
    font-size: 38px;
    margin-bottom: 15px;
}

.results {
    max-width: 1100px;
    margin: 35px auto;
    padding: 20px;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 25px;
}

.card {
    background: white;
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.card img {
    width: 100%;
    height: 220px;
    object-fit: cover;
}

.card-content {
    padding: 20px;
}

.card h2 {
    margin-bottom: 10px;
    color: #064e3b;
}

.card p {
    line-height: 1.6;
}

.message {
    text-align: center;
    grid-column: 1 / -1;
    padding: 20px;
}

@media (max-width: 700px) {
    .navbar {
        flex-direction: column;
    }

    .search-box {
        flex-wrap: wrap;
    }

    .hero h1 {
        font-size: 28px;
    }
}

const pool = require('./pool');

async function selectCategory(id) {
    const { rows } = await pool.query("SELECT * FROM categories WHERE id = $1", [id]);
    return rows;
}

async function selectProduct(id) {
    const { rows } = await pool.query("SELECT * FROM items WHERE id = $1", [id]);
    return rows;
}

async function selectCategories() {
    const { rows } = await pool.query("SELECT * FROM categories");
    return rows;
}

async function selectProducts(category) {
    const { rows } = await pool.query("SELECT * FROM items WHERE category = $1", [category]);
    return rows;
}

async function insertCategory(name, description) {
    await pool.query("INSERT INTO categories (name, description) VALUES ($1, $2)", [name, description]);
}

async function insertProduct(name, description, price, category) {
    await pool.query("INSERT INTO items (name, description, price, category) VALUES ($1, $2, $3, $4)", [name, description, price, category]);
}

async function updateCategory(id, name, description) {
    await pool.query("UPDATE categories SET name = $1, description = $2 WHERE id = $3", [name, description, id]);
}

async function updateProduct(name, description, price, category) {
    await pool.query(`
        UPDATE categories 
        SET name = $1, 
            description = $2,
            price = $3,
            category = $4
        WHERE id = $5`
        , [name, description, price, category, id]);
}

async function deleteCategory(id) {
    await pool.query("DELETE FROM categories WHERE id = $1", [id]);
}

async function deleteProduct(id) {
    await pool.query("DELETE FROM items WHERE id = $1", [id]);
}

module.exports = {
    selectCategories,
    selectProduct,
    selectCategories,
    selectProducts,
    insertCategory,
    insertProduct,
    updateCategory,
    updateProduct,
    deleteCategory,
    deleteProduct,
}

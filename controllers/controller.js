const express = require('express');
const db = require('../models/queries');

async function indexGet(req, res) {
    //const messages = await db.selectAllMessages();
    res.render("index"); //, {messages: messages});
}

async function categoryIdGet(req, res) {
    const id = req.params.id;
    const category = await db.selectCategory(id);
    res.render("category",{ category })
}

async function prdouctIdGet(req, res) {
    const id = req.params.id;
    const product = await db.selectProduct(id);
    res.render("product",{ product })
}

async function categoriesGet(req, res) {
    const categories = await db.selectCategories();
    res.render("categories",{ categories })
}

async function productsGet(req, res) {
    const category = req.query.category;
    const products = await db.selectProducts(category);
    res.render("products",{ products })
}

async function categoryNewPost(req, res) {
    const { name, description } = req.body;
    await db.insertCategory(name, description);
    res.redirect('/categories');
}

async function productNewPost(req, res) {
    const { name, description, price, category } = req.body;
    await db.inserProduct(name, description, price, category);
    res.redirect('/products');
}

async function categoryUpdatePost(req, res) {
    const { id, name, description } = req.body;
    await db.updateCategory(id, name, description);
    res.redirect('/categories');
}

async function productUpdatePost(req, res) {
    const { id, name, description, price, category } = req.body;
    await db.updateProduct(id, name, description, price, category);
    res.redirect('/products');
}

async function categoryDeletePost(req, res) {
    const id = req.body.id;
    await db.deleteCategory(id);
    res.redirect('/categories');
}

async function productDeletePost(req, res) {
    const id = req.body.id;
    await db.deleteProduct(id);
    res.redirect('/');
}

module.exports = {
    indexGet,
    categoryIdGet,
    categoriesGet,
    prdouctIdGet,
    productsGet,
    categoryNewPost,
    categoryUpdatePost,
    categoryDeletePost,
    productNewPost,
    productUpdatePost,
    productDeletePost,
}

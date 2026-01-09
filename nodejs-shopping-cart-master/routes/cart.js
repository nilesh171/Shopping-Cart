const express = require('express');
const router = express.Router();

const Cart = require('../models/cart');
const Product = require('../models/product');

/* =====================
   ADD TO CART
===================== */

router.get('/cart/add-to-cart/:id', async function (req, res) {
  try {
    const productId = req.params.id;
    const cart = new Cart(req.session.cart ? req.session.cart : {});

    const product = await Product.findById(productId);
    if (!product) {
      return res.redirect('/');
    }

    cart.add(product, product.id);
    req.session.cart = cart;
    console.log(req.session.cart);

    res.redirect('/');
  } catch (err) {
    res.redirect('/');
  }
});

/* =====================
   REDUCE ITEM
===================== */

router.get('/cart/reduce/:id', function (req, res) {
  const productId = req.params.id;
  const cart = new Cart(req.session.cart ? req.session.cart : {});
  cart.reduceByOne(productId);
  req.session.cart = cart;
  res.redirect('/cart');
});

/* =====================
   REMOVE ITEM
===================== */

router.get('/cart/remove/:id', function (req, res) {
  const productId = req.params.id;
  const cart = new Cart(req.session.cart ? req.session.cart : {});
  cart.removeItem(productId);
  req.session.cart = cart;
  res.redirect('/cart');
});

/* =====================
   VIEW CART
===================== */

router.get('/cart', function (req, res) {
  if (!req.session.cart) {
    return res.render('shop/cart', { products: null });
  }

  const cart = new Cart(req.session.cart);
  return res.render('shop/cart', {
    products: cart.generateArray(),
    totalPrice: cart.totalPrice,
  });
});

module.exports = router;

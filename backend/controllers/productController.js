const { Product } = require("../Model/Product");

const { User } = require("../Model/User");

// 1.get all products
const getAllProducts = async(req, res) => {
    try {
        const products = await Product.find()
        return res.status(200).json({
            message: "Product fecthed successfully",
            products
        })
    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        })
    }
}

// 2.get my products
const getMyProducts = async(req, res) => {
    try {
        const user = await User.findOne({ email: req.user.email })
        if (!user) {
            return res.status(400).json({
                message: "User not found"
            })
        }
        const products = await Product.find({ user: user._id })
        return res.status(200).json({
            message: "My product fecthed successfully",
            products
        })
    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        })
    }
}

// 3.get product by id
const getProductById = async(req, res) => {
    try {
        let (id) = req.params
        const product = await Product.findById(id)
        if (!product) {
            return res.status(400).json({
                message: "Product not found"
            })
        }
        return res.status(200).json({
            message: "Product found",
            product
        })
    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        })
    }
}

// 4.add product
const addProducts = async(req, res) => {
    try {
        let { name, price, image, brand, stock, description } = req.body
        if (!name || !price || !image || !description) {
            return res.status(400).json({
                message: "All fields are required"
            })
        }
        let user = await User.findOne({ email: req.user.email })
        const product = await Product.create({
            name,
            image,
            stock,
            brand,
            price,
            description,
            user: user._id
        })
        return res.status(200).json({
            message: "Product created successfully",
            product
        })
    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        })
    }
}

// 5.update product
const updateProduct = async(req, res) => {
    try {
        let { name, price, image, brand, stock, description } = req.body
        let { id } = res.params
        let product = await Product.findById(id)
        if (!product) {
            return res.status(400).json({
                message: "Product not found"
            })
        }
        const user = await User.findOne({ email: req.user.email })
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }
        if (!product.user || !product.user.toString() !== user._id.toString()) {
            return res.status(403).json({
                message: "Forbiden: you are not own this product"
            })
        }
        product.name = name !== undefined ? name : product.name
        product.description = description !== undefined ? description : product.description
        product.brand = brand !== undefined ? brand : product.brand
        product.price = price !== undefined ? price : product.price
        product.image = image !== undefined ? image : product.image
        product.stock = stock !== undefined ? stock : product.stock

        await product.save()
        return res.status(200).json({
            message: "Product update successfully",
            product
        })
    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        })
    }
}

// 6.delete
const deleteProduct = async(req, res) => {
    try {
        let { id } = res.params
        let product = await Product.findById(id)
        if (!product) {
            return res.status(400).json({
                message: "Product not found"
            })
        }
        const user = await User.findOne({ email: req.user.email })
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }
        if (!product.user || !product.user.toString() !== user._id.toString()) {
            return res.status(403).json({
                message: "Forbiden: you are not own this product"
            })
        }
        await product.findByIdAndDelete(id)
        return res.status(200).json({
            message: "Product deleted successfully"
        })
    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        })
    }
}

// 7.Like and Dislike Product
const toggleLikeProduct = async(req, res) => {
    try {
        const { id } = req.params
        const product = await Product.findById(id)
        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            })
        }
        const user = await User.findOne({ email: req.user.email })
        if (!user) {
            return res.status(404).json({
                message: "Product not found"
            })
        }
        if (!product.likes) {
            product.likes = []
        }
        // if user likes already
        const index = product.likes.findIndex((id) => {
            return id.toString() === user._id.toString
        })
        if (index == -1) {
            product.likes.puch(user._id)
        } else {
            product.likes.splice(index, 1)
        }
        await product.save()
        return res.status(200).json({
            message: "Product like status toggled successfully",
            product
        })
    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        })
    }
}

// 8.add like product in wishlist
const getwishlistProduct = async(req, res) => {
    try {
        const user = await User.findOne({ email: req.user.email })
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }
        let products = await Product.find({ likes: user._id })
        return res.status(200).json({
            message: "Wishlist fetched successfully",
            products
        })
    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        })
    }
}

module.exports = {
    getAllProducts,
    getMyProducts,
    getProductById,
    addProducts,
    updateProduct,
    deleteProduct,
    toggleLikeProduct,
    getwishlistProduct
}
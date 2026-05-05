const cds = require('@sap/cds');

module.exports = cds.service.impl(async function() {
    const { Products, Orders } = this.entities;

    this.on('orderSubmit', async (req) => {
        const { product: productID, quantity } = req.data;

        if (!productID || !quantity || quantity <= 0) {
            return req.error(400, 'Invalid product ID or quantity');
        }

        // Fetch product and check stock
        const product = await SELECT.one.from(Products).where({ ID: productID });

        if (!product) {
            return req.error(404, `Product with ID ${productID} not found`);
        }

        if (product.stock < quantity) {
            return {
                message: `Insufficient stock for ${product.title}. Available: ${product.stock}`,
                success: false
            };
        }

        // Reduce stock
        await UPDATE(Products).set({ stock: product.stock - quantity }).where({ ID: productID });

        // Create order record
        await INSERT.into(Orders).entries({
            product_ID: productID,
            quantity: quantity,
            buyer: 'System'
        });

        return {
            message: `Order submitted successfully for ${quantity} unit(s) of ${product.title}`,
            success: true
        };
    });

    // Connect to external service
    const Northwind = await cds.connect.to('Northwind');

    // Example handler to fetch external products if needed
    this.on('READ', 'Products', async (req, next) => {
        console.log('Reading Products...');
        return next();
    });
});

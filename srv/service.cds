using { my.productmgmt as my } from '../db/schema';

service BookService {
    entity Products as projection on my.Products;
    entity Suppliers as projection on my.Suppliers;
    entity Orders as projection on my.Orders;

    action orderSubmit(product : Products:ID, quantity : Integer) returns {
        message : String;
        success : Boolean;
    };
}

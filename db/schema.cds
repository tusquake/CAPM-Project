namespace my.productmgmt;

using { managed, cuid } from '@sap/cds/common';

entity Products : cuid, managed {
    title       : String(111);
    description : String(1111);
    stock       : Integer;
    price       : Decimal(9,2);
    currency    : String(3);
    supplier    : Association to Suppliers;
}

entity Suppliers : cuid, managed {
    name    : String(111);
    email   : String(111);
    phone   : String(20);
    address : String(255);
    products : Association to many Products on products.supplier = $self;
}

entity Orders : cuid, managed {
    product  : Association to Products;
    quantity : Integer;
    buyer    : String(111);
}

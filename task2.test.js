
let product;
beforeEach(function() {
        product = new Product("Phone", 200);
    });
describe("Product class", () => {
  it("addStock should increase stock by given quantity", () => {
    product.addStock(10);
    expect(product.stock).toBe(10);
  });

  it("purchase should return false if quantity > stock", () => {
    product.addStock(2);
    const mockShipping = { processShipping: jasmine.createSpy() };
    expect(product.purchase(5, mockShipping)).toBe(false);
  });

  it("purchase should call processShipping and reduce stock if enough items", () => {
    product.addStock(5);
    const mockShipping = { processShipping: jasmine.createSpy().and.returnValue(true) };
    const result = product.purchase(3, mockShipping);
    expect(product.stock).toBe(2); 
    expect(mockShipping.processShipping).toHaveBeenCalledWith("Phone", 2);
    expect(result).toBe(true);
  });
});

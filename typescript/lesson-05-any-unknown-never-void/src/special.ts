function log(message: string): void {
  console.log(message);
}

function fail(message: string): never {
  throw new Error(message);
}

function checkPrice(price: number | undefined): number {
  if (price === undefined) fail("Price is missing");
  return price;
}

log(`Price: ${checkPrice(250)}`);

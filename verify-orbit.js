const S = 10n ** 30n
const C = 2501n * S / 10000n
let L = 0n, U = 0n
for (let n = 1; n <= 1000; n++) {
  L = L * L / S + C
  U = (U * U + S - 1n) / S + C
  if (L > 2n * S) {
    console.log(n, String(L), String(U))
    break
  }
  if (U > 2n * S) throw Error("Increase precision")
}

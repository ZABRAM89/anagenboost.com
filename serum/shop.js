// After launch approval, paste Shopify's public one-bottle cart permalink and set live to true.
(() => {
  const live = false;
  const checkout = "";
  if (!live || !/^https:\/\/[a-z0-9-]+\.myshopify\.com\/cart\/[1-9]\d*:1(\?.*)?$/.test(checkout)) return;

  const buy = document.querySelector("#purchase");
  if (!buy) {
    document.title = "Anagen Boost | Hair Density Serum";
    document.querySelector(".season").textContent = "Hair Density Serum";
    document.querySelector("section p").textContent = "Daily scalp care for fuller-looking hair.";
    document.querySelector(".meet").textContent = "Shop the serum →";
    document.querySelector("#waitlistForm").hidden = true;
    return;
  }

  document.querySelectorAll(".waitlist-form,.waitlist-note,.launch,.availability").forEach(el => el.hidden = true);
  const header = document.querySelector(".header-cta");
  header.href = "#purchase";
  header.textContent = "buy now";
  document.querySelector(".closing .wrap").innerHTML =
    '<h2>Hair Density Serum</h2><a class="action" href="#purchase">Choose quantity ↑</a>';
  const quantity = buy.querySelector("select");
  const link = buy.querySelector("a");
  function update() {
    link.href = checkout.replace(/:1(?=\?|$)/, ":" + quantity.value);
    link.textContent = "Buy now · $" + (85 * Number(quantity.value)) + " →";
  }
  quantity.addEventListener("change", update);
  update();
  buy.hidden = false;
})();

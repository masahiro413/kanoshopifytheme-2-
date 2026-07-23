document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.product').forEach(initProductForm);
});

function initProductForm(productEl) {
  var form = productEl.querySelector('.product-form');
  if (!form) return;

  var variantsScript = productEl.querySelector('[data-product-variants]');
  var variants = variantsScript ? JSON.parse(variantsScript.textContent) : [];
  var selects = Array.prototype.slice.call(form.querySelectorAll('.product-form__select'));
  var variantIdInput = form.querySelector('[data-variant-id]');
  var priceEl = productEl.querySelector('[data-product-price]');
  var submitButton = form.querySelector('[data-add-to-cart]');
  var submitText = form.querySelector('[data-add-to-cart-text]');
  var messageEl = form.querySelector('[data-product-form-message]');

  function findVariant() {
    if (!selects.length) return variants[0];
    var selectedOptions = selects.map(function (select) { return select.value; });
    return variants.find(function (variant) {
      return variant.options.every(function (option, index) {
        return option === selectedOptions[index];
      });
    });
  }

  function updateForVariant(variant) {
    if (!variant) {
      submitButton.disabled = true;
      submitText.textContent = window.themeStrings.unavailable;
      return;
    }
    variantIdInput.value = variant.id;
    if (priceEl) {
      priceEl.innerHTML = formatMoney(variant.price) +
        (variant.compare_at_price && variant.compare_at_price > variant.price
          ? ' <s>' + formatMoney(variant.compare_at_price) + '</s>'
          : '');
    }
    submitButton.disabled = !variant.available;
    submitText.textContent = variant.available
      ? window.themeStrings.addToCart
      : window.themeStrings.soldOut;
  }

  selects.forEach(function (select) {
    select.addEventListener('change', function () {
      updateForVariant(findVariant());
    });
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    submitButton.disabled = true;

    fetch('/cart/add.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        id: variantIdInput.value,
        quantity: 1,
      }),
    })
      .then(function (response) { return response.json(); })
      .then(function (data) {
        if (data.status) {
          throw new Error(data.description || 'Error adding to cart');
        }
        if (messageEl) {
          messageEl.hidden = false;
          messageEl.textContent = window.themeStrings.addedToCart;
        }
        updateCartCount();
      })
      .catch(function (error) {
        if (messageEl) {
          messageEl.hidden = false;
          messageEl.textContent = error.message;
        }
      })
      .finally(function () {
        submitButton.disabled = false;
      });
  });
}

function updateCartCount() {
  fetch('/cart.js')
    .then(function (response) { return response.json(); })
    .then(function (cart) {
      document.querySelectorAll('[data-cart-count]').forEach(function (el) {
        el.textContent = cart.item_count;
      });
    });
}

function formatMoney(cents) {
  return '¥' + Math.round(cents / 100).toLocaleString('ja-JP');
}

window.themeStrings = window.themeStrings || {
  addToCart: 'カートに追加',
  soldOut: '売り切れ',
  unavailable: '選択できません',
  addedToCart: 'カートに追加しました',
};

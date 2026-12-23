
import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";

const CartTotal = () => {
  const { currency, delivery_fee, getCartAmount } =
    useContext(ShopContext);

  const subtotal = getCartAmount();
  const shippingFee = subtotal > 0 ? delivery_fee : 0;
  const total = subtotal + shippingFee;

  const formatPrice = (amount) =>
    Number(amount || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  return (
    <div className="w-full bg-white border border-gray-100 rounded-xl p-5 sm:p-6">

      {/* Heading */}
      <div className="text-2xl mb-6">
        <Title text1="CART" text2="TOTALS" />
      </div>

      {/* Price Details */}
      <div className="flex flex-col gap-4 text-sm">

        {/* Subtotal */}
        <div className="flex justify-between items-center">
          <p className="text-gray-500">Subtotal</p>
          <p className="font-medium text-gray-800">
            {currency} {formatPrice(subtotal)}
          </p>
        </div>

        <hr className="border-gray-100" />

        {/* Shipping */}
        <div className="flex justify-between items-center">
          <p className="text-gray-500">Shipping Fee</p>
          <p className="font-medium text-gray-800">
            {currency} {formatPrice(shippingFee)}
          </p>
        </div>

        <hr className="border-gray-100" />

        {/* Total */}
        <div className="flex justify-between items-center pt-2">
          <p className="text-base font-semibold text-gray-900">
            Total Amount
          </p>

          <p className="text-xl font-bold text-blue-600">
            {currency} {formatPrice(total)}
          </p>
        </div>

      </div>

      {/* Additional Information */}
      <div className="mt-6 bg-blue-50 rounded-lg p-3">
        <p className="text-xs text-blue-700">
          Shipping charges are calculated according to your cart.
        </p>
      </div>

    </div>
  );
};

export default CartTotal;

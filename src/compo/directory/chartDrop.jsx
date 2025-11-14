import { useState } from "react";
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { XMarkIcon, TrashIcon } from "@heroicons/react/24/outline";

const CartDrop = ({ carts }) => {
  const [open, setOpen] = useState(true);
  const remove = (product) => {
    const index = carts.indexOf(product);
    if (index > -1) {
      carts.splice(index, 1);
    }
    setOpen(false);
  };

  const total = carts.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <Dialog open={open} onClose={setOpen} className="relative z-50">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-500 ease-in-out data-[closed]:opacity-0"
      />

      <div className="fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10 sm:pl-16">
            <DialogPanel
              transition
              className="pointer-events-auto w-screen max-w-md transform transition duration-500 ease-in-out data-[closed]:translate-x-full sm:duration-700"
            >
              <div className="glass h-full flex flex-col m-4 mr-0 rounded-l-3xl">
                <div className="flex-1 overflow-y-auto px-6 py-6">
                  <div className="flex items-start justify-between mb-8">
                    <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                      Shopping Cart
                    </DialogTitle>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      className="glass-pink p-2 rounded-full hover-pink transition-all duration-300"
                    >
                      <XMarkIcon className="w-6 h-6 text-white" />
                    </button>
                  </div>

                  {carts.length === 0 ? (
                    <div className="text-center py-12">
                      <p className="text-white/70 text-lg">Your cart is empty</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {carts.map((product) => (
                        <div key={product.id} className="glass-pink p-4 rounded-2xl hover-pink">
                          <div className="flex items-center space-x-4">
                            <div className="w-16 h-16 rounded-xl overflow-hidden">
                              <img
                                alt={product.title}
                                src={product.images?.[0] || product.imageUrl}
                                className="w-full h-full object-cover"
                              />
                            </div>

                            <div className="flex-1 min-w-0">
                              <h3 className="text-white font-medium truncate">
                                {product.title || product.name}
                              </h3>
                              <p className="text-white/70 text-sm">
                                Qty: {product.quantity}
                              </p>
                              <p className="text-pink-300 font-semibold">
                                ${product.price}
                              </p>
                            </div>

                            <button
                              onClick={() => remove(product)}
                              className="glass p-2 rounded-full hover:bg-red-500/20 transition-all duration-300"
                            >
                              <TrashIcon className="w-5 h-5 text-red-400" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {carts.length > 0 && (
                  <div className="border-t border-white/20 p-6 space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-white font-semibold text-lg">Total:</span>
                      <span className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                        ${total.toFixed(2)}
                      </span>
                    </div>
                    <button className="w-full glass-pink hover-pink py-3 px-6 rounded-2xl text-white font-medium transition-all duration-300 transform hover:scale-105">
                      Checkout
                    </button>
                  </div>
                )}
              </div>
            </DialogPanel>
          </div>
        </div>
      </div>
    </Dialog>
  );
};
export default CartDrop;

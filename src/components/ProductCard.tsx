import type { Product } from "../types/product";

interface ProductCardProps {
    product: Product;
}

function ProductCard({ product }: ProductCardProps) {
    const stock = Number(product.stock)

    return (
        <div className="flex flex-col rounded-xl bg-white p-5 shadow-sm translate-y-1 hover:shadow-lg">
            <span className="text-xs font-medium text-slate-400">{product.category}</span>
            <h3 className="mt-1 font-semibold text-slate-400">{product.name}</h3>
            <p className="mt-1 font-semibold text-sky-600">
                ฿{product.price.toLocaleString('th-TH')}
            </p>

            <div className="mt-auto pt-4">
                {stock > 0 ? (
                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                        In Stock ({stock})
                    </span>
                ) : (
                    <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-700">
                        Out of Stock
                    </span>
                )}
            </div>

            <button
                className="mt-4 rounded-lg bg-slate-900 py-2 text-sm text-white hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-400 disabled:cursor-not-allowed disabled:bg-slate-300"
                disabled={stock === 0}
            >
                Add to Cart
            </button>
        </div>
    )
}

export default ProductCard
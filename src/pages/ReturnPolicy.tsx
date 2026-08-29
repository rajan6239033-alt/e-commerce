import React from 'react';

export default function ReturnPolicy() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-serif font-bold text-gray-900 mb-6">Return Policy</h1>
      <div className="prose max-w-none text-gray-700 space-y-4">
        <p>
          At Elovia Collection, we want you to be completely satisfied with your purchase. If for any reason you are not, our return policy is designed to be as simple and transparent as possible.
        </p>
        <h2 className="text-xl font-semibold mt-6 mb-2">Eligibility for Returns</h2>
        <p>
          To be eligible for a return, your item must be unused and in the same condition that you received it. It must also be in the original packaging with all tags attached.
        </p>
        <h2 className="text-xl font-semibold mt-6 mb-2">Non-returnable Items</h2>
        <p>
          Several types of goods are exempt from being returned. Perishable goods such as food, flowers, or customized/personalized items cannot be returned. We also do not accept products that are intimate or sanitary goods, hazardous materials, or flammable liquids or gases.
        </p>
        <h2 className="text-xl font-semibold mt-6 mb-2">Return Shipping</h2>
        <p>
          You will be responsible for paying for your own shipping costs for returning your item unless the return is due to an error on our part (e.g., you received an incorrect or defective item). Shipping costs are non-refundable. If you receive a refund, the cost of return shipping will be deducted from your refund.
        </p>
        <h2 className="text-xl font-semibold mt-6 mb-2">Refunds Process</h2>
        <p>
          Once your return is received and inspected, we will send you an email to notify you that we have received your returned item. We will also notify you of the approval or rejection of your refund. If you are approved, then your refund will be processed, and a credit will automatically be applied to your credit card or original method of payment, within a certain amount of days.
        </p>
        <p className="mt-8 text-sm text-gray-500">
          Last updated: {new Date().toLocaleDateString()}
        </p>
      </div>
    </div>
  );
}

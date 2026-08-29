import React from 'react';

export default function RefundPeriod() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-serif font-bold text-gray-900 mb-6">Refund Period</h1>
      <div className="prose max-w-none text-gray-700 space-y-4">
        <p>
          We offer a straightforward refund period for all our customers. You have a generous timeframe to request a refund if you are not entirely satisfied with your purchase.
        </p>
        <h2 className="text-xl font-semibold mt-6 mb-2">Standard Refund Period</h2>
        <p>
          Our standard refund period is 30 days from the date of delivery. If 30 days have gone by since your purchase was delivered, unfortunately, we cannot offer you a refund or exchange.
        </p>
        <h2 className="text-xl font-semibold mt-6 mb-2">Holiday Refund Period</h2>
        <p>
          During the holiday season (purchases made between November 1st and December 25th), our refund period is extended to 60 days to allow for early gift buying.
        </p>
        <h2 className="text-xl font-semibold mt-6 mb-2">How to Request a Refund</h2>
        <p>
          To request a refund within the eligible period, please contact our customer service team with your order number. We will guide you through the process and provide instructions for returning the item if necessary.
        </p>
        <p className="mt-8 text-sm text-gray-500">
          Last updated: {new Date().toLocaleDateString()}
        </p>
      </div>
    </div>
  );
}

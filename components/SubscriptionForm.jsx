"use client";
import { useAuth } from "@/context/AuthContext";
import React, { useState } from "react";

const SubscriptionForm = (props) => {
  const { onSubmit, closeInput, handleChangeInput, formData, handleResetForm } =
    props;
  const { handleAddSubscription } = useAuth();
  function handleFormSubmit(e) {
    e.preventDefault();
    handleAddSubscription(formData);
    handleResetForm();
    closeInput();
  }

  return (
    <section>
      <h2>Add a new subscription</h2>
      <form onSubmit={handleFormSubmit}>
        <label>
          <span>Subscription Name</span>
          <input
            value={formData.name}
            onChange={handleChangeInput}
            type="text"
            name="name"
            placeholder="e.g. Netflix"
            required
          />
        </label>

        <label>
          <span>Category</span>
          <select
            name="category"
            value={formData.category}
            onChange={handleChangeInput}
          >
            {[
              "Entertainment",
              "Music",
              "Software",
              "Web Services",
              "Health & Fitness",
              "Other",
            ].map((cat, catIndex) => {
              return <option key={catIndex}>{cat}</option>;
            })}
          </select>
        </label>

        <label>
          <span>Cost</span>
          <input
            value={formData.cost}
            onChange={handleChangeInput}
            type="number"
            name="cost"
            step="0.01"
            placeholder="e.g. 12.00"
            required
          />
        </label>

        <label>
          <span>Currency</span>
          <select
            name="currency"
            value={formData.currency}
            onChange={handleChangeInput}
          >
            {["USD", "EUR", "GBP", "BDT", "AUD", "Other"].map(
              (cur, curIndex) => {
                return <option key={curIndex}>{cur}</option>;
              }
            )}
          </select>
        </label>

        <label>
          <span>Billing Frequency</span>
          <select
            name="billingFrequency"
            value={formData.billingFrequency}
            onChange={handleChangeInput}
          >
            {["Monthly", "Yearly", "Quarterly", "One-time"].map(
              (cur, curIndex) => {
                return <option key={curIndex}>{cur}</option>;
              }
            )}
          </select>
        </label>

        <label>
          <span>Payment Method</span>
          <select
            name="paymentMethod"
            value={formData.paymentMethod}
            onChange={handleChangeInput}
          >
            {[
              "Credit Card",
              "Debit Card",
              "Paypal",
              "Bank Transfer",
              "Other",
            ].map((cur, curIndex) => {
              return <option key={curIndex}>{cur}</option>;
            })}
          </select>
        </label>

        <label>
          <span>Subscription Start Date</span>
          <input
            type="date"
            name="startDate"
            value={formData.startDate}
            onChange={handleChangeInput}
            required
          />
        </label>

        <label>
          <span>Status</span>
          <select
            name="status"
            value={formData.status}
            onChange={handleChangeInput}
          >
            {["Active", "Paused", "Cancelled"].map((cur, curIndex) => {
              return <option key={curIndex}>{cur}</option>;
            })}
          </select>
        </label>

        <label className="fat-column">
          <span>Notes</span>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChangeInput}
            placeholder="e.g. Shared with family, includes cloud storage"
          />
        </label>

        <div className="fat-column form-submit-btns">
          <button onClick={closeInput}>Cancel</button>
          <button type="submit">Add Subscription</button>
        </div>
      </form>
    </section>
  );
};

export default SubscriptionForm;

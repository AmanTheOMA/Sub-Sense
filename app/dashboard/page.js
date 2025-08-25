"use client";
import Login from "@/components/Login";
import SubscriptionDisplay from "@/components/SubscriptionDisplay";
import SubscriptionForm from "@/components/SubscriptionForm";
import SubscriptionSummary from "@/components/SubscriptionSummary";
import { useAuth } from "@/context/AuthContext";
import { Suspense, useState } from "react";

const blankSubscription = {
  name: "",
  category: "Web Services",
  cost: "",
  currency: "USD",
  billingFrequency: "Monthly",
  nextBillingData: "",
  paymentMethod: "Credit Card",
  startDate: "",
  renewalType: "",
  notes: "",
  status: "Active",
};
export default function Dashboard() {
  const [isAddEntry, setIsAddEntry] = useState(false);
  const { handleDeleteSubscription, userData, currentUser, loading } =
    useAuth();
  const isAuthenticated = !!currentUser;

  const [formData, setFormData] = useState({
    name: "",
    category: "Web Services",
    cost: "",
    currency: "USD",
    billingFrequency: "Monthly",
    nextBillingData: "",
    paymentMethod: "Credit Card",
    startDate: "",
    renewalType: "",
    notes: "",
    status: "Active",
  });

  function handleChangeInput(event) {
    const newData = { ...formData, [event.target.name]: event.target.value };
    setFormData(newData);
  }

  function handleEditSubscription(index) {
    const data = userData.subscriptions.find((val, valIndex) => {
      return valIndex === index;
    });
    setFormData(data);
    handleDeleteSubscription(index);
    setIsAddEntry(true);
  }

  function handleResetForm() {
    setFormData(blankSubscription);
  }

  if (loading) {
    return <p>Loading...</p>;
  }

  function handleToggleEntry() {
    setIsAddEntry(!isAddEntry);
  }

  if (!isAuthenticated) {
    return (
      <Suspense fallback={<p>Loading...</p>}>
        <Login />
      </Suspense>
    );
  }
  return (
    <>
      <SubscriptionSummary />
      <SubscriptionDisplay
        handleEditSubscription={handleEditSubscription}
        handleShowInput={isAddEntry ? () => {} : handleToggleEntry}
      />
      {isAddEntry && (
        <SubscriptionForm
          handleResetForm={handleResetForm}
          formData={formData}
          handleChangeInput={handleChangeInput}
          closeInput={handleToggleEntry}
        />
      )}
    </>
  );
}

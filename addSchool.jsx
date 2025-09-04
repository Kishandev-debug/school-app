"use client";
import { useForm } from "react-hook-form";
import { useState } from "react";

export default function AddSchool() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const [message, setMessage] = useState("");

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();

      // ✅ Append fields
      for (const key in data) {
        if (key === "image") {
          formData.append("image", data.image[0]); // FileList → File
        } else {
          formData.append(key, data[key]);
        }
      }

      const res = await fetch("/api/addSchool", {
        method: "POST",
        body: formData,
      });

      const j = await res.json();

      if (!res.ok) throw new Error(j.error || "Something went wrong");

      setMessage("✅ " + j.message);
      reset(); // clear form
    } catch (e) {
      setMessage("❌ " + e.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow-lg rounded-xl p-6 w-full max-w-lg"
      >
        <h1 className="text-2xl font-bold mb-6 text-center">Add School</h1>

        {/* Name */}
        <input
          {...register("name", { required: "School name is required" })}
          placeholder="School Name"
          className="w-full border rounded-lg px-3 py-2 mb-2"
        />
        {errors.name && <p className="text-red-600">{errors.name.message}</p>}

        {/* Address */}
        <input
          {...register("address", { required: "Address is required" })}
          placeholder="Address"
          className="w-full border rounded-lg px-3 py-2 mb-2"
        />
        {errors.address && (
          <p className="text-red-600">{errors.address.message}</p>
        )}

        {/* City */}
        <input
          {...register("city", { required: "City is required" })}
          placeholder="City"
          className="w-full border rounded-lg px-3 py-2 mb-2"
        />
        {errors.city && <p className="text-red-600">{errors.city.message}</p>}

        {/* State */}
        <input
          {...register("state", { required: "State is required" })}
          placeholder="State"
          className="w-full border rounded-lg px-3 py-2 mb-2"
        />
        {errors.state && <p className="text-red-600">{errors.state.message}</p>}

        {/* Contact */}
        <input
          {...register("contact", { required: "Contact is required" })}
          placeholder="Contact Number"
          className="w-full border rounded-lg px-3 py-2 mb-2"
        />
        {errors.contact && (
          <p className="text-red-600">{errors.contact.message}</p>
        )}

        {/* Email */}
        <input
          type="email"
          {...register("email_id", { required: "Email is required" })}
          placeholder="Email"
          className="w-full border rounded-lg px-3 py-2 mb-2"
        />
        {errors.email_id && (
          <p className="text-red-600">{errors.email_id.message}</p>
        )}

        {/* Image Upload */}
        <input
          type="file"
          {...register("image", { required: "Image is required" })}
          className="w-full border rounded-lg px-3 py-2 mb-2"
        />
        {errors.image && (
          <p className="text-red-600">{errors.image.message}</p>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
        >
          {isSubmitting ? "Saving..." : "Save School"}
        </button>

        {message && (
          <p className="text-center mt-3 text-sm font-medium">{message}</p>
        )}
      </form>
    </div>
  );
}

# ZenixKart

ZenixKart is a React + Vite ecommerce platform built for three business roles:

- Customer: browse products, add to cart, login, and place orders.
- Seller: upload products, manage stock, review orders, and update delivery status.
- Dropshipper: create margin-based listings, generate referral links, and track commission.

The repo also includes an admin-ready route structure with an initial overview dashboard for future moderation and operations workflows.

## Tech Stack

- React + Vite
- Tailwind CSS
- Firebase Auth + Firestore
- Cloudinary image uploads

## Folder Structure

```text
src/
  components/
    layout/
    routing/
    shared/
  contexts/
  hooks/
  lib/
  pages/
    admin/
    seller/
    dropshipper/
```

## Firebase Setup Guide

1. Create a `.env` file from `.env.example`.
2. The provided Firebase config is already wired as a fallback in `src/lib/firebase.js`, but environment variables are recommended for safer config management.
3. In Firebase Authentication, enable Email/Password sign-in.
4. In Firestore, create these collections:
   - `users`
   - `products`
   - `orders`
   - `earnings`
5. Suggested Firestore document shapes:

```text
users/{uid}
  id, name, email, phone, address, role, createdAt

products/{productId}
  name, slug, price, supplierPrice, category, images[], stock,
  description, ownerId, ownerRole, sellerId, dropshipperId,
  sellerName, dropshipperName, createdAt, updatedAt

orders/{orderId}
  userId, customerName, customerEmail, sellerId, dropshipperId,
  products[], amount, commission, status, referralCode,
  shippingAddress, createdAt, updatedAt

earnings/{earningId}
  dropshipperId, orderId, sellerId, amount, createdAt
```

## Firestore Security Rules Starter

Use this as a starting point and harden it before production:

```text
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }

    match /products/{productId} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null &&
        (resource.data.sellerId == request.auth.uid || resource.data.dropshipperId == request.auth.uid);
    }

    match /orders/{orderId} {
      allow create: if request.auth != null;
      allow read: if request.auth != null &&
        (resource.data.userId == request.auth.uid ||
         resource.data.sellerId == request.auth.uid ||
         resource.data.dropshipperId == request.auth.uid);
      allow update: if request.auth != null && resource.data.sellerId == request.auth.uid;
    }

    match /earnings/{earningId} {
      allow read: if request.auth != null && resource.data.dropshipperId == request.auth.uid;
      allow create: if request.auth != null;
    }
  }
}
```

## Image Upload Integration

1. Create an IMGBB API key.
2. Add these variables to `.env`:

```text
VITE_IMGBB_API_KEY=your_imgbb_api_key
```

3. Product forms and review uploads use `src/lib/cloudinary.js` which currently uploads through IMGBB.

## Notification Environment Variables

Set these on Vercel for the `/api/notify` serverless function:

```text
RESEND_SELLER_API_KEY=your_resend_seller_api_key
RESEND_DROPSHIPPER_API_KEY=your_resend_dropshipper_api_key
RESEND_ORDER_API_KEY=your_resend_order_api_key
```

The function code is in `api/notify.js`.

## Core Flow Summary

### Customer Flow

1. Home page loads hero, categories, and featured products from Firestore.
2. Product page shows images, description, price, and add-to-cart CTA.
3. Cart uses Context API for global state.
4. Checkout redirects unauthenticated users to `/login`.
5. Logged-in customers place orders into Firestore with `pending` status.

### Seller Flow

1. Seller registers with role `seller`.
2. Seller dashboard shows product count, order count, and earnings.
3. Add Product saves listings with `sellerId`.
4. Seller orders page lets the seller update `pending`, `processing`, `shipped`, and `delivered`.

### Dropshipper Flow

1. Dropshipper registers with role `dropshipper`.
2. Dropshipper creates margin-based listings with supplier price and sale price.
3. System generates share links like `/product/:id?ref=drop-<uid>`.
4. Referral info is stored in local state and written to Firestore orders and earnings on checkout.

## Step-by-Step Execution Plan

1. Install dependencies with `npm install`.
2. Create `.env` from `.env.example`.
3. Configure Firebase Auth and Firestore.
4. Configure Cloudinary unsigned upload preset.
5. Run `npm run dev`.
6. Create one seller account and upload products.
7. Create one dropshipper account and publish/share products.
8. Create one customer account and complete checkout.

## Notes

- The current implementation supports your requested dropshipper add-product flow, even though the original business brief also described dropshippers as non-uploaders. In this build, dropshippers create sourced resale listings with profit margin tracking.
- For real production launch, the next hardening step is adding Firestore composite indexes, secure server-side commission validation, and payment integration.

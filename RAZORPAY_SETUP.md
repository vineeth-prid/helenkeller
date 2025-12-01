# 🔑 Razorpay Integration Setup Guide

## Quick Setup (3 Steps)

### Step 1: Get Your Razorpay Key

1. Go to [Razorpay Dashboard](https://dashboard.razorpay.com/)
2. Login with your credentials
3. Navigate to: **Settings** → **API Keys**
4. Copy your **Key ID** (starts with `rzp_test_` or `rzp_live_`)

### Step 2: Update the .env File

Open this file: `/app/frontend/.env`

Replace this line:
```env
REACT_APP_RAZORPAY_KEY_ID=your_razorpay_key_id_here
```

With your actual key:
```env
REACT_APP_RAZORPAY_KEY_ID=rzp_test_AbCdEfGhIjKlMnOp
```

### Step 3: Restart the Application

Run this command:
```bash
sudo supervisorctl restart frontend
```

## ✅ Testing the Integration

1. Open the website in your browser
2. Navigate to the **Donate** page
3. Select or enter an amount
4. Fill in donor information
5. Click **"Proceed to Donate"**
6. Razorpay checkout should open

### Test Mode

For testing, Razorpay provides test card details:
- **Card Number**: 4111 1111 1111 1111
- **CVV**: Any 3 digits
- **Expiry**: Any future date

## 🔐 Security Notes

- **Never commit** your Razorpay Key Secret to git
- Only the **Key ID** is used in frontend (safe to expose)
- The **Key Secret** should only be used in backend for verification
- For production, use keys starting with `rzp_live_`

## 📋 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| REACT_APP_RAZORPAY_KEY_ID | Your Razorpay Key ID | rzp_test_1234567890 |

## 🚨 Troubleshooting

### Issue: "Razorpay SDK failed to load"
**Solution**: Check your internet connection. The Razorpay script loads from their CDN.

### Issue: Payment not processing
**Solution**: 
1. Verify the Key ID is correct in `.env`
2. Restart the frontend: `sudo supervisorctl restart frontend`
3. Clear browser cache and try again

### Issue: "Key ID not found"
**Solution**: Make sure you've saved the `.env` file and restarted the frontend.

## 📞 Support

- Razorpay Support: support@razorpay.com
- Razorpay Docs: https://razorpay.com/docs/

---

**Current Status**: Ready for integration - just add your Razorpay Key ID!

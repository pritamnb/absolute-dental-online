<?php
require __DIR__ . '/checkout-common.php';

foreach (['razorpay_order_id', 'razorpay_payment_id', 'razorpay_signature'] as $field) {
    if (!isset($input[$field]) || !is_string($input[$field]) || $input[$field] === '') {
        respond(400, ['error' => 'Missing payment details.']);
    }
}
$orderId = $_SESSION['orders'][$input['razorpay_order_id']] ?? null;
$paymentId = $input['razorpay_payment_id'];
if (!$orderId || !hash_equals(hash_hmac('sha256', $orderId . '|' . $paymentId, $secret), $input['razorpay_signature'])) {
    respond(400, ['error' => 'Payment signature could not be verified.']);
}
$payment = $api->payment->fetch($paymentId);
if ($payment->order_id !== $orderId || $payment->amount !== CONSULTATION_PAISE || $payment->currency !== 'INR') {
    respond(400, ['error' => 'Payment does not match the consultation order.']);
}
if ($payment->status !== 'captured') {
    respond(409, ['error' => 'Payment capture is pending. Check again before paying again.']);
}
$testMode = strpos($keyId, 'rzp_test_') === 0;
$result = ['verified' => true, 'payment_id' => $paymentId, 'test_mode' => $testMode];
if (!$testMode) {
    $result['booking_url'] = 'https://cal.com/prachi-laddha-9zkauy/whatsapp-video-consultation-with-dr.-prachi-laddha';
}
respond(200, $result);

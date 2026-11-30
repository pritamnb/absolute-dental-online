<?php
require __DIR__ . '/checkout-common.php';

$amount = $input['amount'] ?? CONSULTATION_PAISE;
if (!is_int($amount) || $amount < 100 || $amount !== CONSULTATION_PAISE) {
    respond(400, ['error' => 'The consultation fee is ₹199.']);
}
$order = $api->order->create([
    'amount' => CONSULTATION_PAISE,
    'currency' => 'INR',
    'receipt' => 'consult_' . bin2hex(random_bytes(12)),
]);
$_SESSION['orders'][$order->id] = $order->id;
respond(200, ['order_id' => $order->id, 'amount' => $order->amount, 'currency' => $order->currency, 'key_id' => $keyId]);

<?php
require __DIR__ . '/json-request.php';

$code = $input['code'] ?? '';
if (!is_string($code) || strtoupper(trim($code)) !== 'SMILE100') {
    respond(400, ['error' => 'That promo code is invalid. Check the spelling and try again.']);
}
$claim = $input['claim'] ?? '';
if (!is_string($claim) || !preg_match('/^[0-9a-f-]{36}$/D', $claim)) {
    respond(400, ['error' => 'Please reload and try again.']);
}

// Store one immutable directory per redemption outside the deployed website.
$dir = dirname(__DIR__, 2) . '/consultation-promos/smile100';
if (!is_dir($dir) && !@mkdir($dir, 0700, true) && !is_dir($dir)) {
    respond(503, ['error' => 'Promo checkout is temporarily unavailable. Please try again.']);
}
$lock = @fopen($dir . '/redemption.lock', 'c');
if (!$lock || !flock($lock, LOCK_EX)) {
    respond(503, ['error' => 'Promo checkout is temporarily unavailable. Please try again.']);
}
$id = hash('sha256', $claim);
$entries = scandir($dir);
if ($entries === false) respond(503, ['error' => 'Could not check promo availability.']);
if (!in_array($id, $entries, true)) {
    if (count(preg_grep('/^[0-9a-f]{64}$/D', $entries)) >= 5) {
        respond(409, ['error' => 'All five free consultations have been claimed. You can still book for ₹199.']);
    }
    if (!mkdir($dir . '/' . $id, 0700)) {
        respond(503, ['error' => 'Could not save your redemption. Please try again.']);
    }
}
respond(200, [
    'promo_reference' => 'SM-' . strtoupper(substr($id, 0, 12)),
    'booking_url' => require __DIR__ . '/booking-url.php',
]);

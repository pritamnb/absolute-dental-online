<?php
require __DIR__ . '/json-request.php';
const CONSULTATION_PAISE = 19900;

set_exception_handler(function (Throwable $e) {
    $auth = $e instanceof Razorpay\Api\Errors\Error && $e->getHttpStatusCode() == 401;
    respond($auth ? 401 : 500, ['error' => $auth ? 'Checkout authentication failed.' : 'Payment service unavailable. Please try again.']);
});
$keyId = getenv('RAZORPAY_KEY_ID');
$secret = getenv('RAZORPAY_KEY_SECRET');
if (!$keyId || !$secret) {
    // On shared hosting, the domain directory is one level above public_html.
    $privateFile = dirname(__DIR__, 2) . '/razorpay-private.ini';
    if (@is_readable($privateFile)) {
        $credentials = @parse_ini_file($privateFile, false, INI_SCANNER_RAW);
        $keyId = $credentials['RAZORPAY_KEY_ID'] ?? '';
        $secret = $credentials['RAZORPAY_KEY_SECRET'] ?? '';
    }
}
if (!$keyId || !$secret) respond(503, ['error' => 'Online payment is temporarily unavailable.']);
session_name('consultation_checkout');
session_set_cookie_params(['httponly' => true, 'samesite' => 'Lax', 'secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off', 'path' => '/api/']);
session_start();
require __DIR__ . '/vendor/autoload.php';
$trustStore = openssl_get_cert_locations()["default_cert_file"];
if (is_readable($trustStore)) {
    WpOrg\Requests\Requests::set_certificate_path($trustStore);
}
$api = new Razorpay\Api\Api($keyId, $secret);

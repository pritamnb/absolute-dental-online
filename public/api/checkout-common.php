<?php
declare(strict_types=1);

const CONSULTATION_PAISE = 19900;

function respond(int $status, array $data): void {
    http_response_code($status);
    echo json_encode($data);
    exit;
}

header('Content-Type: application/json');
header('Cache-Control: no-store');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405, ['error' => 'Use POST.']);
}
if (strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])) !== 'application/json') {
    respond(415, ['error' => 'Send JSON.']);
}
$input = json_decode(file_get_contents('php://input'), true);
if (!is_array($input)) respond(400, ['error' => 'Invalid JSON.']);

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
